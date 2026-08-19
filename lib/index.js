import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "短 ID 生成";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "shortid",
    description: "生成 8-12 位短 ID（字母数字）。",
    parameters: {"length":{"type":"integer","description":"长度，默认 10。"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const A = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"; let s = ""; const n = a.length ?? 10; for (let i = 0; i < n; i++) s += A[Math.floor(Math.random() * A.length)]; return { output: s }; })(args),
  }));
}

export { apply, inject, name };
