# 心域 Innera 官網改版計畫

2026-12-14 · Phase 1 驗收稿 · [進度與決策](REDESIGN_PROGRESS.md)

以 [V11 首頁](https://innera-home-v11.hccheng091.chatgpt.site/) 與下列四個子頁為設計依據。已核對 HTML、共用與各頁 CSS、互動腳本。以下尺寸為樣式規則，尚未實機驗證。原型網址是設計對照，正式新路由、文案及素材須經確認。

## 範圍與導覽

維持靜態 HTML、CSS、JavaScript。公開品牌站以個人使用與醫療合作為兩條主要動線。Logo 回首頁，主選單依序為個人使用、醫療合作、信任中心、關於心域，獨立「合作洽詢」連至醫療合作的 #connect。保留跳至主要內容、頁尾分組連結、聯絡與社群、雙商店、法律文件及 Cookie 設定。無帳號入口或後台開發。

| 現有入口 | V11 目標及子項目（依頁面順序） | 相容要求 |
|---|---|---|
| /、/index.html | [首頁](https://innera-home-v11.hccheng091.chatgpt.site/) 首屏、#why 痛點、#how 流程、#solutions 角色、#features 功能、#trust 信任、#connect 行動 | 保留兩入口及舊深連結。首屏主按鈕至醫療合作，次按鈕至個人使用 |
| /guide/guide.html、首頁下載區 | [個人使用](https://innera-home-v11.hccheng091.chatgpt.site/personal/) #life 日常、#features 功能、#visit 回診、#choice 分享、#start 入門、#download 下載 | 教學維持獨立網址，保留 #quick-start、#daily-record、#trend、#medicine、#summary |
| /clinician/clinician.html、首頁洽詢 | [醫療合作](https://innera-home-v11.hccheng091.chatgpt.site/healthcare/) #value 價值、#showcase 展示、#how 連結、#start 合作、#trust、#security、#connect 洽詢 | 舊 #connection 對照授權流程，#clinical-system 對照展示。舊頁入口保留 |
| /FAQ/faq-privacy.html、/privacy.html | [信任中心](https://innera-home-v11.hccheng091.chatgpt.site/trust/) #security 安全、#authorization 授權、#privacy 隱私、#faq 常見問題、#connect 聯絡 | 新增資訊入口，保留隱私 FAQ 與法律原文 |
| /about/about.html | [關於心域](https://innera-home-v11.hccheng091.chatgpt.site/about/) #story 故事、#mission 使命、#values 價值、#team 認識我們、#articles 文章、#contact 聯絡 | #about-motivation、#about-expectation 對照故事與使命。保留 #about-social、#about-timeline、#about-roadmap，位置待確認。團隊僅整體介紹 |

### 舊網址驗收清單

- 首頁保留 #home、#problem、#how-it-works、#feature-intro，分別對照首屏、#why、#how、#features。#brand-video、#download-app、#contact-us 須能到達影片、下載及表單。首頁新版 #connect 為分流區，不可讓舊洽詢連結只停在分流區。
- /FAQ/faq.html 及同目錄的 faq-emotion-trend.html、faq-diary.html、faq-medication.html、faq-privacy.html 全數保留，注意 FAQ 大小寫。保留 /privacy.html、/terms.html 原文。
- /articles/index.html 保留搜尋、分類與空狀態，mental-health-indicators.html 保留目錄、閱讀時間與表格捲動。保留 article-01.html、articles-template.html 既有轉向及 article-template.html 模板。文章尚未核准發布，不以預覽卡片當正式內容。
- 以 [sitemap.xml](../sitemap.xml) 11 筆路由及 [首頁導覽](../index.html#L65) 為回歸基準。逐一直接開啟含 fragment 的舊網址，確認內容可見且不被固定導覽遮擋。新舊並存或靜態相容頁方案及 canonical 待核定，不假設 Pages 有伺服器轉址。保留驗證檔、CNAME、robots.txt，核准公開後才評估索引及 sitemap。

## 素材對照

路徑相對專案根目錄。除已指明的影片外，均為候選配對，待核對實際畫面、版本、使用權及公開範圍。

| 區塊 | 既有檔案或來源 | 使用前檢查 |
|---|---|---|
| Header、Footer、頁籤 | favicon.png、images/app_logo.png、images/logo.jpg | 確認正式標誌版本、比例與透明背景，勿假設與原型 innera.webp 相同 |
| 首屏、角色與功能、個人使用 | images/home.jpg、images/快速紀錄.jpg、images/睡眠洞察.jpg、images/功能介紹/ | 實際 App 畫面與模擬資料標示，示意圖不可冒充實品 |
| 個人入門、回診與教學 | images/使用指南/、Video/心域 Innera—軟體介紹.mp4、Video/趨勢圖.mp4 | V11 個人頁指定軟體介紹影片。保留 [舊影片入口](../index.html#L335) 與教學媒體 |
| 下載 | images/Android QR code.png、images/ios QR code.png、[雙商店連結](../index.html#L355) | 分平台掃碼及點擊核對目的地 |
| 醫療展示 | images/clinician/ 下 clinic-dashboard.png、clinic-management.png、clinic-timeline.png、clinic-change.png | 依序候選總覽、管理、時間軸、變化。逐張排除真實個資與有效代碼，確認展示順序 |
| 信任、關於 | privacy.html、FAQ/faq-privacy.html、images/SDGs 3.4.avif、images/SDGs 10.2.avif | 法律內容作引用依據。SDGs 位置與圖示來源待確認，勿推論認證 |

## V11 共用設計規格

依 [style.css](https://innera-home-v11.hccheng091.chatgpt.site/style.css) 最後生效的規則。頁面專屬 CSS 優先核對，勿直接套用全域標籤樣式至舊頁。

| 項目 | 桌面基準 |
|---|---|
| 色彩 | 主藍 #34779f（末段覆寫）、標題 #214761、首屏標題 #193f5b、正文 #506d80、線條 #d5e5ef、淺底 #f4f9fd、授權綠 #2c7b70 |
| 字體 | Noto Sans TC、PingFang TC、Microsoft JhengHei、sans-serif。正文 16px / 1.85。首頁 H1 為 min(8.55cqw,53px) / 1.4，依 .copy 容器寬度，保留指定換行。H2 為 clamp(30px,2.75vw,41px) / 1.45，導言 18px |
| 版面 | 容器 min(86%,1240px) 置中。置頂列高 82px、背景 #fffffff5、模糊 14px。錨點預留 98px。一般區塊上下各 98px。首頁首屏 48%／52%，上 55px 下 86px。雙欄間隔 24px、距標題區 46px，流程四欄 |
| 按鈕 | 白字、字重 600、最小高 52px、左右 29px、框 1.5px、圓角 12px。導覽按鈕 44px、左右 24px、圓角 10px。主按鈕懸停上移 2px、底 #265e84。次按鈕底 #ffffffac、字 #326d94、無陰影，懸停白底深色字 |
| 卡片 | 基準圓角 24px。痛點卡底 #eff7fd／#edf8f5、內距 36px。功能區六欄網格，首尾強調卡各占三欄，其餘各占兩欄，內距 32px、白卡框 #dfecf5。信任條目直角分隔，洽詢卡內距 38px |

### 響應式與互動驗收

| 寬度（含上限） | 首頁與共用行為 |
|---|---|
| 1120px | 容器 90%，一般按鈕左右 20px，功能卡內距 22px |
| 930px | 列高 70px，主選單收合、洽詢保留，導覽按鈕最小高 40px，一般按鈕 46px。區塊上下 72px，流程兩欄，頁尾四欄 |
| 760px | 列高 65px，首屏及卡片單欄，區塊上下 60px，卡組上距 30px，頁尾兩欄。H1 為 min(8.9cqw,43px)，H2 為 clamp(24px,6.4vw,32px)，導言 16px |
| 380px | 按鈕 14px、左右 11px，導覽按鈕左右 9px，功能卡內距 18px |

子頁額外斷點（px）依原型各檔檢查兩側寬度，避免共用規則蓋過局部排版。

- 個人 personal/personal.css：1050、900、760。醫療 health.css：1120、980、760、410。
- 信任 trust/trust.css：1221–1260 特例、1220、930、760、540。關於 about/about.css：1000、760、390。
- [共用腳本](https://innera-home-v11.hccheng091.chatgpt.site/main.js) 的選單按鈕切換 aria-expanded，開啟聚焦首項，點選連結或外部收合，Escape 關閉並回焦。驗收跳至主要內容、焦點框 3px #186e88 外距 5px、減少動態時停用平滑捲動與過場。
- [個人頁腳本](https://innera-home-v11.hccheng091.chatgpt.site/personal/personal.js) 點截圖放大，關閉鍵或背景退出。點播放才載入影片，失敗顯示替代提示。[醫療頁腳本](https://innera-home-v11.hccheng091.chatgpt.site/health.js) 分組切換展示圖和 aria-pressed，支援檢視、縮放、關閉。另驗鍵盤、焦點返回及窄螢幕捲動。
- 原型 Cookie 對話框與醫療表單僅示意。保留 [正式同意流程](../index.html#L454) 的同意前不載入 GA4、拒絕、儲存、重新設定與撤回。全站涵蓋範圍待核定。保留 [洽詢欄位與蜜罐](../index.html#L399)、端點、必填、Email、送出鎖定、狀態提示。現有 [no-cors](../index.html#L720) 無法證明收件，後端驗證待確認。只用攔截請求或模擬回應測試。

## 分階段交付與驗收

每階段經使用者驗收再推進。以下為計畫，未授權執行。

| Phase | 範圍 | 通過條件 |
|---|---|---|
| 0 | 既有站稽核 | 路由、功能與風險基準可追溯 |
| 1 | dev 與設計盤點 | 兩份文件可核對原型、素材、路由與未決項，既有檔案不變 |
| 2 | 共用樣式、Header、Footer | 桌機、平板、手機及斷點兩側無溢出；選單、焦點、舊連結及 Cookie 入口可用，舊頁無樣式回歸 |
| 3 | 首頁 | V11 區塊順序、雙角色動線與舊錨點可達，真實素材已核准 |
| 4 | 醫療合作 | 展示切換、縮放、授權說明與模擬表單驗證通過，無敏感資料 |
| 5 | 個人使用 | 截圖、影片失敗提示、教學及雙平台下載可用 |
| 6 | 信任中心 | 授權、安全說明有依據，法律文件與 Cookie 設定可達 |
| 7 | 關於心域 | 團隊整體介紹、聯絡及核准文章入口正確 |
| 8 | FAQ、教學、法律與文章整合 | 舊路由與深連結逐一通過，法律原文不變，草稿不公開 |
| 9 | 全站測試 | RWD、鍵盤、資源、Console、同意與追蹤、表單模擬、SEO 及跨裝置檢查有紀錄 |
| 10 | 預覽驗收與發布規劃 | 確認版本、回復點與上線後檢查項目。正式部署與回復均另需授權 |
