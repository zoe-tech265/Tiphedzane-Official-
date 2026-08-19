// cPanel Node.js Selector Application Startup File
// This file serves as the main entry point for cPanel Phusion Passenger and Node.js environments.

const path = require('path');
const fs = require('fs');

// Ensure production environment defaults
process.env.NODE_ENV = process.env.NODE_ENV || 'production';
process.env.PORT = process.env.PORT || 3000;

const bundledServerPath = path.join(__dirname, 'dist', 'server.cjs');

if (!fs.existsSync(bundledServerPath)) {
  console.error('❌ Build Error: dist/server.cjs was not found.');
  console.error('Please run "npm run build" to compile the application before starting.');
  process.exit(1);
}

// Execute pre-compiled production server
require(bundledServerPath);
