# 拉屎狗 Let's Go 職場續命手帳

一本可以在網頁上翻頁的上班族手帳：每個月有月曆、Let's Glow、Let It Go、How's It Going 四頁，可以蓋印章、用橡皮擦擦掉、直接打字。

- 沒登入：可以直接使用，資料只存在這台電腦的瀏覽器。
- 用 Google 登入：資料存到雲端，換電腦、換手機都看得到。第一次登入時，試用時寫的內容會自動搬上雲端。

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 手帳的畫面與所有互動 |
| `cloud.js` | Google 登入與雲端存檔（Firebase） |
| `firebase-config.js` | Firebase 專案的設定值 |
| `firestore.rules` | 雲端資料庫的安全規則：每個人只能讀寫自己的手帳 |
| `assets/` | 插圖、印章、橡皮擦等圖片 |

## 設定 Firebase

1. 在 [Firebase 主控台](https://console.firebase.google.com) 建立專案。
2. Authentication → Sign-in method → 啟用 **Google**。
3. Authentication → Settings → **Authorized domains** → 加入 `你的帳號.github.io`。
4. Firestore Database → 建立資料庫（正式版模式）→ **Rules** 分頁貼上 `firestore.rules` 的內容 → 發布。
5. 專案設定 → 你的應用程式 → 網頁應用程式，把 `firebaseConfig` 貼進 `firebase-config.js`。

## 上線

Settings → Pages → Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`。
