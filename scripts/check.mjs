#!/usr/bin/env node
// Checks the page without a browser. Run by .github/workflows/check.yml. Node 20+, no dependencies.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const page = read('index.html');
const style = page.slice(page.indexOf('<style>'), page.indexOf('</style>'));
const css = read('assets/useful.css');
const [, version, sha256] = read('README.md').match(/^\| v([\d.]+) \| `([0-9a-f]{64})` \|$/m) ?? [];

let failed = 0;
function check(name, ok) {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`);
  if (!ok) failed += 1;
}

check('assets/useful.css is the version in the README', Boolean(version) && css.startsWith(`/*! useful-design v${version} `));
check('assets/useful.css has the checksum in the README (nobody edited it)', createHash('sha256').update(css).digest('hex') === sha256);
check('the page loads nothing from other hosts', !/<(?:script|img|iframe)[^>]*src="https?:|<link[^>]*href="https?:|url\(['"]?https?:|fetch\(['"]https?:/.test(page));
check('no animation and no hidden text (D16)', !/animation|@keyframes|opacity\s*:/.test(style));
check('no standalone colours (tokens only)', !/#[0-9a-f]{3,8}\b|rgba?\(/i.test(style));

const cards = [...page.matchAll(/data-repo="([^"]+)"/g)].map((m) => m[1]).sort();
const repos = [...read('scripts/update-stats.mjs').match(/const REPOS = \[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();
check('the cards match REPOS in update-stats.mjs', cards.join() === repos.join());

process.exit(failed ? 1 : 0);
