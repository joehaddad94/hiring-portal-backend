// module.exports = ({ env }) => ({
//   // proxy: true,
//   // url: env('APP_URL'), // Sets the public URL of the application.
//   host: env("HOST", "localhost"),
//   port: env.int("PORT", 1337),
//   app: {
//     keys: env.array('APP_KEYS')
//   },
// });

const cronTasks = require("../../cron-tasks");

module.exports = ({ env }) => ({
  host: env("HOST", "0.0.0.0"),
  proxy: true,
  port: env.int("PORT", 1337),
  app: {
    keys: env.array("APP_KEYS"),
  },
  cron: {
    enabled: true,
    tasks: cronTasks,
  },
  url: env("", "https://stingray-app-wu3ut.ondigitalocean.app/"),
});
