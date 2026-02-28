module.exports = function (api) {
  api.cache(true);

  const plugins =
    process.env.NODE_ENV === 'test' ? [] : ['react-native-reanimated/plugin'];

  return {
    presets: ['babel-preset-expo'],
    plugins,
  };
};

