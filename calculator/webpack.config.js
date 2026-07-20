const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

const deps = require("../package.json").dependencies;

module.exports = (env, argv) => {
  const isDev = argv.mode === "development";
  const publicPath = isDev ? "http://localhost:3004/" : "auto";

  return {
    entry: "./calculator/src/index.js",
    mode: argv.mode || "development",

    devServer: {
      port: 3004,
      historyApiFallback: true,
      hot: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },

    output: {
      publicPath,
      clean: true,
    },

    module: {
      rules: [
        {
          test: /\.jsx?$/,
          loader: "babel-loader",
          exclude: /node_modules/,
          options: {
            presets: ["@babel/preset-env", "@babel/preset-react"],
          },
        },
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"],
        },
      ],
    },

    plugins: [
      new ModuleFederationPlugin({
        name: "calculator",
        filename: "remoteEntry.js",

        exposes: {
          "./Calculator": "./calculator/src/Calculator.js",
        },

        shared: {
          react: {
            singleton: true,
            requiredVersion: deps.react,
          },
          "react-dom": {
            singleton: true,
            requiredVersion: deps["react-dom"],
          },
          "react-router-dom": {
            singleton: true,
            requiredVersion: deps["react-router-dom"],
          },
        },
      }),

      new HtmlWebpackPlugin({
        template: "./calculator/public/index.html",
      }),
    ],

    resolve: {
      extensions: [".js", ".jsx"],
    },
  };
};