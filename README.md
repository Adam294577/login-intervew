# 帳號管理系統 — Vue 前端面試實作

以 Vue 3 + Vite + TypeScript 製作的帳號管理系統,串接公司提供的 REST API,包含登入驗證、帳號列表(統計、搜尋)與帳號的新增 / 編輯 / 刪除。

## 技術堆疊

| 類別 | 採用 |
| --- | --- |
| 框架 | Vue 3.5(`<script setup>` + Composition API) |
| 建置工具 | Vite 8 |
| 語言 | TypeScript |
| UI 元件 | Element Plus |
| 樣式 / RWD | Tailwind CSS v4 |
| 狀態管理 | Pinia |
| 路由 | Vue Router(含登入守衛) |
| HTTP | axios(封裝實例 + 攔截器) |

## 快速開始

```bash
# 1. 安裝套件(本專案使用 pnpm,亦可用 npm / yarn)
pnpm install

# 2. 設定環境變數:複製範本後填入你的英文名
cp .env.example .env
#   VITE_INTERVIEWER_NAME 請改成你的英文名(API 需以此 header 辨識身份)

# 3. 啟動開發伺服器(預設 http://localhost:5173)
pnpm dev

# 4. 建置正式版
pnpm build && pnpm preview
```

> npm 對應指令:`npm install` / `npm run dev` / `npm run build`。

## 環境變數

於專案根目錄建立 `.env`(可由 `.env.example` 複製):

| 變數 | 說明 |
| --- | --- |
| `VITE_API_BASE_URL` | API 服務位址 |
| `VITE_INTERVIEWER_NAME` | 面試者英文名。**所有 API 請求都會自動帶上 `interviewerName` header**,缺少則伺服器無法辨識身份。 |

## 登入說明

API 文件未提供登入端點,依題意「輸入任意 Email + 密碼即可登入」。
因此登入為**前端身份閘門**:登入成功時於前端產生 token 並持久化(localStorage / sessionStorage),
透過路由守衛控管存取,登出時清除 —— 完整展示 **登入 → 儲存 → 守衛 → 登出** 的 auth token 流程。
勾選「記住我」時 token 存入 localStorage(重開瀏覽器仍保留),否則僅存於 sessionStorage。

## 專案結構

```
src/
├─ api/            axios 實例與攔截器、帳號 API
│  ├─ request.ts   注入 interviewerName / token、統一錯誤與 401 處理
│  └─ account.ts   帳號 CRUD
├─ components/
│  ├─ layout/      AppHeader
│  └─ account/     StatCard、AccountCard、AccountFormDialog
├─ composables/    useDebounce(搜尋防抖)
├─ constants/      下拉選項(由 enum 產生)
├─ router/         路由表與登入守衛
├─ stores/         Pinia:auth(身份)、account(資料)
├─ types/          enum / interface / 顯示文字對應
└─ views/          LoginView、AccountListView
```

## 設計重點

- **API 串接**:axios 單一實例 + 攔截器集中處理身份 header、token 與錯誤提示,401 自動登出。
- **狀態管理**:`auth` 與 `account` 兩個 store 各司其職;統計數字與搜尋結果以 getter 計算,不另存重複 state。
- **型別**:角色 / 狀態以 `enum` 對應 API 合法值,DTO 以 `interface` 定義,顯示層做中文對應。
- **元件化**:列表頁負責資料流,卡片 / 統計 / 表單對話框為純展示元件,以 props / emit 溝通。
- **RWD**:卡片網格手機 1 欄、平板 2 欄、桌面 3 欄;搜尋列與工具列於窄螢幕自動堆疊。
- **體驗細節**:搜尋防抖(debounce)、載入 / 空資料 / 錯誤狀態、刪除二次確認、送出中鎖定按鈕避免重複送出。
- 表單對話框以 Vue 3.4+ 的 `defineModel` 雙向綁定顯隱狀態。

## 備註

- Element Plus 採全量導入以求穩定;正式專案可改用 `unplugin-vue-components` 按需導入以縮小打包體積。
- 帳號卡片日期欄位依後端回傳的 `createdAt` / `updatedAt` 顯示,若無對應欄位則自動隱藏。
