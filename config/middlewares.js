module.exports = [
  "strapi::errors",
  "strapi::security",
  {
    name: 'strapi::cors',
    config: {
      enabled: true,
      headers: '*',
      origin: ['https://starfish-app-w6nrc.ondigitalocean.app']
    }
  },
  "strapi::poweredBy",
  {
    name: "strapi::session",
    config: {
      secure: false,
    },
  },
  "strapi::logger",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
];
