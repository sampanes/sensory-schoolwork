import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { ACTIVITIES, itemsForGrade, OUTSIDE_SITES, type OutsideSite } from "../src/activities";
import OutsideSites from "../src/components/OutsideSites";
import HomePage from "../src/pages/HomePage";
import { GRADE_STORAGE_KEY, type Grade } from "../src/utils/gradePreferences";
import { installStorage } from "./memoryStorage";

const SITES: readonly OutsideSite[] = [
  { title: "Shape puzzles", grade: 1, href: "https://example.com/shapes" },
  { title: "Harder puzzles", grade: 2, href: "https://example.com/harder" },
];

function homeAt(grade: Grade): string {
  installStorage({ [GRADE_STORAGE_KEY]: String(grade) });
  return renderToStaticMarkup(createElement(MemoryRouter, null, createElement(HomePage)));
}

test("nothing on the home page is listed twice", () => {
  const titles = [...ACTIVITIES, ...OUTSIDE_SITES].map((item) => item.title.toLowerCase());
  const targets = [...ACTIVITIES.map((item) => item.to), ...OUTSIDE_SITES.map((site) => site.href)];
  assert.equal(new Set(titles).size, titles.length);
  assert.equal(new Set(targets).size, targets.length);
});

test("every outside link is a real https address with a title that fits its tile", () => {
  for (const site of OUTSIDE_SITES) {
    assert.equal(new URL(site.href).protocol, "https:", site.title);
    assert.ok(site.title.trim().length > 0 && site.title.length <= 24, `"${site.title}" must be 1-24 characters`);
  }
});

test("the home page shows exactly the items for the chosen level", () => {
  for (const grade of [0, 1, 2] as const) {
    const html = homeAt(grade);
    for (const activity of ACTIVITIES) {
      assert.equal(html.includes(`href="${activity.to}"`), activity.grade <= grade, `${activity.title} at ${grade}`);
    }
  }
});

test("an outside site stays hidden below its level", () => {
  assert.deepEqual(itemsForGrade(SITES, 0), []);
  assert.deepEqual(itemsForGrade(SITES, 1).map((site) => site.title), ["Shape puzzles"]);
  assert.equal(itemsForGrade(SITES, 2).length, 2);
});

test("outside sites open in a new tab that cannot reach back into this page", () => {
  const html = renderToStaticMarkup(createElement(OutsideSites, { sites: SITES }));
  const links = html.match(/<a [^>]*>/g) ?? [];
  assert.equal(links.length, SITES.length);
  for (const link of links) {
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
});

test("with no outside sites the group is not drawn at all", () => {
  assert.equal(renderToStaticMarkup(createElement(OutsideSites, { sites: [] })), "");
});
