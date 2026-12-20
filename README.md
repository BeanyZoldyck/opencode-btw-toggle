# opencode-btw-toggle

An OpenCode TUI plugin that adds one key, **Alt+B** by default, to toggle `/btw` at the start of the prompt you're writing.

You start typing a message, realize it's a side question, press Alt+B, and press Enter. The prompt goes to OpenCode's built-in `/btw`, which answers from the session's context without adding anything to the conversation. Press Alt+B again to remove the prefix.

```text
what does the retry wrapper do?      →  Alt+B  →  /btw what does the retry wrapper do?
```

- Your cursor stays where it was. Text, pasted blocks, and `@file` mentions are left alone.
- Removing the prefix strips only `/btw` and the spaces after it.
- The command also appears in the command palette (`Ctrl+P`) as **Toggle /btw on prompt**.

This plugin doesn't replace `/btw`. It only edits your prompt, so it works with the built-in `/btw` and with any plugin that registers its own `/btw` command.

## Requirements

- OpenCode V2 terminal UI. Tested on 2.5.1.
- `/btw` needs an open session. On the home screen it does nothing.

## Install

Clone the repo somewhere stable:

```sh
git clone https://github.com/BeanyZoldyck/opencode-btw-toggle ~/.config/opencode/local-plugins/opencode-btw-toggle
```

Add it to the `plugins` array in `~/.config/opencode/cli.json`, keeping your other entries:

```json
{
  "$schema": "https://opencode.ai/v2/cli.json",
  "plugins": ["./local-plugins/opencode-btw-toggle"]
}
```

OpenCode reloads `cli.json` when you save it. If the key doesn't work right away, run `/reload`.

## Alt+B conflict

OpenCode binds Alt+B to `input.word.backward` (move one word left in the prompt) by default. Pick one of these:

**Keep Alt+B for this plugin** and move word-left to the other default keys:

```json
{
  "keybinds": {
    "input.word.backward": "alt+left,ctrl+left"
  }
}
```

**Or choose a different key** with the `keybind` option. It accepts the same syntax as `cli.json` keybinds, including `<leader>` and comma-separated alternatives:

```json
{
  "plugins": [
    {
      "package": "./local-plugins/opencode-btw-toggle",
      "options": { "keybind": "<leader>b,alt+k" }
    }
  ]
}
```

## How it works

The plugin registers a global keymap command, `btw.toggle`, which edits the focused prompt editor in place. It inserts or deletes the prefix at the start instead of replacing the whole text, so OpenCode keeps track of paste placeholders and mentions. When you submit, OpenCode treats the prompt as a `/btw` slash command, just as if you had typed it.

It's also a TUI workaround for [anomalyco/opencode#56065](https://github.com/anomalyco/opencode/issues/56065). That bug report says the built-in side-question shortcut shows a placeholder without putting the prompt into `/btw` mode.

## License

[MITNC-1.0](LICENSE)
