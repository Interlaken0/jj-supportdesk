// Migration registry: every migration file is imported here in version
// order. Static imports are required because the main bundle is built
// into a single out/main/index.js, so directory scanning cannot work.

module.exports = [
  require('./001-initial-schema.js'),
];
