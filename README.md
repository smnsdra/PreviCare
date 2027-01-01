# PreviCare: Health Awareness, Wellness Tracking and Community

*One step ahead of illness*

![PreviCare cover](cover.png)

PreviCare is a website about preventive health. Visitors can learn through short articles, track their daily wellness, apply to volunteer or work with the team, and send a message. No account or login is needed. The website is in English and uses a light design.

> Health content and HealthTrack are for general awareness and personal monitoring. They do not replace professional medical advice.

## Pages

### Home
Introduction, intro video area, platform sections, latest articles and an invitation to join.

![Home](screenshots/home.jpg)

### About Us
Mission, vision, approach and values.

![About Us](screenshots/about.jpg)

### HealthTrack
A personal daily wellness diary. The values shown are sample data.

![HealthTrack](screenshots/healthtrack.jpg)

### Health Posts
Educational articles with search and categories.

![Health Posts](screenshots/health-posts.jpg)

### Join Us
Volunteering and work applications.

![Join Us](screenshots/join-us.jpg)

### Contact Us
Message form and common questions.

![Contact Us](screenshots/contact.jpg)

### Mobile
A glass menu slides in from the right.

<img src="screenshots/mobile-home.jpg" width="260" alt="Mobile home"> <img src="screenshots/mobile-menu.jpg" width="260" alt="Mobile menu">

## Features

**Design and experience**
- Official PreviCare logo, colours and graphic shapes (loops, dots, waves)
- Glass-style panels and liquid-fill button hover effects
- Layouts for desktop, tablet and mobile
- Keyboard focus outlines and reduced-motion support

**HealthTrack**
- Log water, sleep, steps, weight, height, heart rate, mood and notes
- Choose a date, then add, edit or delete its entry (with confirmation)
- Daily view, 7-day chart and full history
- Editable daily goals for water, sleep and steps, with progress rings
- Optional target weight, and the change since the last entry
- Illustrated characters whose faces react to progress, mood or input
- Limits on values, so impossible numbers are rejected
- Data stays in the visitor's browser

**Health Posts**
- Search, category filters, featured article, reading window and related articles

**Join Us**
- Volunteer or Work selection, with a matching extra question
- Optional CV upload (PDF or Word, up to 5 MB) and consent checkbox
- Clear error messages and a video area for volunteering

**Contact Us**
- Message form with inquiry categories, and an expandable FAQ list

**Server**
- Saves applications and messages in a database
- Checks every field again, checks CV file type and size, and limits repeated requests
- Protected read-only routes to view submissions and download CVs

## How it works

**In plain words**

| Part | What it does |
|---|---|
| Frontend | Everything the visitor sees and clicks |
| Backend (server) | The reception desk: receives the forms and checks them |
| Database | The archive: stores applications and messages |

1. A visitor fills in a form and presses send.
2. The website checks the fields and sends them to the server.
3. The server checks them again and saves them in the database. CV files go to a private folder.
4. The team reads them through protected admin links. This currently needs a developer's help, as there is no dashboard screen.

**The website does not send emails yet.** New submissions are stored only, with no notification.

HealthTrack is different: its data is never sent to the server. Clearing the browser data removes it.

## Languages and technologies

| Area | Used |
|---|---|
| Languages | JavaScript (JSX), HTML, CSS, SQL, SVG |
| Frontend | React 18, React Router 6, Vite 5, Tailwind CSS 4 |
| Backend | Node.js, Express 5 |
| Database | MySQL 8 (mysql2) |
| Security and uploads | Helmet, CORS, express-rate-limit, Multer, dotenv |
| Fonts | Lexend, Source Sans 3 |
| Browser storage | localStorage |

## Project structure

```
frontend/
  public/assets/     logo and videos
  src/pages.jsx      Home, About, Posts, Join, Contact
  src/HealthTrack.jsx
  src/Buddy.jsx      HealthTrack characters
  src/brand.jsx      brand decorations
  src/ui.jsx         forms and video
  src/data.js        editable content and goals
backend/
  src/server.js      starts the server
  src/routes.js      form and admin routes
  src/validate.js    field rules
  src/schema.sql     database tables
```

## Run it locally

You need Node.js 20 or newer and MySQL 8.

```bash
# backend
cd backend
npm install
# fill in .env
npm run db
npm run dev
```

```bash
# frontend (second terminal)
cd frontend
echo "VITE_API_URL=http://localhost:5000" > .env
npm install
npm run dev
```

Open http://localhost:5173.

| Route | Purpose |
|---|---|
| `POST /applications` | Volunteer or work application |
| `POST /contact` | Contact message |
| `GET /admin/applications`, `/admin/messages` | View submissions (`x-admin-key` header) |
| `GET /admin/applications/:id/cv` | Download a CV |

## Before going live
- Add `intro-motion.mp4` and `volunteer-motion.mp4` to `frontend/public/assets/videos/`, and the official photos.
- Replace the placeholder email and add social links in `src/data.js`.
- Replace `YOUR-DOMAIN` in `frontend/index.html` so the sharing cover appears.
- Deploy, and test the server with the real database.

---
<sub>PreviCare initiative idea and project owner/manager: <b>Celine Diab</b> · Web developer and graphic designer: <b>Sedra Samman</b></sub>
