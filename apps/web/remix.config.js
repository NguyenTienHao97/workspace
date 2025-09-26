module.exports = {
  appDirectory: "app",
  assetsBuildDirectory: "public/build",
  publicPath: "/build/",
  serverBuildPath: "build/index.js",
  tailwind: true,
  postcss: true,
  routes: {
    index: {
      path: "/",
      component: "routes/index.tsx",
    },
  },
};