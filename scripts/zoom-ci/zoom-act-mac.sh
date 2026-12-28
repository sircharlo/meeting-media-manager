#!/bin/bash
# Works Zoom for the check of the Zoom Meeting Manager on macOS
# (.github/workflows/zoom-compat-macos.yml): starts it, joins the test meeting
# as a guest, claims host with the host key, and ends the meeting. The
# counterpart of zoom-act.ps1. Prints only what it's doing, never what Zoom
# shows.
#
# Usage: scripts/zoom-ci/zoom-act-mac.sh start|join|claim|leave
# Environment: ZOOM_TEST_MEETING_ID, ZOOM_TEST_PASSCODE, ZOOM_TEST_HOST_KEY.

set -uo pipefail
cd "$(dirname "$0")/../.." || exit 1

TOOL=build/zoom-live/mac-tool
HELPER=build/zoom-helper-mac/zoom-helper

say() { echo "[$(date +%T)] $*"; }
tool() { "$TOOL" "$@" 2> /dev/null; }
# One request to M³'s Zoom helper; prints its reply.
ask() {
  local request=$1
  "$HELPER" <<< "$request" 2> /dev/null | tail -n 1
}

wait_for() { # <seconds> <what> <command...>
  local end=$((SECONDS + $1)) what=$2
  shift 2
  until "$@"; do
    if [[ "$SECONDS" -ge "$end" ]]; then
      say "Gave up waiting for: $what"
      return 1
    fi
    sleep 2
  done
  say "Done: $what"
}

in_meeting() {
  tool press Join || true
  [[ "$(ask '{"id":1,"type":"meeting"}' | jq -r '.meeting.found')" == true ]]
}

is_host() {
  if [[ "$(ask '{"id":1,"type":"diagnose"}' | jq -r '.diagnosis.hostControls')" == true ]]; then
    return 0
  fi
  # At the bottom of the participants list, which diagnose opens. Someone an
  # earlier run left behind can hold host for a few minutes.
  if tool press 'Claim host'; then
    sleep 3
    MAC_TOOL_TEXT="$ZOOM_TEST_HOST_KEY" tool type
    sleep 1
    tool press Claim
    sleep 3
  fi
  [[ "$(ask '{"id":1,"type":"diagnose"}' | jq -r '.diagnosis.hostControls')" == true ]]
}

case "${1:-}" in
  start)
    say 'Starting Zoom'
    open -a zoom.us
    wait_for 60 'Zoom to run' pgrep -xq zoom.us && sleep 10
    # What's new, on a first start.
    tool press Done || true
    ;;
  join)
    say 'Joining the test meeting'
    id=$(tr -cd '0-9' <<< "$ZOOM_TEST_MEETING_ID")
    open "zoommtg://zoom.us/join?action=join&confno=$id&pwd=$ZOOM_TEST_PASSCODE&uname=M3%20CI%20Host"
    wait_for 120 'the meeting to open' in_meeting && sleep 10
    ;;
  claim)
    say 'Claiming host'
    wait_for 300 'host controls' is_host
    ;;
  leave)
    say 'Ending the meeting'
    # Zoom may have hidden its toolbar.
    tool press leave || { tool controls && sleep 3 && tool press leave; }
    sleep 2
    tool press 'End meeting for all' 'End Meeting for All' || say 'No button to end the meeting'
    sleep 4
    pkill -x zoom.us
    ;;
  *)
    echo "Usage: $0 start|join|claim|leave" >&2
    exit 2
    ;;
esac
