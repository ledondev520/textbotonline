import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import test from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const transformClient = await readFile(
  path.join(repoRoot, "components/tools/ToolTransformClient.tsx"),
  "utf8"
);

function callbackAction(name) {
  const match = transformClient.match(
    new RegExp(`${name}=\\{\\(text\\) => dispatch\\(\\{ type: "([^"]+)"`)
  );
  assert.ok(match, `${name} should dispatch an action`);
  return match[1];
}

test("paste and upload only replace the input text", () => {
  assert.equal(callbackAction("onPasteText"), "SET_INPUT");
  assert.equal(callbackAction("onUploadText"), "SET_INPUT");
});

test("paste and upload do not copy raw text into the output", () => {
  assert.doesNotMatch(
    transformClient,
    /on(?:Paste|Upload)Text=\{\(text\) => dispatch\(\{ type: "SET_BOTH"/
  );
});
