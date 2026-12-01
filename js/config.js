/* Where the property data comes from.
   - Default: the static JSON file below (works on any static host).
   - To use a real API, set API_URL to your endpoint, e.g.
       "https://api.yourdomain.com/properties"
     The endpoint must return a JSON array shaped like data/properties.json
     (and allow CORS if it lives on another domain). */
window.CONFIG = {
  API_URL: "data/properties.json",
  CONTACT_EMAIL: "info@example.com", // Replace with your real enquiry inbox.
};
