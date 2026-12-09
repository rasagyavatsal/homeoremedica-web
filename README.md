# HomeoRemedica

Static site for <https://homeoremedica.com>, presenting the Android app along with the Privacy Policy and Terms of Use. The React web app is temporarily paused and preserved untouched on the `web-app` branch while development focuses on [homeoremedica-android](https://github.com/rasagyavatsal/homeoremedica-android) and [homeoremedica-server](https://github.com/rasagyavatsal/homeoremedica-server).

## Preview

Everything served to visitors lives under `public/` with no build step or npm dependencies. Run `npm run dev` to serve the site locally on `http://127.0.0.1:5173`.

The two Android demo frames on the landing page automatically switch from static previews to playable videos once you drop `normal-questions.mp4` and `case-study.mp4` (or `.webm` equivalents) into `public/media/`.

## Deploy

Run `npm run deploy` to publish `public/` to production Firebase Hosting (`homeoremedica`), or set `GCP_PROJECT=homeoremedica-dev-1` for the dev site. Merging release-please's pull request on `main` tags a release and triggers `.github/workflows/deploy.yml` for production, while pushes to `branch` deploy to dev; see `homeoremedica-server`'s README for the Firebase projects and Workload Identity configuration.

## License

Software and documentation: [MIT](LICENSE). The corpus is proprietary and lives in [homeoremedica-private](https://github.com/rasagyavatsal/homeoremedica-private).
