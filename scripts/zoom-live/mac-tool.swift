// What the live Zoom tests and their check on GitHub need of macOS itself:
// the counterpart of fake-media-window.ps1, test/zoom-live/windows.ts and
// scripts/zoom-ci/zoom-act.ps1. Compiled by test/zoom-live/mac.ts and
// scripts/zoom-ci/zoom-act-mac.sh.
//
//   mac-tool window [--title <title>] [--x 40] [--y 40] [--count 1] [--top-most]
//       Stands in for M³'s media window, with a changing colour so that a share
//       is visibly live. With --count, that many decoys, numbered.
//   mac-tool minimize | restore     Zoom's meeting window
//   mac-tool minimized              Whether it's minimized
//   mac-tool participants           Opens or closes Zoom's participants list
//   mac-tool front                  The app in front: its process ID
//   mac-tool cursor                 Where the mouse is
//   mac-tool press <text>...        Presses the first of Zoom's buttons whose
//                                   name starts with one of the texts
//   mac-tool type                   Types $MAC_TOOL_TEXT into Zoom's text field
//   mac-tool controls               Switches Zoom's "Always Show Meeting Controls"
//   mac-tool tree                   What Zoom shows (private: never in a log)

import AppKit
import ApplicationServices

let arguments = Array(CommandLine.arguments.dropFirst())
let command = arguments.first ?? ""
let mediaWindowTitle = "Media Player - M³"  // src/constants/zoom.ts MEDIA_WINDOW_TITLE

func option(_ name: String) -> String? {
  guard let index = arguments.firstIndex(of: name), index + 1 < arguments.count else { return nil }
  return arguments[index + 1]
}

func fail(_ message: String) -> Never {
  FileHandle.standardError.write(Data("mac-tool: \(message)\n".utf8))
  exit(1)
}

func attribute(_ element: AXUIElement, _ name: String) -> CFTypeRef? {
  var value: CFTypeRef?
  return AXUIElementCopyAttributeValue(element, name as CFString, &value) == .success ? value : nil
}

func text(_ element: AXUIElement, _ name: String) -> String {
  (attribute(element, name) as? String) ?? ""
}

func children(_ element: AXUIElement) -> [AXUIElement] {
  (attribute(element, kAXChildrenAttribute) as? [AXUIElement]) ?? []
}

func zoom() -> AXUIElement {
  let apps = NSRunningApplication.runningApplications(withBundleIdentifier: "us.zoom.xos")
  guard let app = apps.first else { fail("Zoom isn't running") }
  let element = AXUIElementCreateApplication(app.processIdentifier)
  AXUIElementSetMessagingTimeout(element, 5)
  return element
}

func windows() -> [AXUIElement] {
  (attribute(zoom(), kAXWindowsAttribute) as? [AXUIElement]) ?? []
}

func find(
  _ element: AXUIElement, depth: Int = 0, where matches: (AXUIElement) -> Bool
) -> AXUIElement? {
  if matches(element) { return element }
  guard depth < 25 else { return nil }
  for child in children(element) {
    if let found = find(child, depth: depth + 1, where: matches) { return found }
  }
  return nil
}

/// Whether one of an element's names starts with one of the texts.
func isNamed(_ element: AXUIElement, _ texts: [String]) -> Bool {
  let names = [kAXTitleAttribute, kAXDescriptionAttribute, kAXIdentifierAttribute].map {
    text(element, $0)
  }
  return names.contains { name in texts.contains { name.hasPrefix($0) } }
}

func press(_ element: AXUIElement?, _ what: String) {
  guard let element else { fail("\(what) not found") }
  AXUIElementPerformAction(element, kAXPressAction as CFString)
}

/// Zoom's meeting window has no identifier before 7.1: as M³'s helper does, it's
/// told by people's pictures, or the button to leave.
func isMeetingWindow(_ window: AXUIElement) -> Bool {
  if text(window, kAXIdentifierAttribute) == "zm.meeting.window.main" { return true }
  return children(window).contains { part in
    text(part, kAXIdentifierAttribute) == "leave"
      || (text(part, kAXRoleAttribute) == kAXTabGroupRole
        && !text(part, kAXDescriptionAttribute).isEmpty)
  }
}

func setMinimized(_ minimized: Bool) {
  let main = windows().first(where: isMeetingWindow)
  guard let main else { fail("no meeting window") }
  AXUIElementSetAttributeValue(
    main, kAXMinimizedAttribute as CFString, minimized ? kCFBooleanTrue : kCFBooleanFalse)
}

func printTree(_ element: AXUIElement, depth: Int = 0) {
  guard depth < 18 else { return }
  let parts = [
    kAXRoleAttribute, kAXTitleAttribute, kAXDescriptionAttribute, kAXIdentifierAttribute,
  ].map { text(element, $0) }
  print(String(repeating: " ", count: depth) + parts.joined(separator: " | "))
  for child in children(element) { printTree(child, depth: depth + 1) }
}

var shownWindows: [NSWindow] = []
func showWindows() {
  let app = NSApplication.shared
  app.setActivationPolicy(.regular)
  let count = Int(option("--count") ?? "1") ?? 1
  let title = option("--title") ?? mediaWindowTitle
  let x = Double(option("--x") ?? "40") ?? 40
  let y = Double(option("--y") ?? "40") ?? 40
  let screenHeight = NSScreen.main?.frame.height ?? 1080
  for index in 0..<count {
    let offset = Double(index) * 20
    let frame = NSRect(
      x: x + offset, y: screenHeight - y - offset - 360, width: 640, height: 360)
    let window = NSWindow(
      contentRect: frame, styleMask: [.titled, .closable], backing: .buffered, defer: false)
    window.title = count == 1 ? title : "\(title) \(index + 1)"
    window.level = arguments.contains("--top-most") ? .floating : .normal
    window.makeKeyAndOrderFront(nil)
    shownWindows.append(window)
  }
  let colors: [NSColor] = [.systemBlue, .systemPurple, .systemGreen, .systemOrange]
  var tick = 0
  Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { _ in
    for window in shownWindows { window.backgroundColor = colors[tick % colors.count] }
    tick += 1
    // Never outlives a test run by much.
    if tick > 1800 { exit(0) }
  }
  app.activate(ignoringOtherApps: true)
  app.run()
}

switch command {
case "window": showWindows()
case "minimize": setMinimized(true)
case "restore": setMinimized(false)
case "minimized":
  let main = windows().first(where: isMeetingWindow)
  guard let main else { fail("no meeting window") }
  print((attribute(main, kAXMinimizedAttribute) as? NSNumber)?.boolValue ?? false)
case "participants":
  guard let bar = attribute(zoom(), kAXMenuBarAttribute) else { fail("no menu bar") }
  let item = find(bar as! AXUIElement) {
    text($0, kAXIdentifierAttribute) == "onManageParticipants:"
  }
  press(item, "the menu item for Zoom's participants")
case "front": print(NSWorkspace.shared.frontmostApplication?.processIdentifier ?? 0)
case "cursor":
  let position = CGEvent(source: nil)?.location ?? .zero
  print("\(Int(position.x)),\(Int(position.y))")
case "press":
  let wanted = arguments.dropFirst()
  let roles = [kAXButtonRole, kAXMenuButtonRole, kAXRadioButtonRole]
  let button = windows().lazy.compactMap { window in
    find(window) { element in
      guard roles.contains(text(element, kAXRoleAttribute)) else { return false }
      return isNamed(element, Array(wanted))
    }
  }.first
  press(button, wanted.joined(separator: " or "))
case "type":
  let value = ProcessInfo.processInfo.environment["MAC_TOOL_TEXT"] ?? ""
  let field = windows().lazy.compactMap { window in
    find(window) { ["AXTextField", "AXSecureTextField"].contains(text($0, kAXRoleAttribute)) }
  }.first
  guard let field else { fail("no text field") }
  AXUIElementSetAttributeValue(field, kAXFocusedAttribute as CFString, kCFBooleanTrue)
  AXUIElementSetAttributeValue(field, kAXValueAttribute as CFString, value as CFString)
case "controls":
  guard let bar = attribute(zoom(), kAXMenuBarAttribute) else { fail("no menu bar") }
  // Told from the other items by its shortcut, in every language.
  let item = find(bar as! AXUIElement) {
    text($0, kAXIdentifierAttribute) == "onSystemMenuClicked:"
      && text($0, kAXMenuItemCmdCharAttribute) == "\\"
  }
  press(item, "the menu item for Zoom's controls")
case "tree": for window in windows() { printTree(window) }
default: fail("unknown command \(command)")
}
