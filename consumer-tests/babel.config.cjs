// Only used by Jest, to compile the test files and the @atomicjolt packages.
// A project-wide babel.config (not .babelrc) so it applies inside node_modules.
module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
    "@babel/preset-typescript",
  ],
};
