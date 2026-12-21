# Rasadhi Sanchala | Software Engineering Portfolio

[LinkedIn](https://www.linkedin.com/in/sanchala-o-p-r/) · [GitHub](https://github.com/RasadhiSanchala) · [Medium](https://medium.com/@rasadhi1017) · [Email](mailto:sanchala1017@gmail.com) · [My CV](public/documents/RasadhiCV.pdf)

Hi, I’m Rasadhi, a Software Engineering undergraduate at the University of Kelaniya in Sri Lanka. During my six-month internship, I built interactive dashboards and connected them to backend services. I’m currently looking for **Associate Software Engineer** and **Software Engineer** roles.

I built this portfolio to share how I work. Each case study walks through a problem, how the application fits together, what I contributed and how I’d test the key workflows.

## Start with Forever Hotel

[Forever Hotel](https://github.com/forever-hotel) is a team project that connects six parts of hotel operations. My work focused on two of them.

- **[Front Desk System](https://github.com/forever-hotel/front-desk)** — I built the frontend and backend workflows for reservations, guest check-in, room assignments, billing and checkout.
- **[Kitchen Management System](https://github.com/forever-hotel/kitchen-management)** — I developed menu management and the time windows that determine when guests can order each item.

One of the most interesting parts was working out where each service’s responsibilities ended. A guest can order food through one system and settle the bill at reception, so our team had to agree on how those services would exchange information.

## Other projects

The portfolio includes 12 web and mobile case studies and three UI/UX designs. Here are a few more projects to explore.

| Project | What I worked on | Demo |
| --- | --- | --- |
| [BakeHouse](https://github.com/RasadhiSanchala/Secure-Ecommerce-App) | Shopping cart, Google sign-in and separate order workflows for customers and administrators | [Open store](https://secure-ecommerce-app.vercel.app/) |
| [PassMyFuel](https://github.com/pubudu2003060/SENG-22212-Group-Project) | Driver registration and QR generation on the web, plus station registration and QR details in the Flutter app | [Team repository](https://github.com/pubudu2003060/SENG-22212-Group-Project) |
| [Budget Buddy](https://github.com/RasadhiSanchala/Budget-Buddy) | Income and expense tracking, account balances and transaction summaries | [Open app](https://budget-buddy-mauve-rho.vercel.app/) |
| [JourneyLK](https://github.com/RasadhiSanchala/journeylk-progressive-web-app) | Attraction search, saved places and location-based discovery across Sri Lanka | [Explore the guide](https://journeylk.vercel.app/) |

I also share my [undergraduate research](https://github.com/Rashmika119/Research-project) on knowledge graph completion. My team is investigating whether combining graph connections with text descriptions helps a model predict missing relationships.

## How I built the portfolio

I used **React, TypeScript, JavaScript, Vite and Tailwind CSS**. Motion handles the page transitions and scroll animations. I keep project summaries and case studies in separate JSON files so I can update the content without changing the page layout.

There’s also a little dinosaur on the homepage. It runs on its own until you take over. Press **Space** or **↑**, click the game, or tap on mobile to jump over the bugs. I built the runner with Canvas and used local storage to remember your best score.

## Run locally

Use Node.js 22.12 or later in the 22.x series, or Node.js 24, with npm.

```bash
git clone https://github.com/RasadhiSanchala/RasadhiSanchala-Portfolio.git
cd RasadhiSanchala-Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and preview the production version, run these commands in a second terminal from the project root.

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Deploy the entire folder so the project screenshots, profile photo and CV are available. The contact form opens a draft in the visitor’s email app.

## Code and content

| File | Purpose |
| --- | --- |
| [Home.tsx](src/Home.tsx) | Homepage layout, introduction and featured work |
| [DinoRunner.tsx](src/DinoRunner.tsx) | Canvas animation, controls, collision detection and scoring |
| [portfolio.json](src/portfolio.json) | Profile, experience, project summaries, research and writing |
| [cases.json](src/cases.json) | Detailed project case studies |
| [sections.jsx](src/sections.jsx) | Project filters, detail pages and contact form |
| [art.jsx](src/art.jsx) | Project screenshots and full-size previews |
| [style.css](src/style.css) | Typography, responsive layouts and light and dark themes |

## Credits

I adapted the layout and several UI components from [Shaik Mohammed Suhaib’s portfolio](https://github.com/RIxiV1/portfolio). The original [MIT license](LICENSE) and [font licenses](public/licenses/) are included in this repository.
