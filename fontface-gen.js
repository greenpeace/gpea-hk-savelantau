var fs          = require('fs');
var path        = require('path');
var fontfacegen = require('fontfacegen');

var source = path.join(__dirname, 'src');
var dest   = './src/static';
var font  = path.join(source, 'static/MStiffHeiHK.otf');

var result = fontfacegen({
    source: font,
    dest: dest,
});

console.log(font)