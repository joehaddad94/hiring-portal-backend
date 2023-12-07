// module.exports = ({ env }) => ({
//   host: env("HOST", "0.0.0.0"),
//   port: env.int("PORT", 1337),
//   proxy: true,
//   url: env("", "http://localhost:1337"),
//   app: {
//     keys: env.array("APP_KEYS"),
//   },
// });

module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  proxy: true,
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
  url: env("", "https://starfish-app-w6nrc.ondigitalocean.app/")
});
