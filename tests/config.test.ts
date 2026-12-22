import assert from "node:assert/strict";
import {test} from "node:test";
import {createElement} from "react";
import {renderToString} from "react-dom/server";
import {WidgetComponent} from "../api/ssr.tsx";
import {readPreviewConfig, readWidgetConfig} from "../src/bootstrap/config/Config.ts";
import {renderHtml} from "../src/bootstrap/ssr/render.tsx";

const contract = {
    data: {slides: [{text: "Free delivery"}]},
    settings: {},
    translations: {"Unique selling points": "Nos avantages"},
};

test("preview and browser share frozen contract defaults without runtime values", () => {
    const preview = readPreviewConfig(contract);
    const browser = readWidgetConfig(contract);
    assert.ok(Object.isFrozen(preview) && Object.isFrozen(browser));
    assert.deepEqual(preview, {...contract, settings: {timer: 5000, theme: "light"}});
    assert.deepEqual(browser, preview);
});

test("preview and browser reject invalid slide and timer settings", () => {
    for (const invalid of [{...contract, data: {slides: []}}, {...contract, settings: {timer: 999}}]) {
        assert.throws(() => readPreviewConfig(invalid));
        assert.throws(() => readWidgetConfig(invalid));
    }
});

test("SSR and npm preview render translated controls and slide text from the contract alone", () => {
    const html = renderHtml(contract);
    assert.equal(html, renderToString(createElement(WidgetComponent, {contract})));
    assert.match(html, /class="reactedge-usp /);
    assert.match(html, /aria-label="Nos avantages"/);
    assert.match(html, /Free delivery/);
});
