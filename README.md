# Rasadhi Sanchala · Portfolio

## Open the website
Extract the entire ZIP. Open dist/index.html in a modern browser. Keep its neighbouring files and folders together. Navigation uses hash links so project pages work from disk and on static hosts. The CV, cat graphic and fonts work offline. External websites and email need their usual apps or network access.

## Edit and rebuild
Use Node.js 22.12+ or 24 and npm. In this project folder run the following commands.

    npm ci
    npm run dev

Run `npm run build` to regenerate dist. Run `npm run preview` to serve the production build locally. Publish the contents of dist on any static host, or use Vercel’s Vite preset with build command `npm run build` and output folder `dist`. The root index.html is the development entry point.

## Content
- src/portfolio.json contains the profile, projects, CV path, employment, research, qualifications, writing and links.
- src/cases.json holds the three hotel case studies. Keep the slug keys in sync with the projects.
- src/Home.tsx contains the homepage introduction, about layout, sign-off and footer.
- src/sections.jsx contains the additional sections, directory, detail pages and email form.
- src/art.jsx maps project order to vector illustrations. The artwork represents project themes and is not a screenshot of running software.
- public/documents/RasadhiCV.pdf contains the supplied CV. Replacing this file and rebuilding updates all resume buttons.
- src/style.css contains the theme, typography and responsive rules.

The contact form opens a draft in the visitor’s mail application. They choose whether to send it. There is no email API, tracking or server-side storage. Article titles are listed with one Medium profile link because the supplied portfolio did not include individual post URLs. External demos and private repositories may require access.

## Credits
The homepage, navigation, project cards, motion components, design tokens and cat artwork are adapted from Shaik Mohammed Suhaib’s MIT-licensed portfolio at https://github.com/RIxiV1/portfolio. See LICENSE. This adaptation uses React, Vite, Tailwind CSS and Motion. Font licences are included in public/licenses and dist/licenses. The original MIT notice covers the reference work. Personal content and the CV belong to their respective owner.
