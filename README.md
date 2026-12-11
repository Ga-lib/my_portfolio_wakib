# Wakib Jahan Galib — Portfolio

**Live:** https://my-portfolio-wakib.vercel.app

Personal portfolio for a machine learning and full-stack engineer. It presents projects (filterable by ML/AI, Java, Web, Data, Mobile and Systems), achievements, skills, experience, certifications and a downloadable CV.

## Tech stack

- **Next.js 16** (App Router) with **React 19** with **TypeScript**
- **Tailwind CSS 4** for styling
- **Framer Motion** for animations
- Deployed on **Vercel**

## How it is organised

All content lives in one typed data file, [`data/portfolio.ts`](data/portfolio.ts): projects, skills, experience, certifications and personal info. Adding a project means adding one object there; the components in [`components/`](components) render it.

```
app/          layout and page (App Router)
components/   Hero, About, Projects, Skills, Experience, Certifications, Contact
data/         portfolio.ts, the single source of content
public/       CV, photo, project images
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.
