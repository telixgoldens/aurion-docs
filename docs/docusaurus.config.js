const config = {
  title: "Aurion Docs",
  tagline: "Meta Layer Credit Infrastructure",
  url: "https://aurion-docs.vercel.app", 
  baseUrl: "/",
  favicon: "img/aurion_svg.png",

 presets: [
  ["classic", {
    docs: {
      routeBasePath: "/", 
      sidebarPath: require.resolve("./sidebars.js"),
    },
    blog: false,
    theme: { customCss: require.resolve("./src/css/custom.css") },
  }],
],

  themeConfig: {
    navbar: {
      title: "AURION",
      items: [
        { to: "/", label: "Docs", position: "left" },
        { href: "/docs/static/Aurion_Protocol_Whitepaper.pdf", label: "Whitepaper", position: "left" },
        { href: "https://aurionprotocol.vercel.app", label: "Launch App", position: "right" }, 
      ],
    },
  },
};

module.exports = config;
