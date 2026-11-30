# useful-landing

- Reply to Henrik in Danish. Code, comments and the README are in English.
- Read `README.md` before changing anything. The page is plain HTML, CSS and a little JavaScript in `index.html`, with no build step and no dependencies. There are no automated tests: open `index.html` in a browser and check it at 320 px and with `prefers-reduced-motion`.

## Design (hsk-dk/useful-design)

- The page does not load `useful.css` yet: its styles are inline in `index.html` and follow useful-design by hand. New or changed styles must use Useful design tokens and `u-` classes, not new standalone colours, shadows, radii or spacing.
- If a token or class is missing, open a pull request in `hsk-dk/useful-design` first, get it into a tagged release, and only then use it here.
- When the page takes `useful.css` into use, copy `dist/useful.css` from a tagged release into `assets/useful.css` and pin it: the version is in its first line, and record the tag and SHA-256 checksum in the README. Never copy it from `main`, a branch or "latest", never edit the copy by hand, and serve it from this site, not from another host.
- To upgrade: read `CHANGELOG.md` in useful-design for every version between the current pin and the new tag, replace the file and update the version and checksum in the same commit, then check the page in a browser as above.

## Git

- Do not push to `main`; work on a branch and open one pull request. Never merge without Henrik's ok. Do not create tags or releases yourself. The `stats.yml` Action commits `stats.json` by itself; do not edit it by hand.
