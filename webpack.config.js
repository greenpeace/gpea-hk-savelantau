const path = require('path');
const glob = require('glob');
const webpack = require('webpack');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const FileManagerPlugin = require('filemanager-webpack-plugin');
const ImageMinimizerPlugin = require('image-minimizer-webpack-plugin');

const DEV_MODE = process.env.NODE_ENV === 'development';

let config = {
  context: path.resolve(__dirname, 'src'),
  // 設定進入點的檔案路徑和檔名，在 js 中可設定要引入的其他 js 或 less, css 等
  // 將按照 mudule 中的設定解析引入的檔案並且編譯
  entry: {
    index: './js/index.js',
    main: './js/main.js',
    'index-mobile': './js/index-mobile.js',
  },
  // 設定輸出點
  output: {
    publicPath: DEV_MODE ? 'auto' : 'https://api.greenpeace.org.hk/page/savelantau/',
    path: path.resolve(__dirname, 'build'), //編譯輸出資料夾
    filename: 'assets/js/[name].js?[hash:8]', //entry 的 js 檔名與在輸出資料夾中的路徑
    assetModuleFilename: 'assets/images/[name][ext]?[hash]', //其他資源資料夾路徑
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), //將 @ 當作 src 這個目錄的代號，可用於開發中的各種路徑
    },
  },
  module: {
    rules: [
      {
        //entry 中引入 .css 時讀取 css 格式的 loader，MiniCssExtractPlugin 則是重新編譯檔案到底下設定的路徑，如果沒有它則會直接寫進網頁
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
        //exclude: path.resolve(__dirname, "node_modules"),
      },
      {
        test: /\.less$/,

        use: [
          {
            //loader 順序從後到前，依序為解讀 less 格式為 css 、 經過 postcss 處理、解讀 css 後編譯
            loader: MiniCssExtractPlugin.loader,
          },
          {
            loader: 'css-loader',
          },
          {
            loader: 'postcss-loader', //css 的功能擴充，這包是用來幫助 tailwind
          },
          {
            loader: 'less-loader',
          },
        ],
      },
      {
        test: /\.html$/,
        use: [
          {
            loader: 'html-loader',
            options: {
              attrs: ['img:src'],
            },
          }
        ],
      },
      {
        test: /\.pug$/,
        use: [
          {
            loader: '@webdiscus/pug-loader',
            options: {
              method: 'compile',
              esModule: false,
              data: {
                //可設定給 pug 用的變數
                deployDate: Date.now(),
                assetsPath: DEV_MODE ? 'assets/' : 'https://api.greenpeace.org.hk/page/savelantau/assets/',
                publicUrl: 'https://cloud.greenhk.greenpeace.org/'
              },
            },
          },
        ],
      },
      {
        test: /\.js$/, //把 es6 的 js 編成大家都看得懂
        exclude: path.resolve(__dirname, 'node_modules'),
        use: ['babel-loader'],
      },
      {
        //設定圖片檔案為資源，編譯時會放到 output 所設的路徑
        test: /\.(svg|png|jpg|gif)$/i,
        type: 'asset/resource',
        exclude: [
          //不經過 loader 的目錄
          path.resolve(__dirname, 'node_modules'),
          // path.resolve(__dirname, 'static'),
        ],
      },
    ],
  },
  plugins: [
    new CleanWebpackPlugin(), //編譯前清掉前次編譯的舊檔

    new CopyWebpackPlugin({
      //複製
      patterns: [
        { from: './static', to: './assets', noErrorOnMissing: true }, //將不經過 loader 的靜態資源複製到 build 中的指定目錄
      ],
    }),
    new MiniCssExtractPlugin({
      filename: 'assets/css/style.[name].css?[hash:8]', //設定 css 編譯路徑
    }),
  ],
  devServer: {
    compress: true,
    port: 3000,
    hot: false,
    client: {
      progress: true,
    },

    static: {
      directory: path.join(__dirname, 'build'),
    },
  },
};

if (!DEV_MODE) {
  
  // config.optimization = {
  //   minimizer: [
  //     new ImageMinimizerPlugin({
  //       exclude: /sprite/,
  //       minimizer: {
  //         implementation: ImageMinimizerPlugin.squooshMinify,
  //         options: {
  //           encodeOptions: {
  //             mozjpeg: {
  //               // That setting might be close to lossless, but it’s not guaranteed
  //               // https://github.com/GoogleChromeLabs/squoosh/issues/85
  //               quality: 100,
  //             },
  //             webp: {
  //               lossless: 1,
  //             },
  //             avif: {
  //               // https://github.com/GoogleChromeLabs/squoosh/blob/dev/codecs/avif/enc/README.md
  //               cqLevel: 0,
  //             },
  //           },
  //         },
  //       },
  //     }),
  //   ],
  // };

  //copy assets to deployed folder & delete old assets
  config.plugins.push(
    new CleanWebpackPlugin({
      verbose: true,
    })
    // new FileManagerPlugin({
    //   events: {
    //     onStart: {
    //       delete: [
    //         {
    //           source: '../../assets/{images,css,js}',
    //           options: { force: true },
    //         },
    //       ],
    //     },
    //     onEnd: {
    //       copy: [{ source: '../build/assets', destination: '../../assets' }],
    //     },
    //   },
    // })
  );
}

// 透過 glob 找出所有 pug 檔後用 for 迴圈寫入 plugins 裡面
glob.sync('./src/pug/*.pug').forEach((path) => {
  const start = path.indexOf('/pug/') + 5;
  const end = path.length - 4;
  const name = path.slice(start, end);
  let JSchunks = [name];
  if (name === 'index') JSchunks.push('main');
  config.plugins.push(
    new HtmlWebpackPlugin({
      template: './pug/' + name + '.pug',
      filename: name + '.html',
      inject: true,
      chunks: JSchunks, //設定要放進頁面的 js
      minify: {
        sortAttributes: true,
        collapseWhitespace: false,
        collapseBooleanAttributes: true,
        removeComments: true,
      },
    })
  );
});

module.exports = config;
