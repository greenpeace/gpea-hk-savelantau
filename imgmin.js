const imagemin = require('./node_modules/imagemin/index.js');
const imageminJpegtran = require('./node_modules/imagemin-jpegtran/index.js');
const imageminPngquant = require('imagemin-pngquant');

const files = await imagemin(['src/images/*.{jpg,png}'], {
	destination: 'build/images',
	plugins: [
		imageminJpegtran(),
		imageminPngquant({
			quality: [0.6, 0.8]
		})
	]
});

console.log(files);