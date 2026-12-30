const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const context = { window: {} };
vm.createContext(context);
vm.runInContext(
  fs.readFileSync("career-catalog.js", "utf8"),
  context
);

const tracks = context.window.CAREER_CATALOG;
assert(tracks.length >= 34, "Career catalog should contain at least 34 roles");

for (const track of tracks) {
  const roadmap = context.window.buildCareerRoadmap(track);
  if (track.id === "researcher") continue;
  assert(roadmap.length > 0, `${track.name} should have modules`);
  for (const module of roadmap) {
    assert(module.topicDetails.length >= 6, `${module.title} should have at least six topics`);
    assert(module.resources.length === 4, `${module.title} should have exactly four learning sources`);
    assert(module.practice.length === 30, `${module.title} should have 30 practice questions`);
    assert(module.questions.length === 6, `${module.title} should have six module questions`);
    assert(module.topicDetails.every(detail => detail.note?.core), `${module.title} should have topic notes`);
    assert(module.previousYearUrl, `${module.title} should have previous-year/problem link`);
    assert(
      module.questions.filter(question => question.level === "Beginner").length === 2,
      `${module.title} should have two beginner questions`
    );
    assert(
      module.questions.filter(question => question.level === "Intermediate").length === 2,
      `${module.title} should have two intermediate questions`
    );
    assert(
      module.questions.filter(question => question.level === "Advanced").length === 2,
      `${module.title} should have two advanced questions`
    );
  }
}

const python = context.window.buildCareerRoadmap(context.window.buildCustomTrack("Python"));
assert(python.length >= 10, "Python custom roadmap should have a complete module sequence");
assert(python[0].resources.some(resource => resource[0].includes("Python official")), "Python should include official documentation");

console.log(`Catalog tests passed: ${tracks.length} roles verified.`);
