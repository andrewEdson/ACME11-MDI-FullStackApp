module.exports = function override(config) {
    config.resolve.fallback = {
      "zlib": require.resolve("browserify-zlib"),
      "path": require.resolve("path-browserify"),
      "querystring": require.resolve("querystring-es3"),
      "stream": require.resolve("stream-browserify"),
      "buffer": require.resolve("browserify-buffer")
    };
    return config;
  };
