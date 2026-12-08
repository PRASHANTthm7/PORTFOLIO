# PSR Portfolio — React + Tailwind CSS

## Local development
Install Node.js 22, then run `npm install` and `npm run dev`. Open the local URL shown in the terminal. Run `npm run build` for production and `npm run preview` to inspect the build.

## GitHub Pages
Upload all files (including the hidden `.github` directory) to a GitHub repository on the main branch. In Settings → Pages choose GitHub Actions as the source. Run the Deploy portfolio workflow from the Actions tab if needed. The workflow builds and publishes `dist`. No backend is required.

## Customize
Edit `src/data.js` for social links, email, project repositories and demo links. Add a résumé to `public/assets/resume.pdf` and set `resume: 'assets/resume.pdf'`. Replace `public/assets/forecast.svg` with real model output and update the image path, alt text and note in data.js. The existing forecast is illustrative. D-Lite implementation status and model metrics are unverified. The portrait and D-Lite screenshot are carried over from the previous portfolio. No fabricated achievement counts are included.
