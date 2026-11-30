# useful-landing

Landing page for [useful.dk](https://useful.dk): the animated logo and an overview of the Useful projects on GitHub.

Plain HTML and CSS with a little JavaScript for the animation and card effects. No build step, no dependencies.

- `index.html`: the whole page. The style follows [useful-design](https://github.com/hsk-dk/useful-design) (blue `#446ea8`, text `#243140`, system font).
- `assets/background.jpg`: background photo, the same as in useful-design.
- `stats.json`: stars, downloads and last push per project, written daily by an Action.

The project cards are written in HTML. Stars, downloads and the "updated" time come from `stats.json`, which the page loads from its own domain. The page makes no calls to GitHub. If the file is missing, the cards simply show no numbers. The page respects `prefers-reduced-motion`.

## Statistics

`.github/workflows/stats.yml` runs daily (and can be started from the Actions tab), runs `scripts/update-stats.mjs` and commits `stats.json` if the numbers changed. GitHub delays scheduled runs, so the time of day varies. Downloads are the sum of `download_count` for files attached to releases, so they only count installs that fetch a release file. A project without releases shows no downloads, and zero stars or zero downloads are hidden.

To add a project card, give it `data-repo="<repo>"` in `index.html` and add the repo to `REPOS` in the script. Locally: `GITHUB_TOKEN=$(gh auth token) node scripts/update-stats.mjs`.

## Deployment

On the web server, `git pull` fetches the latest page and `stats.json`. A cron job that pulls every hour keeps the numbers current. If you set a CSP, `connect-src 'self'` is enough (no `api.github.com`).
