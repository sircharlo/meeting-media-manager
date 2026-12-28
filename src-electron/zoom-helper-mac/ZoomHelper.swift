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
  var meetingWindow: El? { windows.first { $0.identifier == mainWindowId } }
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

  /// The window to pick what to share in: the one with tabs and lists that
  /// isn't the meeting's. Its title is in Zoom's language.
  var sharePicker: El? {
    windows.first { window in
      guard window.identifier.isEmpty, !shareWindowTitles.contains(window.title) else {
        return false
      }
      let roles = Set(window.children.map(\.role))
      return roles.contains(kAXTabGroupRole) && roles.contains(kAXScrollAreaRole)
    }
  }
}

// MARK: - Putting back the app that was in front

/// Zoom comes to the front to share or stop sharing: M³ (or whichever app
/// was in front) is put back once done.
func keepingFrontApp<T>(_ run: () throws -> T) rethrows -> T {
  let system = El(raw: AXUIElementCreateSystemWide())
  let front = system.element(kAXFocusedApplicationAttribute)
  defer {
    if let front, system.element(kAXFocusedApplicationAttribute) != front {
      AXUIElementSetAttributeValue(front.raw, kAXFrontmostAttribute as CFString, kCFBooleanTrue)
    }
  }
  return try run()
}

// MARK: - Sharing

let waitTimeoutMs = 10_000

/// The picker's entries: the buttons in its lists.
func pickerEntries(_ picker: El) -> [El] {
  picker.children.filter { $0.role == kAXScrollAreaRole }.flatMap { area in
    area.children.filter { $0.role == kAXListRole }.flatMap { list in
      // Each section (screens, windows, files) is a list in the list, unlike
      // the presenter layouts, whose choices are radio buttons.
      list.children.filter { $0.role == kAXListRole }.flatMap { section in
        section.descendants(maxDepth: 5) { $0.role == kAXButtonRole && $0.title.isEmpty }
      }
    }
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

/// Selects the window to share: nil once done, else what went wrong.
func selectWindow(_ picker: El, _ windowTitle: String) -> String? {
  var entry: El?
  // Zoom fills the list a moment after opening it.
  guard
    waitUntil(5000, {
      entry = pickerEntry(picker, windowTitle)
      return entry != nil
    }), let entry
  else { return "window-to-share-not-found" }
  for _ in 0..<3 {
    if confirmButton(picker, windowTitle) != nil { return nil }
    entry.press()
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
  return ["after": try flip(zoom, control, from: before), "before": before]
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

extension Zoom {
  /// The window that offers to join audio: its first button with a name
  /// joins, the next one tests the sound. Once joined, it has one to leave.
  var joinButton: El? {
    let window = windows.first { $0.identifier == audioWindowId }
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

  func type(_ key: CGKeyCode) {
    for down in [true, false] {
      CGEvent(keyboardEventSource: nil, virtualKey: key, keyDown: down)?
        .postToPid(running.processIdentifier)
      usleep(40_000)
    }
  }
}

func joinAudio() throws -> [String: Any] {
  let zoom = try Zoom.require()
  let title = try zoom.requireTitle(of: micSwitch)
  if zoom.audioJoined(title) == true { return ["changed": false] }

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
    // Shown for as long as it takes, if Zoom hides its toolbar.
    let showControls = zoom.audioMenuButton == nil ? zoom.showControlsItem : nil
    showControls?.press()
    defer { if showControls != nil { zoom.showControlsItem?.press() } }
    guard waitUntil(5000, { zoom.audioMenuButton != nil }) else {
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
}

// MARK: - Participants

let muteAllMenuId = "onMuteAll:"
let unmuteAllMenuId = "onUnmuteAll:"
let muteAllWindowId = "ZPAlertManager.muteAllAlert"
let allowUnmuteId = "ZMAllowParticipantsUnmuteID"

/// Only the host's menus have these.
func requireHostItem(_ zoom: Zoom, _ menuId: String, _ missing: String) throws -> El {
  try zoom.requireMeeting()
  guard let item = zoom.menuItem(menuId), item.isEnabled else { throw ZoomActionError(missing) }
  return item
}

func muteAll(allowSelfUnmute: Bool) throws -> [String: Any] {
  let zoom = try Zoom.require()
  let item = try requireHostItem(zoom, muteAllMenuId, "mute-all-button-not-found")
  let findDialog = { zoom.windows.first { $0.identifier == muteAllWindowId } }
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

// MARK: - Reading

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
  let windowTitle = request["windowTitle"] as? String ?? ""
  // Null where M³ hasn't learned a name yet.
  knownTitles = (request["titles"] as? [String: Any] ?? [:]).compactMapValues { $0 as? String }
  learnedTitles = [:]
  switch type {
  case "ask-all-to-unmute": return try askAllToUnmute()
  case "join-audio": return try joinAudio()
  case "leave-audio": return try leaveAudio()
  case "mute-all": return try muteAll(allowSelfUnmute: request["allowSelfUnmute"] as? Bool ?? false)
  case "meeting": return ["meeting": try meetingState()]
  case "mic-title": return try switchTitle(micSwitch)
  case "set-mic": return try setSwitch(micSwitch, request)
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
    }
  }
}
