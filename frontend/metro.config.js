const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Limit worker threads to prevent OOM/VirtualAlloc failure on systems with low free RAM
config.maxWorkers = 2;

module.exports = config;
