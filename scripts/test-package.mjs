import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { checkNpmPackage } from "../../../packages/widget-build/shared-resources/widget-preset/testNpmPackage.mjs";
import { Widget, WidgetComponent } from "../dist/npm/index.js";
import { WidgetComponent as Preview } from "../dist/npm/ssr.js";

const id = checkNpmPackage({ css: true });
assert.equal(typeof Widget, "function");
assert.equal(typeof WidgetComponent, "function");

const props = { contract: { data: { slides: [{ text: "Delivery" }] }, settings: {} } };
const html = renderToStaticMarkup(createElement(Preview, props));
assert.match(html, /Delivery/);
assert.ok(html.includes(`reactedge-${id}`));

const { exampleContract } = JSON.parse(readFileSync(new URL("../capability.json", import.meta.url), "utf8"));
const example = { contract: exampleContract };
const markup = renderToStaticMarkup(createElement(Preview, example));
assert.equal(renderToStaticMarkup(createElement(WidgetComponent, example)), markup);
assert.ok(markup.includes(exampleContract.data.slides[0].heading));
assert.ok(markup.includes(exampleContract.data.slides[0].text));
