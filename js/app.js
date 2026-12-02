/* Properties are loaded through js/api.js (see js/config.js for the API URL). */
let PROPERTIES = [];

/* ------------------------------ UI ------------------------------ */
const state = { region: "All", query: "" };
const grid = document.getElementById("grid");
const chips = document.getElementById("chips");
const count = document.getElementById("count");
const search = document.getElementById("search");

const el = (tag, props = {}, children = []) => {
  const node = Object.assign(document.createElement(tag), props);
  children.forEach(c => node.append(c));
  return node;
};

function renderChips() {
  const regions = ["All", ...new Set(PROPERTIES.map(p => p.region))];
  chips.replaceChildren(...regions.map(r => {
    const b = el("button", { type: "button", textContent: r });
    b.setAttribute("aria-pressed", String(r === state.region));
    b.addEventListener("click", () => { state.region = r; renderChips(); renderGrid(); });
    return b;
  }));
}

function matches(p) {
  if (state.region !== "All" && p.region !== state.region) return false;
  const q = state.query.trim().toLowerCase();
  if (!q) return true;
  return [p.title, p.place, p.region, p.type, p.desc, ...p.tags].join(" ").toLowerCase().includes(q);
}

function card(p) {
  const photos = p.photos && p.photos.length ? p.photos : (p.photo ? [p.photo] : []);
  const photo = el("div", { className: "photo" });
  photo.style.setProperty("--tone", p.tone);
  const ph = el("div", { className: "ph", textContent: p.place, "aria-hidden": "true" });
  photo.append(ph);
  if (photos.length) {
    let i = 0;
    const img = el("img", { alt: "", loading: "lazy" });
    const counter = el("span", { className: "counter" });
    const show = n => {
      i = (n + photos.length) % photos.length;
      img.src = photos[i];
      img.alt = p.title + ", " + p.place + " (photo " + (i + 1) + " of " + photos.length + ")";
      counter.textContent = (i + 1) + " / " + photos.length;
    };
    img.addEventListener("error", () => img.style.visibility = "hidden");   // coloured block shows through
    img.addEventListener("load", () => img.style.visibility = "visible");
    photo.prepend(img);
    show(0);
    if (photos.length > 1) {
      const nav = (cls, label, text, d) => {
        const b = el("button", { type: "button", className: "nav " + cls, textContent: text });
        b.setAttribute("aria-label", label + " photo of " + p.title);
        b.addEventListener("click", () => show(i + d));
        return b;
      };
      photo.append(nav("prev", "Previous", "\u2039", -1), nav("next", "Next", "\u203A", 1), counter);
    }
  }
  photo.append(el("span", { className: "badge", textContent: p.type }));

  const tags = el("ul", { className: "tags" }, p.tags.map(t => el("li", { textContent: t })));
  const foot = el("footer", {}, [
    el("span", { textContent: "Price on request" }),
    el("a", { href: "property.html?id=" + encodeURIComponent(p.id), textContent: "View details →" })
  ]);
  const body = el("div", { className: "body" }, [
    el("p", { className: "region", textContent: p.region }),
    el("h3", { className: "serif" }, [el("a", { href: "property.html?id=" + encodeURIComponent(p.id), textContent: p.title })]),
    el("p", { className: "desc", textContent: p.desc }),
    tags,
    foot
  ]);
  return el("article", { className: "card" }, [photo, body]);
}

function renderGrid() {
  const list = PROPERTIES.filter(matches);
  count.textContent = list.length + (list.length === 1 ? " residence" : " residences") +
    (state.region === "All" ? " across Italy" : " in " + state.region);
  grid.replaceChildren(...(list.length
    ? list.map(card)
    : [el("p", { className: "empty", textContent: "No residences match your search." })]));
}

search.addEventListener("input", e => { state.query = e.target.value; renderGrid(); });
api.getProperties()
  .then(data => { PROPERTIES = data; renderChips(); renderGrid(); })
  .catch(() => { count.textContent = "Could not load properties."; });

function setLang(lang) {
  window.CONFIG.API_URL = `data/properties-${lang}.json`; 
  api.getProperties()
    .then(data => { PROPERTIES = data; renderChips(); renderGrid(); })
    .catch(console.error);
  document.getElementById("current_lang").id = "";
  document.querySelector(`.${lang}`).id = "current_lang";
}