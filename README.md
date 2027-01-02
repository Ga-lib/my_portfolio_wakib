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
lib/          demo.ts, decides which demos need a start page
public/       CV, photo, project images
```

Some demos run on free servers that sleep. Their links open `/demo/<id>`, which waits until the server answers and then opens the demo, so visitors never land on an error page.

## Chat assistant

A button in the corner answers questions about this portfolio. It searches the content of `data/portfolio.ts` and sends only the matching parts to a free AI model, so editing that file and redeploying updates the answers. Text inside the CV PDF is not read.

Set these on the host, then redeploy. The button stays hidden until a key is set.

| Variable | Needed | Where to get it |
|---|---|---|
| `GEMINI_API_KEY` | yes | https://aistudio.google.com/apikey |
| `GROQ_API_KEY` | optional backup | https://console.groq.com/keys |

`npm test` checks the search and the request limits.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.
