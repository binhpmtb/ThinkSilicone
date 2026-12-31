import test from "node:test";
import assert from "node:assert/strict";
import {
  SHOWCASE_ITEMS,
  filterShowcaseItems,
  validateVlsiInputFile,
} from "../lib/thinkpad/catalog";
import { DESIGN_TOKENS } from "../lib/thinkpad/tokens";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const la = relativeLuminance(hexA);
  const lb = relativeLuminance(hexB);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

test("design tokens match required ThinkPad Neo-Brutalism palette and WCAG AA contrast", () => {
  const dark = DESIGN_TOKENS.colors.dark;
  assert.equal(dark.background, "#161616");
  assert.equal(dark.surface, "#222222");
  assert.equal(dark.surfaceHover, "#2B2B2B");
  assert.equal(dark.textPrimary, "#E6E2DA");
  assert.equal(dark.textSecondary, "#AAA7A0");
  assert.equal(dark.accent, "#E2231A");
  assert.equal(dark.onAccent, "#FFFFFF");

  assert.ok(contrastRatio(dark.textPrimary, dark.background) >= 4.5);
  assert.ok(contrastRatio(dark.textPrimary, dark.surface) >= 4.5);
  assert.ok(contrastRatio(dark.textSecondary, dark.background) >= 4.5);
  assert.ok(contrastRatio(dark.textSecondary, dark.surface) >= 4.5);
  assert.ok(contrastRatio(dark.onAccent, dark.accent) >= 4.5);

  const light = DESIGN_TOKENS.colors.light;
  assert.equal(light.background, "#EAE6DD");
  assert.equal(light.surface, "#F7F5F0");
  assert.equal(light.textPrimary, "#161616");
  assert.equal(light.textSecondary, "#4E4C47");

  assert.ok(contrastRatio(light.textPrimary, light.background) >= 4.5);
  assert.ok(contrastRatio(light.textPrimary, light.surface) >= 4.5);
  assert.ok(contrastRatio(light.textSecondary, light.background) >= 4.5);
  assert.ok(contrastRatio(light.textSecondary, light.surface) >= 4.5);
});

test("filterShowcaseItems filters VLSI modules, labs, and search queries cleanly", () => {
  const all = filterShowcaseItems(SHOWCASE_ITEMS, { kind: "all", query: "" });
  assert.equal(all.length, SHOWCASE_ITEMS.length);

  const onlyLabs = filterShowcaseItems(SHOWCASE_ITEMS, {
    kind: "lab",
    query: "",
  });
  assert.equal(onlyLabs.length, 3);
  assert.ok(onlyLabs.every((i) => i.kind === "lab"));

  const floorplan = filterShowcaseItems(SHOWCASE_ITEMS, {
    kind: "all",
    query: "Floorplan",
  });
  assert.ok(floorplan.some((i) => i.id === "floorplan-lab"));

  const empty = filterShowcaseItems(SHOWCASE_ITEMS, {
    kind: "all",
    query: "nonexistent-vlsi-999",
  });
  assert.equal(empty.length, 0);
});

test("validateVlsiInputFile validates .sv, .json, .png, empty, and unsupported files", () => {
  const sv = validateVlsiInputFile({
    name: "counter.sv",
    size: 1200,
    type: "text/plain",
  });
  assert.equal(sv.ok, true);
  assert.equal(sv.kind, "verilog");

  const img = validateVlsiInputFile({
    name: "thinkpad-34.png",
    size: 512_000,
    type: "image/png",
  });
  assert.equal(img.ok, true);
  assert.equal(img.kind, "image");

  const json = validateVlsiInputFile({
    name: "netlist.json",
    size: 2048,
    type: "application/json",
  });
  assert.equal(json.ok, true);
  assert.equal(json.kind, "config");

  assert.equal(
    validateVlsiInputFile({ name: "empty.sv", size: 0, type: "" }).ok,
    false,
  );
  assert.equal(
    validateVlsiInputFile({ name: "bad.exe", size: 500, type: "" }).ok,
    false,
  );
  assert.equal(
    validateVlsiInputFile({ name: "huge.png", size: 12 * 1024 * 1024, type: "image/png" }).ok,
    false,
  );
});
