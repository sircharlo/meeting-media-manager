// M³'s Zoom helper for macOS: performs Zoom actions through macOS's
// Accessibility API. The counterpart of src-electron/zoom-helper/ZoomHelper.cs
// (Windows), with the same protocol: one JSON request per line on stdin, one
// JSON reply per line on stdout, log lines on stderr, and {"ready":true} once
// started (see src-electron/main/zoom-helper-process.ts).
//
// Zoom's menu bar items and toolbar buttons have identifiers that don't
// depend on Zoom's language, so unlike on Windows, no name has to be learned.
// Its menu bar also takes presses while another app is in front.
//
// Nothing personal goes in logs or snapshots: no window titles, nor the names
// of controls without an identifier, which can be people's.
//
// Built by scripts/build-zoom-helper-mac.mjs into a universal binary.

import AppKit
import ApplicationServices
import Foundation

let helperVersion = 1
let zoomBundleId = "us.zoom.xos"

struct ZoomActionError: Error {
  let code: String
  init(_ code: String) { self.code = code }
}

func logLine(_ message: String) {
  FileHandle.standardError.write(Data("Zoom helper: \(message)\n".utf8))
}

// MARK: - Accessibility elements

struct El: Equatable {
  let raw: AXUIElement

  static func == (a: El, b: El) -> Bool { CFEqual(a.raw, b.raw) }

  func attribute(_ name: String) -> CFTypeRef? {
    var value: CFTypeRef?
    let result = AXUIElementCopyAttributeValue(raw, name as CFString, &value)
    return result == .success ? value : nil
  }

  func text(_ name: String) -> String { (attribute(name) as? String) ?? "" }

  func element(_ name: String) -> El? {
    guard let value = attribute(name), CFGetTypeID(value) == AXUIElementGetTypeID() else {
      return nil
    }
    return El(raw: value as! AXUIElement)
  }

  func elements(_ name: String) -> [El] {
    ((attribute(name) as? [AXUIElement]) ?? []).map { El(raw: $0) }
  }

  var children: [El] { elements(kAXChildrenAttribute) }
  var identifier: String { text(kAXIdentifierAttribute) }
  var role: String { text(kAXRoleAttribute) }
  var title: String { text(kAXTitleAttribute) }
  /// Zoom names its buttons in their description, and menu items in their title.
  var name: String {
    let description = text(kAXDescriptionAttribute)
    return description.isEmpty ? title : description
  }
  var isChecked: Bool { (attribute(kAXValueAttribute) as? NSNumber)?.boolValue ?? false }
  var isMinimized: Bool { (attribute(kAXMinimizedAttribute) as? NSNumber)?.boolValue ?? false }
  var isEnabled: Bool { (attribute(kAXEnabledAttribute) as? NSNumber)?.boolValue ?? true }

  @discardableResult
  func press() -> Bool {
    // Zoom can be slow to answer a press that opens a window, having taken
    // it all the same: whoever presses then waits for what it should do.
    let result = AXUIElementPerformAction(raw, kAXPressAction as CFString)
    return result == .success || result == .cannotComplete
  }

  /// Every element below this one, the nearest first.
  func descendants(maxDepth: Int = 14, limit: Int = 3000, where matches: (El) -> Bool) -> [El] {
    var found: [El] = []
    var level = children
    var seen = 0
    for _ in 0..<maxDepth where !level.isEmpty {
      var next: [El] = []
      for element in level {
        seen += 1
        if seen > limit { return found }
        if matches(element) { found.append(element) }
        next.append(contentsOf: element.children)
      }
      level = next
    }
    return found
  }
}

func waitUntil(_ timeoutMs: Int, everyMs: Int = 100, _ condition: () -> Bool) -> Bool {
  let deadline = Date().addingTimeInterval(Double(timeoutMs) / 1000)
  while true {
    if condition() { return true }
    if Date() >= deadline { return false }
    usleep(UInt32(everyMs) * 1000)
  }
}

// MARK: - Zoom

let mainWindowId = "zm.meeting.window.main"
// Zoom's own names for the windows it shows while sharing: internal ones,
// shown nowhere on screen.
let shareWindowTitles: Set<String> = ["zoom share statusbar window", "zoom share toolbar window"]
let shareMenuId = "onShare:"

struct Zoom {
  let running: NSRunningApplication
  let app: El

  static func find() -> Zoom? {
    // The list of running apps is only refreshed by the run loop.
    RunLoop.main.run(until: Date().addingTimeInterval(0.01))
    let candidates = NSRunningApplication.runningApplications(withBundleIdentifier: zoomBundleId)
    guard let running = candidates.first(where: { !$0.isTerminated }) else { return nil }
    let app = AXUIElementCreateApplication(running.processIdentifier)
    // Shorter than M³'s own timeout, which restarts the helper.
    AXUIElementSetMessagingTimeout(app, 5)
    return Zoom(running: running, app: El(raw: app))
  }

  static func require() throws -> Zoom {
    guard let zoom = find() else { throw ZoomActionError("meeting-not-found") }
    try zoom.requireAnswer()
    return zoom
  }

  /// While Zoom is busy, or waits for the answer to one of macOS's prompts, it
  /// shows no windows at all to the Accessibility API: not the same as having
  /// no meeting, or sharing nothing.
  func requireAnswer() throws {
    var value: CFTypeRef?
    let result = AXUIElementCopyAttributeValue(
      app.raw, kAXWindowsAttribute as CFString, &value)
    if result == .cannotComplete { throw ZoomActionError("zoom-not-answering") }
  }

  var windows: [El] { app.elements(kAXWindowsAttribute) }
  /// Before 7.1, it has no identifier: it's the one with people's pictures, or
  /// with the button to leave.
  var meetingWindow: El? {
    let all = windows
    return all.first { $0.identifier == mainWindowId }
      ?? all.first { $0.identifier.isEmpty && $0.children.contains(where: isMeetingPart) }
  }
  var isSharing: Bool { windows.contains { shareWindowTitles.contains($0.title) } }

  /// Zoom's version as M³ writes it: "7.3.0 (93366)" becomes "7.3.0.93366".
  var version: String? {
    guard let url = running.bundleURL,
      let short = Bundle(url: url)?.infoDictionary?["CFBundleShortVersionString"] as? String
    else { return nil }
    let numbers = short.split { !$0.isNumber }.map(String.init)
    return numbers.isEmpty ? nil : numbers.joined(separator: ".")
  }

  /// A menu bar item by its identifier, whatever menu it's in.
  func menuItem(_ identifier: String) -> El? {
    guard let bar = app.element(kAXMenuBarAttribute) else { return nil }
    return bar.descendants(maxDepth: 5) { $0.identifier == identifier }.first
  }

  /// The window to pick what to share in: besides the meeting's, the one with
  /// two parts that scroll, what to share and how. Its title is in Zoom's
  /// language, and it only has tabs since 7.2.
  var sharePicker: El? {
    let candidates = windows.filter {
      $0.identifier.isEmpty && !shareWindowTitles.contains($0.title)
    }
    let picker = candidates.first { window in
      let areas = window.children.filter { $0.role == kAXScrollAreaRole }
      return areas.count > 1 && areas.contains { !listsIn($0).isEmpty }
    }
    return picker == meetingWindow ? nil : picker
  }
}

func isMeetingPart(_ element: El) -> Bool {
  element.identifier == "leave" || (element.role == kAXTabGroupRole && !element.name.isEmpty)
}

// MARK: - Putting back the app that was in front

/// The app to put back in front, while Zoom may still come forward.
var frontToKeep: NSRunningApplication?

/// Which app is in front. Only kept up to date by the run loop.
func frontApp() -> NSRunningApplication? {
  RunLoop.main.run(until: Date().addingTimeInterval(0.01))
  return NSWorkspace.shared.frontmostApplication
}

func putBack(_ app: NSRunningApplication) {
  guard !app.isTerminated, frontApp()?.bundleIdentifier == zoomBundleId else { return }
  let element = AXUIElementCreateApplication(app.processIdentifier)
  AXUIElementSetMessagingTimeout(element, 1)
  let result = AXUIElementSetAttributeValue(
    element, kAXFrontmostAttribute as CFString, kCFBooleanTrue)
  if result != .success { app.activate(options: []) }
}

/// Zoom comes to the front to share or stop sharing: M³ (or whichever app
/// was in front) is put back once done.
func keepingFrontApp<T>(_ run: () throws -> T) rethrows -> T {
  let front = frontApp()
  let kept = front?.bundleIdentifier == zoomBundleId ? nil : front
  defer {
    if let kept {
      putBack(kept)
      frontToKeep = kept
    }
  }
  return try run()
}

/// Zoom can come forward a moment after it's done: watched for once the reply
/// is sent, so that M³ doesn't wait for it.
func settleFrontApp() {
  guard let app = frontToKeep else { return }
  frontToKeep = nil
  let deadline = Date().addingTimeInterval(0.8)
  while Date() < deadline {
    putBack(app)
    usleep(50_000)
  }
}

// MARK: - Sharing

let waitTimeoutMs = 10_000

func listsIn(_ element: El) -> [El] { element.children.filter { $0.role == kAXListRole } }

/// The picker's entries: the buttons in its lists.
func pickerEntries(_ picker: El) -> [El] {
  let areas = picker.children.filter { $0.role == kAXScrollAreaRole }
  // Each section (screens, windows, files) is a list in the list, unlike
  // the presenter layouts, whose choices are radio buttons.
  let sections = areas.flatMap(listsIn).flatMap(listsIn)
  return sections.flatMap { section in
    section.descendants(maxDepth: 5) { $0.role == kAXButtonRole && $0.title.isEmpty }
  }
}

/// The entry for a window: "<app> - <window title>, share application window".
/// Its last part is in Zoom's language.
func pickerEntry(_ picker: El, _ windowTitle: String) -> El? {
  pickerEntries(picker).first { $0.name.contains(" - \(windowTitle),") }
    ?? pickerEntries(picker).first { $0.name.contains(windowTitle) }
}

/// The button that starts sharing, right under the window: "Share - <what's
/// selected>". It names the window asked for only once that one is selected.
func confirmButton(_ picker: El, _ windowTitle: String) -> El? {
  picker.children.first { $0.role == kAXButtonRole && $0.name.hasSuffix(windowTitle) }
}

func openPicker(_ zoom: Zoom) throws -> El {
  if let open = zoom.sharePicker { return open }
  guard let item = zoom.menuItem(shareMenuId) else { throw ZoomActionError("share-button-not-found") }
  guard item.isEnabled else { throw ZoomActionError("share-button-disabled") }
  guard item.press() else { throw ZoomActionError("share-button-not-pressed") }
  var picker: El?
  _ = waitUntil(waitTimeoutMs) {
    picker = zoom.sharePicker
    return picker != nil
  }
  guard let picker else { throw ZoomActionError("share-picker-not-found") }
  return picker
}

func closePicker(_ zoom: Zoom, _ picker: El) {
  // Its close button, which has no name: the last one right under the window.
  let close =
    picker.element(kAXCloseButtonAttribute)
    ?? picker.children.last { $0.role == kAXButtonRole && $0.name.isEmpty }
  close?.press()
  if waitUntil(1500, { zoom.sharePicker == nil }) { return }
  for down in [true, false] {
    CGEvent(keyboardEventSource: nil, virtualKey: 53, keyDown: down)?
      .postToPid(zoom.running.processIdentifier)
  }
  _ = waitUntil(1500) { zoom.sharePicker == nil }
}

/// The button that shows the rest of a long section: unlike an entry, it's
/// made of a text and an arrow.
func moreButton(_ picker: El) -> El? {
  pickerEntries(picker).first { button in
    let roles = Set(button.children.map(\.role))
    return roles.contains(kAXStaticTextRole) && roles.contains(kAXImageRole)
  }
}

/// Finds a window in the picker. With many windows open, Zoom only lists the
/// first ones, above a button for the others, and only what's near what the
/// list shows is there at all.
func findEntry(_ picker: El, _ windowTitle: String) -> El? {
  // Zoom fills the list a moment after opening it.
  let hasEntry = { pickerEntry(picker, windowTitle) != nil }
  if waitUntil(1500, hasEntry) { return pickerEntry(picker, windowTitle) }
  let bar = {
    picker.children.first { $0.role == kAXScrollAreaRole }?.element(kAXVerticalScrollBarAttribute)
  }
  let pages = 12
  for _ in 0..<2 {
    for page in 0...pages {
      if let bar = bar() {
        AXUIElementSetAttributeValue(
          bar.raw, kAXValueAttribute as CFString, NSNumber(value: Double(page) / Double(pages)))
      }
      if waitUntil(150, everyMs: 50, hasEntry) { return pickerEntry(picker, windowTitle) }
      if let more = moreButton(picker) {
        more.press()
        // Then from the top again, now that they're all listed.
        _ = waitUntil(1000) { moreButton(picker) == nil }
        break
      }
    }
  }
  return pickerEntry(picker, windowTitle)
}

/// Selects the window to share: nil once done, else what went wrong.
func selectWindow(_ picker: El, _ windowTitle: String) -> String? {
  guard let entry = findEntry(picker, windowTitle) else { return "window-to-share-not-found" }
  for _ in 0..<3 {
    if confirmButton(picker, windowTitle) != nil { return nil }
    (pickerEntry(picker, windowTitle) ?? entry).press()
    if waitUntil(1500, { confirmButton(picker, windowTitle) != nil }) { return nil }
  }
  return "window-to-share-not-selected"
}

func startShare(_ windowTitle: String) throws -> [String: Any] {
  guard !windowTitle.isEmpty else { throw ZoomActionError("window-to-share-not-found") }
  let zoom = try Zoom.require()
  if zoom.isSharing { return ["changed": false] }
  guard zoom.meetingWindow != nil else { throw ZoomActionError("meeting-not-found") }
  return try keepingFrontApp {
    let started = Date()
    let picker = try openPicker(zoom)
    if let problem = selectWindow(picker, windowTitle) {
      closePicker(zoom, picker)
      throw ZoomActionError(problem)
    }
    // Share sound, then Optimize for video sharing, in every language.
    for index in 0..<2 {
      let boxes = picker.descendants(maxDepth: 6) { $0.role == kAXCheckBoxRole }
      guard index < boxes.count, !boxes[index].isChecked else { continue }
      boxes[index].press()
      _ = waitUntil(1000) { boxes[index].isChecked }
    }
    // Looked for again: never share anything but the window asked for.
    guard let confirm = confirmButton(picker, windowTitle) else {
      closePicker(zoom, picker)
      throw ZoomActionError("window-to-share-not-selected")
    }
    confirm.press()
    guard waitUntil(waitTimeoutMs, { zoom.isSharing }) else {
      // The first time it shares sound, Zoom has macOS ask for an administrator's
      // password, and answers nothing until then.
      try zoom.requireAnswer()
      throw ZoomActionError("share-not-started")
    }
    logLine("start-share took \(Int(Date().timeIntervalSince(started) * 1000)) ms")
    return ["changed": true]
  }
}

func stopShare() throws -> [String: Any] {
  guard let zoom = Zoom.find() else { return ["changed": false] }
  try zoom.requireAnswer()
  guard zoom.isSharing else { return ["changed": false] }
  return try keepingFrontApp {
    for _ in 0..<2 {
      // The menu item starts sharing when nothing is shared: checked right
      // before each press.
      guard zoom.isSharing else { break }
      guard let item = zoom.menuItem(shareMenuId) else {
        throw ZoomActionError("stop-share-button-not-found")
      }
      item.press()
      if waitUntil(waitTimeoutMs / 2, { !zoom.isSharing }) { break }
    }
    try zoom.requireAnswer()
    guard !zoom.isSharing else { throw ZoomActionError("share-not-stopped") }
    return ["changed": true]
  }
}

/// Opens the picker, selects the window and closes it again, sharing nothing.
func testSharePicker(_ windowTitle: String) throws -> [String: Any] {
  let zoom = try Zoom.require()
  if zoom.isSharing { throw ZoomActionError("already-sharing") }
  guard zoom.meetingWindow != nil else { throw ZoomActionError("meeting-not-found") }
  return keepingFrontApp {
    do {
      let picker = try openPicker(zoom)
      let problem = selectWindow(picker, windowTitle)
      let entryCount = pickerEntries(picker).count
      var result: [String: Any] = [
        "entryCount": entryCount,
        "opened": true,
        "windowListed": problem != "window-to-share-not-found",
        "windowSelected": problem == nil,
      ]
      if problem != nil { result["snapshot"] = snapshot() }
      closePicker(zoom, picker)
      return result
    } catch {
      return [
        "opened": false,
        "pickerError": (error as? ZoomActionError)?.code ?? "unexpected",
        "snapshot": snapshot(),
        "windowListed": false,
      ]
    }
  }
}

// MARK: - Microphone and camera

/// A menu item that turns something on or off. Its identifier is the same
/// either way: only its title, in Zoom's language, says which it would do.
/// M³ learns both titles in the setup assistant, as on Windows.
struct ZoomSwitch {
  let menuId: String
  /// Starts the names of its errors, as in the Windows helper.
  let what: String
}

let micSwitch = ZoomSwitch(menuId: "onMuteAudio:", what: "mic")
let videoSwitch = ZoomSwitch(menuId: "onMuteVideo:", what: "video")
// Zoom now and then ignores a press.
let repressAfterMs = 3000

// Zoom's names M³ knows already, sent with every request.
var knownTitles: [String: String] = [:]
/// Names found out by an action, for M³ to remember.
var learnedTitles: [String: String] = [:]

extension Zoom {
  /// A switch's title, read twice: Zoom rebuilds its menus at times, and what
  /// was the switch can be the item next to it a moment later.
  func title(of control: ZoomSwitch) -> String? {
    var previous: String?
    for _ in 0..<10 {
      let item = menuItem(control.menuId)
      let title = item?.title
      let current = item?.identifier == control.menuId ? title : nil
      if let current, !current.isEmpty, current == previous { return current }
      previous = current
    }
    return nil
  }

  func requireMeeting() throws {
    guard isSharing || meetingWindow != nil else { throw ZoomActionError("meeting-not-found") }
  }

  func requireTitle(of control: ZoomSwitch) throws -> String {
    try requireMeeting()
    guard let title = title(of: control) else {
      try requireAnswer()
      throw ZoomActionError("\(control.what)-button-not-found")
    }
    return title
  }

  /// Zoom's microphone item asks to join audio until it's joined.
  func requireAudio(_ control: ZoomSwitch, _ title: String) throws {
    if control.what == micSwitch.what, audioJoined(title) == false {
      throw ZoomActionError("audio-not-joined")
    }
  }

  /// Whether computer audio is joined, going by the microphone's title: nil
  /// when that isn't one M³ knows.
  func audioJoined(_ title: String?) -> Bool? {
    guard let title else { return nil }
    if title == knownTitles["micOn"] || title == knownTitles["micOff"] { return true }
    return title == knownTitles["joinAudio"] ? false : nil
  }
}

/// Presses a switch until `done`: a second time only if its title is still
/// the same, or a slow first press would be undone.
func press(
  _ zoom: Zoom, _ control: ZoomSwitch, from title: String, until done: () -> Bool
) throws {
  zoom.menuItem(control.menuId)?.press()
  if waitUntil(repressAfterMs, done) { return }
  if zoom.title(of: control) == title { zoom.menuItem(control.menuId)?.press() }
  if waitUntil(waitTimeoutMs - repressAfterMs, done) { return }
  try zoom.requireAnswer()
  throw ZoomActionError("\(control.what)-not-changed")
}

/// Presses a switch and returns the title it then has.
func flip(_ zoom: Zoom, _ control: ZoomSwitch, from title: String) throws -> String {
  var after = title
  try press(zoom, control, from: title) {
    after = zoom.title(of: control) ?? title
    return after != title
  }
  return after
}

func setSwitch(_ control: ZoomSwitch, _ request: [String: Any]) throws -> [String: Any] {
  let on = request["on"] as? Bool ?? false
  let onTitle = request["onTitle"] as? String ?? ""
  let offTitle = request["offTitle"] as? String ?? ""
  guard !onTitle.isEmpty, !offTitle.isEmpty else {
    throw ZoomActionError("\(control.what)-titles-not-captured")
  }
  let zoom = try Zoom.require()
  let current = try zoom.requireTitle(of: control)
  // Neither: Zoom's language was changed, say. Pressing could do the opposite.
  guard current == onTitle || current == offTitle else {
    try zoom.requireAudio(control, current)
    throw ZoomActionError("\(control.what)-title-unrecognized:\(current)")
  }
  if (current == onTitle) == on { return ["changed": false] }
  let wanted = on ? onTitle : offTitle
  try press(zoom, control, from: current) { zoom.title(of: control) == wanted }
  return ["changed": true]
}

/// For the setup assistant: the title before and after a press.
func toggleSwitch(_ control: ZoomSwitch) throws -> [String: Any] {
  let zoom = try Zoom.require()
  let before = try zoom.requireTitle(of: control)
  try zoom.requireAudio(control, before)
  let rowBefore = control.what == micSwitch.what ? ownMicLabel(zoom) : nil
  let after = try flip(zoom, control, from: before)
  if let rowBefore, waitUntil(2000, { ownMicLabel(zoom) ?? rowBefore != rowBefore }) {
    ownMicLabels = [before: rowBefore, after: ownMicLabel(zoom) ?? ""]
  }
  return ["after": after, "before": before]
}

func switchTitle(_ control: ZoomSwitch) throws -> [String: Any] {
  let zoom = try Zoom.require()
  let title = try zoom.requireTitle(of: control)
  try zoom.requireAudio(control, title)
  return ["title": title]
}

// MARK: - Computer audio

let audioButtonId = "audio"
let audioWindowId = "audio_info_ta"

/// Before 7.2, the window to join audio has no identifier: it's the small one
/// whose buttons share a group with a checkbox, to join by itself next time.
func isAudioWindow(_ window: El) -> Bool {
  let parts = window.children
  guard window.identifier.isEmpty, !parts.contains(where: { $0.role == kAXScrollAreaRole }) else {
    return false
  }
  let groups = parts.filter { $0.role == kAXGroupRole }
  guard groups.count == 1 else { return false }
  let roles = groups[0].children.map(\.role)
  return roles.contains(kAXCheckBoxRole) && roles.filter { $0 == kAXButtonRole }.count > 1
}

extension Zoom {
  /// The window that offers to join audio: its first button with a name
  /// joins, the next one tests the sound. Once joined, it has one to leave.
  var joinButton: El? {
    let all = windows
    let window = all.first { $0.identifier == audioWindowId } ?? all.first(where: isAudioWindow)
    let buttons = window?.descendants(maxDepth: 4) {
      $0.role == kAXButtonRole && !$0.name.isEmpty
    }
    return (buttons?.count ?? 0) > 1 ? buttons?.first : nil
  }

  /// The arrow next to the microphone button. Not there while Zoom hides its
  /// toolbar.
  var audioMenuButton: El? {
    guard let buttons = meetingWindow?.children.filter({ $0.role == kAXButtonRole }),
      let audio = buttons.firstIndex(where: { $0.identifier == audioButtonId }),
      buttons.indices.contains(audio + 1), buttons[audio + 1].identifier.isEmpty
    else { return nil }
    return buttons[audio + 1]
  }

  /// "Always Show Meeting Controls": shares its identifier with other items,
  /// but not its shortcut.
  var showControlsItem: El? {
    app.element(kAXMenuBarAttribute)?.descendants(maxDepth: 5) {
      $0.identifier == "onSystemMenuClicked:" && $0.text(kAXMenuItemCmdCharAttribute) == "\\"
    }.first
  }

  /// The audio menu: a table in a window of its own.
  var audioMenu: El? {
    for window in windows where window.identifier.isEmpty {
      let area = window.children.first { $0.role == kAXScrollAreaRole }
      if let table = area?.children.first(where: { $0.role == kAXTableRole }) { return table }
    }
    return nil
  }

  /// Types a key into Zoom alone, whichever app is in front.
  func type(_ key: CGKeyCode, _ modifiers: CGEventFlags = []) {
    for down in [true, false] {
      let event = CGEvent(keyboardEventSource: nil, virtualKey: key, keyDown: down)
      if !modifiers.isEmpty { event?.flags = modifiers }
      event?.postToPid(running.processIdentifier)
      usleep(40_000)
    }
  }
}

/// Runs with Zoom's toolbar shown for as long as it takes, if Zoom hides it.
func withControlsShown<T>(_ zoom: Zoom, _ isShown: () -> Bool, _ run: () throws -> T) rethrows -> T {
  let showControls = isShown() ? nil : zoom.showControlsItem
  showControls?.press()
  defer { if showControls != nil { zoom.showControlsItem?.press() } }
  if showControls != nil { _ = waitUntil(5000, isShown) }
  return try run()
}

func joinAudio() throws -> [String: Any] {
  let zoom = try Zoom.require()
  let title = try zoom.requireTitle(of: micSwitch)
  if zoom.audioJoined(title) == true { return ["changed": false] }
  return try keepingFrontApp { try joinAudio(zoom, from: title) }
}

func joinAudio(_ zoom: Zoom, from title: String) throws -> [String: Any] {
  // Zoom shows its window by itself as a meeting opens, or once asked to
  // join; set to join by itself, it does so without one.
  if zoom.joinButton == nil {
    var after = title
    try press(zoom, micSwitch, from: title) {
      after = zoom.title(of: micSwitch) ?? title
      return after != title || zoom.joinButton != nil
    }
    if after != title {
      // A microphone M³ hasn't learned yet reads as before when pressed again;
      // once joined just now, it never reads "Join audio" again.
      let again = try flip(zoom, micSwitch, from: after)
      if again == title { return ["changed": false] }
      _ = try flip(zoom, micSwitch, from: again)
      learnedTitles["joinAudio"] = title
      return ["changed": true]
    }
  }
  guard let join = zoom.joinButton else { throw ZoomActionError("join-audio-button-not-found") }
  join.press()
  guard waitUntil(waitTimeoutMs, { (zoom.title(of: micSwitch) ?? title) != title }) else {
    try zoom.requireAnswer()
    throw ZoomActionError("audio-not-joined")
  }
  learnedTitles["joinAudio"] = title
  return ["changed": true]
}

/// Chooses "Leave computer audio" in the open audio menu. Its rows take no
/// press, but can be selected, and Return then chooses the one selected.
func chooseLeaveAudio(_ zoom: Zoom) throws {
  var rows: [El] = []
  let nameOf = { (row: El) in
    row.descendants(maxDepth: 3) { !$0.name.isEmpty }.first?.name ?? ""
  }
  // It's the last of its group, before the one with "Audio settings".
  var leave: El?
  _ = waitUntil(3000) {
    rows = zoom.audioMenu?.children.filter { $0.role == kAXRowRole } ?? []
    let names = rows.map(nameOf)
    guard let separator = names.lastIndex(of: ""), separator > 0, separator < names.count - 1,
      !names[separator - 1].isEmpty
    else { return false }
    leave = rows[separator - 1]
    return true
  }
  guard let leave, let menu = zoom.audioMenu else {
    throw ZoomActionError("leave-audio-item-not-found:\(rows.count) rows")
  }
  AXUIElementSetAttributeValue(
    menu.raw, kAXSelectedRowsAttribute as CFString, [leave.raw] as CFArray)
  guard waitUntil(1000, { menu.elements(kAXSelectedRowsAttribute) == [leave] }) else {
    throw ZoomActionError("leave-audio-item-not-selected")
  }
  zoom.type(36)
}

func leaveAudio() throws -> [String: Any] {
  let zoom = try Zoom.require()
  let title = try zoom.requireTitle(of: micSwitch)
  if zoom.audioJoined(title) == false || zoom.joinButton != nil { return ["changed": false] }
  // Whether it's joined can't be told apart from its names: don't guess.
  guard zoom.audioJoined(title) == true else {
    throw ZoomActionError("mic-title-unrecognized:\(title)")
  }
  return try keepingFrontApp {
    try withControlsShown(zoom, { zoom.audioMenuButton != nil }) {
      try leaveAudio(zoom, from: title)
    }
  }
}

/// Through the menu next to the microphone button.
func leaveAudio(_ zoom: Zoom, from title: String) throws -> [String: Any] {
  guard zoom.audioMenuButton != nil else {
    throw ZoomActionError("audio-menu-not-found:no menu arrows")
  }
  if zoom.audioMenu == nil { zoom.audioMenuButton?.press() }
  do { try chooseLeaveAudio(zoom) } catch {
    zoom.type(53)
    throw error
  }
  var after = title
  let left = waitUntil(waitTimeoutMs) {
    after = zoom.title(of: micSwitch) ?? title
    return after != title && zoom.audioJoined(after) != true
  }
  guard left else {
    zoom.type(53)
    throw ZoomActionError("audio-not-left")
  }
  learnedTitles["joinAudio"] = after
  return ["changed": true]
}

// MARK: - Muting everyone

let muteAllMenuId = "onMuteAll:"
let unmuteAllMenuId = "onUnmuteAll:"
let muteAllWindowId = "ZPAlertManager.muteAllAlert"
let allowUnmuteId = "ZMAllowParticipantsUnmuteID"

/// Before 7.3, the window has no identifier, but its checkbox does.
func isMuteAllWindow(_ window: El) -> Bool {
  window.identifier == muteAllWindowId
    || window.children.contains { $0.identifier == allowUnmuteId }
}

/// Only the host's menus have these.
func requireHostItem(_ zoom: Zoom, _ menuId: String, _ missing: String) throws -> El {
  try zoom.requireMeeting()
  guard let item = zoom.menuItem(menuId), item.isEnabled else { throw ZoomActionError(missing) }
  return item
}

func muteAll(allowSelfUnmute: Bool) throws -> [String: Any] {
  let zoom = try Zoom.require()
  let item = try requireHostItem(zoom, muteAllMenuId, "mute-all-button-not-found")
  let findDialog = { zoom.windows.first(where: isMuteAllWindow) }
  if findDialog() == nil { item.press() }
  guard waitUntil(5000, { findDialog() != nil }), let dialog = findDialog() else {
    try zoom.requireAnswer()
    throw ZoomActionError("mute-all-dialog-not-found")
  }
  let buttons = dialog.descendants(maxDepth: 6) { $0.role == kAXButtonRole && !$0.name.isEmpty }
  // Confirms, then cancels.
  guard buttons.count == 2 else { throw ZoomActionError("mute-all-confirm-not-found") }
  let box = dialog.descendants(maxDepth: 6) { $0.identifier == allowUnmuteId }.first
  guard let box else {
    buttons[1].press()
    throw ZoomActionError("allow-unmute-checkbox-not-found")
  }
  if box.isChecked != allowSelfUnmute { box.press() }
  guard waitUntil(2000, { box.isChecked == allowSelfUnmute }) else {
    buttons[1].press()
    throw ZoomActionError("allow-unmute-checkbox-not-changed")
  }
  buttons[0].press()
  guard waitUntil(4000, { findDialog() == nil }) else {
    throw ZoomActionError("mute-all-not-confirmed")
  }
  return ["changed": true]
}

func askAllToUnmute() throws -> [String: Any] {
  let zoom = try Zoom.require()
  let item = try requireHostItem(zoom, unmuteAllMenuId, "ask-to-unmute-item-not-found")
  guard item.press() else { throw ZoomActionError("ask-to-unmute-item-not-pressed") }
  return ["changed": true]
}

// MARK: - Participants list

let participantsMenuId = "onManageParticipants:"
let participantCellId = "ZMHCTableItemType_PANELIST"
let anyCellIdPrefix = "ZMHCTableItemType"

/// Someone in the list. Their buttons are, in order: the camera (if they have
/// one), the microphone, and "Lower hand" while their hand is up.
struct ParticipantRow {
  let index: Int
  /// The host's own row: the first of those in the meeting.
  let isOwn: Bool
  let cellId: String
  let text: String
  let name: String
  let buttons: [El]
  let buttonNames: [String]
  /// What its icons say: on the host's own row, that their hand is up.
  let marks: [String]

  var inMeeting: Bool { cellId == participantCellId }

  /// "Lower hand", or nil with the hand down. The camera and the microphone
  /// are the only other buttons, so a third one can be nothing else.
  var lowerHandIndex: Int? {
    if isOwn { return nil }
    if let known = knownTitles["lowerHand"], let index = buttonNames.firstIndex(of: known) {
      return index
    }
    return buttons.count == 3 ? 2 : nil
  }

  func isHandRaised(_ phrase: String) -> Bool { marks.contains(phrase) || lowerHandIndex != nil }
}

/// The start of a row's text that is the participant's name, without what Zoom
/// adds, such as "(Host, me)": as named by the row's "More options for <name>".
func participantName(_ text: String, _ menuName: String) -> String {
  if menuName.isEmpty || menuName.contains(text) { return text }
  var name = text
  while let open = name.lastIndex(where: { "(（".contains($0) }) {
    name = String(name[..<open]).trimmingCharacters(in: .whitespaces)
    if !name.isEmpty, menuName.contains(name) { return name }
  }
  return text
}

/// Nil for a row Zoom leaves empty, being scrolled out of view.
func readParticipantRow(_ cell: El, _ index: Int, isOwn: Bool) -> ParticipantRow? {
  let parts = cell.descendants(maxDepth: 3) { _ in true }
  var text = ""
  var menuName = ""
  var buttons: [El] = []
  var marks: [String] = []
  for part in parts {
    switch part.role {
    case kAXStaticTextRole: if text.isEmpty { text = part.text(kAXValueAttribute) }
    case kAXMenuButtonRole: menuName = part.name
    case kAXButtonRole: if !part.name.isEmpty { buttons.append(part) }
    default: if !part.name.isEmpty { marks.append(part.name) }
    }
  }
  guard !text.isEmpty else { return nil }
  return ParticipantRow(
    index: index, isOwn: isOwn, cellId: cell.identifier, text: text, name: participantName(text, menuName),
    buttons: buttons, buttonNames: buttons.map(\.name), marks: marks)
}

extension Zoom {
  /// The participants list: in the meeting's window, or in one of its own
  /// while sharing or once popped out.
  var participantsList: El? {
    for window in windows {
      for area in window.children where area.role == kAXScrollAreaRole {
        for outline in area.children where outline.role == kAXOutlineRole {
          let cell = outline.elements(kAXRowsAttribute).first?.children.first
          if cell?.identifier.hasPrefix(anyCellIdPrefix) == true { return outline }
        }
      }
    }
    return nil
  }
}

func openParticipantsList(_ zoom: Zoom) throws -> El {
  try zoom.requireMeeting()
  if let open = zoom.participantsList { return open }
  return try keepingFrontApp {
    var list: El?
    let isOpen = {
      list = zoom.participantsList
      return list != nil
    }
    // As a share starts or stops, the list moves to another window: it's
    // gone for a moment, and pressing would close it.
    if waitUntil(700, isOpen), let list { return list }
    // Pressed again only if it's still not there.
    for _ in 0..<2 {
      guard let item = zoom.menuItem(participantsMenuId), item.press() else {
        throw ZoomActionError("participants-button-not-found")
      }
      if waitUntil(3000, isOpen) { break }
    }
    guard let list else {
      try zoom.requireAnswer()
      throw ZoomActionError("participants-not-found")
    }
    return list
  }
}

/// Reads the list, opening it if needed. A list being opened, or moved to
/// another window, reads as empty at first: never as a meeting without anyone.
func readRows(_ zoom: Zoom, _ read: (El) -> [ParticipantRow]) throws -> [ParticipantRow] {
  let deadline = Date().addingTimeInterval(4)
  while true {
    let rows = read(try openParticipantsList(zoom))
    if !rows.isEmpty { return rows }
    guard Date() < deadline else { throw ZoomActionError("participants-not-found") }
    usleep(100_000)
  }
}

func visibleRows(_ list: El) -> [ParticipantRow] {
  let cells = list.elements(kAXRowsAttribute).map { $0.children.first }
  let own = cells.firstIndex { $0?.identifier == participantCellId }
  return cells.enumerated().compactMap { index, cell in
    cell.flatMap { readParticipantRow($0, index, isOwn: index == own) }
  }
}

func scroll(_ list: El, to position: Double) {
  guard let bar = list.element(kAXParentAttribute)?.element(kAXVerticalScrollBarAttribute) else {
    return
  }
  AXUIElementSetAttributeValue(
    bar.raw, kAXValueAttribute as CFString, NSNumber(value: min(max(position, 0), 1)))
  usleep(200_000)
}

/// Every row, scrolling through the list if it doesn't show them all.
func allRows(_ list: El) -> [ParticipantRow] {
  let count = list.elements(kAXRowsAttribute).count
  let shown = visibleRows(list)
  if shown.count >= count || shown.isEmpty { return shown }
  var rows = Dictionary(shown.map { ($0.index, $0) }) { first, _ in first }
  let pages = min(count / max(shown.count - 1, 1) + 1, 60)
  for page in 0...pages where rows.count < count {
    scroll(list, to: Double(page) / Double(pages))
    for row in visibleRows(list) { rows[row.index] = row }
  }
  // Raised hands come first.
  scroll(list, to: 0)
  return rows.values.sorted { $0.index < $1.index }
}

/// The host's own microphone button in the open list, whose names are those of
/// the other rows' too, unlike the menu's.
func ownMicLabel(_ zoom: Zoom) -> String? {
  guard let list = zoom.participantsList else { return nil }
  return visibleRows(list).first { $0.isOwn }?.buttonNames.last
}

/// Own microphone labels by the menu's title at the time, from the assistant
/// switching it: which one means unmuted is only known once the user said so.
var ownMicLabels: [String: String] = [:]

/// Learns "Mute" from the host's own row, whenever they're unmuted.
func learnMuteLabel(_ zoom: Zoom) {
  guard let micOn = knownTitles["micOn"] else { return }
  var label = ownMicLabels[micOn]
  if zoom.title(of: micSwitch) == micOn { label = ownMicLabel(zoom) ?? label }
  guard let label, !label.isEmpty, label != knownTitles["participantMute"] else { return }
  knownTitles["participantMute"] = label
  learnedTitles["participantMute"] = label
}

func learnLowerHand(_ rows: [ParticipantRow]) {
  guard knownTitles["lowerHand"] == nil else { return }
  for row in rows {
    guard let index = row.lowerHandIndex else { continue }
    knownTitles["lowerHand"] = row.buttonNames[index]
    learnedTitles["lowerHand"] = row.buttonNames[index]
    return
  }
}

func describe(_ row: ParticipantRow) -> [String: Any] {
  [
    "details": ([row.text] + row.marks + row.buttonNames).joined(separator: ", "),
    "name": row.name,
    "section": row.inMeeting ? "meeting" : "waiting",
  ]
}

func participants(peek: Bool) throws -> [String: Any] {
  let zoom = try Zoom.require()
  try zoom.requireMeeting()
  if peek, zoom.participantsList == nil { return [:] }
  let rows = try readRows(zoom, allRows)
  return ["participants": rows.map(describe)]
}

/// Whether the list was read for raised hands since the meeting opened, and
/// whether Zoom was sharing then: a list gone since, with neither started nor
/// stopped, was closed by the user.
struct HandsList {
  var seen = false
  var sharing = false
  var shareChanged = Date.distantPast
  var closed = false
  var goneSince: Date?

  mutating func read(sharing now: Bool) {
    if seen && sharing != now { shareChanged = Date() }
    seen = true
    sharing = now
    closed = false
    goneSince = nil
  }
}

var handsList = HandsList()
/// Longer than the list is away as a share starts or stops.
let handsListClosedSeconds = 3.0
/// The list can still be read where it was as a share starts or stops: gone
/// this soon after, Zoom closed it.
let handsListShareSettleSeconds = 10.0

/// Why raised hands can't be read while the list isn't open, or nil when M³ may
/// open it: the first time in a meeting, and once a share started or stopped,
/// as the list moves to another window then. Zoom's window and its list stay as
/// the user put them.
func handsUnseen(_ zoom: Zoom) -> String? {
  if zoom.participantsList != nil { return nil }
  let sharing = zoom.isSharing
  if !sharing, let window = zoom.meetingWindow, window.isMinimized { return "minimized" }
  if !handsList.closed {
    if !handsList.seen || handsList.sharing != sharing { return nil }
    if Date().timeIntervalSince(handsList.shareChanged) < handsListShareSettleSeconds { return nil }
    let goneSince = handsList.goneSince ?? Date()
    handsList.goneSince = goneSince
    handsList.closed = Date().timeIntervalSince(goneSince) >= handsListClosedSeconds
  }
  return "panel-closed"
}

/// Whose hands are up. Read every second: only what the list shows, back at
/// its top, where Zoom puts raised hands.
func raisedHands(_ phrase: String) throws -> [String: Any] {
  guard !phrase.isEmpty else { throw ZoomActionError("hand-phrase-not-learned") }
  let zoom = try Zoom.require()
  do { try zoom.requireMeeting() } catch {
    handsList = HandsList()
    throw error
  }
  if let reason = handsUnseen(zoom) { return ["handsUnseen": reason] }
  let rows = try readRows(zoom) { list in
    let shown = visibleRows(list)
    if shown.isEmpty || shown.contains(where: \.isOwn) { return shown }
    scroll(list, to: 0)
    return visibleRows(list)
  }
  handsList.read(sharing: zoom.isSharing)
  learnLowerHand(rows)
  if knownTitles["participantMute"] == nil { learnMuteLabel(zoom) }
  var names: [String] = []
  for row in rows where row.inMeeting && row.isHandRaised(phrase) && !names.contains(row.name) {
    names.append(row.name)
  }
  return ["raisedHands": names]
}

/// The only one in the meeting with that name, scrolled into view.
func requireRow(_ list: El, _ name: String) throws -> ParticipantRow {
  guard !name.isEmpty else { throw ZoomActionError("participant-name-missing") }
  let matches = allRows(list).filter { $0.inMeeting && $0.name == name }
  guard let match = matches.first else { throw ZoomActionError("participant-not-found") }
  guard matches.count == 1 else { throw ZoomActionError("participant-name-ambiguous") }
  // Read again: its place in the list may have changed since.
  let find = { visibleRows(list).first { $0.inMeeting && $0.name == name } }
  if let row = find() { return row }
  scroll(list, to: Double(match.index) / Double(max(list.elements(kAXRowsAttribute).count - 1, 1)))
  guard let row = find() else { throw ZoomActionError("participant-not-found") }
  return row
}

/// Someone's microphone button, and whether it says they're unmuted.
func micButton(_ row: ParticipantRow) throws -> (button: El, name: String, unmuted: Bool) {
  var indices = Array(row.buttons.indices)
  if let lowerHand = row.lowerHandIndex { indices.removeAll { $0 == lowerHand } }
  let mute = knownTitles["participantMute"]
  let ask = knownTitles["askToUnmute"]
  if let index = indices.first(where: { row.buttonNames[$0] == mute }) {
    return (row.buttons[index], row.buttonNames[index], true)
  }
  if let index = indices.first(where: { row.buttonNames[$0] == ask }) {
    return (row.buttons[index], row.buttonNames[index], false)
  }
  // Without audio, the only button could be the camera's.
  guard indices.count == 2, ask == nil || mute == nil else {
    throw ZoomActionError(
      "participant-mic-button-not-found:\(row.buttonNames.joined(separator: " | "))")
  }
  // Whether it would mute or unmute can't be told yet.
  guard mute != nil || ask != nil else { throw ZoomActionError("mic-titles-not-captured") }
  let name = row.buttonNames[indices[1]]
  return (row.buttons[indices[1]], name, mute == nil)
}

func setParticipantMic(_ request: [String: Any]) throws -> [String: Any] {
  let name = request["name"] as? String ?? ""
  let on = request["on"] as? Bool ?? false
  let zoom = try Zoom.require()
  let list = try openParticipantsList(zoom)
  let row = try requireRow(list, name)
  learnLowerHand([row])
  // Before every press: Zoom's language may have changed.
  learnMuteLabel(zoom)
  if row.isOwn {
    var result = try setSwitch(
      micSwitch,
      ["offTitle": knownTitles["micOff"] ?? "", "on": on, "onTitle": knownTitles["micOn"] ?? ""])
    result["pressed"] = result["changed"]
    return result
  }
  let mic = try micButton(row)
  var result: [String: Any] = ["buttonTitle": mic.name, "changed": false, "pressed": false]
  if let lowerHand = row.lowerHandIndex { result["lowerHandTitle"] = row.buttonNames[lowerHand] }
  if !mic.unmuted { result["askToUnmuteTitle"] = mic.name }
  if mic.unmuted == on { return result }
  guard mic.button.press() else { throw ZoomActionError("participant-mic-button-not-pressed") }
  result["pressed"] = true
  // Muting changes the row at once; asking someone to unmute only sends them
  // a request, so the row may well stay as it was.
  result["changed"] = waitUntil(3000) {
    guard let latest = visibleRows(list).first(where: { $0.name == name }) else { return false }
    return latest.buttonNames != row.buttonNames
  }
  return result
}

func lowerParticipantHand(_ name: String, _ phrase: String) throws -> [String: Any] {
  guard !phrase.isEmpty else { throw ZoomActionError("hand-phrase-not-learned") }
  let zoom = try Zoom.require()
  let list = try openParticipantsList(zoom)
  let row = try requireRow(list, name)
  guard row.isHandRaised(phrase) else { return ["changed": false] }
  learnLowerHand([row])
  if row.isOwn {
    zoom.type(raiseHandKey, .maskAlternate)
  } else {
    guard let index = row.lowerHandIndex, row.buttons[index].press() else {
      throw ZoomActionError("lower-hand-item-not-found")
    }
  }
  let lowered = waitUntil(4000) {
    guard let latest = visibleRows(list).first(where: { $0.name == name }) else { return false }
    return !latest.isHandRaised(phrase)
  }
  guard lowered else { throw ZoomActionError("hand-not-lowered") }
  var result: [String: Any] = ["changed": true]
  if let index = row.lowerHandIndex { result["lowerHandTitle"] = row.buttonNames[index] }
  return result
}

/// For the live tests.
func inspectParticipant(_ name: String) throws -> [String: Any] {
  let list = try openParticipantsList(try Zoom.require())
  let row = try requireRow(list, name)
  return ["buttons": row.buttonNames, "details": describe(row)["details"] ?? ""]
}

// MARK: - Raising a hand

/// Zoom's shortcut for it is Option+Y.
let raiseHandKey: CGKeyCode = 16
let raisedHandEmoji = "✋"

extension Zoom {
  var reactButton: El? { meetingWindow?.children.first { $0.identifier == "react" } }
  /// The entry of Zoom's reactions that raises or lowers the host's hand: the
  /// one with the emoji that isn't a reaction itself. Those have identifiers
  /// such as ":heart:", which tell their window from the participants list's,
  /// whose count of raised hands has the emoji too.
  var handEntry: El? {
    for window in windows where window.identifier.isEmpty {
      let buttons = window.descendants(maxDepth: 6) { $0.role == kAXButtonRole }
      guard buttons.contains(where: { $0.identifier.hasPrefix(":") }) else { continue }
      return buttons.first { $0.identifier.isEmpty && $0.name.contains(raisedHandEmoji) }
    }
    return nil
  }
}

/// Opens Zoom's reactions, for what `use` does with the hand's entry.
func withHandEntry(_ zoom: Zoom, _ use: (El) -> Void) {
  withControlsShown(zoom, { zoom.reactButton != nil }) {
    zoom.reactButton?.press()
    if waitUntil(3000, { zoom.handEntry != nil }), let entry = zoom.handEntry { use(entry) }
    if zoom.handEntry != nil { zoom.reactButton?.press() }
    if !waitUntil(1000, { zoom.handEntry == nil }) { zoom.type(53) }
  }
}

/// "✋ Lower hand, Option+Y" becomes "Lower hand".
func handEntryLabel(_ name: String) -> String? {
  let label = name.replacingOccurrences(of: raisedHandEmoji, with: "")
    .split(whereSeparator: { ",，、".contains($0) }).first
    .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
  return label?.isEmpty == false ? label : nil
}

func ownRowMarks(_ list: El) -> Set<String> {
  Set(visibleRows(list).first { $0.isOwn }?.marks ?? [])
}

/// Raises and lowers the host's own hand, to see how Zoom marks it. While it's
/// up, Zoom's own entry to lower it reads as other people's rows do.
func learnHandRaised() throws -> [String: Any] {
  let zoom = try Zoom.require()
  return try keepingFrontApp {
    let list = try openParticipantsList(zoom)
    scroll(list, to: 0)
    let ownMarks = { ownRowMarks(list) }
    guard waitUntil(2000, { visibleRows(list).contains(where: \.isOwn) }) else {
      throw ZoomActionError("participants-not-found")
    }
    let before = ownMarks()
    var added: Set<String> = []
    let isRaised = {
      added = ownMarks().subtracting(before)
      return !added.isEmpty
    }
    zoom.type(raiseHandKey, .maskAlternate)
    if !waitUntil(3000, isRaised) {
      // Zoom's shortcuts can be changed or turned off.
      withHandEntry(zoom) { $0.press() }
      guard waitUntil(5000, isRaised) else {
        try zoom.requireAnswer()
        throw ZoomActionError("hand-not-raised")
      }
    }
    let phrase = added.sorted()[0]
    withHandEntry(zoom) { entry in
      if let label = handEntryLabel(entry.name) { learnedTitles["lowerHand"] = label }
      entry.press()
    }
    let isLowered = { !ownMarks().contains(phrase) }
    if !waitUntil(3000, isLowered) {
      zoom.type(raiseHandKey, .maskAlternate)
      guard waitUntil(5000, isLowered) else { throw ZoomActionError("hand-not-lowered") }
    }
    learnMuteLabel(zoom)
    return ["phrase": phrase]
  }
}

// MARK: - Reading

/// Whether everything M³ relies on is there, for the setup assistant and the
/// check before a meeting.
func diagnose() throws -> [String: Any] {
  guard let zoom = Zoom.find() else { return ["meeting": false] }
  try zoom.requireAnswer()
  guard zoom.isSharing || zoom.meetingWindow != nil else { return ["meeting": false] }
  let mic = zoom.title(of: micSwitch)
  let video = zoom.title(of: videoSwitch)
  let list = try? openParticipantsList(zoom)
  return [
    "audioJoined": zoom.audioJoined(mic) ?? (mic != nil),
    // Only the host's and the co-hosts' menus have it.
    "hostControls": zoom.menuItem(muteAllMenuId)?.isEnabled ?? false,
    "meeting": true,
    "participantsPanel": list != nil,
    "toolbar": mic != nil && zoom.menuItem(shareMenuId) != nil,
    "videoButton": video != nil,
    "videoTitle": video ?? NSNull(),
  ]
}

func meetingState() throws -> [String: Any] {
  guard let zoom = Zoom.find() else { return ["found": false, "sharing": false] }
  try zoom.requireAnswer()
  let sharing = zoom.isSharing
  var state: [String: Any] = [
    // Zoom hides the meeting window while sharing.
    "found": sharing || zoom.meetingWindow != nil,
    "sharing": sharing,
  ]
  if let version = zoom.version { state["zoomVersion"] = version }
  if state["found"] as? Bool == true {
    if let video = zoom.title(of: videoSwitch) { state["videoTitle"] = video }
    let mic = zoom.title(of: micSwitch)
    let joined = zoom.audioJoined(mic)
    if let mic, joined != false { state["micTitle"] = mic }
    state["audioJoined"] = joined ?? NSNull()
  }
  return state
}

/// What Zoom shows, for error reports: its version, and the windows and
/// controls that have an identifier.
func snapshot() -> [String: Any] {
  guard let zoom = Zoom.find() else { return ["meeting": false, "sharing": false, "windows": []] }
  // Every question to a Zoom that doesn't answer takes seconds to fail.
  guard (try? zoom.requireAnswer()) != nil else {
    var result: [String: Any] = ["answering": false]
    if let version = zoom.version { result["zoomVersion"] = version }
    return result
  }
  var windows: [String] = []
  var controls: [String: [String]] = [:]
  for window in zoom.windows {
    let label: String
    if !window.identifier.isEmpty {
      label = window.identifier
    } else if shareWindowTitles.contains(window.title) {
      label = window.title
    } else {
      // Its title could be personal: what it's made of tells it apart.
      label = "other: " + Set(window.children.map(\.role)).sorted().joined(separator: ",")
    }
    windows.append(label)
    controls[label] = window.descendants(limit: 800) {
      $0.role == kAXButtonRole && !$0.identifier.isEmpty
    }.map { "\($0.identifier): \($0.name)" }
  }
  var result: [String: Any] = [
    "meeting": zoom.meetingWindow != nil,
    "sharing": zoom.isSharing,
    "windowControls": controls,
    "windows": windows,
  ]
  result["toolbarMenus"] = [shareMenuId, micSwitch.menuId, videoSwitch.menuId].compactMap { id in
    zoom.menuItem(id).map { "\(id) \($0.title), enabled: \($0.isEnabled)" }
  }
  if let version = zoom.version { result["zoomVersion"] = version }
  return result
}

// MARK: - Requests

func handle(_ request: [String: Any]) throws -> [String: Any] {
  let type = request["type"] as? String ?? ""
  if type == "ping" {
    return ["echo": request["echo"] ?? NSNull(), "version": helperVersion]
  }
  // Can be taken away while the helper runs.
  guard AXIsProcessTrusted() else { throw ZoomActionError("macos-permission-missing") }
  let name = request["name"] as? String ?? ""
  let phrase = request["phrase"] as? String ?? ""
  let windowTitle = request["windowTitle"] as? String ?? ""
  // Null where M³ hasn't learned a name yet.
  knownTitles = (request["titles"] as? [String: Any] ?? [:]).compactMapValues { $0 as? String }
  learnedTitles = [:]
  switch type {
  case "ask-all-to-unmute": return try askAllToUnmute()
  case "diagnose": return ["diagnosis": try diagnose()]
  case "inspect-participant": return try inspectParticipant(name)
  case "join-audio": return try joinAudio()
  case "learn-hand-raised": return try learnHandRaised()
  case "leave-audio": return try leaveAudio()
  case "lower-participant-hand": return try lowerParticipantHand(name, phrase)
  case "mute-all": return try muteAll(allowSelfUnmute: request["allowSelfUnmute"] as? Bool ?? false)
  case "meeting": return ["meeting": try meetingState()]
  case "mic-title": return try switchTitle(micSwitch)
  case "participants": return try participants(peek: request["peek"] as? Bool ?? false)
  case "raised-hands": return try raisedHands(phrase)
  case "set-mic": return try setSwitch(micSwitch, request)
  case "set-participant-mic": return try setParticipantMic(request)
  case "set-video": return try setSwitch(videoSwitch, request)
  case "snapshot": return ["snapshot": snapshot()]
  case "start-share": return try startShare(windowTitle)
  case "stop-share": return try stopShare()
  case "test-share-picker": return try testSharePicker(windowTitle)
  case "toggle-mic": return try toggleSwitch(micSwitch)
  case "toggle-video": return try toggleSwitch(videoSwitch)
  case "video-title": return try switchTitle(videoSwitch)
  default: throw ZoomActionError("not-supported-on-macos")
  }
}

func send(_ message: [String: Any]) {
  guard let data = try? JSONSerialization.data(withJSONObject: message) else { return }
  FileHandle.standardOutput.write(data + Data("\n".utf8))
}

@main
struct Main {
  static func main() {
    guard AXIsProcessTrusted() else {
      send(["error": "macos-permission-missing", "ready": false])
      exit(0)
    }
    send(["ready": true, "version": helperVersion])

    // Ends with M³, whose end of the pipe then closes.
    while let line = readLine() {
      guard let data = line.data(using: .utf8),
        let request = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
      else { continue }
      let started = Date()
      var reply: [String: Any]
      do {
        reply = try handle(request)
        reply["ok"] = true
        if !learnedTitles.isEmpty { reply["learned"] = learnedTitles }
      } catch {
        reply = [
          "elapsedMs": Int(Date().timeIntervalSince(started) * 1000),
          "error": (error as? ZoomActionError)?.code ?? "unexpected",
          "ok": false,
        ]
        if AXIsProcessTrusted() { reply["snapshot"] = snapshot() }
      }
      reply["id"] = request["id"] ?? NSNull()
      send(reply)
      settleFrontApp()
    }
  }
}
