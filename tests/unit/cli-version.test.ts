import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

import { CLI_VERSION } from "../../src/cli/version.js";

describe("CLI version", () => {
  it("matches package.json", async () => {
    const packageJson = JSON.parse(await readFile("package.json", "utf8")) as { version: string };

    expect(CLI_VERSION).toBe(packageJson.version);
  });
});
