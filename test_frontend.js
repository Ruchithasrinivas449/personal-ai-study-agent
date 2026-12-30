const fs = require("fs");
const assert = require("assert");

const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("styles.css", "utf8");
const app = fs.readFileSync("app.js", "utf8");

assert(html.includes('class="skip-link"'), "Skip link is required");
assert(html.includes('aria-label="Main navigation"'), "Navigation needs an accessible label");
assert(html.includes('id="quiz-timer"'), "Timed exam needs an accessible timer");
assert(html.includes('id="verify-dialog"'), "Email verification dialog is required");
assert(css.includes(":focus-visible"), "Keyboard focus styles are required");
assert(css.includes("prefers-reduced-motion"), "Reduced-motion support is required");
assert(app.includes("pendingSync"), "Offline sync queue is required");
assert(app.includes("activeTimedExam"), "Timed exam mode is required");
assert(app.includes("loadVerifiedPYQs"), "Verified PYQ loading is required");
assert(html.includes('id="logout-all"'), "Logout-all control is required");
assert(app.includes("handleAuthQueryParams"), "Email-link query handling is required");
assert(app.includes("flushPendingSync"), "Offline sync recovery is required");
assert(app.includes("updateSyncStatus"), "Visible sync status is required");
assert(app.includes("loadRoadmapReviews"), "Roadmap review metadata loading is required");
assert(app.includes("Topic notes"), "Topic notes should be rendered");
assert(app.includes("Previous-year questions / problems"), "Previous-year/problem links should be rendered");
assert(fs.readFileSync("sw.js", "utf8").includes('addEventListener("sync"'), "Background sync is required");
assert(html.includes('rel="manifest"'), "PWA manifest is required");
assert(app.includes("serviceWorker.register"), "Service worker registration is required");
assert(fs.existsSync("manifest.webmanifest"), "PWA manifest file is required");
assert(fs.existsSync("sw.js"), "Service worker file is required");

console.log("Frontend accessibility and feature checks passed.");
