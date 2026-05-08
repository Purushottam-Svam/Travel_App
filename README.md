# 🌍 WanderMeet

> **Discover destinations. Read local guides. Meet your travel crew.**

WanderMeet is a simple travel web app where you can browse popular destinations, read curated travel guides, and connect with other people travelling to the same place.

Built with **Node.js + Express** on the backend and **plain HTML/CSS/JS** on the frontend — no frameworks, no build step. Just clone, install, and run.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📖 Travel Guides | Curated tips and pro advice for each destination |
| 👥 Traveler Board | See who else is heading to the same place |
| ✋ Join a Trip | Add yourself to any destination with your dates and a note |
| 🔍 Search | Filter destinations instantly by name |
| 🎨 Clean UI | Responsive, mobile-friendly single-page app |

---

## 📸 Screenshots

> Home — browse destination cards with traveler counts

![Home](https://placehold.co/800x400/1a1a2e/ffffff?text=WanderMeet+Home)

> Modal — Travel guide + Travelers tab + Join form

![Modal](https://placehold.co/800x400/1a1a2e/ffffff?text=Destination+Guide+%26+Crew)

---

## 🚀 Getting Started

### Step 1 — Make sure you have Node.js installed

Check if Node is already on your machine:

```bash
node --version
```

You should see something like `v18.x.x` or higher. If not, download it from [nodejs.org](https://nodejs.org) and install it (choose the **LTS** version).

---

### Step 2 — Clone the repository

Open your terminal (Command Prompt, PowerShell, or Terminal on Mac/Linux) and run:

```bash
git clone https://github.com/YOUR_USERNAME/wandermeet.git
```

> Replace `YOUR_USERNAME` with the actual GitHub username.

Then move into the project folder:

```bash
cd wandermeet
```

---

### Step 3 — Install dependencies

This installs Express (the only dependency):

```bash
npm install
```

You'll see a `node_modules/` folder appear. That's normal.

---

### Step 4 — Start the server

```bash
npm start
```

You'll see:

```
🌍 WanderMeet running at http://localhost:3000
```

---

### Step 5 — Open the app

Open your browser and go to:

```
http://localhost:3000
```

That's it — you're running WanderMeet locally! 🎉

---

## 📁 Project Structure

```
wandermeet/
│
├── server.js          ← The backend server (Express)
│                        Handles all API routes and serves the frontend
│
├── package.json       ← Project config + dependencies
│
└── public/
    └── index.html     ← The entire frontend (HTML + CSS + JS in one file)
                         No framework, no build step needed
```

**That's really it — just 2 files that matter.**

---

## 🌐 How It Works

```
Browser  ──GET /──────────────────→  Express serves index.html
Browser  ──GET /api/destinations──→  Returns all 6 destinations + traveler counts
Browser  ──GET /api/destinations/:id/travelers──→  Returns travelers for one destination
Browser  ──POST /api/destinations/:id/join──→  Adds you as a traveler
```

- All data is **stored in memory** on the server.
- Data **resets when the server restarts** — perfect for demos.
- No database setup required.

---

## 🗺️ Destinations Included

| # | Destination | Best Time | Budget |
|---|---|---|---|
| 1 | 🌴 Bali, Indonesia | Apr – Oct | $$ |
| 2 | ⛩️ Kyoto, Japan | Mar – May, Oct – Nov | $$$ |
| 3 | 🚋 Lisbon, Portugal | Mar – May, Sep – Oct | $$ |
| 4 | 🏔️ Banff, Canada | Jun – Sep, Dec – Feb | $$$ |
| 5 | 🕌 Marrakech, Morocco | Mar – May, Sep – Nov | $ |
| 6 | 🗽 New York City, USA | Apr – Jun, Sep – Nov | $$$$ |

---

## 🛠️ Want to Customize?

### Add a new destination

Open `server.js` and add an entry to the `DESTINATIONS` array:

```js
{
  id: "tokyo",           // unique id (used in URLs)
  name: "Tokyo, Japan",
  tagline: "Neon Lights & Ancient Temples",
  emoji: "🗼",
  bestTime: "Mar – May",
  budget: "$$$",
  guide: [
    "Shibuya crossing at night is unforgettable",
    "Tsukiji outer market for fresh sushi breakfast",
    // add more tips...
  ],
  tips: "Buy a Suica card on arrival for all transport.",
}
```

Save the file, restart the server (`Ctrl+C` then `npm start`), and your new destination appears!

---

### Change the port

By default the app runs on port `3000`. To use a different port:

```bash
PORT=8080 npm start        # Mac/Linux
$env:PORT=8080; npm start  # Windows PowerShell
```

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js + Express |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Data storage | In-memory (JavaScript object) |
| Styling | Pure CSS (no framework) |
| Dependencies | `express` only |

---

## ❓ Troubleshooting

**`npm` is not recognized**
→ Node.js is not installed. Download it from [nodejs.org](https://nodejs.org).

**Port 3000 already in use**
→ Run on a different port: `PORT=3001 npm start`

**Page not loading**
→ Make sure the terminal shows `🌍 WanderMeet running at http://localhost:3000` before opening the browser.

**Changes not showing**
→ Hard-refresh the browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac).

---

## 📜 License

MIT — do whatever you want with it.

---

<div align="center">
  Built with ❤️ for travellers everywhere
</div>
