// TUI entrypoint: a keybind (alt+b by default) toggles a leading "/btw " on the
// current prompt, so the draft is sent as a side question instead of a normal
// message. Edits go through the focused editor rather than replacing the text,
// which keeps pasted-block placeholders and @-mentions attached to their text.
import { Plugin } from "@opencode/plugin/tui"

const PREFIX = "/btw "
const EXISTING = /^\/btw(?=\s|$)[ \t]*/
const DEFAULT_KEYBIND = "alt+b"

export default Plugin.define({
  id: "btw-toggle",
  setup(context) {
    const keybind = typeof context.options.keybind === "string" ? context.options.keybind : DEFAULT_KEYBIND
    context.keymap.layer(() => ({
      mode: "global",
      priority: 50,
      commands: [
        {
          id: "btw.toggle",
          title: "Toggle /btw on prompt",
          description: "Add or remove a leading /btw so the prompt is asked as a side question.",
          group: "Prompt",
          bind: keybind,
          palette: true,
          run: () => {
            const editor = context.renderer.currentFocusedEditor
            if (!editor) return false
            const cursor = editor.cursorOffset
            const match = EXISTING.exec(editor.plainText)
            if (match) {
              const length = match[0].length
              editor.setSelection(0, length)
              editor.deleteSelection()
              editor.cursorOffset = Math.max(0, cursor - length)
              return
            }
            editor.cursorOffset = 0
            editor.insertText(PREFIX)
            editor.cursorOffset = cursor + PREFIX.length
          },
        },
      ],
    }))
  },
})
