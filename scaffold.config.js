// simple-scaffold v3 loads this file with import(), which wraps a CommonJS
// export in `default` and only unwraps it when it is a function, so the
// config has to be returned from one.
module.exports = () => ({
  component: {
    templates: ["templates/component"],
    output: "packages/atomic-elements/src/components",
  },
  package: {
    templates: ["templates/package"],
    output: "packages",
  },
});
