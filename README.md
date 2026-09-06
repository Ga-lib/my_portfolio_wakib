# Wakib Jahan Galib — Portfolio

Personal portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Quick Start (Run Locally)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Deploy to Vercel (Free — 2 minutes)

**Option A: CLI**
```bash
npm i -g vercel
vercel        # follow prompts — all defaults are fine
vercel --prod # promote to production
```

**Option B: GitHub**
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import repo
3. Click Deploy — done

---

## How to Add / Update Content

**Everything lives in ONE file: `data/portfolio.ts`**

### Add a Project

```ts
// In data/portfolio.ts → projects array:
{
  id: "my-new-project",            // unique slug (no spaces)
  title: "My New Project",
  description: "Short card description (1–2 lines).",
  longDescription: "Full description shown in the popup modal.",
  category: "ML / AI",             // "ML / AI" | "Web" | "Data"
  tags: ["Python", "FastAPI"],
  githubUrl: "https://github.com/Ga-lib/your-repo",
  liveUrl: "https://your-site.vercel.app",  // optional — shows "Live Demo" button
  imageUrl: "/projects/my-project.jpg",     // optional — see below
  featured: true,                  // shows gold ★ badge on card
  year: 2025,
  metrics: "95% Accuracy",         // optional — highlighted metric line
},
```

### Add a Project Image

1. Put image in `/public/projects/` — e.g. `my-project.jpg`
2. Set `imageUrl: "/projects/my-project.jpg"` in the project entry
3. Best size: **800×450px** (16:9 ratio), JPG or WebP

### Add a Live / Deploy Link

```ts
liveUrl: "https://your-project.vercel.app",
```
The "Live Demo" button appears automatically on both the card and the modal.

### Add a Certification

```ts
// In data/portfolio.ts → certifications array:
{
  name: "Certification Name",
  issuer: "Issuer Name",
  year: "2025",
  url: "https://credential-badge-link.com",  // opens on click
},
```

### Add Work Experience

```ts
// In data/portfolio.ts → experiences array:
{
  role: "Job Title",
  company: "Company Name",
  type: "Full-Time · Location",
  period: "Jan 2025 – Present",
  bullets: [
    "Key responsibility or achievement.",
    "Another bullet point.",
  ],
},
```

### Update Personal Info

```ts
// In data/portfolio.ts → personal object:
export const personal = {
  name: "Your Name",
  role: "Your Role",
  email: "you@email.com",
  phone: "+880 ...",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourprofile",
  photo: "/wakib.jpg",              // put photo in /public/
  resumeUrl: "/YourCV.pdf",         // put your PDF in /public/
  availability: "Open to full-time & freelance",
};
```

### Update Your Photo

Replace `/public/wakib.jpg` with any new photo (keep the same filename, or update `photo:` in `personal`).

### Add Your CV PDF

Drop your CV PDF into `/public/` as `WakibJahanGalib_CV.pdf`.
It will be linked from the Navbar "Resume" button and the Contact section.

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # HTML head, metadata, fonts
│   ├── page.tsx            # Root page — assembles all sections
│   └── globals.css         # Global styles, animations, utilities
├── components/
│   ├── Navbar.tsx          # Sticky nav, active section highlighting, mobile menu
│   ├── Hero.tsx            # Hero with stats, CTAs, social links
│   ├── About.tsx           # About with photo, highlights grid
│   ├── Skills.tsx          # Skill groups with colour-coded pills
│   ├── Projects.tsx        # Filterable grid + detail modal
│   ├── Experience.tsx      # Timeline with education
│   ├── Certifications.tsx  # Clickable credential cards
│   ├── Contact.tsx         # Contact info, copy-email, social links
│   ├── Footer.tsx          # Footer
│   └── SocialIcons.tsx     # GitHub + LinkedIn inline SVG icons
├── data/
│   └── portfolio.ts        # ← ALL YOUR CONTENT LIVES HERE
└── public/
    ├── wakib.jpg           # Your profile photo
    ├── WakibJahanGalib_CV.pdf  # Drop your CV PDF here
    └── projects/           # Drop project screenshots here
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 14 | Framework, routing, static generation |
| TypeScript | Type safety across all components |
| Tailwind CSS v4 | Utility-first styling |
| Framer Motion | Page and section animations |
| Lucide React | Icons |
| react-intersection-observer | Scroll-triggered animations |

## Features

- **Category filter** — All / ML·AI / Web / Data tabs on projects
- **Project modal** — Click any card for full description, all tags, and links
- **Animated sections** — Smooth entrance animations on scroll
- **Active nav highlighting** — Current section highlighted in navbar
- **Copy-to-clipboard** email in contact section
- **Live demo links** — Add `liveUrl` to any project to get a Demo button
- **Project images** — Drop images in `/public/projects/` and link them
- **Fully responsive** — Mobile, tablet, desktop
- **Dark theme** — Professional dark background
- **SEO ready** — Metadata in layout.tsx
- **Vercel ready** — One command deploy
