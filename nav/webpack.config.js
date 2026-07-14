const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

const deps = require('../package.json').dependencies;

module.exports = (env, argv) => {
  const isDev = argv.mode === 'development';
  const publicPath = isDev ? 'http://localhost:3003/' : 'auto';

  return {
    entry: './nav/src/index.js',
    mode: argv.mode || 'development',
    devServer: {
      port: 3003,
      historyApiFallback: true,
      hot: true,
      headers: {
        'Access-Control-Allow-Origin': '*'
      }
    },
    output: {
      publicPath,
      clean: true
    },
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          loader: 'babel-loader',
          exclude: /node_modules/,
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        },
        {
          test: /\.css$/i,
          use: ['style-loader', 'css-loader']
        }
      ]
    },
    plugins: [
      new ModuleFederationPlugin({
        name: 'nav',
        filename: 'remoteEntry.js',
        exposes: {
          './Nav': './nav/src/Nav.js'
        },
        shared: {
          react: { singleton: true, requiredVersion: deps.react },
          'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
          'react-router-dom': { singleton: true, requiredVersion: deps['react-router-dom'] }
        }
      }),
      new HtmlWebpackPlugin({
        template: './nav/public/index.html'
      })
    ],
    resolve: {
      extensions: ['.js', '.jsx']
    }
  };
};
