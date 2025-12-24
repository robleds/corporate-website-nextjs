/** @type {import('next-sitemap').IConfig} */

module.exports = {
  siteUrl: process.env.SITE_URL || "https://www.solcopernico.com.br",
  generateRobotsTxt: true,
  exclude: ["/cliente"],
};
