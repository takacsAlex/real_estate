# Casa Aurea: Luxury Real Estate in Italy

A static website that presents a curated selection of luxury properties across Italy: villas, palazzi, estates, masserie, chalets and city penthouses. It is plain HTML, CSS and JavaScript with no build step and no dependencies. The properties are loaded at runtime with `fetch` from a JSON file or from your own API.

## Features

- Responsive property grid, built in the browser from JSON data
- Filter by region and free-text search (place, type, description, features)
- Photo gallery on every card with previous/next buttons and a photo counter
- Property data loaded through a small API client, so the data source can be swapped without touching the page code
- Graceful fallback: if a photo is missing, a coloured block with the place name is shown

## How it works

1. `index.html` loads `config.js`, `api.js` and `app.js`.
2. `app.js` calls `api.getProperties()`, which fetches the URL in `CONFIG.API_URL`.
3. The returned list is filtered by the selected region and the search text, and each match is rendered as a card by the `card(p)` function in `js/app.js`.
4. Each card links to `property.html?id=<id>`. `js/property.js` reads the `id` from the URL, loads the same list through `api.js`, and renders the matching property.

Filtering and rendering happen entirely in the browser. The selected region and search text are kept in the `state` object at the top of the UI code in `app.js`, and `matches(p)` decides whether a property is shown.

## Data format

`data/properties.json` is an array of property objects:

```json
{
  "id": 1,
  "title": "Villa on Lake Como",
  "place": "Tremezzina",
  "region": "Lombardy",
  "type": "Lakefront villa",
  "tone": "#1f3b4d",
  "tags": ["Private jetty", "Terraced gardens"],
  "desc": "A historic lakeside villa with terraced gardens stepping down to the water.",
  "photos": [
    "images/property-01-1.svg",
    "images/property-01-2.svg",
    "images/property-01-3.svg"
  ]
}
```

| Field    | Type     | Description                                                                 |
|----------|----------|-----------------------------------------------------------------------------|
| `id`     | number   | Unique id, used in the detail page URL                                      |
| `title`  | string   | Property name                                                               |
| `place`  | string   | Town or locality                                                            |
| `region` | string   | Italian region. Each distinct value becomes a filter button                 |
| `type`   | string   | Property type, shown as a badge                                             |
| `tone`   | string   | Hex colour shown behind the photo while it loads or if it is missing       |
| `tags`   | string[] | Short feature labels                                                        |
| `desc`   | string   | Short description                                                           |
| `photos` | string[] | Image paths or URLs, shown in the gallery in this order                     |

To add a property, append an object to the array with a new unique `id`. New regions get a filter button automatically.

## Using your own API

Edit `js/config.js`:

```js
window.CONFIG = {
  API_URL: "https://api.example.com/properties", 
  PROPERTY_URL: ""
};
```

The endpoint must return JSON in the format above. If the API is on another domain it must send the appropriate CORS headers. All requests go through `js/api.js`, so any authentication or custom headers can be added in that one place.

## Photos

The project ships with generated SVG illustrations, three per property, in `images/`. They are not photographs. To use real photos:

1. Put the image files in `images/`, or use full URLs.
2. List them in the `photos` array of each property in `data/properties.json`.

Only use photos you own or have the right to publish. `tools/generate-images.js` regenerates the illustrations (`node tools/generate-images.js`) and rewrites the `photos` lists, so do not run it after you have added your own photos.

## Notes

- All properties, descriptions and the "Price on request" label are sample content. Replace them with your own listings before publishing.
- Fonts (Cormorant Garamond, Inter) are loaded from Google Fonts. Without a connection the browser falls back to system fonts.
- Works in current versions of Chrome, Firefox, Safari and Edge.