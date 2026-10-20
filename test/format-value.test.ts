import { test } from "node:test";
import assert from "node:assert/strict";
import { formatValue } from "../src/sankey-svg.ts";

test("formatValue: kWh values under 1000 are shown as-is, with precision scaling by size", () => {
  assert.equal(formatValue(5.678, "kWh"), "5.68 kWh");
  assert.equal(formatValue(53.1, "kWh"), "53.1 kWh");
  assert.equal(formatValue(999, "kWh"), "999 kWh");
});

test("formatValue: steps up to MWh at the 1000 threshold", () => {
  // Regression test: a Month/Year Solar or Grid total can easily exceed
  // 1000 kWh, which used to render as an awkward 4-5 digit kWh number.
  assert.equal(formatValue(1000, "kWh"), "1.00 MWh");
  assert.equal(formatValue(1234, "kWh"), "1.23 MWh");
  assert.equal(formatValue(12345, "kWh"), "12.3 MWh");
  assert.equal(formatValue(123456, "kWh"), "123 MWh");
});

test("formatValue: a non-kilo unit is left alone even above the threshold", () => {
  assert.equal(formatValue(2500, "%"), "2500 %");
});
