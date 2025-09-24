module.exports = [
  "strapi::logger",
  "strapi::errors",
  "strapi::security",
  {
    name: "strapi::cors",
    config: {
      headers: "*",
      origin: [
        "https://hiring.sefactory.io",
        "https://se-factory-hiring-portal.vercel.app",
        "https://stingray-app-wu3ut.ondigitalocean.app",
        "http://localhost:3000",
        "http://localhost:1337",
      ],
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
