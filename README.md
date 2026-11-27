# Mahesh Bhatt — Developer Portfolio

A responsive, interactive portfolio for **Mahesh Bhatt**, a BCA student specializing in **Artificial Intelligence and Data Science** at Graphic Era Hill University, Haldwani Campus. It brings together his profile, technical skills, academic background, software projects, certificates, and contact links in one place.

The visual design uses a midnight navy, cobalt, and coral palette. The site is a client-side React application with page navigation, project and skill filters, an education timeline, and a full-size certificate viewer.

- **GitHub:** [MAHESH549990/Portfolio_Mahesh_Bhatt](https://github.com/MAHESH549990/Portfolio_Mahesh_Bhatt)
- **Owner:** [Mahesh Bhatt](https://github.com/MAHESH549990)

## Portfolio sections

| Section | What it contains |
| --- | --- |
| **Home** | Introduction, profile photo, location, current focus, and links to GitHub, LinkedIn, Gmail, and LeetCode. |
| **Skills** | Java, JavaScript, and Python, plus filtered groups for web development, AI and data science, and core tools. |
| **Education** | An interactive timeline for BCA (AI & Data Science), intermediate, and high school milestones. |
| **Projects** | Five projects with descriptions, technology tags, category filters, live demos, and source repositories. |
| **Certificates & Achievements** | Course, hackathon, and participation certificates. Select a certificate to view the complete image. |
| **Contact** | Email, phone, GitHub, LinkedIn, and LeetCode links. |

## Featured projects

| Project | Overview | Live app | Source |
| --- | --- | --- | --- |
| **PurelyProducts** | Full-stack shopping platform with accounts, product management, cart and orders, reviews, role-based access, Cloudinary uploads, and order tracking. | [Open app](https://purelyproducts.onrender.com) | [GitHub](https://github.com/MAHESH549990/PurelyProducts) |
| **LinkPulse** | URL shortener and link-management app with campaigns, click analytics, and separate user and admin workspaces. | [Open app](https://linkpulse-es6s.onrender.com) | [GitHub](https://github.com/MAHESH549990/BYTEFORGE-LinkPulse) |
| **Wanderlust** | Travel accommodation platform with search and category filters, interactive property maps, reviews, host listing management, and photo uploads. | [Open app](https://wanderlust-llru.onrender.com) | [GitHub](https://github.com/MAHESH549990/wanderlust) |
| **StreamSmart** | Video streaming lab for comparing fixed quality with adaptive bitrate selection, simulating network conditions, inspecting playback telemetry, and exploring HLS and edge caching. | [Open app](https://byteforge-streamsmart-1.onrender.com) | [GitHub](https://github.com/MAHESH549990/BYTEFORGE_StreamSmart) |
| **Weather Details** | React weather application for searching a city and viewing current conditions, temperature, highs and lows, and feels-like temperature. | [Open app](https://weather-details-m8jx.onrender.com) | [GitHub](https://github.com/MAHESH549990/Weather_Details) |

## Certificates and achievements

Certificates are grouped into **Courses**, **Hackathons**, and **Participation**. The gallery includes a full-image viewer so the complete certificate can be inspected without cropping it in the card.

The Inovista entry records participation in a **36-hour hackathon**, held **October 30–November 1, 2026**. The team qualified among the **top 50 teams** and advanced to the **top 10**. The Apna College Delta full-stack course certificate is highlighted as a key learning milestone.

## Technology

- **UI:** React, JavaScript, CSS
- **Build tooling:** Vite
- **Icons:** Font Awesome
- **Typography:** DM Sans and Space Grotesk
- **Hosting target:** Render Static Site

This portfolio is a static frontend. Its project cards link to the separately deployed applications and their source repositories; the portfolio itself does not provide those applications' APIs or databases.

## Run locally

### Requirements

- Node.js **20.19+** or **22.12+** (required by the current Vite toolchain)
- npm
- Git

### Start the development server

```bash
git clone https://github.com/MAHESH549990/Portfolio_Mahesh_Bhatt.git
cd Portfolio_Mahesh_Bhatt
npm install
npm run dev
```

Vite prints the local development URL in the terminal, usually `http://localhost:5173/`.

### Build and preview

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`. The preview server prints its local URL when it starts.

## Deploy on Render

Create a **Static Site** in Render and connect the portfolio GitHub repository. Use:

- **Root directory:** repository root (leave blank)
- **Build command:** `npm install && npm run build`
- **Publish directory:** `dist`

No backend service or environment variables are required for the portfolio site. Push commits to the connected branch to trigger a new deployment.

## Update portfolio content

- **Profile introduction and links:** `src/components/Home.jsx`
- **Skills and filters:** `src/components/Skills.jsx`
- **Education timeline:** `src/components/Education.jsx`
- **Project cards, categories, and URLs:** `src/components/Projects.jsx`
- **Certificate entries and image paths:** `src/components/Certificates.jsx`
- **Contact channels:** `src/components/Contact.jsx`
- **Navigation and page order:** `src/App.jsx`
- **Global layout and visual theme:** `src/style.css`

Place profile and certificate images in `public/`. For example, a certificate saved as `public/certificates/example.png` can be referenced in React as `/certificates/example.png`.

## Project structure

```text
public/
  certificates/              Certificate images
  mahesh-profile.png          Home page profile photo
src/
  components/
    Certificates.jsx          Certificate categories and full-image viewer
    Contact.jsx               Contact links
    Education.jsx             Interactive academic timeline
    Home.jsx                  Profile and introduction
    Projects.jsx               Project cards and category filters
    Skills.jsx                Skills and technology filters
  App.jsx                     Shared navigation and page state
  main.jsx                    React entry point
  style.css                   Shared design system and responsive styles
index.html                    Document metadata and app mount point
package.json                  Scripts and dependencies
```

## License

This repository is a personal portfolio. Contact the owner before reusing personal photos, certificate images, or profile content.
