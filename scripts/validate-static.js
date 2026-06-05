const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const required = [
  "index.html",
  "styles.css",
  "config.js",
  "providers/demoProvider.js",
  "providers/tmdbProvider.js",
  "providers/customProvider.js",
  "providers/favoritesProvider.js",
  "providers/index.js",
  "app.js"
];

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) fail(`Missing required file: ${file}`);
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
if (!/<link rel="stylesheet" href="styles\.css">/.test(html)) fail("index.html must load styles.css");

const expectedScripts = required.filter((file) => file.endsWith(".js"));
let lastIndex = -1;
for (const script of expectedScripts) {
  const tag = `<script src="${script}"></script>`;
  const index = html.indexOf(tag);
  if (index === -1) fail(`index.html must load ${script}`);
  if (index < lastIndex) fail(`Script order is incorrect near ${script}`);
  lastIndex = index;
}

if (/<script>\s*var GENRES=/.test(html)) fail("index.html still contains the old inline app bundle");

const config = fs.readFileSync(path.join(root, "config.js"), "utf8");
if (/apiKey:\s*['"][^'"]+['"]/.test(config)) fail("config.js appears to contain a hardcoded TMDb API key");

if (!process.exitCode) console.log("Static validation passed.");
