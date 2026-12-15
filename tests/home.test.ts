import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { ACTIVITIES, SITE_SECTIONS } from "../src/activities";
import HomePage from "../src/pages/HomePage";
import { GRADE_STORAGE_KEY, GRADES, type Grade } from "../src/utils/gradePreferences";
import { installStorage } from "./memoryStorage";

const SITES = SITE_SECTIONS.flatMap((section) => section.sites);

function homeAt(grade: Grade): string {
  installStorage({ [GRADE_STORAGE_KEY]: String(grade) });
  return renderToStaticMarkup(createElement(MemoryRouter, null, createElement(HomePage)));
}

function assertNoRepeats(values: readonly string[]) {
  assert.deepEqual(values.filter((value, index) => values.indexOf(value) !== index), []);
}

test("nothing on the home page is listed twice", () => {
  assertNoRepeats([...ACTIVITIES, ...SITE_SECTIONS, ...SITES].map((item) => item.title.toLowerCase()));
  assertNoRepeats([...ACTIVITIES.map((activity) => activity.to), ...SITES.map((site) => site.href)]);
});

test("every section has sites, and every site is a real https address with a title that fits its tile", () => {
  for (const section of SITE_SECTIONS) {
    assert.ok(section.sites.length > 0, `"${section.title}" has no sites`);
  }
  for (const site of SITES) {
    assert.equal(new URL(site.href).protocol, "https:", site.title);
    assert.ok(site.title.trim().length > 0 && site.title.length <= 24, `"${site.title}" must be 1-24 characters`);
  }
});

test("the home page shows exactly the activities and sections for the chosen level", () => {
  for (const grade of GRADES) {
    const html = homeAt(grade);
    for (const activity of ACTIVITIES) {
      assert.equal(html.includes(`href="${activity.to}"`), activity.grade <= grade, `${activity.title} at ${grade}`);
    }
    for (const section of SITE_SECTIONS) {
      assert.equal(html.includes(section.title), section.grade <= grade, `${section.title} at ${grade}`);
      for (const site of section.sites) {
        assert.equal(html.includes(`href="${site.href}"`), section.grade <= grade, `${site.title} at ${grade}`);
      }
    }
  }
});

test("outside sites open in a new tab that cannot reach back into this page", () => {
  const links = homeAt(2).match(/<a [^>]*href="https:[^>]*>/g) ?? [];
  assert.equal(links.length, SITES.length);
  for (const link of links) {
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
});
