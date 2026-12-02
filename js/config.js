window.CONFIG = {
  API_URL: `data/properties-en.json`,
  PROPERTY_URL: "",
};

function setLang(lang) {
  window.CONFIG = {
  API_URL: `data/properties-${lang}.json`,
  PROPERTY_URL: "",
  };
  document.getElementById("current_lang").id = "";
  console.log("test");
  document.querySelector(`.${lang}`).id = "current_lang";
}