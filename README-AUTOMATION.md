# Multiverse Atlas — GitHub Actions 每日自動更新

這是原版網站的增量安裝包，而非覆蓋整站。它新增「每日更新」頁面、Python 資料同步程式、測試及 GitHub Pages 工作流程。不改寫原本的角色／宇宙／作品／戰力資料，亦不使用 API Key。

## 安裝（Mac 終端機）

1. 先在既有 Git 專案中執行 `git status`。如果有尚未提交的變更，先確認並保存；不要直接 checkout 或 reset。執行 `git pull --ff-only origin main`。
2. 將 ZIP 解壓縮到 Downloads（若已解壓可跳過）：
   `unzip ~/Downloads/Multiverse-Atlas-Automation.zip -d ~/Downloads`
3. 執行安裝：
   `python3 ~/Downloads/atlas-automation-patch/install.py ~/Projects/multiverse-atlas`
   若你放在其他位置，調整最後一個路徑。
4. 在專案根目錄測試：
   `python3 -m unittest discover -s scripts -p 'test_*.py' -v`
   `python3 -m http.server 8000`
   開啟 http://localhost:8000/#updates，應看到尚未掃描的每日更新頁。按 Ctrl+C 結束。
5. **將 Pages 的來源切換為 GitHub Actions**（保留公開網址）。到 Repository Settings → Pages → Build and deployment → Source → GitHub Actions。或執行：
   `gh api --method PUT 'repos/{owner}/{repo}/pages' -f build_type=workflow`
6. 執行 `git status` 及 `git diff` 確認變更。使用 `git add index.html app.js i18n.js .gitignore live-updates.js live-updates.css .github/workflows/marvel-daily.yml scripts generated`，接著 `git commit -m "Add daily Marvel discovery pipeline"` 和 `git push origin main`。
7. 在 GitHub Actions 中開啟 **Marvel daily updates and Pages**，看第一個工作是否完成。也可在終端機輸入 `gh run list --workflow marvel-daily.yml --limit 5`。如推送未觸發，手動執行 `gh workflow run marvel-daily.yml --ref main`；再查看執行結果。
8. 成功後原本的 Pages URL 會出現「每日更新」。自動排程是 UTC 00:17（台灣 08:17），GitHub 可能因負載延遲。

## 取資料、去重、發布

- Marvel RSS：只保存官方新聞標題、日期、連結，不複製原文內容。按 URL 分類；未分類列入其他新聞。RSS 可偵測新公告，不保證每筆電影、漫畫期數、角色都會發布公告。
- Wikidata Query Service：電影/電視作品限 MCU franchise 或選定 Marvel 製作公司，出版品以 Marvel Comics 為 publisher，人物限 Wikidata 的 Marvel Universe / MCU fictional character 關聯。保存多語標題、短描述、來源日期、QID 連結。不是完整的官方漫畫或人物目錄；可能缺少欄位或有不正確的社群編輯。
- 第一次成功掃描建立 baseline，不把所有舊作品稱為新作。後續依來源 ID 與欄位變動標記 new/updated；不會把同名變體合併。日期變動亦會標記。可按類別及搜尋。原始來源日期可能不精確，不等於劇情時間或官方上映日期。
- 某來源無法存取、讀不到或查詢達上限，保留該來源舊資料並標記失敗；其他來源繼續。不會把無回應當成無新資料。首次執行需觀察 Actions 日誌，若來源被擋或變更，要修正資料源。
- 快照為 generated/atlas-updates.json，產生同內容的 atlas-updates.js 供靜態網站讀取。Actions bot 提交快照後，**同一工作流程直接部署 Pages artifact**；不依賴 GITHUB_TOKEN 的 push 觸發第二個工作流程。
- 每次人工修改 main 也會部署，並同步來源。排程快照會在 main 上產生 bot commit；自己更新程式前先 git pull --ff-only。
- 每日同步不代表自動撰寫百科。詳細劇情、角色能力、變體、連續性及戰力資料須查原作或官方資訊之後手動加入正式資料庫，避免自動錯誤。RSS 與 Wikidata 可能有重複候選或不同身份，此處不跨來源自動合併。

## Troubleshooting

- Actions 顯示 403 / push rejected：確認工作流程具有 contents: write，Settings → Actions → General 是否允許 GitHub Actions 執行；分支保護規則可能阻止 bot 更新。不要強制 push。若人手提交造成 non-fast-forward，完成 pull 後重新執行 workflow。
- API 或 RSS source error：注意各來源的最後成功時間，查看 Fetch and merge sources 日誌。不能保證外部服務永遠允許 GitHub Runner 存取；首次真實網路執行需由你的 Repository 完成。
- Pages 部署失敗：確認 Pages Source 是 GitHub Actions，查看 deploy job；同一 workflow 的 update job 必須成功。
- 公開 repository 可能因長期無活動而自動停用排程，必要時在 Actions 頁重新啟用。
- 不要把 API token 寫入公開 JS 或 commit。這版不需要 secret。

資料源： https://www.marvel.com/rss/feed · https://query.wikidata.org/ · https://www.wikidata.org/
GitHub Pages 自訂 workflow 說明：https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

原作品相關識別資訊屬相應權利人；保留非官方粉絲網站聲明與來源連結。
