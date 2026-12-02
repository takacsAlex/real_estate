/* Property detail page.
   URL: property.html?id=7  ->  loads the list via js/api.js and shows property 7. */

const $ = id => document.getElementById(id);
const el = (tag, props = {}, children = []) => {
  const node = Object.assign(document.createElement(tag), props);
  children.forEach(c => node.append(c));
  return node;
};
const photosOf = p => (p.photos && p.photos.length ? p.photos : (p.photo ? [p.photo] : []));

function renderGallery(p, photos) {
  const main = $("g-main"), thumbs = $("g-thumbs");
  $("stage").style.setProperty("--tone", p.tone || "#2f4a3e");
  $("g-ph").textContent = p.place || "";
  let i = 0;

  if (!photos.length) {
    main.remove();
    $("g-prev").hidden = $("g-next").hidden = $("g-count").hidden = true;
    return;
  }

  const show = n => {
    i = (n + photos.length) % photos.length;
    main.src = photos[i];
    main.alt = p.title + ", " + p.place + " (photo " + (i + 1) + " of " + photos.length + ")";
    $("g-count").textContent = (i + 1) + " / " + photos.length;
    thumbs.querySelectorAll("button").forEach((b, k) =>
      k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  };

  main.addEventListener("error", () => main.style.visibility = "hidden");
  main.addEventListener("load", () => main.style.visibility = "visible");

  thumbs.replaceChildren(...photos.map((src, k) => {
    const b = el("button", { type: "button" }, [el("img", { src, alt: "", loading: "lazy" })]);
    b.setAttribute("aria-label", "Show photo " + (k + 1));
    b.addEventListener("click", () => show(k));
    return el("li", {}, [b]);
  }));

  const multi = photos.length > 1;
  $("g-prev").hidden = $("g-next").hidden = $("g-count").hidden = !multi;
  $("g-prev").addEventListener("click", () => show(i - 1));
  $("g-next").addEventListener("click", () => show(i + 1));
  show(0);
}

function renderSimilar(p, all) {
  const same = all.filter(x => x.region === p.region && x.id !== p.id).slice(0, 3);
  const list = same.length ? same : all.filter(x => x.id !== p.id).slice(0, 3);
  $("s-region").textContent = same.length ? p.region : "Italy";
  $("p-similar").replaceChildren(...list.map(x => {
    const first = photosOf(x)[0];
    const thumb = el("div", { className: "thumb" }, first ? [el("img", { src: first, alt: "", loading: "lazy" })] : []);
    thumb.style.setProperty("--tone", x.tone || "#2f4a3e");
    return el("a", { className: "mini", href: "property.html?id=" + encodeURIComponent(x.id) }, [
      thumb,
      el("div", { className: "t" }, [el("strong", { textContent: x.title }), el("span", { textContent: x.place + ", " + x.region })]),
    ]);
  }));
}

function render(p, all) {
  document.title = p.title + " | Casa Aurea";
  $("p-region").textContent = p.region;
  $("p-title").textContent = p.title;
  $("p-place").textContent = p.place;
  $("p-type").textContent = p.type;
  $("p-desc").textContent = p.desc;
  $("p-tags").replaceChildren(...(p.tags || []).map(t => el("li", { textContent: t })));
  renderGallery(p, photosOf(p));
  renderSimilar(p, all);
  $("status").hidden = true;
  $("property").hidden = false;
}

(async function init() {
  const id = new URLSearchParams(location.search).get("id");
  const status = $("status");
  if (!id) { status.textContent = "No property selected."; return; }
  try {
    const all = await api.getProperties();
    const p = all.find(x => String(x.id) === String(id));
    if (!p) { status.textContent = "Property not found."; return; }
    render(p, all);
  } catch (err) {
    console.error(err);
    status.textContent = "Could not load this property.";
  }
})();
