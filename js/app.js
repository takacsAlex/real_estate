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
  const photo = el("div", { className: "photo" });
  photo.style.setProperty("--tone", p.tone);
  const ph = el("div", { className: "ph", textContent: p.place, "aria-hidden": "true" });
  photo.append(ph);
  if (p.photo) {
    const img = el("img", { src: p.photo, alt: p.title + ", " + p.place, loading: "lazy" });
    img.addEventListener("error", () => img.remove());   // fall back to the coloured block
    img.addEventListener("load", () => ph.remove());
    photo.prepend(img);
  }
  photo.append(el("span", { className: "badge", textContent: p.type }));

  const tags = el("ul", { className: "tags" }, p.tags.map(t => el("li", { textContent: t })));
  const foot = el("footer", {}, [
    el("span", { textContent: "Price on request" }),
    el("a", { href: "#contact", textContent: "Enquire →" })
  ]);
  const body = el("div", { className: "body" }, [
    el("p", { className: "region", textContent: p.region }),
    el("h3", { className: "serif", textContent: p.title }),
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
