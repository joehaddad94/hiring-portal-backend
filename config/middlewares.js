module.exports = [
  "strapi::logger",
  "strapi::errors",
  "strapi::security",
  {
    name: "strapi::cors",
    config: {
      headers: "*",
      origin: ["https://hiring.sefactory.io"],
    },
  },
  "strapi::poweredBy",
  {
    name: "strapi::session",
    config: {
      secure: false,
    },
  },
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
];
