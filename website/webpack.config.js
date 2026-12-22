/**
 * The webpack configuration
 * @author Andrew Jarombek
 * @since 3/20/2018
 */

const path = require("path");
const HtmlWebPackPlugin = require("html-webpack-plugin");
const { merge } = require("webpack-merge");
const webpack = require("webpack");
const CopyPlugin = require("copy-webpack-plugin");
const ESLintPlugin = require("eslint-webpack-plugin");

const parts = require("./webpack.parts");

// Define paths for the entry point of the app and the output directory
const PATHS = {
    client: path.join(__dirname, 'src/client/index.js'),
    public: path.join(__dirname, 'src/client/public'),
    build: path.join(__dirname, 'dist')
};

const ENV = JSON.stringify(process.env.BUILD_ENV || 'production');

console.log(`BUILD ENV = ${ENV}`);

/**
 * Configuration shared between all environments
 */
const commonConfig = merge([
    {
        entry: {
            bundle: PATHS.client
        },
        output: {
            path: PATHS.build,
            publicPath: '/',
            filename: 'client/[name].[contenthash].js',
            assetModuleFilename: 'client/[hash][ext]'
        },
        module: {
            rules: [
                {
                    test: /\.js$/,
                    exclude: /(node_modules)/,
                    loader: "babel-loader",
                    options: {
                        cacheDirectory: true,
                        // Cypress collects code coverage from local builds
                        plugins: process.env.BUILD_ENV === 'local' ? ['istanbul'] : []
                    }
                },
                {
                    test: /\.html$/,
                    use: {
                        loader: "html-loader"
                    }
                },
                {
                    test: /\.md|txt|xml$/,
                    loader: "ignore-loader"
                }
            ]
        },
        plugins: [
            new HtmlWebPackPlugin({
                template: "./src/client/index.html",
                filename: "./index.html",
                favicon: "./src/client/assets/favicon.ico"
            }),
            new CopyPlugin({
                patterns: [{ from: PATHS.public }]
            }),
            new webpack.DefinePlugin({
                'process.env.NODE_ENV': ENV
            }),
            new ESLintPlugin({
                failOnError: false
            })
        ],
        optimization: {
            splitChunks: {
                cacheGroups: {
                    commons: {
                        test: /[\\/]node_modules[\\/]/,
                        name: 'vendor',
                        chunks: 'initial'
                    }
                }
            }
        }
    },
    parts.generateSourceMaps({ type: 'source-map' }),
    parts.loadFonts(),
    parts.loadImages(),
    parts.extractCSS()
]);

/**
 * Configuration specific to a development environment
 */
const devConfig = merge([
    {
        mode: "development",
        performance: {hints: false}
    },
    parts.devServer({
        host: process.env.HOST,
        port: process.env.PORT,
        contentBase: PATHS.build
    })
]);

/**
 * Configuration specific to a production environment
 */
const prodConfig = {
    mode: "production"
};

module.exports = ({ webpack_env }) => {
    console.info(`WEBPACK ENV = ${webpack_env}`);
    return merge(commonConfig, webpack_env === "production" ? prodConfig : devConfig);
};
