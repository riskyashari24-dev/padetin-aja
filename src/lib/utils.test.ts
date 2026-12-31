import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateCompressionStats,
  formatBytes,
  getQualityInfo,
} from "./utils";

test("formatBytes formats bytes across units accurately", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(1024), "1.00 KB");
  assert.equal(formatBytes(1536), "1.50 KB");
  assert.equal(formatBytes(1048576), "1.00 MB");
});

test("getQualityInfo classifies slider values correctly", () => {
  assert.equal(getQualityInfo(0).level, "not-recommended");
  assert.equal(getQualityInfo(20).level, "moderate");
  assert.equal(getQualityInfo(40).level, "moderate");
  assert.equal(getQualityInfo(60).level, "recommended");
  assert.equal(getQualityInfo(80).level, "recommended");
  assert.equal(getQualityInfo(100).level, "not-recommended");
});

test("calculateCompressionStats computes saved bytes and percentages safely", () => {
  assert.deepEqual(calculateCompressionStats(1000, 400), {
    savedBytes: 600,
    deltaPercentage: "-60.00",
    savedPercentage: "60.00",
  });
  assert.deepEqual(calculateCompressionStats(0, 0), {
    savedBytes: 0,
    deltaPercentage: "0.00",
    savedPercentage: "0.00",
  });
});
