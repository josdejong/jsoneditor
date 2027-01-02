import assert from 'assert'
import './setup'
import { isMac, isShortcutModifierPressed } from '../src/js/platform'
import { translate } from '../src/js/i18n'

function withPlatform (platform, fn) {
  const descriptor = Object.getOwnPropertyDescriptor(navigator, 'platform')
  Object.defineProperty(navigator, 'platform', { value: platform, configurable: true })
  try {
    fn()
  } finally {
    if (descriptor) {
      Object.defineProperty(navigator, 'platform', descriptor)
    } else {
      delete navigator.platform
    }
  }
}

describe('platform shortcut helpers', () => {
  it('detects Mac platforms', () => {
    assert.strictEqual(isMac('MacIntel'), true)
    assert.strictEqual(isMac('iPhone'), true)
    assert.strictEqual(isMac('Win32'), false)
    assert.strictEqual(isMac('Linux x86_64'), false)
  })

  it('shows Cmd in shortcut titles on Mac and Ctrl elsewhere', () => {
    withPlatform('MacIntel', () => {
      assert.strictEqual(translate('undo'), 'Undo last action (Cmd+Z)')
      assert.strictEqual(
        translate('expandTitle'),
        'Click to expand/collapse this field (Cmd+E). \nCmd+Click to expand/collapse including all childs.'
      )
      assert.strictEqual(translate('openUrl'), 'Cmd+Click or Cmd+Enter to open url in new window')
      assert.strictEqual(
        translate('undo', undefined, 'de'),
        'Letzte Aktion rückgängig machen (Cmd+Z)'
      )
      assert.strictEqual(
        translate('showMoreStatus', { visibleChilds: 'Ctrl', totalChilds: 2 }),
        'displaying Ctrl of 2 items.'
      )
    })

    withPlatform('Linux x86_64', () => {
      assert.strictEqual(translate('undo'), 'Undo last action (Ctrl+Z)')
      assert.strictEqual(
        translate('undo', undefined, 'de'),
        'Letzte Aktion rückgängig machen (Strg+Z)'
      )
    })
  })

  it('recognizes Cmd on Mac and Ctrl elsewhere', () => {
    withPlatform('MacIntel', () => {
      assert.strictEqual(isShortcutModifierPressed({ metaKey: true, ctrlKey: false }), true)
      assert.strictEqual(isShortcutModifierPressed({ metaKey: false, ctrlKey: true }), true)
      assert.strictEqual(isShortcutModifierPressed({ metaKey: false, ctrlKey: false }), false)
    })

    withPlatform('Win32', () => {
      assert.strictEqual(isShortcutModifierPressed({ metaKey: true, ctrlKey: false }), false)
      assert.strictEqual(isShortcutModifierPressed({ metaKey: false, ctrlKey: true }), true)
    })
  })
})
