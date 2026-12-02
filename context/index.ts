import { Plugin } from "@opencode/plugin"

export default Plugin.define({
  id: "working-context",
  async setup(ctx) {
    await ctx.model.transform((editor) => {
      for (const model of editor.list()) {
        if (model.type !== "chat") continue
        const window = model.limit.input || model.limit.context
        if (window > 0 && window <= 200_000) continue
        editor.update(model.providerID, model.id, (draft) => {
          draft.limit.input = 200_000
        })
      }
    })
    await ctx.session.hook("compaction", (event) => {
      event.system.push({
        type: "text",
        text: "Write a working handoff: preserve owner intent, decisions and reasons, current scope and permissions, pending work, verified versus unverified checks, important paths and the next concrete action. Reference the existing project checkpoint if present. Exclude secrets.",
      })
    })
  },
})
