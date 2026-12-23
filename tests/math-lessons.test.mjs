import assert from "node:assert/strict";
import test from "node:test";
import { mathTemplates } from "../src/data/math.ts";
import { isReviewed, validRecord } from "../src/lib/editorial.ts";
import { lessons, findLesson } from "../src/lib/math-lessons.ts";
import { selectTemplates } from "../src/lib/math-practice.ts";

test("each lesson has a unique route, review record and practice template", () => {
  for (const key of ["slug", "id", "description", "title"]) {
    assert.equal(new Set(lessons.map(item => item[key])).size, lessons.length);
  }
  for (const lesson of lessons) {
    assert.ok(validRecord(lesson.review));
    assert.equal(lesson.examples.length, 2);
    assert.equal(findLesson(lessons, lesson.slug), lesson);
    const pool = selectTemplates(mathTemplates, lesson.id);
    assert.equal(pool.length, 1);
    for (let i = 0; i < 5; i++) assert.ok(Number.isFinite(pool[0].generateProblem().answer));
  }
  assert.equal(selectTemplates(mathTemplates), mathTemplates);
  assert.deepEqual(selectTemplates(mathTemplates, "invalid"), []);
  assert.equal(findLesson(lessons, "__proto__"), undefined);
});

test("production returns only approved lessons", { skip: !process.env.SEO_TEST_URL }, async () => {
  const base = process.env.SEO_TEST_URL;
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  for (const { slug, review, formula } of [...lessons, { slug: "unknown" }]) {
    const path = "/study/math/" + slug;
    const response = await fetch(base + path);
    assert.equal(response.status, isReviewed(review) ? 200 : 404, slug);
    assert.equal(sitemap.includes(path + "</loc>"), isReviewed(review));
    if (formula) assert.equal((await response.text()).includes(formula), isReviewed(review));
  }
});
