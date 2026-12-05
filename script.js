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
}

function toggleEmailAuthForm() {
    const form = document.getElementById('emailAuthForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
    clearAuthError();
}

function showAuthError(msg) {
    const el = document.getElementById('authErrorMsg');
    el.textContent = msg;
    el.style.display = 'block';
}

function clearAuthError() {
    const el = document.getElementById('authErrorMsg');
    el.textContent = '';
    el.style.display = 'none';
}

function translateFirebaseError(err) {
    const code = (err && err.code) || '';
    if (code === 'auth/unauthorized-domain') {
        return 'このドメインが許可されていません。Firebaseコンソール ＞ Authentication ＞ 設定 ＞ 承認済みドメイン に localhost 等が含まれているか確認してください。';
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
        showAuthError(translateFirebaseError(err));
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
}
