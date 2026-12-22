# useful-landing

Landing page for [useful.dk](https://useful.dk): the logo and an overview of the Useful projects on GitHub.

Plain HTML and CSS with a little JavaScript for the numbers on the cards. No build step, no dependencies.

- `index.html`: the whole page. Its own styles are layout only; everything else is tokens and `u-` classes.
- `assets/useful.css`: a pinned, unedited copy of `dist/useful.css` from [useful-design](https://github.com/hsk-dk/useful-design). See Design below.
- `assets/background.jpg`: background photo, the same as in useful-design.
- `stats.json`: stars, downloads and last push per project, written daily by an Action.

The project cards are written in HTML. Stars, downloads and the "updated" time come from `stats.json`, which the page loads from its own domain. The page makes no calls to GitHub. If the file is missing, the cards simply show no numbers. Nothing on the page moves by itself (useful-design D16).

The family's own apps need a login and are not listed. "Family login" in the footer leads to the dashboard, which links to them.

## Design

| Pinned useful-design | SHA-256 of `assets/useful.css` |
|---|---|
| v0.14.1 | `80cb5244401c6a74e8596dbf52fd33475644f6b0e8a84dae7632c1c3a0240d1d` |

`node scripts/check.mjs` checks the copy against this table, that the page loads nothing from other hosts, that no text is hidden waiting for an animation, and that the cards match `REPOS`. CI runs it on every pull request. A weekly workflow opens an issue when useful-design has a newer tag.

## Statistics

`.github/workflows/stats.yml` runs daily (and can be started from the Actions tab), runs `scripts/update-stats.mjs` and commits `stats.json` if the numbers changed. GitHub delays scheduled runs, so the time of day varies. Downloads are the sum of `download_count` for files attached to releases, so they only count installs that fetch a release file. A project without releases shows no downloads, and zero stars or zero downloads are hidden.

To add a project card, give it `data-repo="<repo>"` in `index.html` and add the repo to `REPOS` in the script. Locally: `GITHUB_TOKEN=$(gh auth token) node scripts/update-stats.mjs`.

## Deployment

On the web server, `git pull` fetches the latest page and `stats.json`. A cron job that pulls every hour keeps the numbers current. If you set a CSP, `connect-src 'self'` is enough (no `api.github.com`), and `style-src` and `img-src` need `'self'` too, plus `data:` in `img-src` for the logo mark.
