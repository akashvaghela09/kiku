/**
 * The dictation key, mirrored for the preset button in Settings.
 *
 * The definition that matters lives in Rust, in `src-tauri/src/hotkeys/defaults.rs`,
 * which is what a fresh install is bound to. This file exists because the preset is
 * offered *before* any binding is applied - it is what the button would set - and a
 * round trip to draw one button is not worth the machinery.
 *
 * Keep the two in step. If they drift, Rust wins: it is what the application runs.
 */

/** Whether this is a Mac, which is the only thing the default varies on. */
function isMacPlatform(): boolean {
  return navigator.platform.toUpperCase().includes('MAC');
}

/**
 * The key Kiku ships bound to.
 *
 * A bare right-hand modifier, watched rather than registered, carrying both modes:
 * hold it to talk, tap it twice to keep listening. Mac keyboards have no right Control
 * key, so macOS gets Right Command - not Right Option, whose double-tap is the Claude
 * desktop app's own global shortcut. See `src-tauri/src/hotkeys/defaults.rs`.
 */
export function defaultHold(): string {
  return isMacPlatform() ? 'RightSuper' : 'RightControl';
}

/** How that key is written for the person using it. */
export function defaultHoldLabel(): string {
  return isMacPlatform() ? 'Right ⌘' : 'Right Ctrl';
}

/**
 * What is worth saying about the key a binding names, or `null`.
 *
 * macOS watches right Command and right Control as one key, because no single keyboard
 * has both: Apple's built-in boards have no right Control, and plenty of PC boards
 * have no right Command - the right Windows key that compact and tenkeyless layouts
 * leave off. Either binding therefore covers both keyboards, which is worth saying
 * plainly, because the field shows one key and answers to two.
 *
 * Kept in step with `SingleKey::equivalents` in `src-tauri/src/hotkeys/watcher.rs`,
 * which is where the behaviour actually lives.
 */
export function keyNoteHere(spec: string): string | null {
  if (isMacPlatform() && (spec === 'RightSuper' || spec === 'RightControl')) {
    return 'Right ⌘ and Right ⌃ both work, so this covers the built-in keyboard and an external one.';
  }

  return null;
}
