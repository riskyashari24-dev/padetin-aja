import test from "node:test";
import assert from "node:assert/strict";
import {
  buildUniqueZipNames,
  getPreservedFileName,
  splitFileName,
} from "./filename";

test("splitFileName handles standard, multi-dot, and extensionless names", () => {
  assert.deepEqual(splitFileName("photo.jpg"), { base: "photo", ext: ".jpg" });
  assert.deepEqual(splitFileName("my.banner.v2.webp"), {
    base: "my.banner.v2",
    ext: ".webp",
  });
  assert.deepEqual(splitFileName("README"), { base: "README", ext: "" });
  assert.deepEqual(splitFileName(".hidden"), { base: ".hidden", ext: "" });
});

test("getPreservedFileName preserves exact original filename without adding suffix", () => {
  assert.equal(getPreservedFileName("photo.jpg"), "photo.jpg");
  assert.equal(getPreservedFileName("Hero Banner.PNG"), "Hero Banner.PNG");
  assert.equal(getPreservedFileName("my.file.v2.webp"), "my.file.v2.webp");
  assert.equal(
    getPreservedFileName("C:\\Users\\Risky\\Pictures\\liburan.jpeg"),
    "liburan.jpeg"
  );
  assert.equal(getPreservedFileName("   "), "image");
});

test("buildUniqueZipNames keeps exact names when unique and avoids overwrite on collisions", () => {
  assert.deepEqual(
    buildUniqueZipNames(["a.jpg", "b.png", "c.webp"]),
    ["a.jpg", "b.png", "c.webp"]
  );

  assert.deepEqual(
    buildUniqueZipNames(["photo.jpg", "photo.jpg", "PHOTO.JPG"]),
    ["photo.jpg", "photo (1).jpg", "PHOTO (2).JPG"]
  );
});
