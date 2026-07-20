const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const path = require('path');

const deps = require('../package.json').dependencies;

module.exports = (env, argv) => {
  const isDev = argv.mode === 'development';
  const publicPath = isDev ? 'http://localhost:3000/' : 'auto';

  return {
    entry: './host/src/index.js',
    mode: argv.mode || 'development',
    devServer: {
      port: 3000,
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
        name: 'host',
        remotes: {
          nav: 'nav@http://localhost:3003/remoteEntry.js',
          dashboard: 'dashboard@http://localhost:3001/remoteEntry.js',
          about: 'about@http://localhost:3002/remoteEntry.js',
          calculator: 'calculator@http://localhost:3004/remoteEntry.js'
        },
        shared: {
          react: { singleton: true, eager: true, requiredVersion: deps.react },
          'react-dom': { singleton: true, eager: true, requiredVersion: deps['react-dom'] },
          'react-router-dom': { singleton: true, eager: true, requiredVersion: deps['react-router-dom'] }
        }
      }),
      new HtmlWebpackPlugin({
        template: './host/public/index.html'
      })
    ],
    resolve: {
      extensions: ['.js', '.jsx']
    }
  };
};
