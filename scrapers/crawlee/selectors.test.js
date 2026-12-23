import assert from "node:assert/strict";
import test from "node:test";
import { load } from "cheerio";

test("Crawlee's Cheerio can select and read nested HTML", () => {
  const $ = load("<main><p>First</p><p class='item'>Hello <b>world</b></p></main>");
  assert.equal($("main > p.item").text(), "Hello world");
  assert.equal($("p:first").text(), "First");
});
