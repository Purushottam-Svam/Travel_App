const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory store: { destinationId: [{ name, dates, note, joinedAt }] }
const travelers = {};

const DESTINATIONS = [
  {
    id: "bali",
    name: "Bali, Indonesia",
    tagline: "Island of the Gods",
    emoji: "🌴",
    bestTime: "Apr – Oct",
    budget: "$$",
    guide: [
      "Visit Ubud for rice terraces and monkey forest",
      "Catch sunrise at Mount Batur (active volcano)",
      "Seminyak beach for sunsets and seafood",
      "Tanah Lot temple is unmissable at dusk",
      "Rent a scooter — it's the fastest way around",
    ],
    tips: "Book Nusa Penida ferry in advance. Carry cash — many local places don't accept cards.",
  },
  {
    id: "kyoto",
    name: "Kyoto, Japan",
    tagline: "Ancient Imperial Capital",
    emoji: "⛩️",
    bestTime: "Mar – May, Oct – Nov",
    budget: "$$$",
    guide: [
      "Arashiyama bamboo grove — go at 6am to beat crowds",
      "Fushimi Inari: hike all 10,000 torii gates",
      "Gion district for geisha spotting at dusk",
      "Nishiki Market for street food and pickles",
      "Day trip to Nara to feed the deer",
    ],
    tips: "Get an IC card (Suica/ICOCA) for buses and metro. Temples charge ¥500–800 entry.",
  },
  {
    id: "lisbon",
    name: "Lisbon, Portugal",
    tagline: "City of Seven Hills",
    emoji: "🚋",
    bestTime: "Mar – May, Sep – Oct",
    budget: "$$",
    guide: [
      "Ride Tram 28 through Alfama — sit up front",
      "Pastéis de Belém for the original custard tarts",
      "LX Factory on Sunday for street food and vintage",
      "Sintra day trip for fairy-tale palaces",
      "Miradouro da Graça for the best city panorama",
    ],
    tips: "Book Sintra tickets online — the queues are brutal in summer.",
  },
  {
    id: "banff",
    name: "Banff, Canada",
    tagline: "Rocky Mountain Paradise",
    emoji: "🏔️",
    bestTime: "Jun – Sep, Dec – Feb",
    budget: "$$$",
    guide: [
      "Lake Louise at sunrise — mirror-perfect reflections",
      "Icefields Parkway drive is one of the world's best",
      "Johnston Canyon hike for frozen waterfalls (winter)",
      "Banff Gondola for panoramic summit views",
      "Rent a canoe on Moraine Lake — turquoise water",
    ],
    tips: "Buy a Parks Canada pass ($72 CAD) on day 1 — it pays off fast.",
  },
  {
    id: "marrakech",
    name: "Marrakech, Morocco",
    tagline: "Red City of the Sahara",
    emoji: "🕌",
    bestTime: "Mar – May, Sep – Nov",
    budget: "$",
    guide: [
      "Get lost in the Medina souks — that's the point",
      "Djemaa el-Fna square comes alive at night",
      "Majorelle Garden for blues and calm amid the chaos",
      "Day trip to the Sahara from Ouarzazate",
      "Hammam experience — try a traditional one in the Medina",
    ],
    tips: "Negotiate everything in souks — first price is 3× the real price. Hire a local guide for day one.",
  },
  {
    id: "new-york",
    name: "New York City, USA",
    tagline: "The City That Never Sleeps",
    emoji: "🗽",
    bestTime: "Apr – Jun, Sep – Nov",
    budget: "$$$$",
    guide: [
      "High Line walk from Gansevoort to 34th St",
      "Brooklyn Bridge — walk from Brooklyn side for the skyline shot",
      "Staten Island Ferry is free and has Statue of Liberty views",
      "Chelsea Market for food and the meatpacking district vibe",
      "Central Park picnic with a New York bagel",
    ],
    tips: "Get a 7-day MetroCard. Tipping is 20% standard. Book popular restaurants 2 weeks ahead.",
  },
];

// Seed with a few demo travelers
travelers["bali"] = [
  { name: "Ria", dates: "Jun 10 – Jun 24", note: "Surfing + yoga retreat 🏄", joinedAt: Date.now() - 86400000 },
  { name: "Carlos", dates: "Jun 15 – Jun 22", note: "Open to temple tours!", joinedAt: Date.now() - 43200000 },
];
travelers["kyoto"] = [
  { name: "Yuki", dates: "Apr 2 – Apr 10", note: "Cherry blossom season 🌸", joinedAt: Date.now() - 72000000 },
];
travelers["lisbon"] = [
  { name: "Sofia", dates: "Sep 5 – Sep 14", note: "First solo trip!", joinedAt: Date.now() - 36000000 },
];

// API
app.get("/api/destinations", (req, res) => {
  const result = DESTINATIONS.map((d) => ({
    ...d,
    travelerCount: (travelers[d.id] || []).length,
  }));
  res.json(result);
});

app.get("/api/destinations/:id/travelers", (req, res) => {
  res.json(travelers[req.params.id] || []);
});

app.post("/api/destinations/:id/join", (req, res) => {
  const { name, dates, note } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: "Name is required" });

  const id = req.params.id;
  if (!travelers[id]) travelers[id] = [];

  const entry = { name: name.trim(), dates: dates || "TBD", note: note || "", joinedAt: Date.now() };
  travelers[id].push(entry);
  res.json(entry);
});

app.delete("/api/destinations/:id/travelers/:name", (req, res) => {
  const { id, name } = req.params;
  if (travelers[id]) {
    travelers[id] = travelers[id].filter((t) => t.name !== decodeURIComponent(name));
  }
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🌍 WanderMeet running at http://localhost:${PORT}\n`);
});
