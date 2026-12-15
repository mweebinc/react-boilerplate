module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.resolve.alias = {
        ...webpackConfig.resolve.alias,
        "react$": require.resolve("react"),
        "react/jsx-runtime": require.resolve("react/jsx-runtime"),
        "react/jsx-dev-runtime": require.resolve("react/jsx-dev-runtime"),
        "react-dom$": require.resolve("react-dom"),
        "react-dom/client": require.resolve("react-dom/client"),
      };

      return webpackConfig;
    },
  },
};