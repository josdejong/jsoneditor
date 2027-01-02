'use strict'

/**
 * Test whether the given platform string (or the current navigator.platform)
 * identifies a Mac platform.
 * @param {string} [platform]
 * @return {boolean}
 */
export function isMac (platform) {
  if (platform === undefined) {
    platform = typeof navigator !== 'undefined' ? navigator.platform : ''
  }
  return /Mac|iPhone|iPad|iPod/.test(platform || '')
}

/**
 * Test whether the shortcut modifier is pressed: Cmd (metaKey) on Mac,
 * Ctrl (ctrlKey) on other platforms. On Mac, Ctrl is also accepted for
 * backwards compatibility.
 * @param {Event} event
 * @return {boolean}
 */
export function isShortcutModifierPressed (event) {
  return isMac() ? Boolean(event.metaKey || event.ctrlKey) : Boolean(event.ctrlKey)
}
