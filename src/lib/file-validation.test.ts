import test from "node:test";
import assert from "node:assert/strict";
import {
  extractDroppedFiles,
  inferMimeType,
  isFileDrag,
  partitionFiles,
  validateFileType,
} from "./file-validation";

test("validateFileType accepts supported MIME types and Windows 11 empty-MIME extension fallback", () => {
  assert.equal(validateFileType({ name: "a.jpg", type: "image/jpeg" }), true);
  assert.equal(validateFileType({ name: "b.jpeg", type: "image/jpg" }), true);
  assert.equal(validateFileType({ name: "c.png", type: "image/png" }), true);
  assert.equal(validateFileType({ name: "d.webp", type: "image/webp" }), true);
  // Windows 11 Explorer / OneDrive empty MIME type case
  assert.equal(validateFileType({ name: "scan.JPG", type: "" }), true);
  assert.equal(validateFileType({ name: "shot.png", type: "" }), true);
  assert.equal(validateFileType({ name: "hero.webp", type: "" }), true);
  // Unsupported files
  assert.equal(validateFileType({ name: "doc.pdf", type: "application/pdf" }), false);
  assert.equal(validateFileType({ name: "notes.txt", type: "text/plain" }), false);
  assert.equal(validateFileType({ name: "anim.gif", type: "image/gif" }), false);
  assert.equal(validateFileType({ name: "vector.svg", type: "image/svg+xml" }), false);
});

test("partitionFiles separates valid images from invalid files", () => {
  const input = [
    { name: "photo.jpg", type: "image/jpeg" },
    { name: "win11-drag.png", type: "" },
    { name: "notes.txt", type: "text/plain" },
  ];
  const { validFiles, invalidFiles } = partitionFiles(input);
  assert.equal(validFiles.length, 2);
  assert.equal(invalidFiles.length, 1);
  assert.equal(invalidFiles[0].name, "notes.txt");
});

test("isFileDrag detects Files across browser type representations", () => {
  assert.equal(isFileDrag({ types: ["Files"] }), true);
  assert.equal(isFileDrag({ types: ["application/x-moz-file"] }), true);
  assert.equal(isFileDrag({ items: [{ kind: "file" }] }), true);
  assert.equal(isFileDrag({ types: ["text/plain"] }), false);
  assert.equal(isFileDrag(null), false);
});

test("extractDroppedFiles uses dataTransfer.files and falls back to dataTransfer.items", () => {
  const fileA = new File(["aaa"], "a.jpg", { type: "image/jpeg" });
  const fileB = new File(["bbb"], "b.png", { type: "" });

  assert.deepEqual(extractDroppedFiles({ files: [fileA] }), [fileA]);
  assert.deepEqual(
    extractDroppedFiles({
      files: [],
      items: [
        { kind: "string", getAsFile: () => null },
        { kind: "file", getAsFile: () => fileB },
      ],
    }),
    [fileB]
  );
  assert.deepEqual(extractDroppedFiles(null), []);
});

test("inferMimeType normalizes image/jpg and infers empty MIME types", () => {
  assert.equal(inferMimeType({ name: "a.jpg", type: "image/jpg" }), "image/jpeg");
  assert.equal(inferMimeType({ name: "a.PNG", type: "" }), "image/png");
  assert.equal(inferMimeType({ name: "a.webp", type: "" }), "image/webp");
  assert.equal(inferMimeType({ name: "a.jpeg", type: "" }), "image/jpeg");
});
