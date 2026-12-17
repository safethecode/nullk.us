import assert from "node:assert/strict";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "./page.tsx";

globalThis.React = React;

test("home presents the relocation notice in Korean and English", () => {
  const html = renderToStaticMarkup(Home());

  assert.ok(html.includes(">이 사이트는 이전되었습니다.</h1>"));
  assert.ok(html.includes('<p lang="en">This site has moved.</p>'));
});

test("home links the contact email address", () => {
  const html = renderToStaticMarkup(Home());

  assert.ok(html.includes('href="mailto:ths@wlals.im">ths@wlals.im</a>'));
});
