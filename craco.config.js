module.exports = {
    webpack: {
      configure: {
        resolve: {
          fallback: {
            "fs": false, //disables fs in browser environment
            "zlib": require.resolve("browserify-zlib"),
            "path": require.resolve("path-browserify"),
            "querystring": require.resolve("querystring-es3"),
            "stream": require.resolve("stream-browserify"),
            "buffer": require.resolve("browserify-buffer")
          }
        }
      }
    }
  };
  