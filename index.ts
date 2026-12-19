// Server entrypoint. The toggle lives in tui.ts; this exists because an
// OpenCode plugin carries both entrypoints.
import { Plugin } from "@opencode/plugin"

export default Plugin.define({
  id: "btw-toggle",
  setup() {},
})
