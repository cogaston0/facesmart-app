const backend = require('./backend/server');

if (require.main === module) {
  backend.startServer();
}

module.exports = backend;
