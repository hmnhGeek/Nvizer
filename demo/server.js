// Stand-in for news-app-apis with made-up data. For local demo runs only:
// it accepts any login and keeps saved articles in memory until it stops.
const http = require("http");

const stories = {
  general: ["City opens its first car-free riverside promenade", "Volunteers plant ten thousand trees in a single weekend", "Night trains return to the coastal line", "Public libraries begin lending musical instruments", "A century-old market hall reopens after restoration", "Town trials free weekend buses"],
  world: ["Island nations agree on a shared reef protection plan", "Mountain villages connected by a new ropeway", "Ports test quieter cranes to help nearby homes", "Desert farm harvests its first crop grown with fog nets"],
  nation: ["Rural clinics add evening hours for working families", "National parks extend their winter shuttle service", "Schools swap asphalt yards for gardens", "Post offices become parcel and repair hubs"],
  business: ["Family bakery turns its delivery vans electric", "Cooperative grocer opens a third neighbourhood store", "Repair shops report a busy year as buyers keep devices longer", "Small makers share one warehouse to cut costs"],
  technology: ["Students build a low-cost air quality sensor", "Open map project adds step-free walking routes", "A browser game teaches children how networks work", "Engineers reuse old phones as weather stations"],
  entertainment: ["Open-air cinema announces its summer programme", "Community choir fills the old railway station", "Puppet theatre marks fifty years on the road", "Record shop hosts monthly listening evenings"],
  sports: ["Underdogs lift the regional cup after a late winner", "Marathon route adds a family mile", "Rowing club welcomes its first adaptive crew", "Climbing wall opens inside a former grain silo"],
  science: ["Telescope volunteers spot a faint new comet", "Researchers track how urban bees choose flowers", "Deep lake survey finds unexpected freshwater sponges", "Citizen scientists count a record number of frogs"],
  health: ["Walking groups help neighbours stay active", "Hospital garden gives patients a quiet place", "Cooking classes make balanced meals easier", "Clinic trials text reminders for check-ups"],
};

const sources = ["The Demo Daily", "Sample Times", "Placeholder Post", "Example Gazette"];
const palettes = [["#1d3557", "#457b9d"], ["#7b2d26", "#e07a5f"], ["#1b4332", "#52b788"], ["#3c2a6b", "#8b90ff"], ["#8a4b12", "#ffb547"]];

const image = (n) => {
  const [from, to] = palettes[n % palettes.length];
  return "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="${560 + (n % 3) * 50}" cy="150" r="90" fill="#fff" opacity=".22"/><path d="M0 390Q200 ${290 + (n % 4) * 25} 420 380T800 350V500H0Z" fill="#000" opacity=".22"/></svg>`
  );
};

const articles = Object.entries(stories).flatMap(([category, titles], c) =>
  titles.map((title, i) => ({
    category,
    title,
    description: `Demo story: ${title.toLowerCase()}. Everything here is made up for local testing.`,
    content: [
      "This is sample text so the reader view has something to show. No real people, places or events are described.",
      "Use it to check spacing, line length and scrolling at different screen sizes, and to try saving and removing articles without touching your real account or news quota.",
    ].join("\n"),
    url: `http://127.0.0.1:8001/story/${category}-${i}`,
    image: image(c + i),
    publishedAt: new Date(Date.now() - (c + i) * 36e5 * 5).toISOString(),
    source: { name: sources[(c + i) % sources.length], url: "http://127.0.0.1:8001" },
  }))
);

const saved = new Map(); // user -> Map(url -> article)

const token = (user) =>
  `demo.${Buffer.from(JSON.stringify({ sub: user, exp: Math.floor(Date.now() / 1000) + 86400 })).toString("base64url")}.demo`;

const start = (port) =>
  http
    .createServer((req, res) => {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        const url = new URL(req.url, "http://demo");
        const send = (data, status = 200, type = "application/json") => {
          res.writeHead(status, {
            "Content-Type": `${type}; charset=utf-8`,
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "*",
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          });
          res.end(type === "application/json" ? JSON.stringify(data) : data);
        };
        const path = url.pathname;
        const user = url.searchParams.get("user");
        const library = () => saved.get(user) || saved.set(user, new Map()).get(user);
        const list = () => [...library()].map(([id, article]) => ({ _id: id, article }));

        if (req.method === "OPTIONS") return send({});
        if (path === "/news/top_headlines") {
          const category = url.searchParams.get("category") || "general";
          return send({ articles: articles.filter((a) => a.category === category) });
        }
        if (path === "/news/search") {
          const q = (url.searchParams.get("q") || "").toLowerCase();
          return send({ articles: articles.filter((a) => a.title.toLowerCase().includes(q)) });
        }
        if (path === "/users/register" || path === "/users/logout") return send({});
        if (path === "/users/token") {
          return send({ access_token: token(new URLSearchParams(body).get("username") || "demo@example.test") });
        }
        if (path === "/news/get_saved_articles") return send(list());
        if (path === "/news/save_article") {
          const article = JSON.parse(body);
          library().set(article.url, article);
          return send(null);
        }
        if (path === "/news/remove_article") {
          library().delete(JSON.parse(body).url);
          return send(list());
        }
        if (path.startsWith("/story/")) {
          return send("This is a demo story. There is no real article behind it.", 200, "text/plain");
        }
        send({ detail: "Not Found" }, 404);
      });
    })
    .listen(port, "127.0.0.1", () => console.log(`Demo API on http://127.0.0.1:${port}`));

module.exports = start;
