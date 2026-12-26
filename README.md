# I-Chun Chen — 學術個人網站（可上線檔案）

一個純靜態、雙語（English / 繁體中文）的學術個人網站。無需伺服器或建置工具，直接把這個資料夾上傳即可上線。

## 檔案說明

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 首頁。**英文內容直接寫在這裡。** |
| `script.js` | 首頁的中文內容（`window.PAGE_ZH`）。 |
| `projects.html`、`project-*.html`、`community-impact.html` | 內頁。英文寫在 HTML，中文寫在同一個檔案最下面的 `window.PAGE_ZH`。 |
| `caring.html` | CARING 研究網絡頁。成員須書面同意後才能列名。 |
| `pilot-heat.html` | 杜塞道夫研究招募頁，十種語言都在同一個檔案。 |
| `card.html` | 電子名片。 |
| `llms.txt` | 給 AI 工具讀的網站摘要。改了「關於」第一段或新增頁面時一起改。 |
| `styles.css` | 所有頁面共用的樣式。改顏色只要改最上面的 `:root`。 |
| `site.js` | 所有頁面共用的語言切換、手機選單，以及導覽列與頁尾的中文。 |
| `img/photos/` | 網頁實際使用的照片（640 與 1280 px 兩種尺寸）。 |
| `img/projects/` | 照片原檔。 |

## 改內容（最常用）

每段文字都有一個 `data-i18n="鍵名"`。改英文：在 HTML 找到那段直接改。改中文：用同一個鍵名，在 `script.js`（首頁）或該頁最下面的 `PAGE_ZH`（內頁）裡改。

- 加**論文**：在 `index.html` 的對應年份下複製一個 `<li>` 來改，並更新 `pub.intro` 的篇數（中英文都要）。代表作可在論文下方加 `<dl class="sum">` 三句摘要（問題、發現、意義）。
- 改了 `styles.css`、`site.js` 或 `script.js` 之後，把 HTML 裡的 `?v=` 版本號一起改掉，訪客才會看到新版。
- 中文用語：全站用「臺灣」「老年學」「永續」「泰國老人事務廳」「可信任中介者」。

## 語言切換

右上角按鈕切換，選擇會記在瀏覽器裡並套用到所有頁面，預設英文。要直接給人中文版連結，在網址後面加 `?lang=zh`，例如 `https://ichunchen.org/?lang=zh`。

## 上線方式（擇一）

**A. Netlify（最簡單，拖放即上線）**
1. 到 app.netlify.com → Add new site → Deploy manually
2. 把整個 `ichunchen-website` 資料夾拖進去即可，會立刻得到一個網址。

**B. GitHub Pages**
1. 建一個 repo，把這三個檔案推上去。
2. Settings → Pages → Source 選 `main` 分支根目錄 → 存檔，幾分鐘後上線。

**C. Vercel**
1. vercel.com → Add New → Project → 匯入 repo（或 `vercel` CLI 在資料夾內執行）。
2. 框架選「Other」，無需 build 指令，直接部署。

**換自有網域 / 取代現有 Notion 站**：上述任一平台都可綁定 `ichunchen.org`，在平台的 Domain 設定加入網域，並到你的網域商把 DNS 指向平台即可（取代目前指向 Notion 的設定）。

## 備註

- 字體用 Google Fonts（Source Sans 3／Noto Sans TC），需連網載入；離線時會自動退回系統字體。
- 內容取自你的現有網站（ichunchen.org），未虛構。公開 email 沿用網站上的 `smartechagingsolutions@gmail.com`。
- 網站鎖為明亮版面，不受瀏覽器深色模式影響。
