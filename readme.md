# 指令
1. `npm install`: 安裝 modules
1. `npm run dev`: 開發模式，使用 http://localhost:3000
1. `npm run build`: 將專案正式建構至 `/build/` 資料夾中

# 注意事項
1. 頁面統一放置在 `/pug/` 中， build 時會將所有在此資料夾底下的 pug 檔編譯成 html 但不包含子資料夾，所以 mixin 等其他檔案擺在 `/pug/includes/` 中或是另外在 `/pug/` 下新增其他資料夾
1. 新增頁面(pug)時需要先 `ctrl + c` 結束開發模式，無法即時新增
1. 手機與桌機頁面當成不同的兩頁製作，只是放在一起編譯跟管理，`tailwind.congig.js` 也是共用，請小心
1. 手機版頁面名稱為 `index-mobile` js 寫在 `/src/js/index-mobile.js`, less 在 `/src/less/style-mb.less`

# 上線相關
1. 上傳到香港 SFTP 的這個路徑 `/web/api.greenpeace.org.hk/htdocs/page/savelantau/`
1. SFMC (cloud page) 上的 page name 為 `zh-hk.2024.oceans.savelantau.signup`，mobile 版是 `zh-hk.2024.oceans.savelantau.signup.mobile` 
