const fs = require('fs');
const path = require('path');
const os = require('os');
const FTPS = require('ftps');

const ftpRemoteDir = '/web/api.greenpeace.org.hk/htdocs/page/savelantau';
const ftpConfigName = 'api_hk_cloud';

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


const upload_folder = function (settings, localDir) {
  // @see https://github.com/Atinux/node-ftps for arguments

  var ftps = new FTPS(settings);

  console.info(
    `Sync from \`${localDir}\` to \`${settings.protocol}://${settings.username}@${settings.host}:${settings.remoteDir}\``,
  );

  return ftps
    .mirror({
      localDir: localDir,
      remoteDir: settings.remoteDir,
      upload: true,
    })
    .cd(settings.remoteDir)
    .ls()
    .exec(function (err, res) {
      // err will be null (to respect async convention)
      // res is an hash with { error: stderr || null, data: stdout }
      if (err || res.error) {
        return console.log('Error on adding file:', err || res.error);
      } else {
        console.info('Successfully uploaded.');
        console.info(res.data);
      }
    });
};

console.log('content patched');

// upload the folder to FTP
let raw = fs.readFileSync(path.join(os.homedir(), '.npm-en-uploader-secret'));
let secrets = JSON.parse(raw);

let ftpSetting = secrets[ftpConfigName];
ftpSetting['remoteDir'] = ftpRemoteDir;
upload_folder(ftpSetting, buildFolder);
console.log('content uploaded');
