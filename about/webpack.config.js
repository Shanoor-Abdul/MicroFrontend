const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

const deps = require('../package.json').dependencies;

module.exports = (env, argv) => {
  const isDev = argv.mode === 'development';
  const publicPath = isDev ? 'http://localhost:3002/' : 'auto';

  return {
    entry: './about/src/index.js',
    mode: argv.mode || 'development',
    devServer: {
      port: 3002,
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
        name: 'about',
        filename: 'remoteEntry.js',
        exposes: {
          './About': './about/src/About.js'
        },
        shared: {
          react: { singleton: true, requiredVersion: deps.react },
          'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
          'react-router-dom': { singleton: true, requiredVersion: deps['react-router-dom'] }
        }
      }),
      new HtmlWebpackPlugin({
        template: './about/public/index.html'
      })
    ],
    resolve: {
      extensions: ['.js', '.jsx']
    }
  };
};
