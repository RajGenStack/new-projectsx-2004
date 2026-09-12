# Rajan Kumar: Portfolio Website

A full-stack personal portfolio with built-in AI assistants: React and Vite on the front end, a Node.js/Express API, MongoDB, and Llama models served by Groq, packaged with Docker Compose behind Nginx.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=flat-square&logo=nginx&logoColor=white)
![AWS EC2](https://img.shields.io/badge/AWS_EC2-FF9900?style=flat-square&logo=amazonec2&logoColor=white)

<p>
  <img alt="Last commit" src="https://img.shields.io/github/last-commit/RajGenStack/new-projectsx-2004?style=flat-square&labelColor=0d1117&color=ff6b35">
  <img alt="Top language" src="https://img.shields.io/github/languages/top/RajGenStack/new-projectsx-2004?style=flat-square&labelColor=0d1117&color=8b949e">
  <img alt="Repository size" src="https://img.shields.io/github/repo-size/RajGenStack/new-projectsx-2004?style=flat-square&labelColor=0d1117&color=8b949e">
</p>

## What this demonstrates

- A full-stack application wired end to end: a built front end, an API and a database, each in its own container
- Integrating a hosted language model API behind an application interface
- Serving the stack behind a reverse proxy with TLS certificates issued automatically

## Features

- **AI assistants** powered by Groq (`llama-3.1-8b-instant`): an *Ask Rajan* chat, a job-description matcher, a cover-letter writer, a skill-gap analysis and a project explainer
- **Contact form** that emails the owner through Gmail SMTP (Nodemailer), sends the visitor an auto-reply and stores the message in MongoDB
- **Résumé download** with a download counter
- **Visitor statistics**
- **Three languages:** English, Hindi and Tamil, with i18next
- **Dark and light themes** that persist, Framer Motion animations and a custom cursor
- **Projects section** with filtering; responsive on mobile, tablet and desktop

## Architecture

```mermaid
flowchart LR
    B["Browser"] --> N["Nginx reverse proxy<br/>ports 80 / 443"]
    N --> F["frontend container<br/>React build"]
    N --> A["backend container<br/>Node.js + Express"]
    A --> M[("MongoDB")]
    A --> G["Groq API"]
    A --> S["Gmail SMTP"]
```

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, i18next |
| Backend | Node.js, Express |
| Database | MongoDB: the bundled `mongo` Compose service, or MongoDB Atlas through `MONGODB_URI` |
| AI | Groq API |
| Email | Nodemailer with Gmail SMTP |
| Delivery | Docker Compose, Nginx, Let's Encrypt (Certbot), AWS EC2 |

## API

| Route file | Endpoints |
|---|---|
| `backend/routes/ai.js` | `POST /chat`, `POST /jd-match`, `POST /cover-letter`, `POST /skill-gap`, `POST /explain-project` |
| `backend/routes/contact.js` | `POST /` |
| `backend/routes/resume.js` | `GET /download`, `GET /count` |
| `backend/routes/stats.js` | `POST /visit`, `GET /` |

Each router is mounted under its own prefix in `backend/server.js`.

## Configuration

Copy `.env.example` to `.env` and fill in:

| Variable | Where to get it |
|---|---|
| `GROQ_API_KEY` | [console.groq.com](https://console.groq.com) → API Keys |
| `MONGODB_URI` | A MongoDB Atlas connection string, or the bundled `mongo` service |
| `GMAIL_APP_PASSWORD` | Google Account → Security → 2-Step Verification → App passwords |
| `FRONTEND_URL` | The site's public URL |

## Run locally

```bash
cp .env.example .env
docker compose up -d --build
docker compose ps
```

Open http://localhost.

## Deploy to AWS EC2

1. Launch an Ubuntu instance. Security group: SSH (22) from your IP only; HTTP (80) and HTTPS (443) from anywhere.
2. Point your domain's `A` records for `@` and `www` at the instance's public IP.
3. Install Docker and Certbot:

   ```bash
   curl -fsSL https://get.docker.com | sh
   sudo usermod -aG docker ubuntu && newgrp docker
   sudo apt install -y certbot
   ```

4. Clone and configure:

   ```bash
   git clone https://github.com/RajGenStack/new-projectsx-2004.git portfolio
   cd portfolio
   cp .env.example .env && nano .env
   ```

5. Issue a certificate while port 80 is still free:

   ```bash
   sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com
   ```

   Then uncomment the HTTPS server block and the HTTP-to-HTTPS redirect in `nginx/default.conf`, replacing `yourdomain.com` with your domain.

6. Start the stack:

   ```bash
   docker compose up -d --build
   ```

To update the site: `git pull && docker compose up -d --build`.

## Project structure

```text
├── frontend/              React + Vite
│   ├── src/
│   │   ├── components/    Hero, About, Skills, Projects, Experience, Certifications, AI section, Contact
│   │   ├── context/       Theme context
│   │   ├── hooks/         Custom cursor
│   │   ├── locales/       en, hi and ta translations
│   │   ├── data.js        Projects, skills and certifications
│   │   └── i18n.js        i18next configuration
│   ├── Dockerfile
│   └── nginx.conf
├── backend/               Node.js + Express
│   ├── routes/            ai, contact, resume, stats
│   ├── assets/            Résumé PDF
│   ├── db.js              MongoDB connection
│   ├── server.js
│   └── Dockerfile
├── nginx/default.conf     Reverse proxy
├── docker-compose.yml
└── .env.example
```

---

<div align="center">
  <sub>Built by <a href="https://github.com/RajGenStack">Rajan Kumar</a> · <a href="https://www.linkedin.com/in/rajan-kumar42">LinkedIn</a></sub>
</div>
