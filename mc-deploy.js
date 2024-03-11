const fs = require('fs');
const path = require('path');


// require('dotenv').config({ path: `./.env.${process.env.NODE_ENV}` });
// console.log(`NODE_ENV: ./.env.${process.env.NODE_ENV}`);

const buildFolder = path.join(__dirname, 'build');

let indexHtmlFilePath = path.join(buildFolder, 'index.html');
let fbuf = fs.readFileSync(indexHtmlFilePath);
let content = fbuf.toString();
content = content.replace(/\.\/assets/g, 'assets');
content = content.replace(/assets/g, 'https://api.greenpeace.org.hk/page/savelantau/assets');
content = content.replace(/(?<=const desktopURL = ).*(?<!;)/, '"https://cloud.greenhk.greenpeace.org/savelantau"');
content = content.replace(/(?<=const mobileURL = ).*(?<!;)/, '"https://cloud.greenhk.greenpeace.org/savelantau_mobile"');

// output to the file
fs.writeFileSync(path.join(__dirname, 'build', 'index.mc.html'), content);

indexHtmlFilePath = path.join(buildFolder, 'index-mobile.html');
fbuf = fs.readFileSync(indexHtmlFilePath);
content = fbuf.toString();
content = content.replace(/\.\/assets/g, 'assets');
content = content.replace(/assets/g, 'https://api.greenpeace.org.hk/page/savelantau/assets');
content = content.replace(/(?<=const desktopURL = ).*(?<!;)/, '"https://cloud.greenhk.greenpeace.org/savelantau"');
content = content.replace(/(?<=const mobileURL = ).*(?<!;)/, '"https://cloud.greenhk.greenpeace.org/savelantau_mobile"');

// output to the file
fs.writeFileSync(path.join(__dirname, 'build', 'index-mobile.mc.html'), content);