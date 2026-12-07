# Joseph Wu

Personal portfolio for Joseph Wu, senior AI/ML engineer. The site covers LLM applications, agentic AI, production ML, blockchain systems, experience, selected work, and contact, in English and Chinese.

Live site: [https://ijosephwu.github.io](https://ijosephwu.github.io)

Content lives in `src/react-app/data/`: `content.en.ts` and `content.zh.ts` hold the English and Chinese text (both typed by `types.ts`, so a missing translation fails the type check), and `shared.ts` holds email, phone, social links, and the tech stack. Visitors switch language with the EN | 中文 button in the header; the choice is saved in `localStorage`, and first visits follow the browser language. The contact form delivers messages to Joseph through `/api/contact` when the Cloudflare worker is available, and through FormSubmit on GitHub Pages.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run build:pages
npm run preview
```

## Deployment

Pushing to `main` deploys the site. The workflow in `.github/workflows/pages.yml` installs dependencies, lints, runs `npm run build:pages` (type-check + Vite build), and publishes `dist` to GitHub Pages. There is no build step to run by hand and no build output to commit. Follow progress in the repository's **Actions** tab.

One-time setup: in the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

`docs/` is a committed copy of the last build, only used while Pages is still set to deploy from the `main` branch's `/docs` folder. Once the source is GitHub Actions, it is ignored and can be deleted. The portrait is `src/react-app/assets/joseph-portrait.jpg`. The downloadable resumes are `src/react-app/assets/resume/joseph-wu-resume-en.pdf` and `joseph-wu-resume-zh.pdf`; the download button serves the one for the current language. To change the photo or a resume, replace the file under the same name. The build gives each file a content-hashed URL, so visitors get the new version straight away instead of a cached copy.
