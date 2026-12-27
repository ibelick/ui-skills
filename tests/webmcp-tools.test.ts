import { afterEach, describe, test } from "node:test";
import assert from "node:assert/strict";

import { registerWebMcpTools } from "../src/lib/webmcp-tools.ts";

type Tool = { name: string };

// Chrome's document.modelContext: a taken name throws, a tool is removed by aborting the
// signal it was registered with, and there is no unregisterTool.
function chromeModelContext() {
  const tools = new Map<string, Tool>();
  return {
    tools,
    registerTool(tool: Tool, options?: { signal?: AbortSignal }) {
      if (tools.has(tool.name)) throw new Error(`Duplicate tool name: ${tool.name}`);
      tools.set(tool.name, tool);
      options?.signal?.addEventListener("abort", () => tools.delete(tool.name), { once: true });
    },
  };
}

function setGlobal(name: "document" | "navigator", value: unknown) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
}

const original = {
  document: Object.getOwnPropertyDescriptor(globalThis, "document"),
  navigator: Object.getOwnPropertyDescriptor(globalThis, "navigator"),
};

afterEach(() => {
  for (const name of ["document", "navigator"] as const) {
    const descriptor = original[name];
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete (globalThis as Record<string, unknown>)[name];
  }
});

describe("registerWebMcpTools in Chrome", () => {
  test("registers the tools on document.modelContext", () => {
    const modelContext = chromeModelContext();
    setGlobal("document", { modelContext });
    setGlobal("navigator", {});

    registerWebMcpTools(new AbortController().signal);

    assert.ok(modelContext.tools.size > 0);
  });

  test("removes the tools when the signal aborts, so they can be registered again", () => {
    const modelContext = chromeModelContext();
    setGlobal("document", { modelContext });
    setGlobal("navigator", {});
    const first = new AbortController();
    registerWebMcpTools(first.signal);
    const count = modelContext.tools.size;
    assert.ok(count > 0);

    first.abort();
    assert.equal(modelContext.tools.size, 0);

    assert.doesNotThrow(() => registerWebMcpTools(new AbortController().signal));
    assert.equal(modelContext.tools.size, count);
  });
});
