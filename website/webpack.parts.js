/**
 * Webpack parts to be included in the main webpack.config.js file
 * @author Andrew Jarombek
 * @since 3/22/2018
 */

const MiniCssExtractPlugin = require("mini-css-extract-plugin");

exports.generateSourceMaps = ({type}) => ({
    devtool: type
});

/**
 * Configure the devServer to be run in the development environment
 * @param host - the hostname to run the dev server on - defaults to localhost
 * @param port - the part number to run the dev server on - defaults to 8080
 * @param contentBase - directory containing files that aren't built by webpack, such as the blog post data
 * @returns {{devServer: {}}}
 */
exports.devServer = ({ host, port = 8080, contentBase } = {}) => ({
    devServer: {
        host,
        port,
        static: contentBase,
        historyApiFallback: true,
        // react-hot-loader isn't compatible with React Router, so reload the page instead
        hot: false,
        // Only cover the page for errors, not warnings
        client: { overlay: { errors: true, warnings: false } }
    }
});

/**
 * Load a Sass stylesheet and compile it to CSS
 * @param include - files to whitelist for use of these loaders
 * @param exclude - files to blacklist from these loaders
 * @returns {{module: {rules: *[]}}}
 */
exports.loadSass = ({ include, exclude } = {}) => ({
    module: {
        rules: [
            {
                test: /\.scss$/,
                include,
                exclude,
                use: ["style-loader", "css-loader", "sass-loader"]
            }
        ]
    }
});

/**
 * Extract the CSS from being inlined with the JavaScript.  This Webpack config is used in
 * production environments to generate a separate CSS bundle
 * @param include - files to whitelist for use of these loaders
 * @param exclude - files to blacklist from these loaders
 * @returns {{module: {rules: *[]}, plugins: *}}
 */
exports.extractCSS = ({ include, exclude } = {}) => {

    const plugin = new MiniCssExtractPlugin({
        filename: 'client/[name].[contenthash].css'
    });

    return {
        module: {
            rules: [
                {
                    test: /\.css$/,
                    include,
                    exclude,
                    use: [MiniCssExtractPlugin.loader, "css-loader"]
                },
                {
                    test: /\.scss$/,
                    include,
                    exclude,
                    use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"]
                }
            ]
        },
        plugins: [plugin]
    }
};

/**
 * Load images into the bundle
 * @returns {{module: {rules: *[]}}}
 */
exports.loadImages = () => ({
    module: {
        rules: [
            {
                test: /\.(png|jpg|svg|gif)$/,
                type: 'asset/inline'
            }
        ]
    }
});

/**
 * Load fonts into the bundle
 * @returns {{module: {rules: *[]}}}
 */
exports.loadFonts = () => ({
    module: {
        rules: [
            {
                test: /\.(eot|ttf|woff|woff2|otf|ico)(\?v=\d+\.\d+\.\d+)?$/,
                type: 'asset/resource'
            }
        ]
    }
});