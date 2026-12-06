// JAL 主要路線データベース（片道区間基本マイル・路線倍率）
const ROUTES = [
    // 国内線：東京（羽田）発着
    { id: 'hnd-oka', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 那覇', keywords: '東京 羽田 那覇 沖縄 HND OKA', miles: 984, multiplier: 2 },
    { id: 'hnd-isg', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 石垣', keywords: '東京 羽田 石垣 沖縄 HND ISG', miles: 1224, multiplier: 2 },
    { id: 'hnd-mmy', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 宮古', keywords: '東京 羽田 宮古 沖縄 HND MMY', miles: 1158, multiplier: 2 },
    { id: 'hnd-cts', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 新千歳（札幌）', keywords: '東京 羽田 新千歳 札幌 北海道 HND CTS', miles: 510, multiplier: 2 },
    { id: 'hnd-fuk', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 福岡', keywords: '東京 羽田 福岡 博多 HND FUK', miles: 567, multiplier: 2 },
    { id: 'hnd-itm', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 伊丹・関西（大阪）', keywords: '東京 羽田 伊丹 関西 大阪 HND ITM KIX', miles: 280, multiplier: 2 },
    { id: 'hnd-hij', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 広島', keywords: '東京 羽田 広島 HND HIJ', miles: 414, multiplier: 2 },
    { id: 'hnd-kmq', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 小松（金沢）', keywords: '東京 羽田 小松 金沢 石川 HND KMQ', miles: 211, multiplier: 2 },
    { id: 'hnd-hkd', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 函館', keywords: '東京 羽田 函館 北海道 HND HKD', miles: 424, multiplier: 2 },
    { id: 'hnd-akj', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 旭川', keywords: '東京 羽田 旭川 北海道 HND AKJ', miles: 576, multiplier: 2 },
    { id: 'hnd-tak', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 高松', keywords: '東京 羽田 高松 香川 HND TAK', miles: 354, multiplier: 2 },
    { id: 'hnd-myj', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 松山', keywords: '東京 羽田 松山 愛媛 HND MYJ', miles: 438, multiplier: 2 },
    { id: 'hnd-oit', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 大分', keywords: '東京 羽田 大分 HND OIT', miles: 499, multiplier: 2 },
    { id: 'hnd-kmj', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 熊本', keywords: '東京 羽田 熊本 HND KMJ', miles: 568, multiplier: 2 },
    { id: 'hnd-ngs', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 長崎', keywords: '東京 羽田 長崎 HND NGS', miles: 610, multiplier: 2 },
    { id: 'hnd-kmi', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 宮崎', keywords: '東京 羽田 宮崎 HND KMI', miles: 561, multiplier: 2 },
    { id: 'hnd-koj', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 鹿児島', keywords: '東京 羽田 鹿児島 HND KOJ', miles: 601, multiplier: 2 },
    { id: 'hnd-asj', group: '国内線：東京（羽田）発着', name: '羽田 ⇔ 奄美大島', keywords: '東京 羽田 奄美 HND ASJ', miles: 787, multiplier: 2 },

    // 国内線：大阪・名古屋・福岡・札幌・離島（修行人気路線）
    { id: 'itm-oka', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹・関西 ⇔ 那覇', keywords: '大阪 伊丹 関西 那覇 沖縄 ITM KIX OKA', miles: 739, multiplier: 2 },
    { id: 'itm-cts', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹 ⇔ 新千歳（札幌）', keywords: '大阪 伊丹 新千歳 札幌 ITM CTS', miles: 666, multiplier: 2 },
    { id: 'itm-fuk', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹 ⇔ 福岡', keywords: '大阪 伊丹 福岡 ITM FUK', miles: 287, multiplier: 2 },
    { id: 'itm-koj', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹 ⇔ 鹿児島', keywords: '大阪 伊丹 鹿児島 ITM KOJ', miles: 329, multiplier: 2 },
    { id: 'itm-kmi', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹 ⇔ 宮崎', keywords: '大阪 伊丹 宮崎 ITM KMI', miles: 292, multiplier: 2 },
    { id: 'itm-kum', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹 ⇔ 屋久島', keywords: '大阪 伊丹 屋久島 ITM KUM', miles: 402, multiplier: 2 },
    { id: 'itm-asj', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹 ⇔ 奄美大島', keywords: '大阪 伊丹 奄美 ITM ASJ', miles: 541, multiplier: 2 },
    { id: 'itm-tjh', group: '国内線：大阪・名古屋・福岡・離島', name: '伊丹 ⇔ 但馬', keywords: '大阪 伊丹 但馬 豊岡 回数修行 ITM TJH', miles: 68, multiplier: 2 },
    { id: 'ngo-oka', group: '国内線：大阪・名古屋・福岡・離島', name: '中部（名古屋） ⇔ 那覇', keywords: '名古屋 中部 セントレア 那覇 沖縄 NGO OKA', miles: 809, multiplier: 2 },
    { id: 'ngo-fuk', group: '国内線：大阪・名古屋・福岡・離島', name: '中部（名古屋） ⇔ 福岡', keywords: '名古屋 中部 セントレア 福岡 NGO FUK', miles: 374, multiplier: 2 },
    { id: 'fuk-oka', group: '国内線：大阪・名古屋・福岡・離島', name: '福岡 ⇔ 那覇', keywords: '福岡 那覇 沖縄 FUK OKA', miles: 537, multiplier: 2 },
    { id: 'fuk-kmi', group: '国内線：大阪・名古屋・福岡・離島', name: '福岡 ⇔ 宮崎', keywords: '福岡 宮崎 回数修行 FUK KMI', miles: 131, multiplier: 2 },
    { id: 'oka-isg', group: '国内線：大阪・名古屋・福岡・離島', name: '那覇 ⇔ 石垣', keywords: '那覇 石垣 沖縄 離島 OKA ISG', miles: 247, multiplier: 2 },
    { id: 'oka-mmy', group: '国内線：大阪・名古屋・福岡・離島', name: '那覇 ⇔ 宮古', keywords: '那覇 宮古 沖縄 離島 OKA MMY', miles: 177, multiplier: 2 },
    { id: 'oka-ueo', group: '国内線：大阪・名古屋・福岡・離島', name: '那覇 ⇔ 久米島', keywords: '那覇 久米島 沖縄 離島 回数修行 OKA UEO', miles: 59, multiplier: 2 },
    { id: 'koj-kum', group: '国内線：大阪・名古屋・福岡・離島', name: '鹿児島 ⇔ 屋久島', keywords: '鹿児島 屋久島 離島 回数修行 KOJ KUM', miles: 102, multiplier: 2 },

    // 国際線：アジア・オセアニア（路線倍率 1.5倍）
    { id: 'tyo-sel', group: '国際線：アジア・オセアニア（FOP 1.5倍）', name: '東京 ⇔ ソウル', keywords: '東京 羽田 成田 ソウル 金浦 仁川 韓国 HND GMP ICN', miles: 758, multiplier: 1.5 },
    { id: 'tyo-tpe', group: '国際線：アジア・オセアニア（FOP 1.5倍）', name: '東京 ⇔ 台北', keywords: '東京 羽田 成田 台北 松山 桃園 台湾 HND NRT TSA TPE', miles: 1330, multiplier: 1.5 },
    { id: 'tyo-bkk', group: '国際線：アジア・オセアニア（FOP 1.5倍）', name: '東京 ⇔ バンコク', keywords: '東京 羽田 成田 バンコク タイ HND NRT BKK', miles: 2869, multiplier: 1.5 },
    { id: 'tyo-sin', group: '国際線：アジア・オセアニア（FOP 1.5倍）', name: '東京 ⇔ シンガポール', keywords: '東京 羽田 成田 シンガポール HND NRT SIN', miles: 3312, multiplier: 1.5 },
    { id: 'tyo-syd', group: '国際線：アジア・オセアニア（FOP 1.5倍）', name: '東京 ⇔ シドニー', keywords: '東京 羽田 シドニー オーストラリア HND SYD', miles: 4863, multiplier: 1.5 },

    // 国際線：ハワイ・北米・欧州（路線倍率 1.0倍）
    { id: 'tyo-hnl', group: '国際線：ハワイ・欧米（FOP 1.0倍）', name: '東京 ⇔ ホノルル（ハワイ）', keywords: '東京 羽田 成田 ホノルル ハワイ HND NRT HNL', miles: 3831, multiplier: 1 },
    { id: 'tyo-lax', group: '国際線：ハワイ・欧米（FOP 1.0倍）', name: '東京 ⇔ ロサンゼルス', keywords: '東京 羽田 成田 ロサンゼルス アメリカ HND NRT LAX', miles: 5458, multiplier: 1 },
    { id: 'tyo-lhr', group: '国際線：ハワイ・欧米（FOP 1.0倍）', name: '東京 ⇔ ロンドン', keywords: '東京 羽田 ロンドン イギリス 欧州 HND LHR', miles: 6220, multiplier: 1 },

    // カスタム入力
    { id: 'custom', group: 'その他', name: '手動入力（任意の路線・マイル）', keywords: '手動 カスタム 任意', miles: null, multiplier: null }
];

const STORAGE_KEY = 'jal_fop_lsp_simulator_v1';
const FIREBASE_CONFIG_STORAGE_KEY = 'jal_firebase_config_v1';

// Firebase 状態管理
let firebaseCtx = null; // { app, auth, db, fns }
let currentUser = null;
let firestoreUnsubscribe = null;
let cloudSaveTimer = null;
let isApplyingCloudSnapshot = false;

// 年ごとの保存データ状態（フライト＆搭乗以外 ＋ JALカード1月〜12月獲得マイル）
const currentYearStr = String(new Date().getFullYear());
let appState = {
    activeYear: currentYearStr,
    years: [String(Number(currentYearStr) - 1), currentYearStr, String(Number(currentYearStr) + 1)],
    flightsByYear: {},
    cardMonthlyMilesByYear: {}
};

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    // 127.0.0.1 で開かれた場合、Firebase Auth で標準許可されている localhost へ即座に切り替え
    if (window.location.hostname === '127.0.0.1') {
        const localhostUrl = window.location.href.replace('//127.0.0.1', '//localhost');
        window.location.replace(localhostUrl);
        return;
    }

    loadState();
    buildMonthlyMilesGridDOM();
    renderRouteOptions('');

    if (window.location.protocol === 'file:') {
        document.getElementById('authProtocolWarn').style.display = 'block';
    }

    document.getElementById('importJsonFileInput').addEventListener('change', handleImportJsonFile);

    // フライト系イベントリスナー
    document.getElementById('routeSearch').addEventListener('input', (e) => {
        renderRouteOptions(e.target.value, true);
    });

    document.getElementById('routeSelect').addEventListener('change', onRouteSelected);

    document.getElementById('baseMiles').addEventListener('input', () => {
        const currentMiles = parseInt(document.getElementById('baseMiles').value, 10);
        const selected = ROUTES.find(r => r.id === document.getElementById('routeSelect').value);
        if (selected && selected.miles !== null && selected.miles !== currentMiles) {
            document.getElementById('routeSelect').value = 'custom';
        }
        updatePreview();
    });

    document.getElementById('tripCount').addEventListener('input', updatePreview);

    document.getElementById('accRate').addEventListener('change', () => {
        const selectedOption = document.getElementById('accRate').selectedOptions[0];
        if (selectedOption && selectedOption.dataset.bonus !== undefined) {
            document.getElementById('bonusFop').value = selectedOption.dataset.bonus;
        }
        updatePreview();
    });

    document.getElementById('routeMultiplier').addEventListener('change', updatePreview);
    document.getElementById('bonusFop').addEventListener('change', updatePreview);

    // 搭乗以外（LSP・FOP）系イベントリスナー
    document.getElementById('otherPreset').addEventListener('change', onOtherPresetChanged);
    document.getElementById('serviceEarnedMiles').addEventListener('input', recalcMilesHelper);
    document.getElementById('serviceMonths').addEventListener('input', recalcMonthsHelper);

    // JALカード決済額（特約店・それ以外）→ 獲得マイル変換イベントリスナー
    document.getElementById('cardPremiumMode').addEventListener('change', updateSpendConverter);
    document.getElementById('spendUnitSelect').addEventListener('change', onSpendUnitChanged);
    document.getElementById('partnerSpendInput').addEventListener('input', updateSpendConverter);
    document.getElementById('regularSpendInput').addEventListener('input', updateSpendConverter);

    // Enterキーで年追加
    document.getElementById('newYearInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addYear();
        }
    });

    updateSpendConverter();
    onOtherPresetChanged();
    initMobileUI();
    refreshAllViews();
    updatePreview();

    // Firebase クラウド認証・Firestore同期の初期化
    initFirebaseCloud();
});

// 決済額入力の単位（円 / 万円）切り替え
function onSpendUnitChanged() {
    const unitMult = parseInt(document.getElementById('spendUnitSelect').value, 10) || 1;
    const isMan = unitMult === 10000;
    const unitText = isMan ? '万円' : '円';

    document.querySelectorAll('.spend-unit-label').forEach(el => {
        el.textContent = unitText;
    });

    const pInput = document.getElementById('partnerSpendInput');
    const rInput = document.getElementById('regularSpendInput');
    pInput.step = isMan ? '0.5' : '1000';
    rInput.step = isMan ? '0.5' : '1000';
    pInput.placeholder = isMan ? '例: 3' : '例: 30000';
    rInput.placeholder = isMan ? '例: 8' : '例: 80000';

    updateSpendConverter();
}

// 特約店・それ以外の決済額から獲得マイルをリアルタイム算出
function calculateConvertedCardMiles() {
    const mode = document.getElementById('cardPremiumMode').value;
    const unitMult = parseInt(document.getElementById('spendUnitSelect').value, 10) || 1;

    const partnerRaw = Math.max(0, parseFloat(document.getElementById('partnerSpendInput').value) || 0);
    const regularRaw = Math.max(0, parseFloat(document.getElementById('regularSpendInput').value) || 0);

    const partnerYen = partnerRaw * unitMult;
    const regularYen = regularRaw * unitMult;

    // プレミアム加入：特約店 100円=2マイル / それ以外 100円=1マイル
    // プレミアム未加入：特約店 200円=2マイル / それ以外 200円=1マイル
    const baseUnitYen = mode === 'premium' ? 100 : 200;

    const partnerMiles = Math.round(partnerYen / baseUnitYen) * 2;
    const regularMiles = Math.round(regularYen / baseUnitYen);
    const totalMiles = partnerMiles + regularMiles;

    return { mode, partnerMiles, regularMiles, totalMiles };
}

function updateSpendConverter() {
    const { mode, partnerMiles, regularMiles, totalMiles } = calculateConvertedCardMiles();

    document.getElementById('partnerRateHint').textContent = mode === 'premium' ? '（100円＝2マイル）' : '（200円＝2マイル）';
    document.getElementById('regularRateHint').textContent = mode === 'premium' ? '（100円＝1マイル）' : '（200円＝1マイル）';

    document.getElementById('partnerConvertedMiles').textContent = partnerMiles.toLocaleString();
    document.getElementById('regularConvertedMiles').textContent = regularMiles.toLocaleString();
    document.getElementById('totalConvertedMiles').textContent = totalMiles.toLocaleString();
}

// 変換した獲得マイルを選択月（または1〜12月すべて）に反映
function applyConvertedMiles(applyMode) {
    const { totalMiles } = calculateConvertedCardMiles();
    const target = document.getElementById('targetMonthSelect').value;
    const y = appState.activeYear;
    ensureYearArrays(y);

    if (target === 'all') {
        for (let m = 0; m < 12; m++) {
            appState.cardMonthlyMilesByYear[y][m] = applyMode === 'add'
                ? (appState.cardMonthlyMilesByYear[y][m] || 0) + totalMiles
                : totalMiles;
        }
    } else {
        const monthIdx = parseInt(target, 10);
        if (monthIdx >= 0 && monthIdx < 12) {
            appState.cardMonthlyMilesByYear[y][monthIdx] = applyMode === 'add'
                ? (appState.cardMonthlyMilesByYear[y][monthIdx] || 0) + totalMiles
                : totalMiles;

            // 続けて翌月を入力しやすいよう、セット後に自動で次の月へ進める
            if (applyMode === 'set' && monthIdx < 11) {
                document.getElementById('targetMonthSelect').value = String(monthIdx + 1);
            }
        }
    }

    saveState();
    refreshAllViews();
}

// 1月〜12月の月別マイル入力欄DOMを構築
function buildMonthlyMilesGridDOM() {
    const grid = document.getElementById('monthlyMilesGrid');
    grid.innerHTML = '';

    for (let m = 0; m < 12; m++) {
        const cell = document.createElement('div');
        cell.className = 'month-cell';
        cell.id = `monthCell_${m}`;

        cell.innerHTML = `
            <div class="month-cell-top">
                <span class="month-label">${m + 1}月</span>
                <span id="monthLspBadge_${m}" class="month-lsp-badge">0 pt</span>
            </div>
            <div class="month-input-wrap">
                <input type="number" id="monthMilesInput_${m}" min="0" step="100" placeholder="0">
                <span class="month-unit">マイル</span>
            </div>
            <div id="monthCarryInfo_${m}" class="month-carry-info"></div>
        `;

        grid.appendChild(cell);

        const inputEl = cell.querySelector(`#monthMilesInput_${m}`);
        inputEl.addEventListener('input', () => {
            const val = Math.max(0, parseInt(inputEl.value, 10) || 0);
            ensureYearArrays(appState.activeYear);
            appState.cardMonthlyMilesByYear[appState.activeYear][m] = val;
            saveState();
            updateCardMonthlyStatsUI();
            renderTable();
            updateSummary();
        });
    }
}

// 一括で1〜12月に同じマイル数をセット
function applyBatchMonthlyMiles() {
    const val = Math.max(0, parseInt(document.getElementById('batchMonthlyMiles').value, 10) || 0);
    const y = appState.activeYear;
    ensureYearArrays(y);
    for (let m = 0; m < 12; m++) {
        appState.cardMonthlyMilesByYear[y][m] = val;
    }
    saveState();
    refreshAllViews();
}

// 選択中の年の月別JALカードマイルをクリア
function clearCardMonthlyMiles() {
    const y = appState.activeYear;
    ensureYearArrays(y);
    const hasAny = appState.cardMonthlyMilesByYear[y].some(v => v > 0);
    if (!hasAny) return;
    if (!confirm(`${y}年のJALカード月別獲得マイル（1月〜12月）をすべて0にリセットしますか？`)) {
        return;
    }
    appState.cardMonthlyMilesByYear[y] = new Array(12).fill(0);
    saveState();
    refreshAllViews();
}

// 特定の月のJALカードマイルを0にする（テーブルから削除時）
function clearSingleCardMonth(monthIndex) {
    const y = appState.activeYear;
    ensureYearArrays(y);
    appState.cardMonthlyMilesByYear[y][monthIndex] = 0;
    saveState();
    refreshAllViews();
}

// 全年・全月を通して時系列順にJALカードLSPと繰越マイルを計算する
function computeChronologicalCardStats() {
    const sortedYears = [...appState.years].sort((a, b) => Number(a) - Number(b));
    let carry = 0;
    const statsByYear = {};

    sortedYears.forEach(y => {
        ensureYearArrays(y);
        const monthlyMiles = appState.cardMonthlyMilesByYear[y];
        const monthDetails = [];
        let yearMilesSum = 0;
        let yearLspSum = 0;

        for (let m = 0; m < 12; m++) {
            const miles = Math.max(0, parseInt(monthlyMiles[m], 10) || 0);
            yearMilesSum += miles;
            let earnedLsp = 0;

            if (miles > 0) {
                const accumulated = carry + miles;
                earnedLsp = Math.floor(accumulated / 2000) * 5;
                carry = accumulated % 2000;
            }

            yearLspSum += earnedLsp;
            monthDetails.push({
                monthIndex: m,
                monthNumber: m + 1,
                miles,
                earnedLsp,
                carryAfter: carry
            });
        }

        statsByYear[y] = {
            monthDetails,
            yearMilesSum,
            yearLspSum,
            yearEndCarry: carry
        };
    });

    return {
        statsByYear,
        totalCarry: carry
    };
}

// 1月〜12月グリッドの値・バッジを更新
function syncMonthlyMilesInputsAndBadges() {
    const y = appState.activeYear;
    ensureYearArrays(y);
    const monthlyMiles = appState.cardMonthlyMilesByYear[y];

    for (let m = 0; m < 12; m++) {
        const inputEl = document.getElementById(`monthMilesInput_${m}`);
        const val = monthlyMiles[m] || 0;
        inputEl.value = val > 0 ? val : '';
    }

    updateCardMonthlyStatsUI();
}

function updateCardMonthlyStatsUI() {
    const y = appState.activeYear;
    const allCardStats = computeChronologicalCardStats();
    const yearStat = allCardStats.statsByYear[y];
    if (!yearStat) return;

    yearStat.monthDetails.forEach((detail, m) => {
        const cell = document.getElementById(`monthCell_${m}`);
        const badge = document.getElementById(`monthLspBadge_${m}`);
        const carryInfo = document.getElementById(`monthCarryInfo_${m}`);

        cell.classList.toggle('has-miles', detail.miles > 0);
        badge.textContent = detail.earnedLsp > 0 ? `+${detail.earnedLsp} pt` : '0 pt';
        badge.classList.toggle('earned', detail.earnedLsp > 0);

        if (detail.miles > 0) {
            carryInfo.textContent = `繰越: ${detail.carryAfter.toLocaleString()} / 2,000`;
        } else {
            carryInfo.textContent = '';
        }
    });

    document.getElementById('cardMonthlyYearLabel').textContent = y;
    document.getElementById('cardSummaryYearLabel').textContent = y;
    document.getElementById('cardYearTotalMiles').textContent = yearStat.yearMilesSum.toLocaleString();
    document.getElementById('cardYearTotalLsp').textContent = yearStat.yearLspSum.toLocaleString();
    document.getElementById('cardYearEndCarry').textContent = yearStat.yearEndCarry.toLocaleString();
}

// 入力モード切り替え（フライト / 搭乗以外）
function switchInputMode(mode) {
    const isFlight = mode === 'flight';
    document.getElementById('flightInputPanel').style.display = isFlight ? 'block' : 'none';
    document.getElementById('otherInputPanel').style.display = isFlight ? 'none' : 'block';
    document.getElementById('modeFlightBtn').classList.toggle('active', isFlight);
    document.getElementById('modeOtherBtn').classList.toggle('active', !isFlight);
}

// 搭乗以外プリセット変更時の表示切り替え
function onOtherPresetChanged() {
    const preset = document.getElementById('otherPreset').value;

    const jalCardSection = document.getElementById('jalCardMonthlySection');
    const standardSection = document.getElementById('standardOtherSection');
    const milesBox = document.getElementById('calcHelperMiles');
    const monthsBox = document.getElementById('calcHelperMonths');

    if (preset === 'jalcard_shop') {
        jalCardSection.style.display = 'block';
        standardSection.style.display = 'none';
        syncMonthlyMilesInputsAndBadges();
        return;
    }

    jalCardSection.style.display = 'none';
    standardSection.style.display = 'block';
    milesBox.style.display = 'none';
    monthsBox.style.display = 'none';

    const titleEl = document.getElementById('otherTitle');
    const fopEl = document.getElementById('otherFopInput');
    const lspEl = document.getElementById('otherLspInput');
    const milesEl = document.getElementById('otherMilesInput');

    if (preset === 'jalcard_first_fop') {
        titleEl.value = 'JALカード 初回搭乗ボーナス';
        fopEl.value = 5000;
        lspEl.value = 0;
        milesEl.value = 0;
    } else if (preset === 'campaign_fop') {
        titleEl.value = 'キャンペーンボーナス FOP';
        fopEl.value = 2000;
        lspEl.value = 0;
        milesEl.value = 0;
    } else if (preset === 'jalpay_use') {
        milesBox.style.display = 'block';
        document.getElementById('helperMilesTitle').textContent = '💡 JAL Pay 獲得マイル数から自動換算（400マイル＝1 LSP）';
        document.getElementById('serviceEarnedMiles').value = 2000;
        recalcMilesHelper();
    } else if (preset === 'jalmall') {
        milesBox.style.display = 'block';
        document.getElementById('helperMilesTitle').textContent = '💡 JAL Mall 獲得マイル数から自動換算（100マイル＝1 LSP）';
        document.getElementById('serviceEarnedMiles').value = 500;
        recalcMilesHelper();
    } else if (preset === 'jalpay_charge' || preset === 'wellness' || preset === 'jalmobile' || preset === 'jaldenki' || preset === 'jallife_other') {
        monthsBox.style.display = 'block';
        recalcMonthsHelper();
    } else if (preset === 'past_lsp') {
        titleEl.value = '既存保有 Life Status ポイント（過去累積分）';
        fopEl.value = 0;
        lspEl.value = 100;
        milesEl.value = 0;
    } else {
        titleEl.value = 'その他サービス・ボーナス';
        fopEl.value = 0;
        lspEl.value = 5;
        milesEl.value = 0;
    }
}

// JAL Pay / JAL Mall 獲得マイル → LSP自動計算
function recalcMilesHelper() {
    const preset = document.getElementById('otherPreset').value;
    const miles = Math.max(0, parseInt(document.getElementById('serviceEarnedMiles').value, 10) || 0);

    if (preset === 'jalpay_use') {
        const lsp = Math.floor(miles / 400);
        document.getElementById('otherTitle').value = `JAL Pay 決済（${miles.toLocaleString()}マイル分）`;
        document.getElementById('otherFopInput').value = 0;
        document.getElementById('otherLspInput').value = lsp;
        document.getElementById('otherMilesInput').value = miles;
    } else if (preset === 'jalmall') {
        const lsp = Math.floor(miles / 100);
        document.getElementById('otherTitle').value = `JAL Mall ショッピング（${miles.toLocaleString()}マイル分）`;
        document.getElementById('otherFopInput').value = 0;
        document.getElementById('otherLspInput').value = lsp;
        document.getElementById('otherMilesInput').value = miles;
    }
}

// 月1pt系サービス（Wellness / JALモバイル / JALでんき等）自動計算
function recalcMonthsHelper() {
    const preset = document.getElementById('otherPreset').value;
    const months = Math.max(1, parseInt(document.getElementById('serviceMonths').value, 10) || 1);

    const names = {
        jalpay_charge: 'JAL Pay JALカードチャージ',
        wellness: 'JAL Wellness & Travel',
        jalmobile: 'JALモバイル',
        jaldenki: 'JALでんき',
        jallife_other: 'JAL光・ガス・その他月次サービス'
    };
    const baseName = names[preset] || '月次サービス';

    document.getElementById('otherTitle').value = `${baseName}（${months}ヶ月）`;
    document.getElementById('otherFopInput').value = 0;
    document.getElementById('otherLspInput').value = months;
    document.getElementById('otherMilesInput').value = 0;
}

function setServiceMonths(m) {
    document.getElementById('serviceMonths').value = m;
    recalcMonthsHelper();
}

function ensureYearArrays(year) {
    if (!Array.isArray(appState.flightsByYear[year])) {
        appState.flightsByYear[year] = [];
    }
    if (!appState.cardMonthlyMilesByYear) {
        appState.cardMonthlyMilesByYear = {};
    }
    if (!Array.isArray(appState.cardMonthlyMilesByYear[year]) || appState.cardMonthlyMilesByYear[year].length !== 12) {
        const existing = Array.isArray(appState.cardMonthlyMilesByYear[year]) ? appState.cardMonthlyMilesByYear[year] : [];
        appState.cardMonthlyMilesByYear[year] = Array.from({ length: 12 }, (_, i) => Math.max(0, parseInt(existing[i], 10) || 0));
    }
}

// localStorage から読み込み
function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.years) && parsed.years.length > 0 && parsed.flightsByYear) {
                appState = {
                    activeYear: parsed.activeYear,
                    years: parsed.years,
                    flightsByYear: parsed.flightsByYear || {},
                    cardMonthlyMilesByYear: parsed.cardMonthlyMilesByYear || {}
                };
            }
        }
    } catch (e) {
        console.warn('保存データの読み込みをスキップしました:', e);
    }

    appState.years.forEach(y => ensureYearArrays(y));
    if (!appState.years.includes(appState.activeYear)) {
        appState.activeYear = appState.years[0];
    }
}

// localStorage ＋ Cloud Firestore へ保存
function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
        console.warn('ローカル保存に失敗しました:', e);
    }

    const badge = document.getElementById('saveStatus');
    if (currentUser && firebaseCtx && !isApplyingCloudSnapshot) {
        badge.textContent = '☁️ 同期中...';
        badge.classList.add('cloud-synced');
        scheduleCloudSave();
    } else {
        badge.textContent = currentUser ? '☁️ クラウド同期ON' : '✓ 保存済み';
        setTimeout(() => {
            badge.textContent = currentUser ? '☁️ クラウド同期ON' : '自動保存ON';
        }, 1200);
    }
}

// ==================== Firebase Auth & Firestore クラウド永久保存 ====================

function resolveActiveFirebaseConfig() {
    if (window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey && window.FIREBASE_CONFIG.projectId) {
        return window.FIREBASE_CONFIG;
    }
    try {
        const saved = localStorage.getItem(FIREBASE_CONFIG_STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && parsed.apiKey && parsed.projectId) return parsed;
        }
    } catch (e) {
        // ignore
    }
    return null;
}

function toggleFirebaseSetupPanel() {
    const panel = document.getElementById('firebaseSetupPanel');
    const isHidden = panel.style.display === 'none';
    panel.style.display = isHidden ? 'block' : 'none';

    if (isHidden) {
        const cfg = resolveActiveFirebaseConfig();
        if (cfg) {
            document.getElementById('firebaseConfigTextarea').value = JSON.stringify(cfg, null, 2);
        }
    }
}

// コンソールからコピーした JSコード片 または JSON から firebaseConfig を抽出
function parseFirebaseConfigInput(text) {
    const trimmed = (text || '').trim();
    if (!trimmed) return null;

    try {
        const jsonObj = JSON.parse(trimmed);
        if (jsonObj.apiKey && jsonObj.projectId) return jsonObj;
    } catch (_) {
        // JSオブジェクト形式の貼り付けをパース
    }

    const keys = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId', 'measurementId'];
    const result = {};
    keys.forEach(k => {
        const regex = new RegExp(k + '\\s*:\\s*["\']([^"\']+)["\']');
        const match = trimmed.match(regex);
        if (match) result[k] = match[1];
    });

    if (result.apiKey && result.projectId) {
        if (!result.authDomain) {
            result.authDomain = `${result.projectId}.firebaseapp.com`;
        }
        return result;
    }
    return null;
}

async function saveFirebaseConfigFromUI() {
    const rawText = document.getElementById('firebaseConfigTextarea').value;
    const parsed = parseFirebaseConfigInput(rawText);
    if (!parsed) {
        showAuthError('firebaseConfig の形式を認識できませんでした。apiKey や projectId が含まれているか確認してください。');
        return;
    }

    try {
        localStorage.setItem(FIREBASE_CONFIG_STORAGE_KEY, JSON.stringify(parsed));
    } catch (e) {
        console.warn('設定のローカル保存に失敗:', e);
    }
    window.FIREBASE_CONFIG = parsed;
    document.getElementById('firebaseSetupPanel').style.display = 'none';
    clearAuthError();
    await initFirebaseCloud(true);
}

async function initFirebaseCloud(forceReinit = false) {
    const config = resolveActiveFirebaseConfig();
    if (!config) {
        updateAuthBarUI();
        return;
    }

    if (firebaseCtx && !forceReinit) {
        updateAuthBarUI();
        return;
    }

    try {
        const [appMod, authMod, fsMod] = await Promise.all([
            import('https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js'),
            import('https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js'),
            import('https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js')
        ]);

        const existingApps = appMod.getApps();
        const appName = forceReinit ? `jgc-app-${Date.now()}` : '[DEFAULT]';
        const app = (!forceReinit && existingApps.length > 0)
            ? existingApps[0]
            : appMod.initializeApp(config, appName);

        const auth = authMod.getAuth(app);
        const db = fsMod.getFirestore(app);

        firebaseCtx = { app, auth, db, appMod, authMod, fsMod };
        updateAuthBarUI();

        authMod.onAuthStateChanged(auth, async (user) => {
            if (firestoreUnsubscribe) {
                firestoreUnsubscribe();
                firestoreUnsubscribe = null;
            }
            currentUser = user;
            updateAuthBarUI();

            if (user) {
                await attachUserCloudSync(user);
            }
        });
    } catch (err) {
        console.error('Firebase初期化エラー:', err);
        showAuthError('Firebase SDKの読み込みまたは初期化に失敗しました（ネットワーク接続または設定値を確認してください）。');
    }
}

function updateAuthBarUI() {
    const notConf = document.getElementById('authNotConfiguredView');
    const signedOut = document.getElementById('authSignedOutView');
    const signedIn = document.getElementById('authSignedInView');
    const badge = document.getElementById('saveStatus');

    if (!firebaseCtx) {
        notConf.style.display = 'flex';
        signedOut.style.display = 'none';
        signedIn.style.display = 'none';
        badge.classList.remove('cloud-synced');
        badge.textContent = '自動保存ON';
        syncMobileAuthUI();
        return;
    }

    notConf.style.display = 'none';
    if (currentUser) {
        signedOut.style.display = 'none';
        signedIn.style.display = 'flex';
        document.getElementById('currentUserEmail').textContent = currentUser.email || currentUser.displayName || 'ログイン済みユーザー';
        badge.classList.add('cloud-synced');
        badge.textContent = '☁️ クラウド同期ON';
    } else {
        signedOut.style.display = 'block';
        signedIn.style.display = 'none';
        badge.classList.remove('cloud-synced');
        badge.textContent = '未ログイン（ローカル保存）';
    }
    syncMobileAuthUI();
}

function toggleEmailAuthForm() {
    const form = document.getElementById('emailAuthForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
    clearAuthError();
}

function showAuthError(msg, errorCode = '') {
    const el = document.getElementById('authErrorMsg');
    el.textContent = msg;
    el.style.display = 'block';

    const mEl = document.getElementById('mMobileAuthError');
    if (mEl) {
        mEl.textContent = msg;
        mEl.style.display = 'block';
    }

    const mHomeBox = document.getElementById('mHomeAuthErrorBox');
    const mHomeText = document.getElementById('mHomeAuthErrorText');
    if (mHomeBox && mHomeText) {
        mHomeText.textContent = msg;
        mHomeBox.style.display = 'block';
    }

    renderDomainFixButtons(errorCode === 'auth/unauthorized-domain');
}

function clearAuthError() {
    const el = document.getElementById('authErrorMsg');
    el.textContent = '';
    el.style.display = 'none';

    const mEl = document.getElementById('mMobileAuthError');
    if (mEl) {
        mEl.textContent = '';
        mEl.style.display = 'none';
    }

    const mHomeBox = document.getElementById('mHomeAuthErrorBox');
    const mHomeText = document.getElementById('mHomeAuthErrorText');
    if (mHomeBox && mHomeText) {
        mHomeText.textContent = '';
        mHomeBox.style.display = 'none';
    }

    renderDomainFixButtons(false);
}

function renderDomainFixButtons(show) {
    const containers = [
        document.getElementById('mHomeAuthFixActions'),
        document.getElementById('mSheetAuthFixActions')
    ].filter(Boolean);

    if (!show) {
        containers.forEach(c => {
            c.style.display = 'none';
            c.innerHTML = '';
        });
        return;
    }

    const host = window.location.hostname || '';
    const isLoopbackIp = host === '127.0.0.1';
    const primaryHref = isLoopbackIp
        ? window.location.href.replace('//127.0.0.1', '//localhost')
        : 'https://jgc-simulator.web.app';
    const primaryLabel = isLoopbackIp
        ? 'localhost で開き直す（ログイン可能）'
        : '公式URL（jgc-simulator.web.app）を開く';

    containers.forEach(c => {
        c.innerHTML = '';

        const openLink = document.createElement('a');
        openLink.href = primaryHref;
        openLink.className = 'm-auth-fix-primary';
        openLink.textContent = primaryLabel;
        c.appendChild(openLink);

        if (host) {
            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'm-auth-fix-secondary';
            copyBtn.textContent = `「${host}」をコピー`;
            copyBtn.addEventListener('click', () => {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(host).then(() => {
                        copyBtn.textContent = '✓ コピーしました';
                    });
                }
            });
            c.appendChild(copyBtn);
        }

        c.style.display = 'flex';
    });
}

function translateFirebaseError(err) {
    const code = (err && err.code) || '';
    if (code === 'auth/unauthorized-domain') {
        const currentHost = window.location.hostname || '現在のドメイン';
        return `ドメイン「${currentHost}」が許可されていません。ローカルの場合は 127.0.0.1 ではなく localhost で開くか、Firebaseコンソール ＞ Authentication ＞ 設定 ＞ 承認済みドメイン に「${currentHost}」を追加してください。`;
    }
    if (code === 'auth/operation-not-supported-in-this-environment') {
        return 'file:// で開いているため認証できません。http://localhost:8080 または公開URLからアクセスしてください。';
    }
    if (code === 'auth/operation-not-allowed') {
        return 'このログイン方法がまだ有効化されていません。Firebaseコンソール ＞ Authentication ＞ ログイン方法 で「Google」または「メール/パスワード」を有効にしてください。';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        return 'メールアドレスまたはパスワードが正しくありません（未登録の場合は「新規アカウント作成」を押してください）。';
    }
    if (code === 'auth/email-already-in-use') {
        return 'このメールアドレスは既に登録されています。「ログイン」ボタンを押してください。';
    }
    if (code === 'auth/weak-password') {
        return 'パスワードは6文字以上で入力してください。';
    }
    if (code === 'auth/popup-closed-by-user') {
        return 'ログインウィンドウが閉じられました。';
    }
    return `認証エラー: ${err.message || code}`;
}

async function loginWithGoogle() {
    if (!firebaseCtx) return;
    clearAuthError();
    try {
        const provider = new firebaseCtx.authMod.GoogleAuthProvider();
        await firebaseCtx.authMod.signInWithPopup(firebaseCtx.auth, provider);
    } catch (err) {
        if (err && err.code === 'auth/popup-blocked') {
            try {
                const provider = new firebaseCtx.authMod.GoogleAuthProvider();
                await firebaseCtx.authMod.signInWithRedirect(firebaseCtx.auth, provider);
                return;
            } catch (redirErr) {
                showAuthError(translateFirebaseError(redirErr), redirErr && redirErr.code);
                return;
            }
        }
        showAuthError(translateFirebaseError(err), err && err.code);
    }
}

async function loginWithEmail() {
    if (!firebaseCtx) return;
    clearAuthError();
    const email = (document.getElementById('authEmailInput').value || '').trim();
    const password = document.getElementById('authPasswordInput').value || '';
    if (!email || !password) {
        showAuthError('メールアドレスとパスワードを入力してください。');
        return;
    }
    try {
        await firebaseCtx.authMod.signInWithEmailAndPassword(firebaseCtx.auth, email, password);
    } catch (err) {
        showAuthError(translateFirebaseError(err));
    }
}

async function registerWithEmail() {
    if (!firebaseCtx) return;
    clearAuthError();
    const email = (document.getElementById('authEmailInput').value || '').trim();
    const password = document.getElementById('authPasswordInput').value || '';
    if (!email || password.length < 6) {
        showAuthError('有効なメールアドレスと6文字以上のパスワードを入力してください。');
        return;
    }
    try {
        await firebaseCtx.authMod.createUserWithEmailAndPassword(firebaseCtx.auth, email, password);
    } catch (err) {
        showAuthError(translateFirebaseError(err));
    }
}

async function logoutFirebase() {
    if (!firebaseCtx) return;
    clearAuthError();
    try {
        await firebaseCtx.authMod.signOut(firebaseCtx.auth);
    } catch (err) {
        showAuthError(translateFirebaseError(err));
    }
}

// ログイン後：クラウドデータを読み込み（初回は手元のローカルデータを自動移行）＋リアルタイム監視
async function attachUserCloudSync(user) {
    const { db, fsMod } = firebaseCtx;
    const userDocRef = fsMod.doc(db, 'users', user.uid);

    try {
        const snap = await fsMod.getDoc(userDocRef);
        if (!snap.exists()) {
            // 初回ログイン時：現在画面にあるローカルデータをそのままクラウドへ初期保存
            await pushStateToCloudNow();
        } else {
            applyCloudDocumentData(snap.data());
        }

        // スマホ・別PCとのリアルタイム同期リスナー
        firestoreUnsubscribe = fsMod.onSnapshot(userDocRef, (docSnap) => {
            if (!docSnap.exists() || docSnap.metadata.hasPendingWrites) return;
            applyCloudDocumentData(docSnap.data());
        }, (err) => {
            console.error('Firestore同期エラー:', err);
            showAuthError('クラウド同期エラー：Firestoreのセキュリティルールまたはデータベース作成状態を確認してください。');
        });
    } catch (err) {
        console.error('クラウド初期読込エラー:', err);
        showAuthError('Firestoreからの読み込みに失敗しました。Firebaseコンソールで「Firestore Database」が作成されているか確認してください。');
    }
}

function applyCloudDocumentData(data) {
    if (!data || !Array.isArray(data.years) || data.years.length === 0) return;
    isApplyingCloudSnapshot = true;
    try {
        appState = {
            activeYear: data.activeYear || data.years[0],
            years: data.years,
            flightsByYear: data.flightsByYear || {},
            cardMonthlyMilesByYear: data.cardMonthlyMilesByYear || {}
        };
        appState.years.forEach(y => ensureYearArrays(y));
        if (!appState.years.includes(appState.activeYear)) {
            appState.activeYear = appState.years[0];
        }
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
        } catch (_) {}
        refreshAllViews();
    } finally {
        isApplyingCloudSnapshot = false;
    }
}

function scheduleCloudSave() {
    if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
    cloudSaveTimer = setTimeout(() => {
        pushStateToCloudNow();
    }, 350);
}

async function pushStateToCloudNow() {
    if (!firebaseCtx || !currentUser) return;
    const { db, fsMod } = firebaseCtx;
    const userDocRef = fsMod.doc(db, 'users', currentUser.uid);

    const payload = {
        activeYear: String(appState.activeYear),
        years: appState.years.slice(0, 50).map(String),
        flightsByYear: appState.flightsByYear,
        cardMonthlyMilesByYear: appState.cardMonthlyMilesByYear,
        updatedAt: fsMod.serverTimestamp(),
        email: currentUser.email || null
    };

    try {
        await fsMod.setDoc(userDocRef, payload);
        const badge = document.getElementById('saveStatus');
        badge.textContent = '☁️ クラウド保存済み';
        badge.classList.add('cloud-synced');
        clearAuthError();
    } catch (err) {
        console.error('Firestore書き込みエラー:', err);
        showAuthError('クラウド保存に失敗しました（Firestoreセキュリティルールを確認してください）。');
    }
}

// ==================== JSONファイル書き出し / 読み込み（手動バックアップにも対応） ====================

function exportBackupJson() {
    const dataStr = JSON.stringify(appState, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const datePart = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `jal_fop_lsp_backup_${datePart}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

function triggerImportJson() {
    document.getElementById('importJsonFileInput').click();
}

function handleImportJsonFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || !Array.isArray(parsed.years) || !parsed.flightsByYear) {
                alert('バックアップJSONの形式が正しくありません。');
                return;
            }
            appState = {
                activeYear: parsed.activeYear || parsed.years[0],
                years: parsed.years,
                flightsByYear: parsed.flightsByYear || {},
                cardMonthlyMilesByYear: parsed.cardMonthlyMilesByYear || {}
            };
            appState.years.forEach(y => ensureYearArrays(y));
            if (!appState.years.includes(appState.activeYear)) {
                appState.activeYear = appState.years[0];
            }
            saveState();
            refreshAllViews();
        } catch (err) {
            alert('JSONファイルの読み込みに失敗しました。');
        } finally {
            event.target.value = '';
        }
    };
    reader.readAsText(file);
}

// 年ごとの合計FOPを計算するヘルパー（搭乗＋搭乗以外）
function getYearTotalFop(year) {
    const list = appState.flightsByYear[year] || [];
    return list.reduce((sum, item) => sum + (item.totalFop || 0), 0);
}

// 年タブの描画
function renderYearTabs() {
    const container = document.getElementById('yearTabs');
    container.innerHTML = '';

    appState.years.forEach(year => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'year-tab' + (year === appState.activeYear ? ' active' : '');
        const yearFop = getYearTotalFop(year);

        btn.innerHTML = `
            <span class="tab-year-name">${year}年</span>
            <span class="tab-year-fop">${yearFop.toLocaleString()} FOP</span>
        `;
        btn.addEventListener('click', () => selectYear(year));
        container.appendChild(btn);
    });

    document.getElementById('deleteYearBtn').style.display = appState.years.length > 1 ? 'inline-block' : 'none';
}

// 対象年の切り替え
function selectYear(year) {
    appState.activeYear = year;
    ensureYearArrays(year);
    saveState();
    refreshAllViews();
}

// 新しい年を追加
function addYear() {
    const input = document.getElementById('newYearInput');
    let yearVal = parseInt(input.value, 10);

    if (!yearVal || yearVal < 2000 || yearVal > 2100) {
        const maxYear = Math.max(...appState.years.map(y => parseInt(y, 10)));
        yearVal = maxYear + 1;
    }

    const yearStr = String(yearVal);
    if (!appState.years.includes(yearStr)) {
        appState.years.push(yearStr);
        appState.years.sort((a, b) => Number(a) - Number(b));
        ensureYearArrays(yearStr);
    }

    appState.activeYear = yearStr;
    input.value = '';
    saveState();
    refreshAllViews();
}

// 現在選択中の年タブを削除
function deleteActiveYear() {
    if (appState.years.length <= 1) return;
    const year = appState.activeYear;
    ensureYearArrays(year);
    const count = appState.flightsByYear[year].length;
    const hasCardMiles = appState.cardMonthlyMilesByYear[year].some(v => v > 0);

    if ((count > 0 || hasCardMiles) && !confirm(`${year}年の履歴データが存在します。${year}年のタブと履歴をすべて削除しますか？`)) {
        return;
    }

    appState.years = appState.years.filter(y => y !== year);
    delete appState.flightsByYear[year];
    delete appState.cardMonthlyMilesByYear[year];
    appState.activeYear = appState.years[0];
    saveState();
    refreshAllViews();
}

// 画面全体の年ラベル・月別グリッド・テーブル・集計を更新
function refreshAllViews() {
    const y = appState.activeYear;
    ensureYearArrays(y);

    document.getElementById('addFlightBtn').textContent = `＋ フライトを ${y}年のリストに追加`;
    document.getElementById('addOtherBtn').textContent = `＋ 搭乗以外のポイントを ${y}年のリストに追加`;
    document.getElementById('activeYearLabel').textContent = y;
    document.getElementById('activeYearLspLabel').textContent = y;
    document.getElementById('subYearLabel').textContent = y;
    document.getElementById('subYearMilesLabel').textContent = y;

    syncMonthlyMilesInputsAndBadges();
    renderYearTabs();
    renderTable();
    updateSummary();
    refreshMobileAllViews();
}

// 路線セレクトボックスの描画・検索フィルタリング
function renderRouteOptions(filterText, autoSelectFirst = false) {
    const select = document.getElementById('routeSelect');
    const previousValue = select.value || 'hnd-oka';
    const tokens = filterText.trim().toLowerCase().split(/[\s　\-⇔〜~・,、]+/).filter(Boolean);

    const matched = ROUTES.filter(route => {
        if (route.id === 'custom') return true;
        if (tokens.length === 0) return true;
        const target = `${route.name} ${route.keywords}`.toLowerCase();
        return tokens.every(token => target.includes(token));
    });

    select.innerHTML = '';
    const groups = {};

    matched.forEach(route => {
        if (!groups[route.group]) {
            groups[route.group] = document.createElement('optgroup');
            groups[route.group].label = route.group;
            select.appendChild(groups[route.group]);
        }
        const opt = document.createElement('option');
        opt.value = route.id;
        opt.textContent = route.miles !== null
            ? `${route.name}（片道 ${route.miles.toLocaleString()} マイル）`
            : route.name;
        groups[route.group].appendChild(opt);
    });

    const firstNonCustom = matched.find(r => r.id !== 'custom');
    if (autoSelectFirst && firstNonCustom) {
        select.value = firstNonCustom.id;
        onRouteSelected();
    } else if (matched.some(r => r.id === previousValue)) {
        select.value = previousValue;
    } else {
        select.value = firstNonCustom ? firstNonCustom.id : 'custom';
        onRouteSelected();
    }
}

// 路線選択時に区間マイルと路線倍率を自動セット
function onRouteSelected() {
    const routeId = document.getElementById('routeSelect').value;
    const route = ROUTES.find(r => r.id === routeId);

    if (route && route.miles !== null) {
        document.getElementById('baseMiles').value = route.miles;
        document.getElementById('routeMultiplier').value = String(route.multiplier);
    }

    updatePreview();
}

function setTripCount(count) {
    document.getElementById('tripCount').value = count;
    updatePreview();
}

// 現在のフライトフォーム値から試算を行う
function calculateCurrentInput() {
    const routeId = document.getElementById('routeSelect').value;
    const routeObj = ROUTES.find(r => r.id === routeId);

    const baseMiles = Math.max(0, parseInt(document.getElementById('baseMiles').value, 10) || 0);
    const tripCount = Math.max(1, parseInt(document.getElementById('tripCount').value, 10) || 1);

    const accSelect = document.getElementById('accRate');
    const selectedFareOpt = accSelect.selectedOptions[0];
    const accRate = parseFloat(selectedFareOpt.dataset.rate);
    const fareShortName = selectedFareOpt.dataset.short || '';

    const routeMultiplier = parseFloat(document.getElementById('routeMultiplier').value);
    const bonusFop = parseInt(document.getElementById('bonusFop').value, 10);

    const isDomestic = routeMultiplier === 2;
    const routeName = (routeObj && routeObj.id !== 'custom')
        ? routeObj.name
        : (isDomestic ? '国内線（手動入力）' : '国際線（手動入力）');

    const oneWayFlightMiles = Math.round(baseMiles * accRate);
    const oneWayFop = Math.round(oneWayFlightMiles * routeMultiplier) + bonusFop;

    const totalBaseMiles = baseMiles * tripCount;
    const totalFlightMiles = oneWayFlightMiles * tripCount;
    const totalFop = oneWayFop * tripCount;

    let previewLsp = 0;
    let remainderIntlMiles = 0;
    if (isDomestic) {
        previewLsp = baseMiles > 0 ? 5 * tripCount : 0;
    } else {
        previewLsp = Math.floor(totalBaseMiles / 1000) * 5;
        remainderIntlMiles = totalBaseMiles % 1000;
    }

    return {
        entryType: 'flight',
        routeName,
        fareShortName,
        isDomestic,
        baseMiles,
        tripCount,
        totalBaseMiles,
        totalFlightMiles,
        totalFop,
        previewLsp,
        remainderIntlMiles
    };
}

// リアルタイム自動試算プレビューを更新
function updatePreview() {
    const calc = calculateCurrentInput();
    const tripLabel = calc.tripCount === 1 ? '片道・1搭乗' : (calc.tripCount === 2 ? '往復・2搭乗' : `${calc.tripCount}搭乗分`);

    document.getElementById('previewRouteName').textContent = `${calc.routeName} / ${calc.fareShortName}（${tripLabel}）`;
    document.getElementById('previewBaseMiles').textContent = calc.totalBaseMiles.toLocaleString();
    document.getElementById('previewFlightMiles').textContent = calc.totalFlightMiles.toLocaleString();
    document.getElementById('previewFop').textContent = calc.totalFop.toLocaleString();
    document.getElementById('previewLsp').textContent = calc.previewLsp.toLocaleString();

    const subEl = document.getElementById('previewLspSub');
    if (!calc.isDomestic && calc.remainderIntlMiles > 0) {
        subEl.textContent = `（端数 ${calc.remainderIntlMiles.toLocaleString()} マイル繰越）`;
    } else {
        subEl.textContent = '';
    }
}

// 選択中の年にフライトを追加して保存
function addFlight() {
    const calc = calculateCurrentInput();
    if (calc.baseMiles <= 0) return;

    const y = appState.activeYear;
    ensureYearArrays(y);
    appState.flightsByYear[y].push(calc);

    saveState();
    refreshAllViews();
}

// 選択中の年に「搭乗以外のLSP・FOP」を追加して保存
function addOtherEntry() {
    const title = (document.getElementById('otherTitle').value || '').trim() || '搭乗以外のポイント';
    const fop = Math.max(0, parseInt(document.getElementById('otherFopInput').value, 10) || 0);
    const lsp = Math.max(0, parseInt(document.getElementById('otherLspInput').value, 10) || 0);
    const miles = Math.max(0, parseInt(document.getElementById('otherMilesInput').value, 10) || 0);

    if (fop === 0 && lsp === 0 && miles === 0) {
        alert('獲得FOP・獲得LSP・獲得マイルのいずれかに1以上の数値を入力してください。');
        return;
    }

    const presetSelect = document.getElementById('otherPreset');
    const categoryLabel = presetSelect.selectedOptions[0]
        ? presetSelect.selectedOptions[0].parentElement.label.replace(/^Life Status ポイント：|^FLY ON ポイント：/, '') || '搭乗以外'
        : '搭乗以外';

    const entry = {
        entryType: 'other',
        routeName: title,
        fareShortName: categoryLabel,
        isDomestic: true,
        baseMiles: 0,
        tripCount: 0,
        totalBaseMiles: 0,
        totalFlightMiles: miles,
        totalFop: fop,
        previewLsp: lsp,
        remainderIntlMiles: 0
    };

    const y = appState.activeYear;
    ensureYearArrays(y);
    appState.flightsByYear[y].push(entry);

    saveState();
    refreshAllViews();
}

// 選択中の年の指定行を削除
function removeFlight(index) {
    const list = appState.flightsByYear[appState.activeYear] || [];
    list.splice(index, 1);
    saveState();
    refreshAllViews();
}

// 選択中の年の履歴（フライト・その他・月別JALカードマイル）をクリア
function clearYearFlights() {
    const y = appState.activeYear;
    ensureYearArrays(y);
    const list = appState.flightsByYear[y];
    const hasCard = appState.cardMonthlyMilesByYear[y].some(v => v > 0);
    if (list.length === 0 && !hasCard) return;

    if (!confirm(`${y}年のすべての履歴（フライト・搭乗以外・JALカード月別マイル）をクリアしますか？（他の年のデータは残ります）`)) {
        return;
    }
    appState.flightsByYear[y] = [];
    appState.cardMonthlyMilesByYear[y] = new Array(12).fill(0);
    saveState();
    refreshAllViews();
}

// 選択中の年のテーブル再描画（フライト＋搭乗以外＋JALカード月別マイル）
function renderTable() {
    const y = appState.activeYear;
    ensureYearArrays(y);
    const tbody = document.getElementById('flightTable').querySelector('tbody');
    const emptyMsg = document.getElementById('emptyTableMessage');
    const list = appState.flightsByYear[y];

    const cardStats = computeChronologicalCardStats();
    const yearCardDetails = (cardStats.statsByYear[y] ? cardStats.statsByYear[y].monthDetails : []).filter(d => d.miles > 0);

    tbody.innerHTML = '';
    const totalRowCount = list.length + yearCardDetails.length;
    emptyMsg.style.display = totalRowCount === 0 ? 'block' : 'none';

    let rowNo = 1;

    // 1. フライト＆通常の搭乗以外項目
    list.forEach((f, idx) => {
        const isOther = f.entryType === 'other';
        const tr = document.createElement('tr');

        const badgeHtml = isOther
            ? '<span class="type-badge type-other">搭乗以外</span>'
            : '<span class="type-badge type-flight">搭乗</span>';

        const countDisplay = isOther ? '-' : `${f.tripCount}回`;
        const baseMilesDisplay = isOther ? '-' : f.totalBaseMiles.toLocaleString();

        const lspDisplay = (!isOther && !f.isDomestic)
            ? `${f.previewLsp.toLocaleString()} pt${f.remainderIntlMiles > 0 ? ' <small style="color:#666;">(+' + f.remainderIntlMiles + 'm)</small>' : ''}`
            : `${(f.previewLsp || 0).toLocaleString()} pt`;

        tr.innerHTML = `
            <td>${rowNo++}</td>
            <td>${badgeHtml}</td>
            <td class="route-cell">${f.routeName}</td>
            <td class="fare-cell">${f.fareShortName || '-'}</td>
            <td>${countDisplay}</td>
            <td>${baseMilesDisplay}</td>
            <td>${(f.totalFlightMiles || 0).toLocaleString()}</td>
            <td style="color: #cc0000; font-weight: bold;">${(f.totalFop || 0).toLocaleString()}</td>
            <td style="color: #0055aa; font-weight: bold;">${lspDisplay}</td>
            <td><button class="delete-btn" onclick="removeFlight(${idx})">削除</button></td>
        `;
        tbody.appendChild(tr);
    });

    // 2. JALカード月別マイル（入力がある月を表示）
    yearCardDetails.forEach(d => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${rowNo++}</td>
            <td><span class="type-badge type-card">JALカード</span></td>
            <td class="route-cell">JALカード ショッピング（${d.monthNumber}月分）</td>
            <td class="fare-cell">繰越端数: ${d.carryAfter.toLocaleString()} / 2,000m</td>
            <td>-</td>
            <td>-</td>
            <td>${d.miles.toLocaleString()}</td>
            <td style="color: #cc0000; font-weight: bold;">0</td>
            <td style="color: #0055aa; font-weight: bold;">${d.earnedLsp.toLocaleString()} pt</td>
            <td><button class="delete-btn" onclick="clearSingleCardMonth(${d.monthIndex})">クリア</button></td>
        `;
        tbody.appendChild(tr);
    });
}

// 累計サマリー更新（時系列での国際線区間マイル繰越 ＆ JALカードマイル繰越を正確に反映）
function updateSummary() {
    const sortedYears = [...appState.years].sort((a, b) => Number(a) - Number(b));
    const cardStats = computeChronologicalCardStats();

    let intlCarryMiles = 0;
    let lifetimeFlightLsp = 0;
    let lifetimeOtherLsp = 0;

    const yearSummaries = {};

    sortedYears.forEach(y => {
        ensureYearArrays(y);
        const list = appState.flightsByYear[y];
        const cardYear = cardStats.statsByYear[y] || { yearMilesSum: 0, yearLspSum: 0 };

        let flightFop = 0;
        let otherFop = 0;
        let totalMiles = cardYear.yearMilesSum;
        let tripCount = 0;
        let yearFlightLsp = 0;
        let yearOtherLsp = cardYear.yearLspSum;

        list.forEach(item => {
            if (item.entryType === 'other') {
                otherFop += item.totalFop || 0;
                yearOtherLsp += item.previewLsp || 0;
                totalMiles += item.totalFlightMiles || 0;
            } else {
                flightFop += item.totalFop || 0;
                totalMiles += item.totalFlightMiles || 0;
                tripCount += item.tripCount || 0;
                if (item.isDomestic) {
                    yearFlightLsp += item.previewLsp || 0;
                } else {
                    const accIntl = intlCarryMiles + (item.totalBaseMiles || 0);
                    const earnedIntlLsp = Math.floor(accIntl / 1000) * 5;
                    intlCarryMiles = accIntl % 1000;
                    yearFlightLsp += earnedIntlLsp;
                }
            }
        });

        lifetimeFlightLsp += yearFlightLsp;
        lifetimeOtherLsp += yearOtherLsp;

        yearSummaries[y] = {
            flightFop,
            otherFop,
            totalFop: flightFop + otherFop,
            totalMiles,
            tripCount,
            yearTotalLsp: yearFlightLsp + yearOtherLsp
        };
    });

    const active = yearSummaries[appState.activeYear] || {
        flightFop: 0,
        otherFop: 0,
        totalFop: 0,
        totalMiles: 0,
        tripCount: 0,
        yearTotalLsp: 0
    };
    const lifetimeTotalLsp = lifetimeFlightLsp + lifetimeOtherLsp;

    // DOM更新
    document.getElementById('totalFop').textContent = active.totalFop.toLocaleString();
    document.getElementById('yearFlightFop').textContent = active.flightFop.toLocaleString();
    document.getElementById('yearOtherFop').textContent = active.otherFop.toLocaleString();

    document.getElementById('fopToSapphire').textContent = Math.max(0, 50000 - active.totalFop).toLocaleString();
    document.getElementById('fopToPremier').textContent = Math.max(0, 80000 - active.totalFop).toLocaleString();
    document.getElementById('fopToDiamond').textContent = Math.max(0, 100000 - active.totalFop).toLocaleString();

    document.getElementById('totalLsp').textContent = lifetimeTotalLsp.toLocaleString();
    document.getElementById('lifetimeFlightLsp').textContent = lifetimeFlightLsp.toLocaleString();
    document.getElementById('lifetimeOtherLsp').textContent = lifetimeOtherLsp.toLocaleString();
    document.getElementById('yearLsp').textContent = active.yearTotalLsp.toLocaleString();

    document.getElementById('lspToJgc').textContent = Math.max(0, 1500 - lifetimeTotalLsp).toLocaleString();
    document.getElementById('lspToElite').textContent = Math.max(0, 250 - lifetimeTotalLsp).toLocaleString();

    const intlCarryEl = document.getElementById('intlCarryOverNote');
    intlCarryEl.textContent = intlCarryMiles > 0
        ? `※国際線 繰越区間マイル（通算）：${intlCarryMiles.toLocaleString()} / 1,000 マイル`
        : '';

    const cardCarryEl = document.getElementById('cardCarryOverNote');
    cardCarryEl.textContent = cardStats.totalCarry > 0
        ? `※JALカード 繰越マイル（通算）：${cardStats.totalCarry.toLocaleString()} / 2,000 マイル`
        : '';

    document.getElementById('totalFlights').textContent = active.tripCount.toLocaleString();
    document.getElementById('totalFlightMiles').textContent = active.totalMiles.toLocaleString();

    updateMobileSummaryViews(active, lifetimeTotalLsp, cardStats);
}

// =====================================================================
// スマホ専用UI（Figmaデザイン準拠・4タブ構成）ロジック
// =====================================================================

const AIRPORT_META = {
    hnd: { city: '東京（羽田）', short: '羽田', code: 'HND' },
    oka: { city: '沖縄（那覇）', short: '那覇', code: 'OKA' },
    isg: { city: '沖縄（石垣）', short: '石垣', code: 'ISG' },
    mmy: { city: '沖縄（宮古）', short: '宮古', code: 'MMY' },
    cts: { city: '札幌（新千歳）', short: '札幌', code: 'CTS' },
    fuk: { city: '福岡', short: '福岡', code: 'FUK' },
    itm: { city: '大阪（伊丹）', short: '伊丹', code: 'ITM' },
    hij: { city: '広島', short: '広島', code: 'HIJ' },
    kmq: { city: '小松（金沢）', short: '小松', code: 'KMQ' },
    hkd: { city: '函館', short: '函館', code: 'HKD' },
    akj: { city: '旭川', short: '旭川', code: 'AKJ' },
    tak: { city: '高松', short: '高松', code: 'TAK' },
    myj: { city: '松山', short: '松山', code: 'MYJ' },
    oit: { city: '大分', short: '大分', code: 'OIT' },
    kmj: { city: '熊本', short: '熊本', code: 'KMJ' },
    ngs: { city: '長崎', short: '長崎', code: 'NGS' },
    kmi: { city: '宮崎', short: '宮崎', code: 'KMI' },
    koj: { city: '鹿児島', short: '鹿児島', code: 'KOJ' },
    asj: { city: '奄美大島', short: '奄美大島', code: 'ASJ' },
    kum: { city: '屋久島', short: '屋久島', code: 'KUM' },
    tjh: { city: '但馬', short: '但馬', code: 'TJH' },
    ngo: { city: '名古屋（中部）', short: '中部', code: 'NGO' },
    ueo: { city: '久米島', short: '久米島', code: 'UEO' },
    tyo: { city: '東京（羽田/成田）', short: '東京', code: 'TYO' },
    sel: { city: 'ソウル', short: 'ソウル', code: 'SEL' },
    tpe: { city: '台北', short: '台北', code: 'TPE' },
    bkk: { city: 'バンコク', short: 'バンコク', code: 'BKK' },
    sin: { city: 'シンガポール', short: 'シンガポール', code: 'SIN' },
    syd: { city: 'シドニー', short: 'シドニー', code: 'SYD' },
    hnl: { city: 'ホノルル', short: 'ホノルル', code: 'HNL' },
    lax: { city: 'ロサンゼルス', short: 'ロサンゼルス', code: 'LAX' },
    lhr: { city: 'ロンドン', short: 'ロンドン', code: 'LHR' }
};

const MOBILE_TAB_TITLES = {
    home: 'シミュレーター',
    add: 'フライト追加',
    history: 'フライト履歴',
    card: 'JALカード'
};

let mobileState = {
    activeTab: 'home',
    addMode: 'flight',
    routeId: 'hnd-oka',
    directionReversed: false,
    editingIndex: null,
    actionSheetIndex: null
};

function getTodayIsoForYear(yearStr) {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yearStr}-${mm}-${dd}`;
}

function formatDateSlash(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return '';
    return isoStr.replace(/-/g, '/');
}

function formatDateShortMonthDay(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return '';
    const parts = isoStr.split(/[-/]/);
    if (parts.length >= 3) {
        return `${parts[1].padStart(2, '0')}/${parts[2].padStart(2, '0')}`;
    }
    return isoStr;
}

function getRouteEndpoints(routeId, reversed) {
    if (!routeId || routeId === 'custom') {
        const dep = { city: 'カスタム出発', short: '出発地', code: 'DEP' };
        const arr = { city: 'カスタム到着', short: '到着地', code: 'ARR' };
        return reversed ? { dep: arr, arr: dep } : { dep, arr };
    }
    const [depKey, arrKey] = routeId.split('-');
    const depMeta = AIRPORT_META[depKey] || { city: depKey.toUpperCase(), short: depKey.toUpperCase(), code: depKey.toUpperCase() };
    const arrMeta = AIRPORT_META[arrKey] || { city: arrKey.toUpperCase(), short: arrKey.toUpperCase(), code: arrKey.toUpperCase() };
    return reversed ? { dep: arrMeta, arr: depMeta } : { dep: depMeta, arr: arrMeta };
}

function initMobileUI() {
    const mFareSelect = document.getElementById('mFareSelect');
    const desktopAccRate = document.getElementById('accRate');
    if (mFareSelect && desktopAccRate) {
        mFareSelect.innerHTML = desktopAccRate.innerHTML;
        mFareSelect.value = desktopAccRate.value || 'sp_saver_y';
        mFareSelect.addEventListener('change', updateMobileFlightPreview);
    }

    renderMobileRouteSelectOptions();

    const mRouteSelect = document.getElementById('mRouteSelectOverlay');
    if (mRouteSelect) {
        mRouteSelect.value = mobileState.routeId;
        mRouteSelect.addEventListener('change', () => {
            mobileState.routeId = mRouteSelect.value;
            mobileState.directionReversed = false;
            syncMobileCustomRouteVisibility();
            updateMobileFlightPreview();
        });
    }

    const mDateInput = document.getElementById('mFlightDate');
    if (mDateInput) {
        mDateInput.value = getTodayIsoForYear(appState.activeYear);
        mDateInput.addEventListener('change', updateMobileDateDisplay);
        updateMobileDateDisplay();
    }

    const mSearch = document.getElementById('mRouteSearch');
    if (mSearch) {
        mSearch.addEventListener('input', () => renderMobileRouteSuggestions(mSearch.value));
        mSearch.addEventListener('focus', () => {
            if (mSearch.value.trim()) renderMobileRouteSuggestions(mSearch.value);
        });
    }

    document.addEventListener('click', (e) => {
        const wrap = document.querySelector('.m-search-box-wrap');
        const suggest = document.getElementById('mRouteSuggestList');
        if (wrap && suggest && !wrap.contains(e.target)) {
            suggest.style.display = 'none';
        }
    });

    const mCustomMiles = document.getElementById('mCustomBaseMiles');
    const mCustomMult = document.getElementById('mCustomMultiplier');
    if (mCustomMiles) mCustomMiles.addEventListener('input', updateMobileFlightPreview);
    if (mCustomMult) mCustomMult.addEventListener('change', updateMobileFlightPreview);

    const mOtherPreset = document.getElementById('mOtherPreset');
    if (mOtherPreset) {
        mOtherPreset.addEventListener('change', onMobileOtherPresetChanged);
        onMobileOtherPresetChanged();
    }
    const mOtherMiles = document.getElementById('mOtherServiceMiles');
    if (mOtherMiles) mOtherMiles.addEventListener('input', recalcMobileOtherMiles);
    const mOtherMonths = document.getElementById('mOtherServiceMonths');
    if (mOtherMonths) mOtherMonths.addEventListener('input', recalcMobileOtherMonths);

    buildMobileCardMonthGridDOM();
    updateMobileFlightPreview();
    syncMobileAuthUI();
}

function toggleMobilePreviewMode(enable) {
    document.body.classList.toggle('force-mobile-preview', Boolean(enable));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchMobileTab(tabName) {
    if (!MOBILE_TAB_TITLES[tabName]) return;
    mobileState.activeTab = tabName;

    const headerTitle = document.getElementById('mHeaderTitle');
    if (headerTitle) headerTitle.textContent = MOBILE_TAB_TITLES[tabName];

    document.querySelectorAll('.m-screen').forEach(sec => {
        sec.classList.toggle('active', sec.dataset.screen === tabName);
    });

    document.querySelectorAll('.m-nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    if (tabName !== 'add' && mobileState.editingIndex !== null) {
        resetMobileEditState();
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
}

function switchMobileAddMode(mode) {
    const isFlight = mode === 'flight';
    mobileState.addMode = mode;

    document.getElementById('mModeFlightBtn').classList.toggle('active', isFlight);
    document.getElementById('mModeOtherBtn').classList.toggle('active', !isFlight);
    document.getElementById('mAddFlightPane').style.display = isFlight ? 'block' : 'none';
    document.getElementById('mAddOtherPane').style.display = isFlight ? 'none' : 'block';
}

function renderMobileYearPills() {
    const container = document.getElementById('mYearPills');
    if (!container) return;
    container.innerHTML = '';

    appState.years.forEach(year => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'm-year-pill' + (year === appState.activeYear ? ' active' : '');
        btn.textContent = year;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', year === appState.activeYear ? 'true' : 'false');
        btn.addEventListener('click', () => {
            selectYear(year);
            syncMobileDateYearToActiveYear();
        });
        container.appendChild(btn);
    });
}

function syncMobileDateYearToActiveYear() {
    if (mobileState.editingIndex !== null) return;
    const mDate = document.getElementById('mFlightDate');
    if (!mDate) return;
    const currentVal = mDate.value || getTodayIsoForYear(appState.activeYear);
    const parts = currentVal.split('-');
    if (parts.length === 3) {
        mDate.value = `${appState.activeYear}-${parts[1]}-${parts[2]}`;
        updateMobileDateDisplay();
    }
}

function renderMobileRouteSelectOptions() {
    const select = document.getElementById('mRouteSelectOverlay');
    if (!select) return;
    select.innerHTML = '';
    const groups = {};

    ROUTES.forEach(route => {
        if (!groups[route.group]) {
            groups[route.group] = document.createElement('optgroup');
            groups[route.group].label = route.group;
            select.appendChild(groups[route.group]);
        }
        const opt = document.createElement('option');
        opt.value = route.id;
        opt.textContent = route.miles !== null
            ? `${route.name}（${route.miles.toLocaleString()}マイル）`
            : route.name;
        groups[route.group].appendChild(opt);
    });
}

function openMobileRouteSelect() {
    const select = document.getElementById('mRouteSelectOverlay');
    if (select && typeof select.showPicker === 'function') {
        try {
            select.showPicker();
        } catch (_) {}
    }
}

function renderMobileRouteSuggestions(queryText) {
    const listEl = document.getElementById('mRouteSuggestList');
    const clearBtn = document.getElementById('mRouteSearchClear');
    if (!listEl) return;

    const trimmed = (queryText || '').trim();
    if (clearBtn) clearBtn.style.display = trimmed ? 'inline-flex' : 'none';

    if (!trimmed) {
        listEl.style.display = 'none';
        listEl.innerHTML = '';
        return;
    }

    const tokens = trimmed.toLowerCase().split(/[\s　\-⇔→〜~・,、]+/).filter(Boolean);
    const matched = ROUTES.filter(route => {
        if (route.id === 'custom') return false;
        const target = `${route.name} ${route.keywords}`.toLowerCase();
        return tokens.every(t => target.includes(t));
    });

    listEl.innerHTML = '';
    if (matched.length === 0) {
        const emptyBtn = document.createElement('button');
        emptyBtn.type = 'button';
        emptyBtn.className = 'm-suggest-item';
        emptyBtn.innerHTML = '<span>該当なし：手動でマイルを入力する</span><span class="m-suggest-miles">カスタム</span>';
        emptyBtn.addEventListener('click', () => selectMobileRouteFromSearch('custom'));
        listEl.appendChild(emptyBtn);
    } else {
        matched.forEach(route => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'm-suggest-item';
            btn.innerHTML = `
                <span><strong>${route.name.replace('⇔', '→')}</strong></span>
                <span class="m-suggest-miles">${route.miles.toLocaleString()} マイル</span>
            `;
            btn.addEventListener('click', () => selectMobileRouteFromSearch(route.id));
            listEl.appendChild(btn);
        });
    }

    listEl.style.display = 'block';
}

function selectMobileRouteFromSearch(routeId) {
    mobileState.routeId = routeId;
    mobileState.directionReversed = false;

    const select = document.getElementById('mRouteSelectOverlay');
    if (select) select.value = routeId;

    const suggest = document.getElementById('mRouteSuggestList');
    if (suggest) suggest.style.display = 'none';

    syncMobileCustomRouteVisibility();
    updateMobileFlightPreview();
}

function clearMobileRouteSearch() {
    const input = document.getElementById('mRouteSearch');
    if (input) input.value = '';
    renderMobileRouteSuggestions('');
}

function swapMobileRouteDirection() {
    mobileState.directionReversed = !mobileState.directionReversed;
    updateMobileFlightPreview();
}

function syncMobileCustomRouteVisibility() {
    const customBox = document.getElementById('mCustomRouteBox');
    if (customBox) {
        customBox.style.display = mobileState.routeId === 'custom' ? 'block' : 'none';
    }
}

function updateMobileDateDisplay() {
    const input = document.getElementById('mFlightDate');
    const disp = document.getElementById('mFlightDateDisplay');
    if (!input || !disp) return;
    if (!input.value) {
        input.value = getTodayIsoForYear(appState.activeYear);
    }
    disp.textContent = formatDateSlash(input.value);
}

function formatCompactMobileFareLabel(opt) {
    if (!opt) return 'SPセイバー（75%）';
    const shortAttr = opt.dataset.short || '';
    const ratePct = Math.round((parseFloat(opt.dataset.rate) || 0.75) * 100);
    const cleaned = shortAttr.replace(/\([^)]*\)/g, '').trim();
    return cleaned ? `${cleaned}（${ratePct}%）` : `${ratePct}%`;
}

function calculateMobileFlightInput() {
    const routeObj = ROUTES.find(r => r.id === mobileState.routeId);
    const endpoints = getRouteEndpoints(mobileState.routeId, mobileState.directionReversed);

    let baseMiles = 984;
    let routeMultiplier = 2;
    if (routeObj && routeObj.id !== 'custom' && routeObj.miles !== null) {
        baseMiles = routeObj.miles;
        routeMultiplier = routeObj.multiplier;
    } else {
        baseMiles = Math.max(0, parseInt(document.getElementById('mCustomBaseMiles').value, 10) || 0);
        routeMultiplier = parseFloat(document.getElementById('mCustomMultiplier').value) || 2;
    }

    const fareSelect = document.getElementById('mFareSelect');
    const selectedFareOpt = fareSelect && fareSelect.selectedOptions[0];
    const accRate = selectedFareOpt ? parseFloat(selectedFareOpt.dataset.rate) : 0.75;
    const bonusFop = selectedFareOpt ? (parseInt(selectedFareOpt.dataset.bonus, 10) || 0) : 0;
    const fareShortName = selectedFareOpt ? (selectedFareOpt.dataset.short || '') : 'SPセイバー(普通75%)';
    const fareValue = fareSelect ? fareSelect.value : 'sp_saver_y';

    const isDomestic = routeMultiplier === 2;
    const routeArrowName = (routeObj && routeObj.id !== 'custom')
        ? `${endpoints.dep.short} → ${endpoints.arr.short}`
        : (isDomestic ? '国内線（手動）' : '国際線（手動）');

    const oneWayFlightMiles = Math.round(baseMiles * accRate);
    const oneWayFop = Math.round(oneWayFlightMiles * routeMultiplier) + bonusFop;

    let previewLsp = 0;
    let remainderIntlMiles = 0;
    if (isDomestic) {
        previewLsp = baseMiles > 0 ? 5 : 0;
    } else {
        previewLsp = Math.floor(baseMiles / 1000) * 5;
        remainderIntlMiles = baseMiles % 1000;
    }

    const dateVal = (document.getElementById('mFlightDate') && document.getElementById('mFlightDate').value)
        || getTodayIsoForYear(appState.activeYear);

    return {
        entryType: 'flight',
        routeName: routeArrowName,
        routeId: mobileState.routeId,
        directionReversed: mobileState.directionReversed,
        flightDate: dateVal,
        fareValue,
        fareShortName,
        isDomestic,
        routeMultiplier,
        baseMiles,
        tripCount: 1,
        totalBaseMiles: baseMiles,
        totalFlightMiles: oneWayFlightMiles,
        totalFop: oneWayFop,
        previewLsp,
        remainderIntlMiles,
        endpoints,
        compactFareLabel: formatCompactMobileFareLabel(selectedFareOpt)
    };
}

function updateMobileFlightPreview() {
    const depNameEl = document.getElementById('mDepName');
    if (!depNameEl) return;

    const calc = calculateMobileFlightInput();

    depNameEl.textContent = calc.endpoints.dep.city;
    document.getElementById('mDepCode').textContent = calc.endpoints.dep.code;
    document.getElementById('mArrName').textContent = calc.endpoints.arr.city;
    document.getElementById('mArrCode').textContent = calc.endpoints.arr.code;

    document.getElementById('mFareDisplay').textContent = calc.compactFareLabel;
    document.getElementById('mPreviewRouteTitle').textContent = calc.routeName;
    document.getElementById('mPreviewBaseMiles').textContent = calc.totalBaseMiles.toLocaleString();
    document.getElementById('mPreviewFlightMiles').textContent = calc.totalFlightMiles.toLocaleString();
    document.getElementById('mPreviewFop').textContent = calc.totalFop.toLocaleString();
    document.getElementById('mPreviewLsp').textContent = calc.previewLsp.toLocaleString();
}

function submitMobileFlight() {
    const calc = calculateMobileFlightInput();
    if (calc.baseMiles <= 0) return;

    const record = {
        entryType: 'flight',
        routeName: calc.routeName,
        routeId: calc.routeId,
        directionReversed: calc.directionReversed,
        flightDate: calc.flightDate,
        fareValue: calc.fareValue,
        fareShortName: calc.fareShortName,
        isDomestic: calc.isDomestic,
        routeMultiplier: calc.routeMultiplier,
        baseMiles: calc.baseMiles,
        tripCount: 1,
        totalBaseMiles: calc.totalBaseMiles,
        totalFlightMiles: calc.totalFlightMiles,
        totalFop: calc.totalFop,
        previewLsp: calc.previewLsp,
        remainderIntlMiles: calc.remainderIntlMiles
    };

    const y = appState.activeYear;
    ensureYearArrays(y);

    const wasEditing = mobileState.editingIndex !== null;
    if (wasEditing && appState.flightsByYear[y][mobileState.editingIndex]) {
        appState.flightsByYear[y][mobileState.editingIndex] = record;
    } else {
        appState.flightsByYear[y].push(record);
    }

    resetMobileEditState();
    saveState();
    refreshAllViews();

    if (wasEditing) {
        switchMobileTab('history');
    } else {
        const foot = document.getElementById('mAddFootNote');
        if (foot) {
            foot.textContent = `✓ ${record.routeName}（+${record.totalFop.toLocaleString()} FOP）を追加しました`;
            foot.style.color = '#e60012';
            setTimeout(() => {
                foot.textContent = '追加すると履歴と年間合計に反映されます';
                foot.style.color = '';
            }, 2200);
        }
    }
}

// モバイル「その他」ポイント入力
function onMobileOtherPresetChanged() {
    const presetEl = document.getElementById('mOtherPreset');
    if (!presetEl) return;
    const preset = presetEl.value;

    const milesBox = document.getElementById('mOtherHelperMilesBox');
    const monthsBox = document.getElementById('mOtherHelperMonthsBox');
    const titleEl = document.getElementById('mOtherTitle');
    const fopEl = document.getElementById('mOtherFop');
    const lspEl = document.getElementById('mOtherLsp');

    milesBox.style.display = 'none';
    monthsBox.style.display = 'none';

    if (preset === 'jalcard_first_fop') {
        titleEl.value = 'JALカード 初回搭乗ボーナス';
        fopEl.value = 5000;
        lspEl.value = 0;
    } else if (preset === 'campaign_fop') {
        titleEl.value = 'キャンペーンボーナス FOP';
        fopEl.value = 2000;
        lspEl.value = 0;
    } else if (preset === 'jalpay_use') {
        milesBox.style.display = 'block';
        document.getElementById('mOtherHelperMilesLabel').textContent = 'JAL Pay 獲得マイル数（400マイル＝1 LSP）';
        document.getElementById('mOtherServiceMiles').value = 2000;
        recalcMobileOtherMiles();
    } else if (preset === 'jalmall') {
        milesBox.style.display = 'block';
        document.getElementById('mOtherHelperMilesLabel').textContent = 'JAL Mall 獲得マイル数（100マイル＝1 LSP）';
        document.getElementById('mOtherServiceMiles').value = 500;
        recalcMobileOtherMiles();
    } else if (['wellness', 'jalmobile', 'jaldenki', 'jalpay_charge'].includes(preset)) {
        monthsBox.style.display = 'block';
        recalcMobileOtherMonths();
    } else if (preset === 'past_lsp') {
        titleEl.value = '既存保有 Life Status ポイント';
        fopEl.value = 0;
        lspEl.value = 100;
    } else {
        titleEl.value = 'その他サービス・ボーナス';
        fopEl.value = 0;
        lspEl.value = 5;
    }
}

function recalcMobileOtherMiles() {
    const preset = document.getElementById('mOtherPreset').value;
    const miles = Math.max(0, parseInt(document.getElementById('mOtherServiceMiles').value, 10) || 0);
    if (preset === 'jalpay_use') {
        document.getElementById('mOtherTitle').value = `JAL Pay 決済（${miles.toLocaleString()}m）`;
        document.getElementById('mOtherFop').value = 0;
        document.getElementById('mOtherLsp').value = Math.floor(miles / 400);
    } else if (preset === 'jalmall') {
        document.getElementById('mOtherTitle').value = `JAL Mall（${miles.toLocaleString()}m）`;
        document.getElementById('mOtherFop').value = 0;
        document.getElementById('mOtherLsp').value = Math.floor(miles / 100);
    }
}

function recalcMobileOtherMonths() {
    const preset = document.getElementById('mOtherPreset').value;
    const months = Math.max(1, parseInt(document.getElementById('mOtherServiceMonths').value, 10) || 1);
    const names = {
        wellness: 'JAL Wellness & Travel',
        jalmobile: 'JALモバイル',
        jaldenki: 'JALでんき',
        jalpay_charge: 'JAL Pay カードチャージ'
    };
    document.getElementById('mOtherTitle').value = `${names[preset] || '月次サービス'}（${months}ヶ月）`;
    document.getElementById('mOtherFop').value = 0;
    document.getElementById('mOtherLsp').value = months;
}

function setMobileOtherMonths(m) {
    document.getElementById('mOtherServiceMonths').value = m;
    recalcMobileOtherMonths();
}

function submitMobileOther() {
    const title = (document.getElementById('mOtherTitle').value || '').trim() || '搭乗以外のポイント';
    const fop = Math.max(0, parseInt(document.getElementById('mOtherFop').value, 10) || 0);
    const lsp = Math.max(0, parseInt(document.getElementById('mOtherLsp').value, 10) || 0);

    if (fop === 0 && lsp === 0) {
        alert('獲得FOPまたは獲得LSPに1以上の数値を入力してください。');
        return;
    }

    const entry = {
        entryType: 'other',
        routeName: title,
        flightDate: getTodayIsoForYear(appState.activeYear),
        fareShortName: '搭乗以外',
        isDomestic: true,
        baseMiles: 0,
        tripCount: 0,
        totalBaseMiles: 0,
        totalFlightMiles: 0,
        totalFop: fop,
        previewLsp: lsp,
        remainderIntlMiles: 0
    };

    const y = appState.activeYear;
    ensureYearArrays(y);

    const wasEditing = mobileState.editingIndex !== null;
    if (wasEditing && appState.flightsByYear[y][mobileState.editingIndex]) {
        appState.flightsByYear[y][mobileState.editingIndex] = entry;
    } else {
        appState.flightsByYear[y].push(entry);
    }

    resetMobileEditState();
    saveState();
    refreshAllViews();
    switchMobileTab('history');
}

// 履歴リスト描画 ＆ 「タップで編集」ボトムシート
function renderMobileHistoryList() {
    const listContainer = document.getElementById('mHistoryList');
    const clearBtn = document.getElementById('mClearHistoryBtn');
    if (!listContainer) return;

    const y = appState.activeYear;
    ensureYearArrays(y);
    const list = appState.flightsByYear[y];

    listContainer.innerHTML = '';

    if (list.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'm-history-empty';
        empty.innerHTML = 'この年のフライト履歴はまだありません。<br>下の「追加」タブからフライトを追加できます。';
        listContainer.appendChild(empty);
        if (clearBtn) clearBtn.style.display = 'none';
        return;
    }

    if (clearBtn) clearBtn.style.display = 'block';

    // 日付の新しい順（同日または未設定時は追加の新しい順）で表示しつつ元のインデックスを保持
    const indexedItems = list.map((item, idx) => ({ item, idx }));
    indexedItems.sort((a, b) => {
        const da = a.item.flightDate || '';
        const db = b.item.flightDate || '';
        if (da !== db) return db.localeCompare(da);
        return b.idx - a.idx;
    });

    indexedItems.forEach(({ item, idx }) => {
        const card = document.createElement('div');
        card.className = 'm-history-card';
        card.setAttribute('role', 'button');
        card.tabIndex = 0;

        const isOther = item.entryType === 'other';
        const dateLabel = item.flightDate
            ? formatDateShortMonthDay(item.flightDate)
            : (isOther ? 'その他' : `搭乗${item.tripCount > 1 ? ` ×${item.tripCount}` : ''}`);

        const displayRoute = (item.routeName || '').replace('⇔', '→');
        const fopNum = (item.totalFop || 0).toLocaleString();
        const lspNum = (item.previewLsp || 0).toLocaleString();

        card.innerHTML = `
            <div class="m-history-left">
                <p class="m-history-date">${dateLabel}</p>
                <p class="m-history-route">${displayRoute}</p>
                <p class="m-history-hint">タップで編集</p>
            </div>
            <div class="m-history-pills">
                <span class="m-pill-fop">${fopNum} FOP</span>
                <span class="m-pill-lsp">${lspNum} LSP</span>
            </div>
        `;

        card.addEventListener('click', () => openMobileHistorySheet(idx));
        listContainer.appendChild(card);
    });
}

function openMobileHistorySheet(index) {
    const y = appState.activeYear;
    const item = (appState.flightsByYear[y] || [])[index];
    if (!item) return;

    mobileState.actionSheetIndex = index;
    const datePart = item.flightDate ? `${formatDateSlash(item.flightDate)} ／ ` : '';
    document.getElementById('mEditSheetTitle').textContent = (item.routeName || '').replace('⇔', '→');
    document.getElementById('mEditSheetSummary').textContent =
        `${datePart}${(item.totalFop || 0).toLocaleString()} FOP ・ ${(item.previewLsp || 0).toLocaleString()} LSP`;
    document.getElementById('mHistoryActionBackdrop').style.display = 'flex';
}

function closeMobileHistorySheet() {
    document.getElementById('mHistoryActionBackdrop').style.display = 'none';
}

function deleteMobileHistoryItem() {
    const idx = mobileState.actionSheetIndex;
    closeMobileHistorySheet();
    if (idx === null || idx === undefined) return;
    removeFlight(idx);
    mobileState.actionSheetIndex = null;
}

function startEditMobileHistoryItem() {
    const idx = mobileState.actionSheetIndex;
    closeMobileHistorySheet();
    if (idx === null || idx === undefined) return;

    const y = appState.activeYear;
    const item = (appState.flightsByYear[y] || [])[idx];
    if (!item) return;

    mobileState.editingIndex = idx;

    switchMobileTab('add');

    if (item.entryType === 'other') {
        switchMobileAddMode('other');
        document.getElementById('mOtherPreset').value = 'custom_other';
        onMobileOtherPresetChanged();
        document.getElementById('mOtherTitle').value = item.routeName || '';
        document.getElementById('mOtherFop').value = item.totalFop || 0;
        document.getElementById('mOtherLsp').value = item.previewLsp || 0;
        document.getElementById('mSubmitOtherBtn').textContent = '変更を保存する';
        return;
    }

    switchMobileAddMode('flight');
    if (item.routeId && ROUTES.some(r => r.id === item.routeId)) {
        mobileState.routeId = item.routeId;
        mobileState.directionReversed = Boolean(item.directionReversed);
    } else {
        const matchedRoute = ROUTES.find(r => r.id !== 'custom' && item.routeName && r.name === item.routeName);
        if (matchedRoute) {
            mobileState.routeId = matchedRoute.id;
            mobileState.directionReversed = false;
        } else {
            mobileState.routeId = 'custom';
            mobileState.directionReversed = false;
            document.getElementById('mCustomBaseMiles').value = item.baseMiles || item.totalBaseMiles || 984;
            document.getElementById('mCustomMultiplier').value = String(item.routeMultiplier || (item.isDomestic ? 2 : 1.5));
        }
    }

    document.getElementById('mRouteSelectOverlay').value = mobileState.routeId;
    syncMobileCustomRouteVisibility();

    const mDate = document.getElementById('mFlightDate');
    mDate.value = item.flightDate || getTodayIsoForYear(y);
    updateMobileDateDisplay();

    if (item.fareValue) {
        document.getElementById('mFareSelect').value = item.fareValue;
    }

    document.getElementById('mSubmitFlightBtn').textContent = '変更を保存する';
    document.getElementById('mCancelEditBtn').style.display = 'block';
    updateMobileFlightPreview();
}

function cancelMobileEdit() {
    resetMobileEditState();
    switchMobileTab('history');
}

function resetMobileEditState() {
    mobileState.editingIndex = null;
    mobileState.actionSheetIndex = null;
    const flightBtn = document.getElementById('mSubmitFlightBtn');
    const otherBtn = document.getElementById('mSubmitOtherBtn');
    const cancelBtn = document.getElementById('mCancelEditBtn');
    if (flightBtn) flightBtn.textContent = 'このフライトを追加';
    if (otherBtn) otherBtn.textContent = 'このポイントを追加';
    if (cancelBtn) cancelBtn.style.display = 'none';
}

// 4. JALカード 月別3×4グリッド構築・同期
function buildMobileCardMonthGridDOM() {
    const grid = document.getElementById('mCardMonthGrid');
    if (!grid) return;
    grid.innerHTML = '';

    for (let m = 0; m < 12; m++) {
        const card = document.createElement('div');
        card.className = 'm-month-card is-empty';
        card.id = `mMonthCard_${m}`;

        card.innerHTML = `
            <p class="m-month-name">${m + 1}月</p>
            <div class="m-month-val-row">
                <input type="text" inputmode="numeric" id="mMonthInput_${m}" class="m-month-input" placeholder="―" aria-label="${m + 1}月の獲得マイル">
                <span class="m-month-unit">マイル</span>
            </div>
        `;

        const inputEl = card.querySelector(`#mMonthInput_${m}`);

        card.addEventListener('click', (e) => {
            if (e.target !== inputEl) inputEl.focus();
        });

        inputEl.addEventListener('focus', () => {
            ensureYearArrays(appState.activeYear);
            const rawVal = appState.cardMonthlyMilesByYear[appState.activeYear][m] || 0;
            inputEl.value = rawVal > 0 ? String(rawVal) : '';
            setTimeout(() => inputEl.select(), 0);
        });

        inputEl.addEventListener('input', () => {
            const digitsOnly = inputEl.value.replace(/[^\d]/g, '');
            const num = Math.max(0, parseInt(digitsOnly, 10) || 0);
            inputEl.value = digitsOnly;
            card.classList.toggle('is-empty', num === 0);

            ensureYearArrays(appState.activeYear);
            appState.cardMonthlyMilesByYear[appState.activeYear][m] = num;
            saveState();
            syncMonthlyMilesInputsAndBadges();
            renderTable();
            updateSummary();
        });

        inputEl.addEventListener('blur', () => {
            ensureYearArrays(appState.activeYear);
            const num = appState.cardMonthlyMilesByYear[appState.activeYear][m] || 0;
            inputEl.value = num > 0 ? num.toLocaleString() : '';
            card.classList.toggle('is-empty', num === 0);
        });

        grid.appendChild(card);
    }
}

function syncMobileCardMonthInputs() {
    const y = appState.activeYear;
    ensureYearArrays(y);
    const monthlyMiles = appState.cardMonthlyMilesByYear[y];

    for (let m = 0; m < 12; m++) {
        const inputEl = document.getElementById(`mMonthInput_${m}`);
        const cardEl = document.getElementById(`mMonthCard_${m}`);
        if (!inputEl || !cardEl) continue;

        const val = monthlyMiles[m] || 0;
        cardEl.classList.toggle('is-empty', val === 0);

        if (document.activeElement !== inputEl) {
            inputEl.value = val > 0 ? val.toLocaleString() : '';
        }
    }
}

// 画面全体のモバイルUI同期
function refreshMobileAllViews() {
    renderMobileYearPills();
    syncMobileCardMonthInputs();
    renderMobileHistoryList();
}

function updateMobileSummaryViews(active, lifetimeTotalLsp, cardStats) {
    const homeYearEl = document.getElementById('mHomeYearLabel');
    if (!homeYearEl) return;

    const y = appState.activeYear;
    const totalFop = active.totalFop || 0;

    // 1. ホーム画面の更新
    homeYearEl.textContent = y;
    document.getElementById('mHomeTotalFop').textContent = totalFop.toLocaleString();

    const fopGoal = totalFop < 50000 ? 50000 : (totalFop < 80000 ? 80000 : 100000);
    const fopGoalName = totalFop < 50000 ? 'サファイア' : (totalFop < 80000 ? 'プレミア' : 'ダイヤモンド');
    const fopPct = Math.min(100, (totalFop / fopGoal) * 100);
    document.getElementById('mHomeFopBar').style.width = `${fopPct.toFixed(1)}%`;

    if (totalFop >= 100000) {
        document.getElementById('mHomeFopRemainText').textContent = 'ダイヤモンド基準 達成！';
    } else {
        document.getElementById('mHomeFopRemainText').textContent = `${fopGoalName}まで あと ${(fopGoal - totalFop).toLocaleString()} FOP`;
    }
    document.getElementById('mHomeFopGoalText').textContent = `目標 ${fopGoal.toLocaleString()}`;

    document.getElementById('mHomeTotalLsp').textContent = lifetimeTotalLsp.toLocaleString();
    const lspPct = Math.min(100, (lifetimeTotalLsp / 1500) * 100);
    document.getElementById('mHomeLspBar').style.width = `${lspPct.toFixed(1)}%`;

    const remainJgc = Math.max(0, 1500 - lifetimeTotalLsp);
    document.getElementById('mHomeLspRemainText').textContent = remainJgc > 0
        ? `JGC入会まで あと ${remainJgc.toLocaleString()} LSP`
        : 'JGC入会基準（1,500 LSP）達成！';

    const remainCrystal = Math.max(0, 30000 - totalFop);
    const remainPremier = Math.max(0, 80000 - totalFop);
    document.getElementById('mGoalCrystal').textContent = remainCrystal > 0 ? `あと ${remainCrystal.toLocaleString()}` : '達成';
    document.getElementById('mGoalPremier').textContent = remainPremier > 0 ? `あと ${remainPremier.toLocaleString()}` : '達成';
    document.getElementById('mGoalJgc').textContent = remainJgc > 0 ? `あと ${remainJgc.toLocaleString()}` : '達成';

    // 3. 履歴画面サマリーバナーの更新
    document.getElementById('mHistoryYearLabel').textContent = y;
    document.getElementById('mHistoryTotalFop').textContent = `${totalFop.toLocaleString()} FOP`;
    document.getElementById('mHistoryTripCount').textContent = `${(active.tripCount || 0).toLocaleString()} 回搭乗`;

    // 4. JALカード画面の年間サマリー更新
    document.getElementById('mCardYearLabel').textContent = y;
    const yearCard = (cardStats && cardStats.statsByYear && cardStats.statsByYear[y]) || {
        yearMilesSum: 0,
        yearLspSum: 0,
        yearEndCarry: 0
    };
    document.getElementById('mCardAnnualMiles').textContent = yearCard.yearMilesSum.toLocaleString();
    document.getElementById('mCardAnnualLsp').textContent = `${yearCard.yearLspSum.toLocaleString()} LSP`;

    const infoDesc = document.getElementById('mCardInfoDesc');
    if (infoDesc) {
        const carryNote = yearCard.yearEndCarry > 0
            ? `（${y}年末時点の繰越端数：${yearCard.yearEndCarry.toLocaleString()} / 2,000 マイル）`
            : '';
        infoDesc.textContent = `ショッピングマイルは 2,000マイル = 5 LSP で換算。月ごと・前年からの端数マイルは自動で翌月・翌年へ繰り越されます。${carryNote}`;
    }
}

// 年追加・クラウド同期ボトムシート
function openMobileYearSheet() {
    const maxYear = Math.max(...appState.years.map(y => parseInt(y, 10) || 2026));
    const input = document.getElementById('mNewYearInput');
    if (input) input.value = String(maxYear + 1);

    const delBtn = document.getElementById('mDeleteActiveYearBtn');
    if (delBtn) {
        delBtn.style.display = appState.years.length > 1 ? 'inline-block' : 'none';
        delBtn.textContent = `選択中の ${appState.activeYear}年 タブを削除`;
    }

    syncMobileAuthUI();
    document.getElementById('mYearSheetBackdrop').style.display = 'flex';
}

function closeMobileYearSheet() {
    document.getElementById('mYearSheetBackdrop').style.display = 'none';
}

function addMobileYear() {
    const mInput = document.getElementById('mNewYearInput');
    const desktopInput = document.getElementById('newYearInput');
    if (mInput && desktopInput) {
        desktopInput.value = mInput.value;
    }
    addYear();
    syncMobileDateYearToActiveYear();
    closeMobileYearSheet();
}

function deleteMobileActiveYear() {
    deleteActiveYear();
    syncMobileDateYearToActiveYear();
    closeMobileYearSheet();
}

function syncMobileAuthUI() {
    const statusEl = document.getElementById('mCloudStatusLabel');
    const signedOutEl = document.getElementById('mCloudSignedOutActions');
    const signedInEl = document.getElementById('mCloudSignedInActions');

    const homeCard = document.getElementById('mHomeAuthCard');
    const homeSignedOut = document.getElementById('mHomeSignedOutRow');
    const homeSignedIn = document.getElementById('mHomeSignedInRow');
    const homeEmail = document.getElementById('mHomeUserEmail');

    if (!firebaseCtx) {
        if (statusEl) statusEl.textContent = '💾 自動保存ON（ブラウザ内保存）';
        if (signedOutEl) signedOutEl.style.display = 'none';
        if (signedInEl) signedInEl.style.display = 'none';
        if (homeCard) homeCard.style.display = 'none';
        return;
    }

    if (homeCard) homeCard.style.display = 'block';

    if (currentUser) {
        const emailText = currentUser.email || currentUser.displayName || 'ログイン済み';
        if (statusEl) statusEl.textContent = `☁️ クラウド同期ON：${emailText}`;
        if (signedOutEl) signedOutEl.style.display = 'none';
        if (signedInEl) signedInEl.style.display = 'flex';
        const emailBox = document.getElementById('mMobileEmailBox');
        if (emailBox) emailBox.style.display = 'none';

        if (homeSignedOut) homeSignedOut.style.display = 'none';
        if (homeSignedIn) homeSignedIn.style.display = 'flex';
        if (homeEmail) homeEmail.textContent = emailText;
    } else {
        if (statusEl) statusEl.textContent = '🔒 未ログイン（ログインでスマホ・PC間を自動同期）';
        if (signedOutEl) signedOutEl.style.display = 'flex';
        if (signedInEl) signedInEl.style.display = 'none';

        if (homeSignedOut) homeSignedOut.style.display = 'flex';
        if (homeSignedIn) homeSignedIn.style.display = 'none';
    }
}

function toggleMobileEmailAuth() {
    const box = document.getElementById('mMobileEmailBox');
    if (box) box.style.display = box.style.display === 'none' ? 'flex' : 'none';
    clearAuthError();
}

function mobileLoginWithEmail() {
    document.getElementById('authEmailInput').value = document.getElementById('mAuthEmail').value;
    document.getElementById('authPasswordInput').value = document.getElementById('mAuthPassword').value;
    loginWithEmail();
}

function mobileRegisterWithEmail() {
    document.getElementById('authEmailInput').value = document.getElementById('mAuthEmail').value;
    document.getElementById('authPasswordInput').value = document.getElementById('mAuthPassword').value;
    registerWithEmail();
}

// モバイル用 JALカード決済額 → 月別マイル換算ボトムシート
function toggleMobileSpendSheet(show) {
    const backdrop = document.getElementById('mSpendSheetBackdrop');
    if (!backdrop) return;
    const shouldShow = show === undefined ? backdrop.style.display === 'none' : Boolean(show);
    backdrop.style.display = shouldShow ? 'flex' : 'none';
    if (shouldShow) updateMobileSpendPreview();
}

function computeMobileConvertedMiles() {
    const mode = document.getElementById('mCardPremiumMode').value;
    const partnerMan = Math.max(0, parseFloat(document.getElementById('mPartnerSpend').value) || 0);
    const regularMan = Math.max(0, parseFloat(document.getElementById('mRegularSpend').value) || 0);
    const baseUnitYen = mode === 'premium' ? 100 : 200;
    const pMiles = Math.round((partnerMan * 10000) / baseUnitYen) * 2;
    const rMiles = Math.round((regularMan * 10000) / baseUnitYen);
    return pMiles + rMiles;
}

function updateMobileSpendPreview() {
    const total = computeMobileConvertedMiles();
    const el = document.getElementById('mConvertedMilesText');
    if (el) el.textContent = total.toLocaleString();
}

function applyMobileSpendMiles() {
    const total = computeMobileConvertedMiles();
    const target = document.getElementById('mTargetMonth').value;
    const y = appState.activeYear;
    ensureYearArrays(y);

    if (target === 'all') {
        for (let m = 0; m < 12; m++) {
            appState.cardMonthlyMilesByYear[y][m] = total;
        }
    } else {
        const mIdx = parseInt(target, 10);
        if (mIdx >= 0 && mIdx < 12) {
            appState.cardMonthlyMilesByYear[y][mIdx] = total;
            if (mIdx < 11) {
                document.getElementById('mTargetMonth').value = String(mIdx + 1);
            }
        }
    }

    saveState();
    refreshAllViews();
    toggleMobileSpendSheet(false);
}
