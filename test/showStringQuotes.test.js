import assert from 'assert'
import './setup'
import JSONEditor from '../src/js/JSONEditor'

describe('showStringQuotes', () => {
  let container
  let editor

  function createEditor (json, options) {
    container = document.createElement('div')
    document.body.appendChild(container)
    editor = new JSONEditor(container, {
      mainMenuBar: false,
      navigationBar: false,
      ...options
    }, json)
  }

  function quotedValues () {
    return Array.from(container.querySelectorAll('.jsoneditor-quoted'),
      element => element.textContent)
  }

  afterEach(() => {
    editor.destroy()
    container.remove()
  })

  it('leaves strings unquoted by default', () => {
    createEditor({ id: '01234', blank: '' })
    assert.deepStrictEqual(quotedValues(), [])
  })

  for (const mode of ['tree', 'view', 'form']) {
    it('only decorates string values in ' + mode + ' mode', () => {
      const json = {
        id: '01234',
        amount: 1234,
        enabled: true,
        empty: '',
        missing: null,
        url: 'https://example.org',
        nested: ['true', 'null', 'a"b']
      }
      createEditor(json, { mode, showStringQuotes: true })
      editor.expandAll()

      assert.deepStrictEqual(quotedValues(), [
        '01234', '', 'https://example.org', 'true', 'null', 'a\\"b'
      ])
      assert.deepStrictEqual(editor.get(), json)
    })
  }

  it('updates the decoration when a value changes type', () => {
    createEditor({ id: 42 }, { showStringQuotes: true })
    assert.deepStrictEqual(quotedValues(), [])
    editor.update({ id: '42' })
    assert.deepStrictEqual(quotedValues(), ['42'])
    editor.update({ id: 42 })
    assert.deepStrictEqual(quotedValues(), [])
  })
})
