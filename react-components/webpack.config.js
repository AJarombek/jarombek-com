/**
 * Setup Webpack for bundling JavaScript and Sass files.
 * @author Andrew Jarombek
 * @since 11/16/2019
 */

const path = require("path");

module.exports = {
  entry: {
    components: path.join(__dirname, "components/index.js")
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /(node_modules)/,
        use: {
          loader: 'babel-loader'
        }
      },
      {
        test: /\.(png|jpg|svg|gif)$/,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 15000
          }
        }
      }
    ]
  },
  externals: {
    'react': 'react',
    'highlight.js': 'highlight.js',
    'react-jss': 'react-jss'
  },
  optimization: {
    // Apps that use the library minify it themselves
    minimize: false,
    splitChunks: {
      cacheGroups: {
        commons: {
          test: /[\\/]node_modules[\\/]/,
            name: 'vendor',
            chunks: 'initial'
        }
      }
    }
  },
  output: {
    path: path.join(__dirname, "dist/"),
    filename: '[name].js',
    publicPath: '',
    libraryTarget: 'umd',
    globalObject: 'this'
  }
};
