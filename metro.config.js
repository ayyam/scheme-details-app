const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);
config.resolver.unstable_enablePackageExports = false;
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  nullthrows: path.resolve(__dirname, 'node_modules/nullthrows'),
};

module.exports = withNativeWind(config, { input: './global.css' });
