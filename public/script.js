// --- CONSTANTS ---
const APP_VERSION = '3.10';
const GITHUB_REPO = 'lurek/AmarHishab';

document.addEventListener('DOMContentLoaded', () => {
    // --- EMAILJS INIT ---
    // PLEASE REPLACE "YOUR_PUBLIC_KEY" WITH YOUR ACTUAL EMAILJS PUBLIC KEY
    try {
        if (typeof emailjs !== 'undefined') emailjs.init("TYMFze5rnBVIhturM");
    } catch (e) {
        console.error("EmailJS failed:", e);
    }
    // --- FIREBASE INIT IS IN INDEX.HTML ---

    // --- DOM ELEMENTS ---
    // Auth
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const showLoginTab = document.getElementById('show-login-tab');
    const showSignupTab = document.getElementById('show-signup-tab');
    const demoLoginBtn = document.getElementById('demo-login-btn');

    // Header
    const modeToggle = document.getElementById('mode-toggle');
    const profileBtn = document.getElementById('profile-btn');

    // Views
    const views = {
        home: document.getElementById('view-home'),
        history: document.getElementById('view-history'),
        debt: document.getElementById('view-debt'),
        recurring: document.getElementById('view-recurring'),
        menu: document.getElementById('view-menu'),
        admin: document.getElementById('view-admin')
    };
    const navItems = document.querySelectorAll('.nav-item');
    const pageTitle = document.getElementById('page-title');

    // Home Elements
    const currentBalanceEl = document.getElementById('current-balance');
    const toggleBalanceBtn = document.getElementById('toggle-balance-visibility');
    const monthIncomeEl = document.getElementById('current-month-income');
    const monthExpenseEl = document.getElementById('current-month-expense');
    const topExpenseList = document.getElementById('top-expense-list');
    const expensesChartCtx = document.getElementById('expenses-chart').getContext('2d');
    const budgetAlert = document.getElementById('budget-alert');
    // Budget UI
    const budgetCard = document.getElementById('budget-card');
    const budgetProgressBar = document.getElementById('budget-progress-bar');
    const budgetStatusText = document.getElementById('budget-status-text');
    const budgetSpentEl = document.getElementById('budget-spent');
    const budgetLimitDisplay = document.getElementById('budget-limit-display');

    // History Elements
    const mainTransactionList = document.getElementById('main-transaction-list');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const noMoreDataEl = document.getElementById('no-more-data');
    const searchInput = document.getElementById('search-input');
    const filterDate = document.getElementById('filter-date');
    const filterType = document.getElementById('filter-type');
    const filterAccount = document.getElementById('filter-account');
    let currentHistoryViewMode = 'detailed';

    // Recurring Elements
    const recurringList = document.getElementById('recurring-list');
    const emptyRecurring = document.getElementById('empty-recurring');

    // Debt Elements
    const debtList = document.getElementById('debt-list');
    const totalOwedEl = document.getElementById('total-owed');
    const totalIOweEl = document.getElementById('total-i-owe');
    const refreshDebtBtn = document.getElementById('refresh-debt');
    const btnDebtReminder = document.getElementById('btn-debt-reminder');

    // Modals & FAB
    const fabBtn = document.getElementById('fab-add-transaction');
    const addModal = document.getElementById('add-transaction-modal');
    const saveTransactionBtn = document.getElementById('save-transaction-btn');
    const typeBtns = document.querySelectorAll('#add-transaction-modal .type-btn');

    // Additional Modals
    const editModal = document.getElementById('edit-modal');
    const editRecurringModal = document.getElementById('edit-recurring-modal');
    const categoryModal = document.getElementById('category-modal');
    const accountModal = document.getElementById('account-modal');
    const savingsModal = document.getElementById('savings-modal');
    const budgetModal = document.getElementById('budget-modal');
    const exportModal = document.getElementById('export-modal');
    const settingsModal = document.getElementById('settings-modal');
    const debtDetailsModal = document.getElementById('debt-details-modal');
    const trashModal = document.getElementById('trash-modal');
    const smsParserModal = document.getElementById('sms-parser-modal');
    const trashBadgeCount = document.getElementById('trash-badge-count');
    const emptyTrashBtn = document.getElementById('empty-trash-btn');
    const trashItemsList = document.getElementById('trash-items-list');
    const emptyTrashState = document.getElementById('empty-trash-state');
    const btnParseSms = document.getElementById('btn-parse-sms');
    const smsInputText = document.getElementById('sms-input-text');

    // Form Inputs (Add Transaction)
    const tName = document.getElementById('t-name');
    const tAmount = document.getElementById('t-amount');
    const tDate = document.getElementById('t-date');

    // --- HELPERS ---
    const getLocalDateString = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    const tAccount = document.getElementById('t-account');
    const tTransferToAccount = document.getElementById('t-transfer-to-account');
    const tCategory = document.getElementById('t-category');
    const tDebtType = document.getElementById('t-debt-type');
    const fieldCategory = document.getElementById('field-category');
    const fieldDebt = document.getElementById('field-debt');
    const fieldTransfer = document.getElementById('field-transfer');

    // Debt Contact Inputs (Add Modal)
    const tDebtPhone = document.getElementById('t-debt-phone');
    const tDebtWhatsapp = document.getElementById('t-debt-whatsapp');
    const tDebtEmail = document.getElementById('t-debt-email');
    const tDebtDueDate = document.getElementById('t-debt-due-date');
    const tDebtSameAsPhone = document.getElementById('t-debt-same-as-phone');
    const toggleDebtContactBtn = document.getElementById('toggle-debt-contact-fields');
    const debtOptionalContactInputs = document.getElementById('debt-optional-contact-inputs');

    // Debt Contact Modal (Edit Existing Person)
    const debtContactModal = document.getElementById('debt-contact-modal');
    const btnOpenContactModal = document.getElementById('btn-open-contact-modal');
    const saveDebtContactBtn = document.getElementById('save-debt-contact-btn');
    const editContactLedgerId = document.getElementById('edit-contact-ledger-id');
    const editContactPhone = document.getElementById('edit-contact-phone');
    const editContactWhatsapp = document.getElementById('edit-contact-whatsapp');
    const editContactEmail = document.getElementById('edit-contact-email');
    const editContactDueDate = document.getElementById('edit-contact-due-date');
    const debtContactBadges = document.getElementById('debt-contact-badges');
    const btnDebtStatementPdf = document.getElementById('btn-debt-statement-pdf');

    // Notification Action Sheet Modal
    const notifyActionSheetModal = document.getElementById('notify-action-sheet-modal');
    const voucherSlipPreviewText = document.getElementById('voucher-slip-preview-text');
    const notifyRecipientSubtitle = document.getElementById('notify-recipient-subtitle');
    const btnSheetWhatsapp = document.getElementById('btn-sheet-whatsapp');
    const btnSheetSms = document.getElementById('btn-sheet-sms');
    const btnSheetEmail = document.getElementById('btn-sheet-email');
    const btnSheetSkip = document.getElementById('btn-sheet-skip');

    // --- STATE ---
    let currentUser = null;
    let transactions = [];
    let lastDoc = null; // Cursor for pagination
    let isFetching = false;
    let pendingTransactionReload = false;
    let hasMore = true;
    let currentPage = 1;
    let pageStack = [];
    let chartInstance = null;
    let cashflowChartInstance = null;
    let userAccountsList = ['নগদ', 'বিকাশ', 'ব্যাংক'];
    let accountBalancesMap = {};
    let openingBalancesMap = {};
    let unassignedBalanceValue = 0;
    let currentTotalLend = 0;
    let currentTotalBorrow = 0;
    let pendingReceiptData = null;
    let currentType = 'expense'; // expense, income, transfer, debt, recurring
    let currentSuggestionNames = [];
    let isBalanceHidden = localStorage.getItem('balance_hidden') === 'true';
    let currentBalanceValue = 0;
    let trashItems = [];
    let currentTrashFilter = 'all';
    let currentActiveDebtContact = null;
    let pendingNotificationData = null;
    window.userPaymentNumber = '';
    window.customSmsApiUrl = '';
    window.userDisplayName = 'AmarHishab';
    const PAGE_SIZE = 20;

    // --- SECURITY & DATE HELPERS ---
    const escapeHtml = (str) => {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

    const parseLocalDate = (dateStr) => {
        if (typeof dateStr !== 'string') return null;
        const m = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (!m) return null;
        const y = parseInt(m[1], 10);
        const mo = parseInt(m[2], 10) - 1;
        const d = parseInt(m[3], 10);
        const dt = new Date(y, mo, d);
        if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d) return null;
        return dt;
    };

    const triggerHaptic = (type = 'light') => {
        try {
            const haptics = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
            if (!haptics) return;
            if (type === 'success' && haptics.notification) {
                haptics.notification({ type: 'SUCCESS' });
            } else if (haptics.impact) {
                haptics.impact({ style: type === 'medium' ? 'MEDIUM' : 'LIGHT' });
            }
        } catch (_) { /* web or unsupported */ }
    };

    const evaluateSafeMathExpr = (raw) => {
        const bnMap = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
        const str = String(raw || '').replace(/[০-৯]/g, d => bnMap[d]).replace(/\s+/g, '');
        if (!str || !/^[0-9+\-*/.()]+$/.test(str)) return NaN;
        // Tokenize and evaluate safely without eval()
        const tokens = str.match(/(\d+(?:\.\d+)?|[+\-*/])/g);
        if (!tokens || tokens.join('') !== str) return NaN;
        const vals = [];
        const ops = [];
        const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };
        const applyOp = () => {
            const b = vals.pop();
            const a = vals.pop();
            const op = ops.pop();
            if (a === undefined || b === undefined) return false;
            if (op === '+') vals.push(a + b);
            else if (op === '-') vals.push(a - b);
            else if (op === '*') vals.push(a * b);
            else if (op === '/') {
                if (b === 0) return false;
                vals.push(a / b);
            }
            return true;
        };
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (/^\d/.test(tok)) {
                vals.push(parseFloat(tok));
            } else {
                while (ops.length && prec[ops[ops.length - 1]] >= prec[tok]) {
                    if (!applyOp()) return NaN;
                }
                ops.push(tok);
            }
        }
        while (ops.length) {
            if (!applyOp()) return NaN;
        }
        if (vals.length !== 1 || !Number.isFinite(vals[0])) return NaN;
        return Math.round(vals[0] * 100) / 100;
    };

    // --- MATH HELPER ---
    const safeMath = {
        add: (a, b) => Math.round((parseFloat(a || 0) + parseFloat(b || 0)) * 100) / 100,
        sub: (a, b) => Math.round((parseFloat(a || 0) - parseFloat(b || 0)) * 100) / 100
    };

    const formatCurrencyDisplay = (amount) => {
        if (isBalanceHidden) return '••••••';
        const num = parseFloat(amount) || 0;
        const formatted = Math.abs(num).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        return num < 0 ? `-৳${formatted}` : `৳${formatted}`;
    };

    const computeReconciledCurrentBalance = () => {
        let sum = unassignedBalanceValue || 0;
        Object.values(accountBalancesMap || {}).forEach(val => {
            sum = safeMath.add(sum, parseFloat(val) || 0);
        });
        return sum;
    };

    const updateBalanceDisplay = () => {
        if (currentBalanceEl) {
            currentBalanceEl.innerText = formatCurrencyDisplay(currentBalanceValue);
        }
        const netWorthEl = document.getElementById('net-worth-balance');
        if (netWorthEl) {
            const netWorth = safeMath.sub(safeMath.add(currentBalanceValue, currentTotalLend), currentTotalBorrow);
            netWorthEl.innerText = formatCurrencyDisplay(netWorth);
        }
        renderWalletCards(userAccountsList, accountBalancesMap);
    };

    const detectWalletBrand = (accName) => {
        const lower = String(accName || '').toLowerCase();
        if (lower.includes('bkash') || lower.includes('বিকাশ')) return { brand: 'bkash', icon: 'fa-mobile-screen' };
        if (lower.includes('nagad') || lower.includes('নগদ')) return { brand: 'nagad', icon: 'fa-bolt' };
        if (lower.includes('rocket') || lower.includes('রকেট')) return { brand: 'rocket', icon: 'fa-rocket' };
        if (lower.includes('bank') || lower.includes('ব্যাংক') || lower.includes('card')) return { brand: 'bank', icon: 'fa-building-columns' };
        if (lower.includes('cash') || lower.includes('ক্যাশ') || lower.includes('হাতে')) return { brand: 'cash', icon: 'fa-money-bill-wave' };
        return { brand: 'default', icon: 'fa-wallet' };
    };

    const renderWalletCards = (accounts = [], balances = {}) => {
        const container = document.getElementById('wallets-list');
        if (!container) return;

        const allAccountNames = Array.from(new Set([
            ...(Array.isArray(accounts) ? accounts : []),
            ...Object.keys(balances || {})
        ])).filter(Boolean);

        container.innerHTML = '';
        if (allAccountNames.length === 0) {
            container.innerHTML = '<p style="font-size:0.8rem; color:var(--secondary-color); padding:6px;">কোনো একাউন্ট যুক্ত নেই</p>';
            return;
        }

        allAccountNames.forEach(acc => {
            const bal = parseFloat((balances && balances[acc]) || 0) || 0;
            const { brand, icon } = detectWalletBrand(acc);
            const card = document.createElement('article');
            card.className = 'wallet-card';
            card.setAttribute('data-brand', brand);
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.title = `${acc} ব্যালেন্স ম্যানুয়ালি মিলান`;
            card.innerHTML = `
                <header class="wallet-card-header">
                    <span class="wallet-icon-badge" aria-hidden="true"><i class="fas ${icon}"></i></span>
                    <span class="wallet-card-name">${escapeHtml(acc)}</span>
                </header>
                <div class="wallet-card-amount ${bal < 0 ? 'negative' : ''}">${formatCurrencyDisplay(bal)}</div>
                <span class="wallet-card-edit-hint"><i class="fas fa-pen"></i> ব্যালেন্স মিলান</span>
            `;
            card.addEventListener('click', () => openWalletAdjustModal(acc));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openWalletAdjustModal(acc);
                }
            });
            container.appendChild(card);
        });

        if (unassignedBalanceValue && Math.abs(unassignedBalanceValue) >= 0.01) {
            const card = document.createElement('article');
            card.className = 'wallet-card';
            card.setAttribute('data-brand', 'default');
            card.innerHTML = `
                <header class="wallet-card-header">
                    <span class="wallet-icon-badge" aria-hidden="true"><i class="fas fa-layer-group"></i></span>
                    <span class="wallet-card-name">অন্যান্য (পুরাতন)</span>
                </header>
                <div class="wallet-card-amount ${unassignedBalanceValue < 0 ? 'negative' : ''}">${formatCurrencyDisplay(unassignedBalanceValue)}</div>
                <span class="wallet-card-edit-hint">একাউন্টবিহীন লেনদেন</span>
            `;
            container.appendChild(card);
        }
    };

    const openWalletAdjustModal = (accName) => {
        const modal = document.getElementById('wallet-adjust-modal');
        if (!modal) return;
        const currentBal = parseFloat(accountBalancesMap[accName] || 0) || 0;
        const openingBal = parseFloat(openingBalancesMap[accName] || 0) || 0;

        document.getElementById('wallet-adjust-account').value = accName;
        document.getElementById('wallet-adjust-title').innerText = `${accName} — ব্যালেন্স মিলান`;
        document.getElementById('wallet-adjust-current').innerText = `৳${currentBal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        document.getElementById('wallet-adjust-opening').innerText = `৳${openingBal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

        const targetInput = document.getElementById('wallet-adjust-target');
        const diffPreview = document.getElementById('wallet-adjust-diff-preview');
        if (targetInput) targetInput.value = currentBal;
        if (diffPreview) diffPreview.textContent = '';

        modal.classList.add('open');
    };

    const applyTransactionToAccountBalances = async (txnData, isRevert = false) => {
        if (!currentUser || !txnData) return;
        const amt = parseFloat(txnData.amount);
        if (!Number.isFinite(amt) || amt <= 0) return;

        const sign = isRevert ? -1 : 1;
        const deltas = {};
        const addDelta = (acc, val) => {
            if (!acc) return;
            deltas[acc] = safeMath.add(deltas[acc] || 0, val);
        };

        if (txnData.type === 'income') {
            addDelta(txnData.account, sign * amt);
        } else if (txnData.type === 'expense') {
            addDelta(txnData.account, -sign * amt);
        } else if (txnData.type === 'transfer') {
            addDelta(txnData.account, -sign * amt);
            addDelta(txnData.toAccount, sign * amt);
        } else if (txnData.type === 'debt' && txnData.account && txnData.debtDirection) {
            if (txnData.debtDirection === 'GIVEN') addDelta(txnData.account, -sign * amt);
            else if (txnData.debtDirection === 'GOT') addDelta(txnData.account, sign * amt);
        }

        const keys = Object.keys(deltas).filter(k => deltas[k] !== 0);
        let unassignedDelta = 0;
        if (!txnData.account && (txnData.type === 'income' || txnData.type === 'expense')) {
            unassignedDelta = txnData.type === 'income' ? (sign * amt) : (-sign * amt);
        }
        if (keys.length === 0 && unassignedDelta === 0) return;

        const increment = firebase.firestore.FieldValue.increment;
        const statsUpdate = {};
        if (keys.length > 0) {
            statsUpdate.accountBalances = {};
            keys.forEach(acc => {
                statsUpdate.accountBalances[acc] = increment(deltas[acc]);
                accountBalancesMap[acc] = safeMath.add(accountBalancesMap[acc] || 0, deltas[acc]);
            });
        }
        if (unassignedDelta !== 0) {
            statsUpdate.unassignedBalance = increment(unassignedDelta);
            unassignedBalanceValue = safeMath.add(unassignedBalanceValue, unassignedDelta);
        }

        try {
            const statsRef = db.collection('users').doc(currentUser.uid).collection('system').doc('stats');
            await statsRef.set(statsUpdate, { merge: true });
            currentBalanceValue = computeReconciledCurrentBalance();
            updateBalanceDisplay();
        } catch (e) {
            console.error("Account Balance Update Warning:", e);
        }
    };

    const loadCachedDashboardStats = () => {
        try {
            const raw = localStorage.getItem('cached_dashboard_stats');
            if (!raw) return;
            const data = JSON.parse(raw);
            const safeSetText = (id, text) => {
                const el = document.getElementById(id);
                if (el) {
                    if (typeof text === 'number') {
                        el.innerText = text.toLocaleString('en-IN', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        });
                    } else {
                        el.innerText = text;
                    }
                }
            };
            if (data.monthIncome !== undefined) safeSetText('current-month-income', data.monthIncome);
            if (data.monthExpense !== undefined) safeSetText('current-month-expense', data.monthExpense);
            if (data.totalIncome !== undefined) safeSetText('total-income', data.totalIncome);
            if (data.totalExpense !== undefined) safeSetText('total-expense', data.totalExpense);
            if (data.totalLend !== undefined) {
                currentTotalLend = parseFloat(data.totalLend) || 0;
                safeSetText('total-owed', data.totalLend);
            }
            if (data.totalBorrow !== undefined) {
                currentTotalBorrow = parseFloat(data.totalBorrow) || 0;
                safeSetText('total-i-owe', data.totalBorrow);
            }
            if (data.accountBalances && typeof data.accountBalances === 'object') {
                accountBalancesMap = data.accountBalances;
            }
            if (data.unassignedBalance !== undefined) {
                unassignedBalanceValue = parseFloat(data.unassignedBalance) || 0;
            }
            if (data.currentBalanceValue !== undefined) {
                currentBalanceValue = data.currentBalanceValue;
                updateBalanceDisplay();
            }
        } catch (e) {
            console.warn("Cached stats error:", e);
        }
    };

    const updateBalanceEyeIcon = () => {
        if (toggleBalanceBtn) {
            toggleBalanceBtn.innerHTML = isBalanceHidden ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
        }
    };

    // --- INITIALIZATION ---
    const init = () => {
        loadCachedDashboardStats();
        setupAuthListeners();
        setupNavigation();
        setupModals();

        // Load Theme Preference
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            modeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        // Set Default Date to current month for filters
        const today = new Date();
        filterDate.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
        tDate.value = getLocalDateString(today);

        // Hide APK Download if in App (Capacitor)
        if (window.Capacitor && window.Capacitor.isNativePlatform()) {
            const apkBtn = document.getElementById('menu-download-apk');
            if (apkBtn) apkBtn.style.display = 'none';
        }

        // Set Version Text
        const verDisplay = document.getElementById('app-version-display');
        if (verDisplay) verDisplay.innerText = 'AmarHishab v' + APP_VERSION;

        // Dynamically sync latest release version & APK download links from GitHub / version.json
        syncLatestAppVersion();

        // Initialize Balance Visibility, Back Button & Phase 2/3 Modules
        updateBalanceEyeIcon();
        setupAndroidBackButton();
        setupAccentThemes();
        setupLanguageToggle();
        setupPinLock();
        setupVoiceAndReceipt();
        setupMessSplitter();
        setupOfflineAndBackup();
        setupAmountCalculator();
    };

    // --- AUTO-SYNC LATEST GITHUB RELEASE & APK LINKS ---
    let latestKnownVersion = APP_VERSION;
    let latestKnownApkUrl = `https://github.com/${GITHUB_REPO}/releases/latest/download/AmarHishab-Release.apk`;

    const compareSemver = (vA, vB) => {
        const partsA = String(vA || '').replace(/^v/i, '').trim().split('.').map(n => parseInt(n, 10) || 0);
        const partsB = String(vB || '').replace(/^v/i, '').trim().split('.').map(n => parseInt(n, 10) || 0);
        const len = Math.max(partsA.length, partsB.length);
        for (let i = 0; i < len; i++) {
            const a = partsA[i] || 0;
            const b = partsB[i] || 0;
            if (a > b) return 1;
            if (a < b) return -1;
        }
        return 0;
    };

    const applyLatestReleaseInfo = (versionStr, apkDownloadUrl) => {
        if (!versionStr) return;
        const incomingVer = String(versionStr).replace(/^v/i, '').trim();
        if (!incomingVer) return;

        // Only advance latestKnownVersion if incomingVer >= latestKnownVersion.
        // Never downgrade to an older GitHub release (e.g. v3.8 when APP_VERSION is already 3.9).
        if (compareSemver(incomingVer, latestKnownVersion) >= 0) {
            latestKnownVersion = incomingVer;
            if (apkDownloadUrl) {
                latestKnownApkUrl = apkDownloadUrl;
            }
        }

        const tagVer = 'v' + latestKnownVersion;
        const finalUrl = latestKnownApkUrl || `https://github.com/${GITHUB_REPO}/releases/latest/download/AmarHishab-Release.apk`;

        const menuApkBtn = document.getElementById('menu-download-apk');
        const menuApkLabel = document.getElementById('menu-apk-label');
        if (menuApkBtn) menuApkBtn.href = finalUrl;
        if (menuApkLabel) {
            menuApkLabel.innerText = `APK ডাউনলোড (${tagVer})`;
        } else if (menuApkBtn) {
            const span = menuApkBtn.querySelector('span');
            if (span) span.innerText = `APK ডাউনলোড (${tagVer})`;
        }

        const modalApkBtn = document.getElementById('modal-download-apk-btn') || document.querySelector('#apk-download-modal a.primary-btn');
        if (modalApkBtn) {
            modalApkBtn.href = finalUrl;
            modalApkBtn.innerText = `ডাউনলোড করুন (${tagVer})`;
        }

        const settingsLatestLink = document.getElementById('settings-latest-apk-link');
        if (settingsLatestLink) {
            settingsLatestLink.href = finalUrl;
        }
        document.querySelectorAll('.latest-version-tag').forEach(el => {
            el.innerText = tagVer;
        });

        const verDisplay = document.getElementById('app-version-display');
        if (verDisplay) {
            if (compareSemver(latestKnownVersion, APP_VERSION) > 0) {
                verDisplay.innerHTML = `AmarHishab v${APP_VERSION} <span style="color:var(--success-color); font-weight:700;">(নতুন ${tagVer} এসেছে!)</span>`;
            } else {
                verDisplay.innerText = `AmarHishab ${tagVer}`;
            }
        }
    };

    const syncLatestAppVersion = async () => {
        try {
            // Ensure initial DOM version labels are strictly synchronized to APP_VERSION
            applyLatestReleaseInfo(APP_VERSION, latestKnownApkUrl);

            // 1. Check local / hosted version.json first (fast, no rate limit)
            try {
                const localRes = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
                if (localRes.ok) {
                    const vData = await localRes.json();
                    if (vData && vData.version) {
                        applyLatestReleaseInfo(vData.version, vData.apkUrl || vData.latestUrl);
                    }
                }
            } catch (_) { /* ignore if offline */ }

            // 2. Query GitHub Releases API for live latest version & asset URL
            const ghRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
                headers: { 'Accept': 'application/vnd.github+json' }
            });
            if (ghRes.ok) {
                const release = await ghRes.json();
                const tag = release.tag_name || '';
                let apkAssetUrl = '';
                if (Array.isArray(release.assets) && release.assets.length > 0) {
                    // Prefer versioned APK (e.g. AmarHishab-v3.9.apk) so user sees version in downloaded filename
                    const versionedAsset = release.assets.find(a => a.name && a.name.endsWith('.apk') && a.name !== 'AmarHishab-Release.apk');
                    const anyApkAsset = release.assets.find(a => a.name && a.name.endsWith('.apk'));
                    const chosen = versionedAsset || anyApkAsset;
                    if (chosen && chosen.browser_download_url) {
                        apkAssetUrl = chosen.browser_download_url;
                    }
                }
                if (tag) {
                    applyLatestReleaseInfo(tag, apkAssetUrl);
                }
            }
        } catch (err) {
            console.log("Version sync skipped (offline or rate-limited):", err);
        }
    };

    // --- AUTHENTICATION ---
    const setupAuthListeners = () => {
        auth.onAuthStateChanged(async (user) => {
            if (user) {
                currentUser = user;
                authContainer.classList.add('hidden');
                appContainer.classList.remove('hidden');

                // Self-repair: Ensure email is saved for legacy users
                if (user.email) {
                    db.collection('users').doc(user.uid).set({
                        email: user.email
                    }, { merge: true }).catch(err => console.log("Email sync warning:", err));
                }

                try {
                    // Load all User Data
                    loadUserSettings();
                    await migrateRecurringTransactions(); // Run migration once
                    await checkRecurringTemplates();

                    loadDashboard();
                    loadFirstPageTransactions();
                    loadDebts();
                    loadRecurringTemplates();
                    loadSavingsGoals();
                    loadHomeSavings(); // Ensure home savings cards load independently
                    updateSuggestions('expense'); // Load names for auto-complete (default: expense)
                    updateTrashBadge(); // Load trash item count badge

                    // Mobile APK Popup logic
                    const isNativeApp = window.Capacitor && window.Capacitor.isNativePlatform();
                    const isStandalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;

                    if (window.location.protocol.startsWith('http') && !isNativeApp && !isStandalone) {
                        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
                        const hasSeenPopup = sessionStorage.getItem('apk_popup_shown');
                        if (isMobile && !hasSeenPopup) {
                            const apkModal = document.getElementById('apk-download-modal');
                            if (apkModal) {
                                setTimeout(() => {
                                    apkModal.classList.add('open');
                                    sessionStorage.setItem('apk_popup_shown', 'true');
                                    const closeBtn = apkModal.querySelector('.close-btn');
                                    if (closeBtn) {
                                        closeBtn.addEventListener('click', () => {
                                            apkModal.classList.remove('open');
                                        });
                                    }
                                }, 3000); // Show after 3 seconds
                            }
                        }
                    }


                } catch (err) {
                    console.error("Initialization warning:", err); // Log but continue
                }

                // Admin Check
                const adminEmails = ['sidr924@gmail.com'];
                const adminBtn = document.getElementById('menu-admin');
                if (adminBtn) {
                    const isAdmin = Boolean(currentUser.email && adminEmails.includes(currentUser.email.toLowerCase()));
                    adminBtn.classList.toggle('hidden', !isAdmin);
                }
            } else {
                currentUser = null;
                localStorage.removeItem('cached_dashboard_stats');
                const adminBtn = document.getElementById('menu-admin');
                if (adminBtn) adminBtn.classList.add('hidden');
                authContainer.classList.remove('hidden');
                appContainer.classList.add('hidden');
            }
        });

        // Tab Switching
        showLoginTab.addEventListener('click', () => {
            loginForm.classList.remove('hidden');
            signupForm.classList.add('hidden');
            showLoginTab.classList.add('active');
            showSignupTab.classList.remove('active');
        });
        showSignupTab.addEventListener('click', () => {
            loginForm.classList.add('hidden');
            signupForm.classList.remove('hidden');
            showLoginTab.classList.remove('active');
            showSignupTab.classList.add('active');
        });

        // Login Logic
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            auth.signInWithEmailAndPassword(email, password).catch(err => showToast(err.message, 'error'));
        });

        // Forgot Password Logic
        const forgotPasswordLink = document.getElementById('forgot-password-link');
        if (forgotPasswordLink) {
            forgotPasswordLink.addEventListener('click', async (e) => {
                e.preventDefault();
                const emailInput = document.getElementById('login-email');
                const email = (emailInput ? emailInput.value.trim() : '') || prompt('পাসওয়ার্ড রিসেট লিংক পেতে আপনার ইমেইল দিন:')?.trim();
                if (!email) return showToast('অনুগ্রহ করে আপনার ইমেইল দিন', 'error');
                try {
                    await auth.sendPasswordResetEmail(email);
                    showToast('পাসওয়ার্ড রিসেট ইমেইল পাঠানো হয়েছে! ইনবক্স বা স্প্যাম চেক করুন।', 'success');
                } catch (err) {
                    showToast(err.message, 'error');
                }
            });
        }

        // Signup
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            try {
                const cred = await auth.createUserWithEmailAndPassword(email, password);
                await db.collection('users').doc(cred.user.uid).set({
                    name: name,
                    email: email, // ADDED: Save Email
                    categories: ['Food', 'Transport', 'Utilities'],
                    accounts: ['Cash', 'Bkash', 'Bank'],
                    createdAt: new Date()
                });
            } catch (err) {
                showToast(err.message, 'error');
            }
        });

        // Demo Login
        // Demo Login
        const demoLoginBtn = document.getElementById('demo-login-btn');
        if (demoLoginBtn) {
            demoLoginBtn.addEventListener('click', () => {
                const demoEmail = 'demo@demo.com';
                const demoPass = 'demo@demo.com';

                auth.signInWithEmailAndPassword(demoEmail, demoPass).catch(err => {
                    if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-login-credentials' || err.code === 'auth/wrong-password') {
                        auth.createUserWithEmailAndPassword(demoEmail, demoPass).then((cred) => {
                            db.collection('users').doc(cred.user.uid).set({
                                name: 'Demo User',
                                categories: ['খাবার', 'যাতায়াত', 'বিল', 'বিনোদন'],
                                accounts: ['নগদ', 'বিকাশ', 'ব্যাংক'],
                                budgetLimit: 50000,
                                createdAt: new Date()
                            });
                            // Add Sample Recurring
                            const tomorrow = new Date();
                            tomorrow.setDate(tomorrow.getDate() + 1);
                            db.collection('users').doc(cred.user.uid).collection('recurring_templates').add({
                                name: 'House Rent',
                                amount: 15000,
                                category: 'বিল',
                                account: 'ব্যাংক',
                                active: true,
                                nextDueDate: getLocalDateString(tomorrow),
                                totalPaid: 0
                            });
                            showToast("ডেমো একাউন্ট তৈরি করা হয়েছে!", "success");
                        }).catch(createErr => {
                            showToast("লগিন এরর: " + createErr.message, 'error');
                        });
                    } else {
                        showToast("লগিন এরর: " + err.message, 'error');
                    }
                });
            });
        }

        // Logout from Menu
        document.getElementById('menu-logout').addEventListener('click', () => {
            if (confirm("আপনি কি লগআউট করতে চান?")) auth.signOut();
        });

        // Logout from Settings
        document.getElementById('settings-logout-btn').addEventListener('click', () => {
            if (confirm("আপনি কি লগআউট করতে চান?")) {
                auth.signOut();
                settingsModal.classList.remove('open');
            }
        });
    };

    // --- NAVIGATION & UI INTERACTION ---
    const setupNavigation = () => {
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const target = item.getAttribute('data-target');
                switchTab(target);
            });
        });

        // Menu Grid Clicks
        document.getElementById('menu-categories').addEventListener('click', () => categoryModal.classList.add('open'));
        document.getElementById('menu-accounts').addEventListener('click', () => accountModal.classList.add('open'));
        document.getElementById('menu-savings').addEventListener('click', () => savingsModal.classList.add('open'));
        const openBudgetModal = () => {
            budgetModal.classList.add('open');
            if (!currentUser) return;
            db.collection('users').doc(currentUser.uid).get().then(doc => {
                const userData = doc.exists ? doc.data() : {};
                const inputEl = document.getElementById('budget-limit-input');
                if (inputEl) {
                    inputEl.value = userData.budgetLimit || '';
                }
                const catContainer = document.getElementById('category-budget-inputs');
                if (catContainer) {
                    catContainer.innerHTML = '';
                    const cats = userData.categories || ['খাবার', 'যাতায়াত', 'বাজার', 'বিল', 'অন্যান্য'];
                    const existingCatBudgets = userData.categoryBudgets || {};
                    cats.forEach(cat => {
                        const row = document.createElement('div');
                        row.className = 'cat-budget-input-row';
                        const label = document.createElement('label');
                        label.textContent = cat;
                        const inp = document.createElement('input');
                        inp.type = 'number';
                        inp.min = '0';
                        inp.placeholder = 'লিমিট (৳)';
                        inp.dataset.category = cat;
                        if (existingCatBudgets[cat]) inp.value = existingCatBudgets[cat];
                        row.appendChild(label);
                        row.appendChild(inp);
                        catContainer.appendChild(row);
                    });
                }
            }).catch(err => console.warn("Budget load warning:", err));
        };
        document.getElementById('menu-budget').addEventListener('click', openBudgetModal);
        const manageWalletsBtn = document.getElementById('manage-wallets-btn');
        if (manageWalletsBtn) {
            manageWalletsBtn.addEventListener('click', () => accountModal.classList.add('open'));
        }
        const recalcWalletsBtn = document.getElementById('recalc-wallets-btn');
        if (recalcWalletsBtn) {
            recalcWalletsBtn.addEventListener('click', () => recalculateStats());
        }

        // Manual Wallet Balance Adjustment Modal listeners
        const walletAdjustTarget = document.getElementById('wallet-adjust-target');
        const walletAdjustDiffPreview = document.getElementById('wallet-adjust-diff-preview');
        if (walletAdjustTarget && walletAdjustDiffPreview) {
            walletAdjustTarget.addEventListener('input', () => {
                const acc = document.getElementById('wallet-adjust-account').value;
                const currentBal = parseFloat(accountBalancesMap[acc] || 0) || 0;
                const target = parseFloat(walletAdjustTarget.value);
                if (!Number.isFinite(target)) {
                    walletAdjustDiffPreview.textContent = '';
                    return;
                }
                const diff = safeMath.sub(target, currentBal);
                if (diff === 0) {
                    walletAdjustDiffPreview.textContent = 'কোনো পরিবর্তন নেই (ব্যালেন্স মিলে গেছে)';
                } else {
                    const sign = diff > 0 ? '+' : '-';
                    walletAdjustDiffPreview.textContent = `অ্যাডজাস্টমেন্ট: ${sign}৳${Math.abs(diff).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (ওপেনিং ব্যালেন্স আপডেট হবে)`;
                }
            });
        }

        const saveWalletAdjustBtn = document.getElementById('save-wallet-adjust-btn');
        if (saveWalletAdjustBtn) {
            saveWalletAdjustBtn.addEventListener('click', async () => {
                if (!currentUser) return;
                const acc = document.getElementById('wallet-adjust-account').value;
                const target = parseFloat(document.getElementById('wallet-adjust-target').value);
                if (!acc || !Number.isFinite(target)) {
                    return showToast('সঠিক ব্যালেন্স সংখ্যা দিন', 'error');
                }
                saveWalletAdjustBtn.disabled = true;
                try {
                    const currentBal = parseFloat(accountBalancesMap[acc] || 0) || 0;
                    const oldOpening = parseFloat(openingBalancesMap[acc] || 0) || 0;
                    const diff = safeMath.sub(target, currentBal);
                    const newOpening = safeMath.add(oldOpening, diff);

                    const userRef = db.collection('users').doc(currentUser.uid);
                    await userRef.set({ openingBalances: { [acc]: newOpening } }, { merge: true });
                    await userRef.collection('system').doc('stats').set({
                        accountBalances: { [acc]: target },
                        lastUpdated: new Date().toISOString()
                    }, { merge: true });

                    openingBalancesMap[acc] = newOpening;
                    accountBalancesMap[acc] = target;
                    currentBalanceValue = computeReconciledCurrentBalance();
                    updateBalanceDisplay();

                    document.getElementById('wallet-adjust-modal').classList.remove('open');
                    showToast(`${acc} ব্যালেন্স ৳${target.toLocaleString('en-IN')} এ আপডেট হয়েছে!`, 'success');
                    loadDashboard();
                } catch (e) {
                    console.error(e);
                    showToast('ব্যালেন্স আপডেট করতে সমস্যা হয়েছে', 'error');
                } finally {
                    saveWalletAdjustBtn.disabled = false;
                }
            });
        }

        const resetWalletOpeningBtn = document.getElementById('reset-wallet-opening-btn');
        if (resetWalletOpeningBtn) {
            resetWalletOpeningBtn.addEventListener('click', async () => {
                if (!currentUser) return;
                const acc = document.getElementById('wallet-adjust-account').value;
                if (!acc || !confirm(`${acc} এর ওপেনিং ব্যালেন্স ০ করতে চান?`)) return;
                try {
                    await db.collection('users').doc(currentUser.uid).set({ openingBalances: { [acc]: 0 } }, { merge: true });
                    openingBalancesMap[acc] = 0;
                    document.getElementById('wallet-adjust-modal').classList.remove('open');
                    await recalculateStats();
                } catch (e) {
                    console.error(e);
                    showToast('রিসেট করতে সমস্যা হয়েছে', 'error');
                }
            });
        }
        document.getElementById('menu-export').addEventListener('click', () => exportModal.classList.add('open'));
        document.getElementById('menu-settings').addEventListener('click', () => settingsModal.classList.add('open'));

        // Menu Grid - Trash & SMS Parser
        const menuTrash = document.getElementById('menu-trash');
        if (menuTrash) {
            menuTrash.addEventListener('click', () => {
                if (trashModal) trashModal.classList.add('open');
                loadTrash();
            });
        }
        const menuSmsParser = document.getElementById('menu-sms-parser');
        if (menuSmsParser) {
            menuSmsParser.addEventListener('click', () => {
                if (smsParserModal) smsParserModal.classList.add('open');
            });
        }

        // Quick Actions Bar on Dashboard
        const qExp = document.getElementById('quick-add-expense');
        if (qExp) qExp.addEventListener('click', () => openQuickAdd('expense'));
        const qInc = document.getElementById('quick-add-income');
        if (qInc) qInc.addEventListener('click', () => openQuickAdd('income'));
        const qSms = document.getElementById('quick-sms-parser');
        if (qSms) {
            qSms.addEventListener('click', () => {
                if (smsParserModal) smsParserModal.classList.add('open');
            });
        }
        const qTra = document.getElementById('quick-add-transfer');
        if (qTra) qTra.addEventListener('click', () => openQuickAdd('transfer'));
        const qDeb = document.getElementById('quick-go-debt');
        if (qDeb) qDeb.addEventListener('click', () => switchTab('debt'));

        // Balance Eye Visibility Toggle
        if (toggleBalanceBtn) {
            toggleBalanceBtn.addEventListener('click', () => {
                isBalanceHidden = !isBalanceHidden;
                localStorage.setItem('balance_hidden', isBalanceHidden);
                updateBalanceEyeIcon();
                updateBalanceDisplay();
            });
        }

        // Trash Filter Tabs
        const trashFilterBtns = document.querySelectorAll('.trash-filter-btn');
        trashFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                trashFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentTrashFilter = btn.getAttribute('data-filter') || 'all';
                renderTrashItems();
            });
        });

        if (emptyTrashBtn) {
            emptyTrashBtn.addEventListener('click', emptyTrash);
        }

        // Header Clicks
        modeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            modeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
        profileBtn.addEventListener('click', () => settingsModal.classList.add('open'));
        budgetCard.addEventListener('click', openBudgetModal); // Click budget card to edit

        // Search & Filter
        // Search & Filter
        const reloadList = debounce(() => {
            currentPage = 1;
            pageStack = [];
            loadFirstPageTransactions();
        }, 500);
        searchInput.addEventListener('input', reloadList);
        filterDate.addEventListener('change', loadFirstPageTransactions);
        filterType.addEventListener('change', loadFirstPageTransactions);
        filterAccount.addEventListener('change', loadFirstPageTransactions);
        document.getElementById('filter-sort').addEventListener('change', loadFirstPageTransactions);

        const viewModeBtns = document.querySelectorAll('.view-mode-btn');
        viewModeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                viewModeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentHistoryViewMode = btn.getAttribute('data-view');
                loadFirstPageTransactions();
            });
        });

        refreshDebtBtn.addEventListener('click', loadDebts);
    };

    const switchTab = (tabName) => {
        triggerHaptic('light');
        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-target') === tabName);
        });
        Object.values(views).forEach(view => view.classList.remove('active'));
        views[tabName].classList.add('active');

        // Auto-Load Data on Tab Switch
        if (tabName === 'debt') loadDebts();
        if (tabName === 'recurring') loadRecurringTemplates();
        if (tabName === 'history') loadFirstPageTransactions();
        if (tabName === 'home') loadDashboard();
    };

    // --- RECURRING & MIGRATION ---
    const migrateRecurringTransactions = async () => {
        if (!currentUser) return;
        const migrationKey = `migration_v3_4_done_${currentUser.uid}`;
        if (localStorage.getItem(migrationKey)) return;

        try {
            const userRef = db.collection('users').doc(currentUser.uid);

            // Strategy 1: Check 'type' == 'recurring'
            const snap1 = await userRef.collection('expenses').where('type', '==', 'recurring').get();

            // Strategy 2: Check 'isRecurring' == true (Legacy flag)
            const snap2 = await userRef.collection('expenses').where('isRecurring', '==', true).get();

            // Merge results (avoid duplicates by ID)
            const docs = new Map();
            snap1.forEach(doc => docs.set(doc.id, doc));
            snap2.forEach(doc => docs.set(doc.id, doc));

            if (docs.size === 0) {
                localStorage.setItem(migrationKey, 'true');
                return;
            }

            const batch = db.batch();
            let count = 0;

            docs.forEach(doc => {
                const data = doc.data();
                // Skip if already migrated
                if (data.type === 'migrated_recurring') return;

                // Create new Template
                const newTemplateRef = userRef.collection('recurring_templates').doc();
                batch.set(newTemplateRef, {
                    name: data.name,
                    amount: data.amount,
                    category: data.category || 'General',
                    account: data.account || 'Cash',
                    active: true,
                    nextDueDate: getLocalDateString(new Date()),
                    createdAt: new Date().toISOString()
                });

                // Mark old one as migrated
                batch.update(doc.ref, { type: 'migrated_recurring', isRecurring: false });
                count++;
            });

            if (count > 0) {
                await batch.commit();
                showToast(`${count} Old Recurring items migrated!`, "success");
                loadRecurringTemplates();
            }

            localStorage.setItem(migrationKey, 'true');

        } catch (e) {
            console.error("Migration Warning:", e);
        }
    };

    const checkRecurringTemplates = async () => {
        const userRef = db.collection('users').doc(currentUser.uid);

        // Fix: Use Local Date to avoid Timezone offsets (e.g., UTC vs UTC+6)
        const today = getLocalDateString(new Date());

        const snapshot = await userRef.collection('recurring_templates').where('active', '==', true).get();

        if (snapshot.empty) return;

        const batch = db.batch();
        let addedCount = 0;
        let totalAddedExpense = 0;
        const recurringAccountDeltas = {};

        snapshot.forEach(doc => {
            const tmpl = doc.data();
            let nextDue = tmpl.nextDueDate;
            const parsedInitialDue = parseLocalDate(nextDue);
            const tmplAmount = parseFloat(tmpl.amount);
            if (!parsedInitialDue || !Number.isFinite(tmplAmount) || tmplAmount <= 0) return;

            let changesMade = false;
            let loopGuard = 0;

            // Fix: Loop to catch up on ALL missed months
            while (nextDue <= today && loopGuard < 12) { // 12 month safety limit
                const newExpenseRef = userRef.collection('expenses').doc();
                batch.set(newExpenseRef, {
                    name: tmpl.name,
                    amount: tmplAmount,
                    category: tmpl.category,
                    account: tmpl.account,
                    date: nextDue, // Use the actual due date for the record
                    type: 'expense',
                    autoGenerated: true,
                    fromTemplate: doc.id,
                    createdAt: new Date().toISOString()
                });

                totalAddedExpense = safeMath.add(totalAddedExpense, tmplAmount);
                if (tmpl.account) {
                    recurringAccountDeltas[tmpl.account] = safeMath.add(recurringAccountDeltas[tmpl.account] || 0, -tmplAmount);
                }

                // Increment Date Logic (Robust Local Month addition)
                const currentDueObj = parseLocalDate(nextDue);
                if (!currentDueObj) break;
                const nextDateObj = new Date(currentDueObj.getFullYear(), currentDueObj.getMonth() + 1, currentDueObj.getDate());

                // Handle month end edges (e.g. Jan 31 -> Feb 28/29)
                if (nextDateObj.getDate() !== currentDueObj.getDate()) {
                    nextDateObj.setDate(0);
                }

                nextDue = getLocalDateString(nextDateObj);

                changesMade = true;
                addedCount++;
                loopGuard++;
            }

            // Only update the template if we moved the date forward
            if (changesMade) {
                batch.update(doc.ref, { nextDueDate: nextDue });
            }
        });

        if (addedCount > 0) {
            if (totalAddedExpense > 0) {
                const statsRef = userRef.collection('system').doc('stats');
                const statsPayload = {
                    totalExpense: firebase.firestore.FieldValue.increment(totalAddedExpense)
                };
                const accKeys = Object.keys(recurringAccountDeltas);
                if (accKeys.length > 0) {
                    statsPayload.accountBalances = {};
                    accKeys.forEach(acc => {
                        statsPayload.accountBalances[acc] = firebase.firestore.FieldValue.increment(recurringAccountDeltas[acc]);
                    });
                }
                batch.set(statsRef, statsPayload, { merge: true });
            }
            await batch.commit();
            showToast(`${addedCount} টি বকেয়া পুনরাবৃত্ত খরচ যোগ করা হয়েছে!`, "success");
        }
    };

    const loadRecurringTemplates = async () => {
        try {
            const snapshot = await db.collection('users').doc(currentUser.uid).collection('recurring_templates').get();

            recurringList.innerHTML = '';
            if (snapshot.empty) {
                emptyRecurring.classList.remove('hidden');
            } else {
                emptyRecurring.classList.add('hidden');
                snapshot.forEach(doc => {
                    const data = doc.data();
                    const li = document.createElement('li');
                    li.className = 'txn-card';
                    const amtFormatted = (parseFloat(data.amount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                    li.innerHTML = `
                    <div class="txn-card-top-row">
                        <div class="txn-card-info">
                            <div class="icon-box icon-transfer"><i class="fas fa-redo"></i></div>
                            <div class="txn-title-wrap">
                                <h4>${escapeHtml(data.name)}</h4>
                                <div class="txn-meta-tags">
                                    ${data.account ? `<span class="txn-tag account"><i class="fas fa-wallet"></i> ${escapeHtml(data.account)}</span>` : ''}
                                    ${data.category ? `<span class="txn-tag"><i class="fas fa-tag"></i> ${escapeHtml(data.category)}</span>` : ''}
                                </div>
                            </div>
                        </div>
                        <div class="txn-card-actions">
                            <button type="button" class="btn-edit-rec icon-btn-round" title="এডিট"><i class="fas fa-edit"></i></button>
                            <button type="button" class="btn-delete-rec icon-btn-round danger" title="মুছে ফেলুন"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                    <div class="txn-card-bottom-row">
                        <span class="txn-date-label"><i class="far fa-calendar-alt"></i> পরবর্তী: ${escapeHtml(data.nextDueDate)}</span>
                        <div class="txn-amount-box">
                            <span class="item-amount amount-expense">-৳${amtFormatted}</span>
                        </div>
                    </div>
                `;

                    const delBtn = li.querySelector('.btn-delete-rec');
                    if (delBtn) {
                        delBtn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            deleteRecurring(doc.id, e);
                        });
                    }

                    li.addEventListener('click', (e) => {
                        if (e.target.closest('.btn-delete-rec')) return;
                        editRecurring(doc.id, e);
                    });

                    recurringList.appendChild(li);
                });
            }
        } catch (error) {
            console.error("Error loading recurring templates:", error);
            showToast("Error loading recurring data", "error");
        }
    };

    window.deleteRecurring = async (id, evt) => {
        if (evt && evt.stopPropagation) evt.stopPropagation();
        else if (window.event && window.event.stopPropagation) window.event.stopPropagation();
        if (!confirm("আপনি কি নিশ্চিত? এটি রিসাইকেল বিনে জমা থাকবে এবং ৩০ দিন পর্যন্ত রিস্টোর করা যাবে।")) return;
        try {
            const docRef = db.collection('users').doc(currentUser.uid).collection('recurring_templates').doc(id);
            const snap = await docRef.get();
            if (snap.exists) {
                await moveToTrash('recurring_templates', id, snap.data());
                await docRef.delete();
                showToast("মুছে ফেলা হয়েছে (রিসাইকেল বিনে জমা হয়েছে)", "success");
                loadRecurringTemplates();
                updateTrashBadge();
            }
        } catch (e) {
            showToast("এরর: " + e.message, "error");
        }
    };

    window.editRecurring = async (id, evt) => {
        if (evt && evt.stopPropagation) evt.stopPropagation();
        else if (window.event && window.event.stopPropagation) window.event.stopPropagation();
        const doc = await db.collection('users').doc(currentUser.uid).collection('recurring_templates').doc(id).get();
        if (doc.exists) openEditRecurringModal(id, doc.data());
    };

    // End of helper functions


    // Edit Recurring Logic
    const openEditRecurringModal = (id, data) => {
        document.getElementById('edit-rec-id').value = id;
        document.getElementById('edit-rec-name').value = data.name;
        document.getElementById('edit-rec-amount').value = data.amount;
        document.getElementById('edit-rec-date').value = data.nextDueDate;
        editRecurringModal.classList.add('open');
    };

    document.getElementById('save-rec-edit-btn').addEventListener('click', async () => {
        const id = document.getElementById('edit-rec-id').value;
        const name = document.getElementById('edit-rec-name').value.trim();
        const amount = parseFloat(document.getElementById('edit-rec-amount').value);
        const nextDueDate = document.getElementById('edit-rec-date').value;

        if (!name || !Number.isFinite(amount) || amount <= 0 || !parseLocalDate(nextDueDate)) {
            return showToast("সঠিক নাম, পরিমাণ (> ০) এবং তারিখ দিন", "error");
        }

        const btn = document.getElementById('save-rec-edit-btn');
        if (btn) btn.disabled = true;
        try {
            await db.collection('users').doc(currentUser.uid).collection('recurring_templates').doc(id).update({
                name,
                amount,
                nextDueDate
            });
            editRecurringModal.classList.remove('open');
            showToast("আপডেট হয়েছে");
            loadRecurringTemplates();
        } catch (e) {
            console.error(e);
            showToast("আপডেট করতে সমস্যা হয়েছে", "error");
        } finally {
            if (btn) btn.disabled = false;
        }
    });


    // --- ADMIN BROADCAST SYSTEM ---
    document.getElementById('menu-admin').addEventListener('click', () => {
        console.log("Admin button clicked, switching tab...");
        switchTab('admin');
    });

    document.getElementById('btn-broadcast').addEventListener('click', async () => {
        const msg = document.getElementById('broadcast-msg').value;
        const manualInput = document.getElementById('manual-email-list').value;

        if (!msg) return showToast("Please enter a message", "error");
        if (!confirm("Are you sure you want to send this email to ALL users?")) return;

        const statusDiv = document.getElementById('broadcast-status');
        statusDiv.style.display = 'block';
        statusDiv.innerHTML = 'Starting broadcast...<br>';

        const btn = document.getElementById('btn-broadcast');
        btn.disabled = true;
        btn.innerText = "Sending...";

        try {
            // 1. Fetch Firestore Users
            const snapshot = await db.collection('users').get();
            const firestoreDocs = snapshot.docs;

            // 2. Parse Manual Emails from TextArea
            let manualEmails = [];
            if (manualInput && manualInput.trim().length > 0) {
                manualEmails = manualInput.split(/[\n,]+/).map(e => e.trim()).filter(e => e.length > 5 && e.includes('@'));
                statusDiv.innerHTML += `Parsed ${manualEmails.length} manual emails.<br>`;
            }

            // 3. Create Unique List (Map: Email -> Name)
            // Priority: Firestore Name > 'User'
            let emailMap = new Map();

            // Add Firestore Users
            firestoreDocs.forEach(doc => {
                const data = doc.data();
                if (data.email) {
                    emailMap.set(data.email, data.name || 'User');
                }
            });

            // Add/Merge Manual Emails
            manualEmails.forEach(email => {
                if (!emailMap.has(email)) {
                    emailMap.set(email, 'User');
                }
            });

            const uniqueEmails = Array.from(emailMap.entries()); // [[email, name], ...]
            let total = uniqueEmails.length;
            let count = 0;
            let success = 0;

            statusDiv.innerHTML += `Targeting Total: ${total} unique recipients.<br>`;

            // REPLACE THESE WITH YOUR ACTUAL IDS
            const SERVICE_ID = "amarhishab";
            const TEMPLATE_ID = "template_7btl1nj";

            for (const [email, name] of uniqueEmails) {
                try {
                    count++;
                    await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
                        to_email: email,
                        message: msg,
                        to_name: name
                    });

                    statusDiv.innerHTML += `<span style="color:green">Sent (${count}/${total}): ${escapeHtml(email)}</span><br>`;
                    success++;
                    statusDiv.scrollTop = statusDiv.scrollHeight;
                } catch (err) {
                    console.error(err);
                    statusDiv.innerHTML += `<span style="color:red">Failed (${count}/${total}): ${escapeHtml(email)}</span><br>`;
                }
                // Small delay to prevent rate limits
                await new Promise(r => setTimeout(r, 200));
            }

            statusDiv.innerHTML += `<strong>Done! Successfully sent: ${success}/${total}</strong>`;
            alert(`Broadcast Complete! Sent: ${success}`);

        } catch (e) {
            console.error(e);
            showToast("Error: " + e.message, "error");
            statusDiv.innerHTML += `<br><strong>CRITICAL ERROR: ${e.message}</strong>`;
        } finally {
            btn.disabled = false;
            btn.innerText = "সবার কাছে ইমেইল পাঠান";
        }
    });

    // --- TRANSACTIONS & PAGINATION ---

    // --- TRANSACTIONS & PAGINATION ---
    let allTransactionsCache = []; // Store full fetched sorted list for client-side pagination

    // Helper function for Bengali digits
    const translateNumber = (num) => {
        const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
        return String(num).replace(/[0-9]/g, (w) => banglaDigits[+w]);
    };

    const loadFirstPageTransactions = () => {
        currentPage = 1;
        loadTransactions();
    };

    const loadTransactions = async () => {
        if (isFetching) {
            pendingTransactionReload = true;
            return;
        }
        isFetching = true;
        pendingTransactionReload = false;

        // UI Reset
        mainTransactionList.innerHTML = '';
        noMoreDataEl.classList.add('hidden');
        document.getElementById('next-page-btn').textContent = 'লোড হচ্ছে...';

        // Skeleton
        mainTransactionList.innerHTML = `
            <li class="skeleton" style="height: 70px; margin-bottom: 10px;"></li>
            <li class="skeleton" style="height: 70px; margin-bottom: 10px;"></li>
            <li class="skeleton" style="height: 70px; margin-bottom: 10px;"></li>
        `;

        try {
            let query = db.collection('users').doc(currentUser.uid).collection('expenses');

            // 1. QUERY STRATEGY: Fetch by Date Range Only (or Latest)
            // We do NOT filter by Account/Type/Amount in Firestore to avoid Index Errors.
            if (filterDate.value) {
                const [yStr, mStr] = filterDate.value.split('-');
                const y = parseInt(yStr, 10);
                const m = parseInt(mStr, 10) - 1;
                const start = getLocalDateString(new Date(y, m, 1));
                const end = getLocalDateString(new Date(y, m + 1, 0));
                query = query.where('date', '>=', start).where('date', '<=', end);
                // We fetch ALL for the month to sort/filter accurately in JS
            } else {
                // If no date selected, just fetch latest 150 items (limit history)
                query = query.orderBy('date', 'desc').limit(150);
            }

            const snapshot = await query.get();
            let rawDocs = [];
            snapshot.forEach(doc => {
                const data = doc.data();
                data.id = doc.id;
                rawDocs.push(data);
            });

            // 2. CLIENT-SIDE FILTERING
            let filtered = rawDocs.filter(item => {
                // Type Filter
                if (filterType.value && item.type !== filterType.value) return false;
                // Account Filter
                if (filterAccount.value && item.account !== filterAccount.value) return false;
                // Search Filter
                const searchVal = searchInput.value.trim().toLowerCase();
                if (searchVal && !(item.name || '').toLowerCase().includes(searchVal)) return false;
                return true;
            });

            // 3. CLIENT-SIDE SORTING
            const sortVal = document.getElementById('filter-sort').value;
            filtered.sort((a, b) => {
                const amtA = parseFloat(a.amount) || 0;
                const amtB = parseFloat(b.amount) || 0;

                if (sortVal === 'amount-desc') return amtB - amtA;
                if (sortVal === 'amount-asc') return amtA - amtB;
                if (sortVal === 'date-asc') return String(a.date || '').localeCompare(String(b.date || ''));
                // Default: date-desc
                return String(b.date || '').localeCompare(String(a.date || ''));
            });

            allTransactionsCache = filtered;

            // 4. RENDER CURRENT PAGE
            renderPage(currentPage);

        } catch (e) {
            console.error(e);
            mainTransactionList.innerHTML = '<p style="text-align:center; color:red">Error loading data</p>';
        } finally {
            isFetching = false;
            document.getElementById('next-page-btn').innerHTML = 'পরবর্তী <i class="fas fa-arrow-right"></i>';
            if (pendingTransactionReload) {
                pendingTransactionReload = false;
                loadTransactions();
            }
        }
    };

    // --- CONTEXT AWARE SUGGESTIONS ---
    const updateSuggestions = async (type) => {
        const datalist = document.getElementById('debt-names');
        if (!datalist) return;
        datalist.innerHTML = ''; // Clear existing

        try {
            const names = new Set();
            const userRef = db.collection('users').doc(currentUser.uid);

            if (type === 'debt') {
                // Fetch from Ledgers (Existing Logic)
                const snapshot = await userRef.collection('ledgers').get();
                snapshot.forEach(doc => {
                    const data = doc.data();
                    if (data.personName) names.add(data.personName);
                });
            } else if (type === 'recurring') {
                // Fetch from Templates
                const snapshot = await userRef.collection('recurring_templates').get();
                snapshot.forEach(doc => {
                    const data = doc.data();
                    if (data.name) names.add(data.name);
                });
            } else {
                // Expense or Income: Fetch from recent history
                // Limit to recent 50 to avoid heavy reads, order by date
                const snapshot = await userRef.collection('expenses')
                    .where('type', '==', type)
                    .orderBy('date', 'desc')
                    .limit(50)
                    .get();

                snapshot.forEach(doc => {
                    const data = doc.data();
                    if (data.name) names.add(data.name);
                });
            }

            // Save names and render
            currentSuggestionNames = Array.from(names);
            renderSuggestions(tName.value);

        } catch (e) {
            console.log("Suggestion Warning:", e);
        }
    };

    const renderSuggestions = (query) => {
        const datalist = document.getElementById('debt-names');
        if (!datalist) return;
        datalist.innerHTML = '';

        const lowerQuery = (query || '').toLowerCase();
        let filtered = currentSuggestionNames;

        if (lowerQuery) {
            filtered = currentSuggestionNames.filter(n => n.toLowerCase().includes(lowerQuery));
        }

        filtered.forEach(name => {
            const option = document.createElement('option');
            option.value = name;
            datalist.appendChild(option);
        });
    };

    const renderDailySummary = (date, totals) => {
        if (totals.totalExpense === 0 && totals.totalIncome === 0) return;
        const li = document.createElement('li');

        // Let it inherit the default card design from `.transaction-list li`, but give it a highlighted look
        li.style.borderLeft = '4px solid var(--primary-color)';
        li.style.padding = '12px 15px';
        li.style.display = 'flex';
        li.style.justifyContent = 'space-between';
        li.style.alignItems = 'center';
        li.style.marginTop = '5px';
        li.style.marginBottom = '15px';
        li.style.backgroundColor = 'rgba(0, 123, 255, 0.05)'; // Very subtle tint

        let html = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <div class="icon-box" style="width: 35px; height: 35px; background: var(--primary-color); color: white; border-radius: 8px;">
                    <i class="fas fa-calendar-check" style="font-size: 0.9rem;"></i>
                </div>
                <div>
                    <h4 style="font-size: 0.9rem; margin: 0; font-weight: 600;">${date}</h4>
                    <p style="font-size: 0.75rem; color: var(--secondary-color); margin: 0;">সারসংক্ষেপ (Summary)</p>
                </div>
            </div>
            <div class="summary-amounts-container">
                ${totals.totalExpense > 0 ? `
                    <div class="summary-amount-badge expense">
                        <span class="summary-badge-title">মোট খরচ</span>
                        <span class="summary-badge-value">-৳${(parseFloat(totals.totalExpense) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>` : ''}
                ${totals.totalIncome > 0 ? `
                    <div class="summary-amount-badge income">
                        <span class="summary-badge-title">মোট আয়</span>
                        <span class="summary-badge-value text-success">+৳${(parseFloat(totals.totalIncome) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>` : ''}
            </div>
        `;

        li.innerHTML = html;
        mainTransactionList.appendChild(li);
    };

    const renderSimplifiedItem = (data) => {
        const li = document.createElement('li');

        let detailsHtml = `<h4>${data.date}</h4><p>${translateNumber(data.transactionCount)} লেনদেন</p>`;

        let amountsHtml = '';
        if (data.totalExpense > 0) {
            amountsHtml += `<div class="item-amount amount-expense" style="font-size:0.88rem; margin-bottom: 3px;">-৳${(parseFloat(data.totalExpense) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>`;
        }
        if (data.totalIncome > 0) {
            amountsHtml += `<div class="item-amount amount-income text-success" style="font-size:0.88rem;">+৳${(parseFloat(data.totalIncome) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>`;
        }
        if (amountsHtml === '') {
            amountsHtml = `<div class="item-amount" style="font-size:0.88rem; color:gray; background:var(--light-bg);">৳0.00</div>`;
        }

        li.innerHTML = `
            <div class="list-item-left">
                <div class="icon-box" style="background: var(--light-bg); color: var(--primary-color);">
                    <i class="fas fa-calendar-day"></i>
                </div>
                <div class="item-details">
                    ${detailsHtml}
                </div>
            </div>
            <div style="text-align:right;">
                ${amountsHtml}
            </div>
        `;
        mainTransactionList.appendChild(li);
    };

    const renderPage = (page) => {
        mainTransactionList.innerHTML = '';
        const start = (page - 1) * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        let itemsToRender = allTransactionsCache;

        if (currentHistoryViewMode === 'simplified') {
            const grouped = {};
            allTransactionsCache.forEach(item => {
                if (!grouped[item.date]) {
                    grouped[item.date] = {
                        date: item.date,
                        type: 'simplified_group',
                        totalExpense: 0,
                        totalIncome: 0,
                        transactionCount: 0
                    };
                }
                grouped[item.date].transactionCount++;
                if (item.type === 'expense') grouped[item.date].totalExpense = safeMath.add(grouped[item.date].totalExpense, item.amount);
                if (item.type === 'income') grouped[item.date].totalIncome = safeMath.add(grouped[item.date].totalIncome, item.amount);
            });
            const sortVal = document.getElementById('filter-sort').value;
            itemsToRender = Object.values(grouped).sort((a, b) => {
                const dateA = new Date(a.date);
                const dateB = new Date(b.date);
                return sortVal === 'date-asc' ? dateA - dateB : dateB - dateA;
            });
        }

        const pageItems = itemsToRender.slice(start, end);
        const calContainer = document.getElementById('history-calendar-container');
        if (calContainer) {
            calContainer.classList.toggle('hidden', currentHistoryViewMode !== 'calendar');
        }

        if (currentHistoryViewMode === 'calendar') {
            renderHistoryCalendar(itemsToRender);
        } else if (pageItems.length === 0) {
            if (page === 1) noMoreDataEl.classList.remove('hidden');
        } else {
            if (currentHistoryViewMode === 'simplified') {
                pageItems.forEach(item => renderSimplifiedItem(item));
            } else {
                const sortVal = document.getElementById('filter-sort')?.value || 'date-desc';
                const showDailySummaries = sortVal === 'date-desc' || sortVal === 'date-asc';
                let currentGroupDate = null;
                let dailyTotals = { totalExpense: 0, totalIncome: 0 };

                pageItems.forEach((item, index) => {
                    // When date changes (and list is date-sorted), render summary for PREVIOUS date
                    if (showDailySummaries && currentGroupDate && currentGroupDate !== item.date) {
                        renderDailySummary(currentGroupDate, dailyTotals);
                        dailyTotals = { totalExpense: 0, totalIncome: 0 }; // Reset
                    }

                    // Render current item
                    renderTransactionItem(item);

                    if (showDailySummaries) {
                        currentGroupDate = item.date;
                        if (item.type === 'expense') dailyTotals.totalExpense = safeMath.add(dailyTotals.totalExpense, item.amount);
                        if (item.type === 'income') dailyTotals.totalIncome = safeMath.add(dailyTotals.totalIncome, item.amount);

                        if (index === pageItems.length - 1) {
                            renderDailySummary(currentGroupDate, dailyTotals);
                        }
                    }
                });
            }
        }

        // Pagination UI
        document.getElementById('page-info').innerText = `পৃষ্ঠা ${translateNumber(page)}`;
        document.getElementById('prev-page-btn').disabled = page === 1;
        document.getElementById('next-page-btn').disabled = end >= itemsToRender.length;

        hasMore = end < itemsToRender.length;
    };

    // Event Listeners for Pagination
    document.getElementById('prev-page-btn').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderPage(currentPage);
        }
    });

    document.getElementById('next-page-btn').addEventListener('click', () => {
        if (hasMore) {
            currentPage++;
            renderPage(currentPage);
        }
    });

    const renderTransactionItem = (data) => {
        const li = document.createElement('li');
        li.className = 'txn-card';
        const isIncome = data.type === 'income';
        const isDebt = data.type === 'debt';
        const isRecurring = data.isRecurring || data.autoGenerated;

        let iconClass = 'icon-expense';
        let icon = 'fa-arrow-up';
        let colorClass = 'amount-expense';
        let sign = '-';

        const isTransfer = data.type === 'transfer';

        if (isIncome) {
            iconClass = 'icon-income';
            icon = 'fa-arrow-down';
            colorClass = 'amount-income';
            sign = '+';
        } else if (isTransfer) {
            iconClass = 'icon-transfer';
            icon = 'fa-exchange-alt';
            colorClass = 'amount-transfer';
            sign = '⇄ ';
        } else if (isDebt) {
            iconClass = 'icon-debt';
            icon = 'fa-handshake';
            colorClass = 'amount-debt';
            sign = '';
        } else if (isRecurring) {
            icon = 'fa-sync-alt';
        }

        const accountDisplay = isTransfer ? `${data.account} ➔ ${data.toAccount || ''}` : (data.account || '');
        const categoryDisplay = data.category && !isTransfer ? data.category : '';
        const formattedAmt = (parseFloat(data.amount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        li.innerHTML = `
            <!-- Row 1: Title, Account/Category Tags on Left; Action Buttons on Right -->
            <div class="txn-card-top-row">
                <div class="txn-card-info">
                    <div class="icon-box ${iconClass}"><i class="fas ${icon}"></i></div>
                    <div class="txn-title-wrap">
                        <h4>${escapeHtml(data.name || 'লেনদেন')}</h4>
                        <div class="txn-meta-tags">
                            ${accountDisplay ? `<span class="txn-tag account"><i class="fas fa-wallet"></i> ${escapeHtml(accountDisplay)}</span>` : ''}
                            ${categoryDisplay ? `<span class="txn-tag"><i class="fas fa-tag"></i> ${escapeHtml(categoryDisplay)}</span>` : ''}
                        </div>
                    </div>
                </div>
                <div class="txn-card-actions">
                    <button type="button" class="btn-edit-txn icon-btn-round" title="এডিট"><i class="fas fa-edit"></i></button>
                    <button type="button" class="btn-delete-txn icon-btn-round danger" title="মুছে ফেলুন"><i class="fas fa-trash"></i></button>
                </div>
            </div>

            <!-- Row 2: Date on Left; Rounded Amount Pill on Right (Separate Line, No Overlap) -->
            <div class="txn-card-bottom-row">
                <span class="txn-date-label"><i class="far fa-calendar-alt"></i> ${escapeHtml(data.date || '')}</span>
                <div class="txn-amount-box">
                    <span class="item-amount ${colorClass}">${sign}৳${formattedAmt}</span>
                </div>
            </div>
        `;

        const editBtn = li.querySelector('.btn-edit-txn');
        if (editBtn) {
            editBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditModal(data);
            });
        }

        const delBtn = li.querySelector('.btn-delete-txn');
        if (delBtn) {
            delBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                window.deleteTransaction(data.id, e);
            });
        }

        li.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;
            openEditModal(data);
        });
        mainTransactionList.appendChild(li);
    };

    // --- DASHBOARD & BUDGET ---

    // Stats Helper (Incremental Updates)
    const updateStats = async (amount, type, isDelete = false) => {
        const numericAmount = parseFloat(amount);
        if (!Number.isFinite(numericAmount) || numericAmount <= 0) return;
        const statsRef = db.collection('users').doc(currentUser.uid).collection('system').doc('stats');
        const increment = firebase.firestore.FieldValue.increment;
        // If delete, we subtract. If add, we add.
        const val = isDelete ? -Math.abs(numericAmount) : Math.abs(numericAmount);

        try {
            if (type === 'income') await statsRef.set({ totalIncome: increment(val) }, { merge: true });
            else if (type === 'expense') await statsRef.set({ totalExpense: increment(val) }, { merge: true });
            // Debt is calculated live
        } catch (e) {
            console.error("Stats Update Warning:", e);
        }
    };

    // Aggregation Migration Helper
    const recalculateStats = async () => {
        const userRef = db.collection('users').doc(currentUser.uid);
        const statsRef = userRef.collection('system').doc('stats');

        showToast("Recalculating Stats...", "info");

        const userDocSnap = await userRef.get();
        const userOpening = (userDocSnap.exists && userDocSnap.data().openingBalances) ? userDocSnap.data().openingBalances : {};
        openingBalancesMap = { ...userOpening };

        const snapshot = await userRef.collection('expenses').get();
        let income = 0, expense = 0, unassigned = 0;
        const accBals = {};
        Object.entries(openingBalancesMap).forEach(([acc, val]) => {
            const num = parseFloat(val) || 0;
            if (acc && Number.isFinite(num)) accBals[acc] = num;
        });

        const addAccBal = (acc, val) => {
            if (!acc || acc === 'একাউন্ট') {
                unassigned = safeMath.add(unassigned, val);
                return;
            }
            accBals[acc] = safeMath.add(accBals[acc] || 0, val);
        };

        snapshot.forEach(doc => {
            const d = doc.data();
            const amt = parseFloat(d.amount) || 0;
            if (!Number.isFinite(amt) || amt <= 0) return;
            if (d.type === 'income') {
                income = safeMath.add(income, amt);
                addAccBal(d.account, amt);
            } else if (d.type === 'expense') {
                expense = safeMath.add(expense, amt);
                addAccBal(d.account, -amt);
            } else if (d.type === 'transfer') {
                addAccBal(d.account, -amt);
                addAccBal(d.toAccount, amt);
            } else if (d.type === 'debt' && d.account && d.debtDirection) {
                if (d.debtDirection === 'GIVEN') addAccBal(d.account, -amt);
                else if (d.debtDirection === 'GOT') addAccBal(d.account, amt);
            }
        });

        const debtSnap = await userRef.collection('ledgers').get();
        let lend = 0, borrow = 0;
        debtSnap.forEach(doc => {
            const bal = doc.data().netBalance || 0;
            if (bal > 0) lend = safeMath.add(lend, bal);
            else borrow = safeMath.add(borrow, Math.abs(bal));
        });

        accountBalancesMap = accBals;
        unassignedBalanceValue = unassigned;
        await statsRef.set({
            totalIncome: income,
            totalExpense: expense,
            totalLend: lend,
            totalBorrow: borrow,
            accountBalances: accBals,
            unassignedBalance: unassigned,
            lastUpdated: new Date().toISOString()
        });

        showToast("Stats Updated!", "success");
        loadDashboard(); // Reload UI
    };

    let isDashboardLoading = false;
    const loadDashboard = debounce(async () => {
        if (!currentUser || isDashboardLoading) return;
        isDashboardLoading = true;
        console.log("Loading Dashboard for:", currentUser.uid);

        const userRef = db.collection('users').doc(currentUser.uid);
        const today = new Date();
        const startOfMonth = getLocalDateString(new Date(today.getFullYear(), today.getMonth(), 1));
        const endOfMonth = getLocalDateString(new Date(today.getFullYear(), today.getMonth() + 1, 0));

        try {
            // 1. Fetch Month Data
            const snapshot = await userRef.collection('expenses')
                .where('date', '>=', startOfMonth).where('date', '<=', endOfMonth).get();

            let monthIncome = 0, monthExpense = 0;
            const categoryMap = {};

            snapshot.forEach(doc => {
                const d = doc.data();
                const amt = parseFloat(d.amount);
                if (d.type === 'income') monthIncome = safeMath.add(monthIncome, amt);
                else if (d.type === 'expense') {
                    monthExpense = safeMath.add(monthExpense, amt);
                    if (d.category) categoryMap[d.category] = safeMath.add(categoryMap[d.category], amt);
                }
            });

            // 2. Fetch LIFETIME Stats (Optimized for Income/Expense)
            const statsRef = userRef.collection('system').doc('stats');
            const statsSnap = await statsRef.get();

            let totalIncome = 0, totalExpense = 0;

            if (statsSnap.exists && statsSnap.data().accountBalances !== undefined && statsSnap.data().unassignedBalance !== undefined) {
                const s = statsSnap.data();
                totalIncome = s.totalIncome || 0;
                totalExpense = s.totalExpense || 0;
                accountBalancesMap = s.accountBalances || {};
                unassignedBalanceValue = parseFloat(s.unassignedBalance) || 0;
            } else {
                console.log("No reconciled stats found. Triggering calculation...");
                await recalculateStats();
                isDashboardLoading = false;
                return;
            }

            // 3. Fetch Debt Stats (LIVE - Small collection, better accuracy)
            const debtSnap = await userRef.collection('ledgers').get();
            let totalLend = 0, totalBorrow = 0;
            debtSnap.forEach(doc => {
                const bal = doc.data().netBalance || 0;
                if (bal > 0) totalLend = safeMath.add(totalLend, bal);
                else totalBorrow = safeMath.add(totalBorrow, Math.abs(bal));
            });

            // Update UI
            const safeSetText = (id, text) => {
                const el = document.getElementById(id);
                if (el) {
                    if (typeof text === 'number') {
                        el.innerText = text.toLocaleString('en-IN', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        });
                    } else {
                        el.innerText = text;
                    }
                }
            };

            safeSetText('current-month-income', monthIncome);
            safeSetText('current-month-expense', monthExpense);
            safeSetText('total-income', totalIncome);
            safeSetText('total-expense', totalExpense);
            safeSetText('total-owed', totalLend);
            safeSetText('total-i-owe', totalBorrow);

            currentTotalLend = totalLend;
            currentTotalBorrow = totalBorrow;
            currentBalanceValue = computeReconciledCurrentBalance();
            updateBalanceDisplay();

            // Cache stats locally so balances are always immediately available
            try {
                localStorage.setItem('cached_dashboard_stats', JSON.stringify({
                    monthIncome,
                    monthExpense,
                    totalIncome,
                    totalExpense,
                    totalLend,
                    totalBorrow,
                    currentBalanceValue,
                    accountBalances: accountBalancesMap,
                    unassignedBalance: unassignedBalanceValue
                }));
            } catch (e) {
                console.warn("Could not cache dashboard stats:", e);
            }

            // Monthly Comparison & Budget (with category breakdown)
            await loadComparisonAndBudget(userRef, today, monthExpense, categoryMap);

            renderChart(categoryMap);
            loadSixMonthCashflow(userRef, today);
            loadCashflowForecast(userRef, today);

            let expList = [];
            snapshot.forEach(doc => { if (doc.data().type === 'expense') expList.push(doc.data()) });
            expList.sort((a, b) => b.amount - a.amount);
            renderTopExpenses(expList.slice(0, 5));

            loadHomeSavings();

        } catch (e) {
            console.error("Dashboard Error:", e);
        } finally {
            isDashboardLoading = false;
        }
    }, 500);

    // Make editTransaction & deleteTransaction Global
    window.editTransaction = async (id, evt) => {
        if (evt && evt.stopPropagation) evt.stopPropagation();
        else if (window.event && window.event.stopPropagation) window.event.stopPropagation();
        const cached = allTransactionsCache.find(t => t.id === id);
        if (cached) {
            openEditModal(cached);
            return;
        }
        try {
            const docSnap = await db.collection('users').doc(currentUser.uid).collection('expenses').doc(id).get();
            if (docSnap.exists) {
                openEditModal({ id: docSnap.id, ...docSnap.data() });
            }
        } catch (e) {
            console.error(e);
        }
    };

    window.deleteTransaction = async (id, evt) => {
        if (evt && evt.stopPropagation) evt.stopPropagation();
        else if (window.event && window.event.stopPropagation) window.event.stopPropagation();
        if (!confirm("আপনি কি নিশ্চিত? এটি রিসাইকেল বিনে জমা থাকবে এবং ৩০ দিন পর্যন্ত রিস্টোর করা যাবে।")) return;
        try {
            const docRef = db.collection('users').doc(currentUser.uid).collection('expenses').doc(id);
            const docSnap = await docRef.get();
            if (docSnap.exists) {
                const oldData = docSnap.data();
                await docRef.delete();
                await moveToTrash('expenses', id, oldData);
                if (oldData.type === 'income' || oldData.type === 'expense') {
                    await updateStats(oldData.amount, oldData.type, true);
                }
                await applyTransactionToAccountBalances(oldData, true);

                showToast("মুছে ফেলা হয়েছে (রিসাইকেল বিনে জমা হয়েছে)");
                loadDashboard();
                loadFirstPageTransactions();
                updateTrashBadge();
            }
        } catch (e) {
            console.error(e);
            showToast("মুছতে সমস্যা হয়েছে", "error");
        }
    };

    const loadComparisonAndBudget = async (userRef, today, monthExpense, categoryMap = {}) => {
        try {
            const lastMonthStart = getLocalDateString(new Date(today.getFullYear(), today.getMonth() - 1, 1));
            const lastMonthEnd = getLocalDateString(new Date(today.getFullYear(), today.getMonth(), 0));

            const lastMonthSnap = await userRef.collection('expenses')
                .where('date', '>=', lastMonthStart).where('date', '<=', lastMonthEnd).get();

            let lastMonthExpense = 0;
            lastMonthSnap.forEach(doc => {
                const d = doc.data();
                if (d.type === 'expense') {
                    lastMonthExpense = safeMath.add(lastMonthExpense, parseFloat(d.amount) || 0);
                }
            });

            const diff = safeMath.sub(monthExpense, lastMonthExpense);
            const diffPercent = lastMonthExpense > 0 ? ((diff / lastMonthExpense) * 100).toFixed(1) : 0;

            const comparisonEl = document.getElementById('expense-comparison');
            if (comparisonEl) {
                let msg = '';
                let color = '';
                let icon = '';
                if (diff > 0) {
                    msg = `${diff.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}৳ বেশি (${diffPercent}%)`;
                    color = 'text-danger';
                    icon = '<i class="fas fa-arrow-up" style="margin-right:5px;"></i>';
                } else if (diff < 0) {
                    msg = `${Math.abs(diff).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}৳ কম (${Math.abs(diffPercent)}%)`;
                    color = 'text-success';
                    icon = '<i class="fas fa-arrow-down" style="margin-right:5px;"></i>';
                } else {
                    msg = 'সমান';
                    color = 'text-secondary';
                    icon = '<i class="fas fa-equals" style="margin-right:5px;"></i>';
                }
                const lastMonthFmt = lastMonthExpense.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                const thisMonthFmt = (parseFloat(monthExpense) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                comparisonEl.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                    <div>
                        <span style="font-size:0.8rem; opacity:0.7; display:block; margin-bottom:2px;">গত মাস</span>
                        <h4 style="margin:0; font-size:1.1rem; color:var(--light-text);">৳${lastMonthFmt}</h4>
                    </div>
                    <div style="text-align:right;">
                        <span style="font-size:0.8rem; opacity:0.7; display:block; margin-bottom:2px;">এই মাস</span>
                        <h4 style="margin:0; font-size:1.1rem; color:var(--primary-color);">৳${thisMonthFmt}</h4>
                    </div>
                </div>
                <div class="comparison-details-box">
                     <span style="font-size:0.85rem; color:var(--secondary-color);">তুলনা:</span>
                     <span class="${color}" style="font-size:0.95rem; font-weight:600; display:flex; align-items:center;">
                        ${icon} ${msg}
                     </span>
                </div>
            `;
            }
        } catch (e) {
            console.error("Comparison Error:", e);
        }

        // Update Budget UI (Overall + Daily Safe-to-Spend + Category Budgets)
        try {
            const userDocSnap = await userRef.get();
            const settings = userDocSnap.exists ? userDocSnap.data() : null;
            const limit = settings ? parseFloat(settings.budgetLimit) : 0;
            const dailySafeEl = document.getElementById('budget-daily-safe');
            const catProgContainer = document.getElementById('category-budgets-progress');

            if (Number.isFinite(limit) && limit > 0) {
                const actualPercent = ((monthExpense / limit) * 100).toFixed(1);
                const cappedPercent = Math.min(100, parseFloat(actualPercent));

                budgetProgressBar.style.width = cappedPercent + '%';
                budgetStatusText.innerText = `${actualPercent}% খরচ`;
                budgetSpentEl.innerText = monthExpense;
                budgetLimitDisplay.innerText = limit;

                if (parseFloat(actualPercent) > 100) {
                    budgetProgressBar.style.backgroundColor = 'var(--danger-color)';
                    budgetAlert.classList.remove('hidden');
                } else {
                    budgetProgressBar.style.backgroundColor = 'var(--primary-color)';
                    budgetAlert.classList.add('hidden');
                }

                // Daily Safe-to-Spend calculation
                if (dailySafeEl) {
                    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
                    const daysLeft = Math.max(1, daysInMonth - today.getDate() + 1);
                    const remaining = safeMath.sub(limit, monthExpense);
                    dailySafeEl.classList.remove('hidden', 'warning', 'over');
                    if (remaining >= 0) {
                        const perDay = Math.floor(remaining / daysLeft);
                        if (parseFloat(actualPercent) >= 80) dailySafeEl.classList.add('warning');
                        dailySafeEl.innerHTML = `<span><i class="fas fa-shield-halved" style="margin-right:5px;"></i>দৈনিক খরচযোগ্য: ৳${perDay.toLocaleString('en-IN')}/দিন</span><span>${translateNumber(daysLeft)} দিন বাকি</span>`;
                    } else {
                        dailySafeEl.classList.add('over');
                        dailySafeEl.innerHTML = `<span><i class="fas fa-exclamation-circle" style="margin-right:5px;"></i>বাজেটের চেয়ে ৳${Math.abs(remaining).toLocaleString('en-IN')} বেশি</span><span>অতিক্রান্ত</span>`;
                    }
                }
            } else {
                budgetProgressBar.style.width = '0%';
                budgetStatusText.innerText = "বাজেট সেট করা নেই";
                budgetSpentEl.innerText = monthExpense;
                budgetLimitDisplay.innerText = '0';
                budgetAlert.classList.add('hidden');
                if (dailySafeEl) dailySafeEl.classList.add('hidden');
            }

            // Render Category-Wise Budgets
            if (catProgContainer) {
                catProgContainer.innerHTML = '';
                const catBudgets = (settings && settings.categoryBudgets) ? settings.categoryBudgets : {};
                Object.entries(catBudgets).forEach(([cat, rawLimit]) => {
                    const cLimit = parseFloat(rawLimit);
                    if (!Number.isFinite(cLimit) || cLimit <= 0) return;
                    const spent = parseFloat(categoryMap[cat] || 0) || 0;
                    const pct = (spent / cLimit) * 100;
                    const fillClass = pct > 100 ? 'danger' : (pct >= 80 ? 'warn' : '');
                    const row = document.createElement('div');
                    row.className = 'cat-budget-row';
                    row.innerHTML = `
                        <div class="cat-budget-meta">
                            <strong>${escapeHtml(cat)}</strong>
                            <span>৳${spent.toLocaleString('en-IN')} / ৳${cLimit.toLocaleString('en-IN')} (${pct.toFixed(0)}%)</span>
                        </div>
                        <div class="cat-budget-bar-bg">
                            <div class="cat-budget-bar-fill ${fillClass}" style="width: ${Math.min(100, pct)}%;"></div>
                        </div>
                    `;
                    catProgContainer.appendChild(row);
                });
            }
        } catch (e) {
            console.error("Budget Error:", e);
        }

    };

    // --- 6-MONTH CASHFLOW TREND CHART ---
    const loadSixMonthCashflow = async (userRef, today) => {
        const canvas = document.getElementById('cashflow-chart');
        if (!canvas || typeof Chart === 'undefined') return;

        try {
            const months = [];
            const monthNamesBn = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
            for (let i = 5; i >= 0; i--) {
                const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
                const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
                months.push({ key, label: monthNamesBn[d.getMonth()], income: 0, expense: 0 });
            }

            const startStr = `${months[0].key}-01`;
            const endStr = getLocalDateString(new Date(today.getFullYear(), today.getMonth() + 1, 0));

            const snap = await userRef.collection('expenses')
                .where('date', '>=', startStr)
                .where('date', '<=', endStr)
                .get();

            const bucketMap = new Map(months.map(m => [m.key, m]));
            snap.forEach(doc => {
                const d = doc.data();
                if (!d.date || typeof d.date !== 'string') return;
                const ym = d.date.slice(0, 7);
                const bucket = bucketMap.get(ym);
                if (!bucket) return;
                const amt = parseFloat(d.amount) || 0;
                if (d.type === 'income') bucket.income = safeMath.add(bucket.income, amt);
                else if (d.type === 'expense') bucket.expense = safeMath.add(bucket.expense, amt);
            });

            if (cashflowChartInstance) cashflowChartInstance.destroy();
            const isDark = document.body.classList.contains('dark-mode');
            const tickColor = isDark ? '#94a3b8' : '#64748b';
            const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';

            cashflowChartInstance = new Chart(canvas.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: months.map(m => m.label),
                    datasets: [
                        {
                            label: 'আয়',
                            data: months.map(m => m.income),
                            backgroundColor: '#10b981',
                            borderRadius: 6,
                            maxBarThickness: 18
                        },
                        {
                            label: 'খরচ',
                            data: months.map(m => m.expense),
                            backgroundColor: '#f43f5e',
                            borderRadius: 6,
                            maxBarThickness: 18
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            align: 'end',
                            labels: { boxWidth: 10, color: tickColor, font: { size: 11 } }
                        }
                    },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: tickColor } },
                        y: {
                            beginAtZero: true,
                            grid: { color: gridColor },
                            ticks: {
                                color: tickColor,
                                callback: (v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v
                            }
                        }
                    }
                }
            });
        } catch (e) {
            console.warn("Cashflow chart warning:", e);
        }
    };

    // --- HOME SAVINGS ---
    const loadHomeSavings = async () => {
        const list = document.getElementById('home-savings-list');
        list.innerHTML = '';
        const snap = await db.collection('users').doc(currentUser.uid).collection('savings').limit(5).get();
        if (snap.empty) {
            list.innerHTML = '<p style="font-size:0.8rem; color:var(--secondary-color); padding:10px;">কোন সেভিংস গোল নেই</p>';
            return;
        }
        snap.forEach(doc => {
            const data = doc.data();
            const target = parseFloat(data.target) || 0;
            const saved = parseFloat(data.saved || data.currentAmount || 0) || 0;
            const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0;
            const div = document.createElement('div');
            div.className = 'saving-card-mini';
            div.innerHTML = `
                <h4>${escapeHtml(data.name)}</h4>
                <p>🎯 ৳${target.toLocaleString('en-IN')}</p>
                <div class="saving-progress-track"><div class="saving-progress-fill" style="width:${pct}%;"></div></div>
                <div class="saving-card-meta"><span>জমা: ৳${saved.toLocaleString('en-IN')}</span><span>${pct}%</span></div>
            `;
            list.appendChild(div);
        });
    };

    document.getElementById('view-all-savings').addEventListener('click', () => {
        savingsModal.classList.add('open');
    });

    // --- EXPORTS & REPORTS ---

    // Toggle Custom Date Input
    const exportRadios = document.querySelectorAll('input[name="export-period"]');
    const customDateDiv = document.getElementById('export-custom-date');
    exportRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'custom') customDateDiv.classList.remove('hidden');
            else customDateDiv.classList.add('hidden');
        });
    });

    const getExportDateRange = () => {
        const period = document.querySelector('input[name="export-period"]:checked').value;
        const today = new Date();
        let start, end;

        if (period === 'this-month') {
            start = getLocalDateString(new Date(today.getFullYear(), today.getMonth(), 1));
            end = getLocalDateString(new Date(today.getFullYear(), today.getMonth() + 1, 0));
        } else if (period === 'last-month') {
            start = getLocalDateString(new Date(today.getFullYear(), today.getMonth() - 1, 1));
            end = getLocalDateString(new Date(today.getFullYear(), today.getMonth(), 0));
        } else if (period === 'custom') {
            const s = document.getElementById('export-start-date').value;
            const e = document.getElementById('export-end-date').value;
            if (s) start = s;
            if (e) end = e;
        }
        // 'all' returns undefined start/end which means fetch all
        return { start, end };
    };

    const fetchExportData = async () => {
        const { start, end } = getExportDateRange();
        const incIncome = document.getElementById('exp-type-income').checked;
        const incExpense = document.getElementById('exp-type-expense').checked;
        const incDebt = document.getElementById('exp-type-debt').checked;

        let query = db.collection('users').doc(currentUser.uid).collection('expenses');

        // Date Filter (supports both full and partial custom ranges)
        if (start) {
            query = query.where('date', '>=', start);
        }
        if (end) {
            query = query.where('date', '<=', end);
        }

        // Fetch
        const snapshot = await query.orderBy('date', 'desc').limit(1000).get(); // Limit increased
        const data = [];

        snapshot.forEach(doc => {
            const t = doc.data();
            // Type Filter (Client Side)
            if (t.type === 'income' && !incIncome) return;
            if (t.type === 'expense' && !incExpense) return;
            if (t.type === 'debt' && !incDebt) return;
            if (t.type === 'transfer' && !incIncome && !incExpense) return;
            if (t.type === 'migrated_recurring') return;

            data.push(t);
        });

        return data;
    };

    const getFilename = (ext) => {
        // Source of truth: The name displayed on the dashboard
        let userName = 'User';
        const nameEl = document.getElementById('welcome-user-name');

        if (nameEl && nameEl.innerText && nameEl.innerText !== 'User') {
            userName = nameEl.innerText;
        } else if (currentUser && currentUser.displayName) {
            userName = currentUser.displayName;
        }

        // Sanitize but allow Bangla/Unicode: Replace only unsafe filesystem chars
        // Windows forbidden: < > : " / \ | ? *
        userName = userName.replace(/[<>:"/\\|?*]+/g, '_').trim();

        const dateStr = getLocalDateString(new Date());
        return `${userName}_AmarHishab_Report_${dateStr}.${ext}`;
    };

    // PDF Export
    document.getElementById('export-pdf-btn').addEventListener('click', async () => {
        if (typeof generateTransactionReport === 'function') {
            await generateTransactionReport();
        }
    });

    // Excel Export
    // Excel Export
    document.getElementById('export-excel-btn').addEventListener('click', async () => {
        const rawData = await fetchExportData();
        let totalIncome = 0, totalExpense = 0;

        const dataRows = rawData.map(t => {
            const amt = parseFloat(t.amount) || 0;
            if (t.type === 'income') totalIncome += amt;
            else if (t.type === 'expense') totalExpense += amt;

            // Translate Type
            let typeStr = t.type;
            if (t.type === 'income') typeStr = 'Income';
            else if (t.type === 'expense') typeStr = 'Expense';
            else if (t.type === 'debt') typeStr = 'Debt';
            else if (t.type === 'recurring') typeStr = 'Recurring';

            return [
                t.date,
                t.name,
                typeStr,
                t.amount,
                t.account,
                t.category
            ];
        });
        const balance = totalIncome - totalExpense;

        // Construct Excel Data Array (AOA)
        // Note: Empty strings are placeholders for merged cells
        const wbData = [
            ["AmarHishab - Transaction Report", "", "", "", "", ""],
            [`Generated: ${new Date().toLocaleString()}`, "", "", "", "", ""],
            ["", "", "", "", "", ""], // Row 2: Spacer
            ["Total Income", "", "Total Expense", "", "Balance", ""], // Row 3: Summary Headers
            [totalIncome, "", totalExpense, "", balance, ""],       // Row 4: Summary Values
            ["", "", "", "", "", ""], // Row 5: Spacer
            ["Date", "Name", "Type", "Amount", "Account", "Category"], // Row 6: Header
            ...dataRows,
            ["", "", "", "", "", ""], // Spacer
            ["Developed by MD.Tanvir Ahamed Siddike", "", "", "", "", ""], // Footer 1
            ["https://www.facebook.com/tanviras615", "", "", "", "", ""]   // Footer 2
        ];

        const ws = XLSX.utils.aoa_to_sheet(wbData);

        // Define Merges (r: row, c: col - 0-indexed)
        const merges = [
            { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } }, // Title A1:F1
            { s: { r: 1, c: 0 }, e: { r: 1, c: 5 } }, // Date A2:F2

            // Summary Headers
            { s: { r: 3, c: 0 }, e: { r: 3, c: 1 } }, // Total Income Label (A4:B4)
            { s: { r: 3, c: 2 }, e: { r: 3, c: 3 } }, // Total Expense Label (C4:D4)
            { s: { r: 3, c: 4 }, e: { r: 3, c: 5 } }, // Balance Label (E4:F4)

            // Summary Values
            { s: { r: 4, c: 0 }, e: { r: 4, c: 1 } }, // Total Income Value
            { s: { r: 4, c: 2 }, e: { r: 4, c: 3 } }, // Total Expense Value
            { s: { r: 4, c: 4 }, e: { r: 4, c: 5 } }, // Balance Value
        ];

        // Add Footer Merges
        const lastRowIndex = wbData.length - 1;
        merges.push({ s: { r: lastRowIndex - 1, c: 0 }, e: { r: lastRowIndex - 1, c: 5 } }); // Dev Name
        merges.push({ s: { r: lastRowIndex, c: 0 }, e: { r: lastRowIndex, c: 5 } });     // Link

        ws['!merges'] = merges;

        // Column Widths
        ws['!cols'] = [{ wch: 15 }, { wch: 25 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 20 }];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Report");
        XLSX.writeFile(wb, getFilename('xlsx'));
        showToast("Excel ডাউনলোড শুরু হয়েছে...");
    });


    // Print & PDF Report Generator (Clean Native Bengali Support)
    const generateTransactionReport = async () => {
        const rawData = await fetchExportData();
        if (rawData.length === 0) return showToast("কোন ডাটা পাওয়া যায়নি", "error");

        let totalIncome = 0, totalExpense = 0;
        let rows = '';
        let sl = 1;

        rawData.forEach(t => {
            const amt = parseFloat(t.amount) || 0;
            if (t.type === 'income') totalIncome += amt;
            else if (t.type === 'expense') totalExpense += amt;

            const amtFormatted = `৳${amt.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            let typeBadge = '';
            let amountStyle = 'color:#dc2626;';
            if (t.type === 'income') {
                typeBadge = '<span style="color:#059669; font-weight:600; background:rgba(5,150,105,0.1); padding:2px 8px; border-radius:4px;">আয়</span>';
                amountStyle = 'color:#059669;';
            } else if (t.type === 'expense') {
                typeBadge = '<span style="color:#dc2626; font-weight:600; background:rgba(220,38,38,0.1); padding:2px 8px; border-radius:4px;">খরচ</span>';
            } else if (t.type === 'transfer') {
                typeBadge = '<span style="color:#7c3aed; font-weight:600; background:rgba(124,58,237,0.1); padding:2px 8px; border-radius:4px;">স্থানান্তর</span>';
                amountStyle = 'color:#7c3aed;';
            } else {
                typeBadge = '<span style="color:#2563eb; font-weight:600; background:rgba(37,99,235,0.1); padding:2px 8px; border-radius:4px;">দেনা/পাওনা</span>';
                amountStyle = 'color:#2563eb;';
            }

            rows += `
                <tr style="border-bottom: 1px solid #e5e7eb;">
                    <td style="padding: 10px; text-align: center; color: #6b7280;">${sl++}</td>
                    <td style="padding: 10px; font-weight: 500;">${escapeHtml(t.date || '')}</td>
                    <td style="padding: 10px; font-weight: 500;">${escapeHtml(t.name || '')}</td>
                    <td style="padding: 10px;">${typeBadge}</td>
                    <td style="padding: 10px; text-align: right; font-weight: 600; ${amountStyle}">${amtFormatted}</td>
                    <td style="padding: 10px;">${escapeHtml(t.account || '')}</td>
                    <td style="padding: 10px; color: #6b7280;">${escapeHtml(t.category || '-')}</td>
                </tr>
            `;
        });

        const balance = totalIncome - totalExpense;
        const balFormatted = `৳${Math.abs(balance).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        const balColor = balance >= 0 ? '#059669' : '#dc2626';

        const htmlContent = `
            <!DOCTYPE html>
            <html lang="bn">
            <head>
                <meta charset="UTF-8">
                <title>AmarHishab - লেনদেন রিপোর্ট</title>
                <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
                <style>
                    * { box-sizing: border-box; margin: 0; padding: 0; }
                    body {
                        font-family: 'Hind Siliguri', 'Poppins', sans-serif, Arial;
                        color: #1f2937;
                        background: #f8fafc;
                        padding: 24px;
                        font-size: 13.5px;
                    }
                    .container {
                        max-width: 920px;
                        margin: 0 auto;
                        background: #ffffff;
                        border-radius: 12px;
                        box-shadow: 0 4px 20px rgba(0,0,0,0.06);
                        padding: 32px;
                    }
                    .action-bar {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 20px;
                        padding-bottom: 16px;
                        border-bottom: 1px solid #e5e7eb;
                    }
                    .btn {
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                        padding: 10px 18px;
                        border-radius: 8px;
                        font-size: 14px;
                        font-weight: 600;
                        cursor: pointer;
                        border: none;
                    }
                    .btn-primary { background: #4f46e5; color: #ffffff; }
                    .btn-secondary { background: #e5e7eb; color: #374151; }
                    .header {
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-start;
                        border-bottom: 2px solid #4f46e5;
                        padding-bottom: 18px;
                        margin-bottom: 22px;
                    }
                    .brand h1 { color: #4f46e5; font-size: 24px; font-weight: 700; }
                    .brand p { color: #6b7280; font-size: 12px; margin-top: 2px; }
                    .doc-title { text-align: right; }
                    .doc-title h2 { font-size: 18px; color: #111827; }
                    .doc-title p { color: #6b7280; font-size: 12px; margin-top: 2px; }
                    .summary-grid {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 14px;
                        margin-bottom: 24px;
                    }
                    .summary-card {
                        padding: 14px;
                        border-radius: 10px;
                        text-align: center;
                        border: 1px solid #e5e7eb;
                    }
                    .summary-card.income { background: #ecfdf5; border-color: #a7f3d0; }
                    .summary-card.expense { background: #fef2f2; border-color: #fecaca; }
                    .summary-card.balance { background: #faf5ff; border-color: #e9d5ff; }
                    .summary-card .lbl { font-size: 12px; color: #4b5563; margin-bottom: 4px; }
                    .summary-card .val { font-size: 18px; font-weight: 700; }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-bottom: 24px;
                    }
                    th {
                        background: #4f46e5;
                        color: #ffffff;
                        padding: 11px 12px;
                        font-size: 13px;
                        font-weight: 600;
                        text-align: left;
                    }
                    th:nth-child(5) { text-align: right; }
                    tr:nth-child(even) td { background: #f9fafb; }
                    .footer {
                        border-top: 1px solid #e5e7eb;
                        padding-top: 18px;
                        text-align: center;
                        font-size: 12px;
                        color: #9ca3af;
                        line-height: 1.6;
                    }
                    @media print {
                        body { background: #ffffff; padding: 0; }
                        .container { box-shadow: none; border-radius: 0; padding: 0; max-width: 100%; }
                        .action-bar { display: none !important; }
                        @page { size: A4 portrait; margin: 12mm; }
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="action-bar">
                        <button class="btn btn-primary" onclick="window.print()">🖨️ প্রিন্ট / সেভ PDF (Print or Save PDF)</button>
                        <button class="btn btn-secondary" onclick="window.close()">✕ বন্ধ করুন</button>
                    </div>

                    <div class="header">
                        <div class="brand">
                            <h1>AmarHishab (আমারহিসাব)</h1>
                            <p>ব্যক্তিগত ও ব্যবসায়িক আয়-ব্যয় এবং দেনা-পাওনার হিসাব</p>
                        </div>
                        <div class="doc-title">
                            <h2>লেনদেন রিপোর্ট</h2>
                            <p>তারিখ: ${new Date().toLocaleDateString('bn-BD')} (${new Date().toLocaleDateString('en-GB')})</p>
                        </div>
                    </div>

                    <div class="summary-grid">
                        <div class="summary-card income">
                            <div class="lbl">মোট আয়</div>
                            <div class="val" style="color: #059669;">৳${totalIncome.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                        </div>
                        <div class="summary-card expense">
                            <div class="lbl">মোট খরচ</div>
                            <div class="val" style="color: #dc2626;">৳${totalExpense.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                        </div>
                        <div class="summary-card balance">
                            <div class="lbl">ব্যালেন্স (আয় - খরচ)</div>
                            <div class="val" style="color: ${balColor};">${balance < 0 ? '-' : ''}${balFormatted}</div>
                        </div>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th style="width: 40px; text-align: center;">ক্রম</th>
                                <th style="width: 105px;">তারিখ</th>
                                <th>নাম / বিবরণ</th>
                                <th style="width: 100px;">ধরন</th>
                                <th style="text-align: right; width: 130px;">পরিমাণ (৳)</th>
                                <th style="width: 110px;">একাউন্ট</th>
                                <th style="width: 120px;">ক্যাটাগরি</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rows}
                        </tbody>
                    </table>

                    <div class="footer">
                        <p>AmarHishab - সহজ হিসাবের বিশ্বস্ত ডিজিটাল খাতা</p>
                        <p>Developed with ❤️ by MD.Tanvir Ahamed Siddike - fb.com/tanviras615 | amarhishab.web.app</p>
                    </div>
                </div>
                <script>
                    window.onload = function() {
                        setTimeout(function() { window.print(); }, 400);
                    };
                </script>
            </body>
            </html>
        `;

        const printWindow = window.open('', '_blank', 'width=900,height=750');
        if (printWindow) {
            printWindow.document.open();
            printWindow.document.write(htmlContent);
            printWindow.document.close();
        } else {
            const iframe = document.createElement('iframe');
            iframe.style.position = 'fixed';
            iframe.style.right = '0';
            iframe.style.bottom = '0';
            iframe.style.width = '0';
            iframe.style.height = '0';
            iframe.style.border = '0';
            document.body.appendChild(iframe);
            iframe.contentWindow.document.open();
            iframe.contentWindow.document.write(htmlContent);
            iframe.contentWindow.document.close();
            iframe.contentWindow.focus();
            setTimeout(() => {
                iframe.contentWindow.print();
                setTimeout(() => document.body.removeChild(iframe), 3000);
            }, 600);
        }
        showToast("PDF ও প্রিন্ট উইন্ডো প্রস্তুত!", "success");
    };

    const printReportBtnEl = document.getElementById('print-report-btn');
    if (printReportBtnEl) {
        printReportBtnEl.addEventListener('click', generateTransactionReport);
    }

    // --- SAVINGS GOALS ---
    const loadSavingsGoals = async () => {
        const manageList = document.getElementById('manage-goal-list');
        // const homeList = document.getElementById('home-savings-list'); // REMOVED: Managed by loadHomeSavings

        if (manageList) manageList.innerHTML = '';

        const snap = await db.collection('users').doc(currentUser.uid).collection('savings').get();

        if (snap.empty) {
            const emptyMsg = '<p style="text-align:center;color:var(--secondary-color); font-size:0.9rem; width:100%;">কোন সেভিংস গোল নেই</p>';
            if (manageList) manageList.innerHTML = emptyMsg;
            // if (homeList) homeList.innerHTML = emptyMsg; // REMOVED
            return;
        }

        snap.forEach(doc => {
            const data = doc.data();

            // 1. Populate Manage List (Modal)
            if (manageList) {
                const target = parseFloat(data.target) || 0;
                const saved = parseFloat(data.saved || data.currentAmount || 0) || 0;
                const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0;
                const li = document.createElement('li');
                li.className = 'saving-manage-row';
                li.innerHTML = `
                    <div class="saving-manage-top">
                        <strong>${escapeHtml(data.name)}</strong>
                        <div style="display:flex; align-items:center; gap:6px;">
                            <button type="button" class="saving-deposit-btn">+ জমা</button>
                            <button type="button" style="color:var(--danger-color);border:none;background:none;cursor:pointer;" onclick="deleteSavings('${escapeHtml(doc.id)}')"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                    <div class="saving-progress-track"><div class="saving-progress-fill" style="width:${pct}%;"></div></div>
                    <div class="saving-card-meta"><span>জমা: ৳${saved.toLocaleString('en-IN')} / ৳${target.toLocaleString('en-IN')}</span><span>${pct}%</span></div>
                `;
                const depBtn = li.querySelector('.saving-deposit-btn');
                if (depBtn) {
                    depBtn.addEventListener('click', () => window.depositToSavings(doc.id, data.name, saved));
                }
                manageList.appendChild(li);
            }

            // 2. Populate Home List (REMOVED - Loop handled by loadHomeSavings)

        });
    };

    document.getElementById('add-goal-btn').addEventListener('click', async () => {
        const name = document.getElementById('new-goal-name').value.trim();
        const target = parseFloat(document.getElementById('new-goal-target').value);
        if (!name || !Number.isFinite(target) || target <= 0) {
            return showToast("সঠিক নাম এবং টার্গেট পরিমাণ (> ০) দিন", "error");
        }
        try {
            await db.collection('users').doc(currentUser.uid).collection('savings').add({
                name, target, createdAt: new Date()
            });
            document.getElementById('new-goal-name').value = '';
            document.getElementById('new-goal-target').value = '';
            loadSavingsGoals(); // Refresh manage list
            loadHomeSavings();  // Refresh dashboard list

            showToast("সেভিংস গোল যোগ হয়েছে");
        } catch (e) {
            console.error(e);
            showToast("সেভিংস গোল যোগ করতে সমস্যা হয়েছে", "error");
        }
    });

    window.deleteSavings = async (id, evt) => {
        if (evt && evt.stopPropagation) evt.stopPropagation();
        else if (window.event && window.event.stopPropagation) window.event.stopPropagation();
        if (!confirm('মুছে ফেলতে চান? এটি রিসাইকেল বিনে জমা থাকবে।')) return;
        const docRef = db.collection('users').doc(currentUser.uid).collection('savings').doc(id);
        const snap = await docRef.get();
        if (snap.exists) {
            await moveToTrash('savings', id, snap.data());
            await docRef.delete();
            updateTrashBadge();
        }
        loadSavingsGoals();
        loadHomeSavings();
    };

    // --- BUDGET LOGIC ---
    document.getElementById('save-budget-btn').addEventListener('click', async () => {
        const rawLimit = document.getElementById('budget-limit-input').value;
        const limit = parseFloat(rawLimit);
        const categoryBudgets = {};
        document.querySelectorAll('#category-budget-inputs input[data-category]').forEach(inp => {
            const val = parseFloat(inp.value);
            if (Number.isFinite(val) && val > 0) {
                categoryBudgets[inp.dataset.category] = val;
            }
        });

        const hasCatBudgets = Object.keys(categoryBudgets).length > 0;
        if ((!Number.isFinite(limit) || limit <= 0) && !hasCatBudgets) {
            return showToast("সঠিক বাজেট লিমিট (> ০) দিন", "error");
        }
        try {
            const payload = { categoryBudgets };
            if (Number.isFinite(limit) && limit > 0) payload.budgetLimit = limit;
            await db.collection('users').doc(currentUser.uid).set(payload, { merge: true });
            budgetModal.classList.remove('open');
            showToast("বাজেট সেট করা হয়েছে");
            loadDashboard();
        } catch (e) {
            console.error(e);
            showToast("বাজেট সেভ করতে সমস্যা হয়েছে", "error");
        }
    });

    // --- CHART, MODALS (Standard Logic) ---
    const renderChart = (dataMap) => {
        if (chartInstance) chartInstance.destroy();
        const labels = Object.keys(dataMap);
        const data = Object.values(dataMap);
        const getStyle = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
        const colors = [
            getStyle('--chart-1'), getStyle('--chart-2'), getStyle('--chart-3'),
            getStyle('--chart-4'), getStyle('--chart-5'), getStyle('--chart-6')
        ];
        chartInstance = new Chart(expensesChartCtx, {
            type: 'doughnut',
            data: { labels, datasets: [{ data, backgroundColor: colors }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { boxWidth: 10 } } } }
        });
    };

    const renderTopExpenses = (list) => {
        topExpenseList.innerHTML = '';
        list.forEach(item => {
            const li = document.createElement('li');
            const amtFormatted = (parseFloat(item.amount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            li.innerHTML = `<div class="list-item-left"><div class="icon-box icon-expense"><i class="fas fa-arrow-up"></i></div><div class="item-details"><h4>${escapeHtml(item.name)}</h4><p><i class="far fa-calendar-alt"></i> ${escapeHtml(item.date)}${item.category ? ` • ${escapeHtml(item.category)}` : ''}</p></div></div><div class="item-amount amount-expense">-৳${amtFormatted}</div>`;
            topExpenseList.appendChild(li);
        });
    };

    const setupModals = () => {
        tName.addEventListener('input', (e) => {
            if (typeof renderSuggestions === 'function') {
                renderSuggestions(e.target.value);
            }
        });

        window.populateTransferAccounts = async () => {
            if (!currentUser || !tTransferToAccount) return;
            try {
                const userDoc = await db.collection('users').doc(currentUser.uid).get();
                const accounts = (userDoc.exists && userDoc.data().accounts) ? userDoc.data().accounts : ['Cash', 'Bank', 'bKash'];
                tTransferToAccount.innerHTML = '<option value="" disabled selected>গন্তব্য একাউন্ট (To Account)</option>';
                accounts.forEach(acc => {
                    const opt = document.createElement('option');
                    opt.value = acc;
                    opt.textContent = acc;
                    tTransferToAccount.appendChild(opt);
                });
            } catch (e) {
                console.error("Error populating transfer accounts:", e);
            }
        };

        const handleTypeChange = (type) => {
            currentType = type;
            updateSuggestions(currentType);
            fieldCategory.classList.add('hidden');
            fieldDebt.classList.add('hidden');
            if (fieldTransfer) fieldTransfer.classList.add('hidden');

            if (currentType === 'expense') {
                fieldCategory.classList.remove('hidden');
            } else if (currentType === 'debt') {
                fieldDebt.classList.remove('hidden');
            } else if (currentType === 'transfer') {
                if (fieldTransfer) fieldTransfer.classList.remove('hidden');
                populateTransferAccounts();
            }
        };

        const resetDebtOptionalInputs = () => {
            if (tDebtPhone) tDebtPhone.value = '';
            if (tDebtWhatsapp) tDebtWhatsapp.value = '';
            if (tDebtEmail) tDebtEmail.value = '';
            if (tDebtDueDate) tDebtDueDate.value = '';
            if (tDebtSameAsPhone) tDebtSameAsPhone.checked = false;
            const syncToggle = document.getElementById('t-debt-sync-wallet');
            if (syncToggle) syncToggle.checked = false;
            if (debtOptionalContactInputs) debtOptionalContactInputs.classList.add('hidden');
        };

        window.openQuickAdd = (type) => {
            addModal.classList.add('open');
            tName.value = '';
            tAmount.value = '';
            tDate.value = getLocalDateString(new Date());
            resetDebtOptionalInputs();
            typeBtns.forEach(b => {
                const isMatch = b.getAttribute('data-type') === type;
                b.classList.toggle('active', isMatch);
            });
            handleTypeChange(type);
        };

        // Quick Amount Chips listener
        document.querySelectorAll('.amount-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.preventDefault();
                triggerHaptic('light');
                const addVal = parseFloat(chip.getAttribute('data-amount')) || 0;
                const evalCurr = evaluateSafeMathExpr(tAmount.value);
                const currVal = Number.isFinite(evalCurr) ? evalCurr : (parseFloat(tAmount.value) || 0);
                tAmount.value = safeMath.add(currVal, addVal);
                const prev = document.getElementById('t-amount-calc-preview');
                if (prev) prev.classList.add('hidden');
            });
        });

        fabBtn.addEventListener('click', () => {
            triggerHaptic('medium');
            addModal.classList.add('open');
            tName.value = '';
            tAmount.value = '';
            tDate.value = getLocalDateString(new Date());
            resetDebtOptionalInputs();
            updateSuggestions(currentType);
            handleTypeChange(currentType);
        });

        document.querySelectorAll('.close-btn').forEach(btn => btn.addEventListener('click', (e) => e.target.closest('.modal').classList.remove('open')));
        typeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                typeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                handleTypeChange(btn.getAttribute('data-type'));
            });
        });

        // SAVE TRANSACTION (Unified)
        saveTransactionBtn.addEventListener('click', async () => {
            const name = tName.value.trim();
            const evaluatedAmt = evaluateSafeMathExpr(tAmount.value);
            const amount = Number.isFinite(evaluatedAmt) ? evaluatedAmt : parseFloat(tAmount.value);
            const date = tDate.value;
            if (!Number.isFinite(amount) || amount <= 0 || !date) return showToast("সঠিক পরিমাণ (> ০) এবং তারিখ দিন", "error");
            if (currentType !== 'transfer' && !name) return showToast("বিবরণ / নাম দিন", "error");
            triggerHaptic('success');

            saveTransactionBtn.disabled = true; saveTransactionBtn.textContent = "সেভ হচ্ছে...";
            const userRef = db.collection('users').doc(currentUser.uid);
            try {
                if (currentType === 'recurring') {
                    await userRef.collection('recurring_templates').add({
                        name, amount, date, account: tAccount.value, category: tCategory.value || 'General',
                        active: true, nextDueDate: date, createdAt: new Date().toISOString()
                    });
                    showToast("রিকারিং খরচ সেট করা হয়েছে!", "success"); loadRecurringTemplates();
                } else if (currentType === 'debt') {
                    const syncWalletEl = document.getElementById('t-debt-sync-wallet');
                    const syncWallet = Boolean(syncWalletEl && syncWalletEl.checked);
                    const syncAccount = tAccount.value;
                    if (syncWallet && !syncAccount) {
                        return showToast("ওয়ালেট সিঙ্কের জন্য উপরে একটি একাউন্ট সিলেক্ট করুন", "error");
                    }

                    const ledgerRef = userRef.collection('ledgers');
                    const snap = await ledgerRef.where('personName', '==', name).get();
                    const debtVal = tDebtType.value === 'lend' ? amount : -amount;
                    const debtDir = tDebtType.value === 'lend' ? 'GIVEN' : 'GOT';
                    const phone = tDebtPhone ? tDebtPhone.value.trim() : '';
                    const whatsapp = tDebtWhatsapp ? tDebtWhatsapp.value.trim() : '';
                    const email = tDebtEmail ? tDebtEmail.value.trim() : '';
                    const dueDate = tDebtDueDate ? tDebtDueDate.value : '';

                    let finalNetBal = debtVal;
                    let targetPhone = phone;
                    let targetWa = whatsapp || phone;
                    let targetEmail = email;

                    if (!snap.empty) {
                        const doc = snap.docs[0];
                        const existingData = doc.data();
                        finalNetBal = safeMath.add(existingData.netBalance || 0, debtVal);
                        const updatePayload = { netBalance: finalNetBal, lastUpdated: date };
                        if (phone) updatePayload.phone = phone;
                        if (whatsapp) updatePayload.whatsapp = whatsapp;
                        if (email) updatePayload.email = email;
                        if (dueDate) updatePayload.dueDate = dueDate;

                        targetPhone = phone || existingData.phone || '';
                        targetWa = whatsapp || existingData.whatsapp || targetPhone;
                        targetEmail = email || existingData.email || '';

                        await doc.ref.update(updatePayload);
                        await doc.ref.collection('history').add({ amount: amount, type: debtDir, date: date, createdAt: new Date().toISOString() });
                    } else {
                        const createPayload = { personName: name, netBalance: debtVal, lastUpdated: date };
                        if (phone) createPayload.phone = phone;
                        if (whatsapp) createPayload.whatsapp = whatsapp;
                        if (email) createPayload.email = email;
                        if (dueDate) createPayload.dueDate = dueDate;

                        const newRef = await ledgerRef.add(createPayload);
                        await newRef.collection('history').add({ amount: amount, type: debtDir, date: date, createdAt: new Date().toISOString() });
                    }

                    if (syncWallet && syncAccount) {
                        const syncTxn = {
                            name: `${debtDir === 'GIVEN' ? 'ধার দিলাম' : 'ধার নিলাম'}: ${name}`,
                            amount: amount,
                            date: date,
                            account: syncAccount,
                            type: 'debt',
                            debtDirection: debtDir,
                            category: 'দেনা-পাওনা',
                            createdAt: new Date().toISOString()
                        };
                        await userRef.collection('expenses').add(syncTxn);
                        await applyTransactionToAccountBalances(syncTxn, false);
                        loadDashboard();
                        loadFirstPageTransactions();
                    }

                    showToast("দেনা-পাওনা আপডেট হয়েছে", "success");
                    loadDebts();
                    resetDebtOptionalInputs();
                    addModal.classList.remove('open');

                    // Trigger Post-Save Notification Action Sheet
                    openNotifyActionSheet({
                        personName: name,
                        amount: amount,
                        type: debtDir,
                        date: date,
                        netBalance: finalNetBal,
                        dueDate: dueDate,
                        phone: targetPhone,
                        whatsapp: targetWa,
                        email: targetEmail
                    });
                } else if (currentType === 'transfer') {
                    const toAccount = tTransferToAccount ? tTransferToAccount.value : '';
                    const fromAccount = tAccount.value;
                    if (!fromAccount || !toAccount) return showToast("উৎস এবং গন্তব্য একাউন্ট দুটিই দিন", "error");
                    if (fromAccount === toAccount) return showToast("উৎস ও গন্তব্য একই একাউন্ট হতে পারে না", "error");

                    const transferTxn = {
                        name: name || `স্থানান্তর: ${fromAccount} ➔ ${toAccount}`,
                        amount: amount,
                        date: date,
                        account: fromAccount,
                        toAccount: toAccount,
                        type: 'transfer',
                        category: 'স্থানান্তর',
                        createdAt: new Date().toISOString()
                    };
                    await userRef.collection('expenses').add(transferTxn);
                    await applyTransactionToAccountBalances(transferTxn, false);
                    showToast("টাকা স্থানান্তর সফল!", "success");
                    loadDashboard(); loadFirstPageTransactions();
                } else {
                    const newTxn = {
                        name, amount, date, account: tAccount.value, type: currentType,
                        category: currentType === 'expense' ? tCategory.value : null, createdAt: new Date().toISOString()
                    };
                    if (pendingReceiptData) {
                        newTxn.receiptData = pendingReceiptData;
                    }
                    await userRef.collection('expenses').add(newTxn);
                    clearPendingReceipt();
                    showToast("লেনদেন সফল!", "success");
                    await updateStats(amount, currentType);
                    await applyTransactionToAccountBalances(newTxn, false);
                    loadDashboard(); loadFirstPageTransactions();
                }
                addModal.classList.remove('open');
            } catch (e) { console.error(e); showToast("এরর হয়েছে", "error"); }
            finally { saveTransactionBtn.disabled = false; saveTransactionBtn.textContent = "সেভ করুন"; }
        });

        // Restore Edit/Delete/AddCat/AddAcc handlers...
        document.getElementById('add-cat-btn').addEventListener('click', async () => {
            const name = document.getElementById('new-cat-name').value.trim();
            if (!name) return;
            try {
                await db.collection('users').doc(currentUser.uid).set({ categories: firebase.firestore.FieldValue.arrayUnion(name) }, { merge: true });
                document.getElementById('new-cat-name').value = ''; showToast("ক্যাটাগরি যোগ হয়েছে"); loadUserSettings();
            } catch (e) { console.error(e); showToast("ক্যাটাগরি যোগ করতে সমস্যা হয়েছে", "error"); }
        });
        document.getElementById('add-acc-btn').addEventListener('click', async () => {
            const name = document.getElementById('new-acc-name').value.trim();
            if (!name) return;
            try {
                await db.collection('users').doc(currentUser.uid).set({ accounts: firebase.firestore.FieldValue.arrayUnion(name) }, { merge: true });
                document.getElementById('new-acc-name').value = ''; showToast("একাউন্ট যোগ হয়েছে"); loadUserSettings();
            } catch (e) { console.error(e); showToast("একাউন্ট যোগ করতে সমস্যা হয়েছে", "error"); }
        });
        document.getElementById('save-edit-btn').addEventListener('click', async () => {
            const saveEditBtn = document.getElementById('save-edit-btn');
            const id = document.getElementById('edit-id').value;
            const editName = document.getElementById('edit-name').value.trim();
            const editAmount = parseFloat(document.getElementById('edit-amount').value);
            const editDate = document.getElementById('edit-date').value;
            const editAccount = document.getElementById('edit-account').value;
            const editCategory = document.getElementById('edit-category').value;

            if (!editName || !Number.isFinite(editAmount) || editAmount <= 0 || !editDate) {
                return showToast("সঠিক নাম, পরিমাণ (> ০) এবং তারিখ দিন", "error");
            }

            if (saveEditBtn) saveEditBtn.disabled = true;
            try {
                const docRef = db.collection('users').doc(currentUser.uid).collection('expenses').doc(id);
                const docSnap = await docRef.get();
                if (docSnap.exists) {
                    const oldData = docSnap.data();
                    const newData = {
                        name: editName,
                        amount: editAmount,
                        date: editDate,
                        account: editAccount
                    };
                    if (oldData.type === 'expense') {
                        newData.category = editCategory;
                    }

                    await docRef.update(newData);

                    if (oldData.type === 'income' || oldData.type === 'expense') {
                        await updateStats(oldData.amount, oldData.type, true);
                        await updateStats(newData.amount, oldData.type, false);
                    }
                    await applyTransactionToAccountBalances(oldData, true);
                    await applyTransactionToAccountBalances({ ...oldData, ...newData }, false);

                    editModal.classList.remove('open'); showToast("আপডেট হয়েছে");
                    loadDashboard(); loadFirstPageTransactions();
                }
            } catch (e) {
                console.error(e);
                showToast("আপডেট করতে সমস্যা হয়েছে", "error");
            } finally {
                if (saveEditBtn) saveEditBtn.disabled = false;
            }
        });
        document.getElementById('delete-transaction-btn').addEventListener('click', async () => {
            const id = document.getElementById('edit-id').value;
            if (confirm("আপনি কি নিশ্চিত? এটি রিসাইকেল বিনে জমা থাকবে এবং ৩০ দিন পর্যন্ত রিস্টোর করা যাবে।")) {
                try {
                    const docRef = db.collection('users').doc(currentUser.uid).collection('expenses').doc(id);
                    const docSnap = await docRef.get();
                    if (docSnap.exists) {
                        const oldData = docSnap.data();
                        await docRef.delete();
                        await moveToTrash('expenses', id, oldData);
                        if (oldData.type === 'income' || oldData.type === 'expense') {
                            await updateStats(oldData.amount, oldData.type, true); // Delete stats
                        }
                        await applyTransactionToAccountBalances(oldData, true);

                        editModal.classList.remove('open');
                        showToast("মুছে ফেলা হয়েছে (রিসাইকেল বিনে জমা হয়েছে)");
                        loadDashboard();
                        loadFirstPageTransactions();
                        updateTrashBadge();
                    }
                } catch (e) {
                    console.error(e);
                    showToast("মুছতে সমস্যা হয়েছে", "error");
                }
            }
        });
    };

    const openEditModal = async (data) => {
        if (data.type === 'debt') return;
        document.getElementById('edit-id').value = data.id;
        document.getElementById('edit-name').value = data.name || '';
        document.getElementById('edit-amount').value = data.amount || '';
        document.getElementById('edit-date').value = data.date || '';
        const userDoc = await db.collection('users').doc(currentUser.uid).get();
        const userData = userDoc.exists ? userDoc.data() : {};
        const cats = userData.categories || ['খাবার', 'যাতায়াত', 'বাজার', 'বিল', 'অন্যান্য'];
        const accs = userData.accounts || ['নগদ', 'বিকাশ', 'ব্যাংক'];
        const catSel = document.getElementById('edit-category');
        const accSel = document.getElementById('edit-account');
        catSel.innerHTML = ''; accSel.innerHTML = '';
        cats.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c;
            opt.textContent = c;
            if (c === data.category) opt.selected = true;
            catSel.appendChild(opt);
        });
        accs.forEach(a => {
            const opt = document.createElement('option');
            opt.value = a;
            opt.textContent = a;
            if (a === data.account) opt.selected = true;
            accSel.appendChild(opt);
        });
        const editReceiptWrap = document.getElementById('edit-receipt-preview-wrap');
        const editReceiptImg = document.getElementById('edit-receipt-img');
        const editReceiptLink = document.getElementById('edit-receipt-link');
        if (editReceiptWrap && editReceiptImg && editReceiptLink) {
            if (data.receiptData && String(data.receiptData).startsWith('data:image/')) {
                editReceiptImg.src = data.receiptData;
                editReceiptLink.href = data.receiptData;
                editReceiptWrap.classList.remove('hidden');
            } else {
                editReceiptImg.src = '';
                editReceiptLink.removeAttribute('href');
                editReceiptWrap.classList.add('hidden');
            }
        }
        editModal.classList.add('open');
    };

    let allDebtsCache = [];
    let currentDebtFilter = 'all';

    const renderDebtListItems = () => {
        debtList.innerHTML = '';
        const searchEl = document.getElementById('debt-search-input');
        const q = searchEl ? searchEl.value.trim().toLowerCase() : '';

        const filtered = allDebtsCache.filter(item => {
            const amt = item.netBalance || 0;
            if (amt == 0) return false;
            if (currentDebtFilter === 'lend' && amt <= 0) return false;
            if (currentDebtFilter === 'borrow' && amt >= 0) return false;
            if (q) {
                const nameMatch = (item.personName || '').toLowerCase().includes(q);
                const phoneMatch = (item.phone || '').toLowerCase().includes(q) || (item.whatsapp || '').toLowerCase().includes(q);
                if (!nameMatch && !phoneMatch) return false;
            }
            return true;
        });

        if (filtered.length === 0) {
            debtList.innerHTML = '<li style="justify-content:center; color:var(--secondary-color); font-size:0.88rem; padding:24px; cursor:default;">কোন দেনা-পাওনার হিসাব পাওয়া যায়নি</li>';
            return;
        }

        filtered.forEach(d => {
            const amt = d.netBalance || 0;
            let dueBadge = '';
            if (d.dueDate) {
                const todayStr = getLocalDateString(new Date());
                const diffMs = new Date(d.dueDate) - new Date(todayStr);
                const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
                if (daysLeft < 0) {
                    dueBadge = `<span class="badge-overdue"><i class="fas fa-exclamation-circle"></i> মেয়াদ শেষ</span>`;
                } else if (daysLeft === 0) {
                    dueBadge = `<span class="badge-due-soon"><i class="fas fa-clock"></i> আজ ফেরত</span>`;
                } else if (daysLeft <= 3) {
                    dueBadge = `<span class="badge-due-soon"><i class="fas fa-clock"></i> ${daysLeft} দিন বাকি</span>`;
                } else {
                    dueBadge = `<span style="font-size:0.72rem; color:var(--secondary-color); white-space:nowrap;"><i class="fas fa-calendar-alt"></i> ${d.dueDate}</span>`;
                }
            }
            let cleanDate = d.lastUpdated || '';
            if (cleanDate.includes('T')) {
                cleanDate = cleanDate.split('T')[0];
            }
            const phoneIcon = (d.phone || d.whatsapp) ? '<i class="fas fa-mobile-alt" style="margin-right:4px; color:var(--primary-color);" title="কন্টাক্ট যুক্ত আছে"></i>' : '';

            const li = document.createElement('li');
            li.className = 'debt-contact-card';
            li.innerHTML = `
                <!-- Row 1: Person Name and Quick Actions -->
                <div class="debt-card-top-row">
                    <div class="debt-card-person-info">
                        <div class="icon-box icon-debt"><i class="fas fa-handshake"></i></div>
                        <div class="debt-card-name-wrap">
                            <h4 class="debt-card-name">${escapeHtml(d.personName || 'নামহীন')}</h4>
                            ${phoneIcon ? `<span class="debt-phone-indicator">${phoneIcon}</span>` : ''}
                        </div>
                    </div>
                    <div class="debt-card-actions">
                        <button type="button" class="btn-edit-debt icon-btn-round" data-id="${d.id}" title="এডিট"><i class="fas fa-edit"></i></button>
                        <button type="button" class="btn-delete-debt icon-btn-round danger" data-id="${d.id}" title="মুছে ফেলুন"><i class="fas fa-trash"></i></button>
                    </div>
                </div>

                <!-- Row 2: Date / Due Badge on Left, Amount on Right -->
                <div class="debt-card-bottom-row">
                    <div class="debt-card-meta">
                        <span class="debt-date-label"><i class="far fa-calendar-alt"></i> ${cleanDate}</span>
                        ${dueBadge}
                    </div>
                    <div class="debt-card-amount-box">
                        <span class="item-amount ${amt > 0 ? 'amount-income' : 'amount-expense'}">
                            ${amt > 0 ? 'পাবেন' : 'দিতে হবে'} ৳${Math.abs(amt).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>
            `;

            const delBtn = li.querySelector('.btn-delete-debt');
            if (delBtn) {
                delBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.deleteDebt(d.id, e);
                });
            }

            // Click to view details
            li.onclick = (e) => {
                if (e.target.closest('.btn-edit-debt')) {
                    e.stopPropagation();
                    window.openDebtDetails(d.id, d);
                    return;
                }
                if (e.target.closest('button')) return;
                window.openDebtDetails(d.id, d);
            };
            debtList.appendChild(li);
        });
    };

    // Debt Search & Filter Listeners
    const debtSearchInput = document.getElementById('debt-search-input');
    if (debtSearchInput) {
        debtSearchInput.addEventListener('input', () => renderDebtListItems());
    }
    document.querySelectorAll('.debt-filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.debt-filter-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentDebtFilter = pill.getAttribute('data-debt-filter') || 'all';
            renderDebtListItems();
        });
    });

    const loadDebts = async () => {
        debtList.innerHTML = '';
        const sn = await db.collection('users').doc(currentUser.uid).collection('ledgers').get();
        let owed = 0, iOwe = 0;
        const items = [];
        sn.forEach(doc => {
            const d = doc.data();
            d.id = doc.id;
            const amt = d.netBalance || 0;
            if (amt == 0) return;
            if (amt > 0) owed = safeMath.add(owed, amt);
            else iOwe = safeMath.add(iOwe, Math.abs(amt));
            items.push(d);
        });

        allDebtsCache = items;
        renderDebtListItems();

        // Update Debt View Summary (Unique IDs)
        const dvOwed = document.getElementById('debt-view-total-owed');
        const dvIOwe = document.getElementById('debt-view-total-i-owe');
        if (dvOwed) dvOwed.innerText = `৳${owed.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        if (dvIOwe) dvIOwe.innerText = `৳${iOwe.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

        // Also update Global Dashboard elements if they exist (sync)
        if (totalOwedEl) totalOwedEl.innerText = owed.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        if (totalIOweEl) totalIOweEl.innerText = iOwe.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    // New helper for editing debt (simple rename for now as structure is complex)
    window.editDebt = async (id, currentName, currentAmount) => {
        const newName = prompt("নাম পরিবর্তন করুন:", currentName);
        if (newName && newName !== currentName) {
            await db.collection('users').doc(currentUser.uid).collection('ledgers').doc(id).update({ personName: newName });
            showToast("নাম আপডেট হয়েছে");
            loadDebts();
        }
    };

    window.deleteDebt = async (id, evt) => {
        if (evt && evt.stopPropagation) evt.stopPropagation();
        else if (window.event && window.event.stopPropagation) window.event.stopPropagation();
        if (!confirm("আপনি কি নিশ্চিত? এটি রিসাইকেল বিনে জমা থাকবে এবং ৩০ দিন পর্যন্ত রিস্টোর করা যাবে।")) return;
        try {
            const ledgerRef = db.collection('users').doc(currentUser.uid).collection('ledgers').doc(id);
            const snap = await ledgerRef.get();
            if (snap.exists) {
                const histSnap = await ledgerRef.collection('history').get();
                const historyData = [];
                histSnap.forEach(h => historyData.push({ id: h.id, data: h.data() }));

                await moveToTrash('ledgers', id, { ...snap.data(), _subcollectionHistory: historyData });

                for (const h of historyData) {
                    await ledgerRef.collection('history').doc(h.id).delete();
                }
                await ledgerRef.delete();
                showToast("দেনা-পাওনার হিসাব রিসাইকেল বিনে সরানো হয়েছে");
                loadDebts();
                updateTrashBadge();
            }
        } catch (e) {
            console.error(e);
            showToast("মুছতে সমস্যা হয়েছে", "error");
        }
    };

    // --- NEW DEBT DETAILS LOGIC ---

    // --- NEW DEBT DETAILS LOGIC (Globalized) ---

    // Make global for robust access
    window.openDebtDetails = async (id, data = null) => {
        try {
            console.log("Opening details for:", id);
            const modal = document.getElementById('debt-details-modal');
            if (!modal) {
                alert("Error: Modal element not found!");
                return;
            }

            // 1. Open Modal Immediately
            modal.classList.add('open');
            console.log("Modal opened.");

            // If data is missing (e.g. called via string onclick), fetch it
            if (!data) {
                try {
                    const docSnap = await db.collection('users').doc(currentUser.uid).collection('ledgers').doc(id).get();
                    if (docSnap.exists) data = docSnap.data();
                } catch (err) {
                    console.error("Error fetching debt data", err);
                }
            }

            // Populate Info
            const nameEl = document.getElementById('debt-person-name');
            const hiddenId = document.getElementById('current-ledger-id');
            const newDateEl = document.getElementById('debt-new-date');
            const newAmountEl = document.getElementById('debt-new-amount');

            if (hiddenId) hiddenId.value = id;
            if (nameEl) nameEl.innerText = data ? data.personName : "Loading...";

            currentActiveDebtContact = { id: id, ...(data || {}) };
            renderDebtContactBadges(currentActiveDebtContact);

            // Update Balance UI
            const balance = (data && data.netBalance !== undefined) ? data.netBalance : 0;
            window.updateDebtUI(balance);

            // Reset Inputs
            if (newAmountEl) newAmountEl.value = '';
            if (newDateEl) {
                newDateEl.value = getLocalDateString(new Date());
            }

            // Load History
            window.loadDebtHistory(id);

            // --- FIX CLOSE LOGIC ---
            const closeBtn = modal.querySelector('.close-btn');
            if (closeBtn) {
                closeBtn.onclick = () => {
                    modal.classList.remove('open');
                };
            }

        } catch (e) {
            console.error(e);
            alert("System Error: " + e.message);
        }
    };

    window.updateDebtUI = (balance) => {
        const balanceEl = document.getElementById('debt-net-balance');
        const badgeEl = document.getElementById('debt-status-badge');
        if (!balanceEl || !badgeEl) return;

        balanceEl.innerText = `৳${Math.abs(balance).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        if (balance > 0) {
            balanceEl.style.color = 'var(--success-color)';
            badgeEl.innerText = 'পাওনা (You Get)';
            badgeEl.style.color = 'var(--success-color)';
            badgeEl.style.background = '#d4edda';
        } else if (balance < 0) {
            balanceEl.style.color = 'var(--danger-color)';
            badgeEl.innerText = 'দেনা (You Owe)';
            badgeEl.style.color = 'var(--danger-color)';
            badgeEl.style.background = '#f8d7da';
        } else {
            balanceEl.style.color = 'var(--secondary-color)';
            badgeEl.innerText = 'SETTLED';
            badgeEl.style.color = 'var(--secondary-color)';
            badgeEl.style.background = '#eee';
        }
    };

    window.loadDebtHistory = async (id) => {
        const list = document.getElementById('debt-history-list');
        if (!list) return;
        list.innerHTML = '<li class="skeleton" style="height:50px;"></li>';

        try {
            const snap = await db.collection('users').doc(currentUser.uid)
                .collection('ledgers').doc(id).collection('history')
                .orderBy('date', 'desc').limit(50).get();

            list.innerHTML = '';
            if (snap.empty) {
                list.innerHTML = '<p style="text-align:center; color:gray; font-size:0.8rem; margin-top:20px;">কোন লেনদেনের ইতিহাস নেই</p>';
                return;
            }

            snap.forEach(doc => {
                const d = doc.data();
                const li = document.createElement('li');
                li.className = 'debt-history-record';

                // Color logic based on type
                let typeClass = 'initial';
                let typeText = d.type;
                let sign = '';

                if (d.type === 'GIVEN') {
                    typeClass = 'given';
                    typeText = 'টাকা দিলাম (+পাওনা)';
                    sign = '+';
                } else if (d.type === 'GOT') {
                    typeClass = 'got';
                    typeText = 'টাকা পেলাম (-পাওনা)';
                    sign = '-';
                } else if (d.type === 'INITIAL') {
                    typeClass = 'initial';
                    typeText = 'হিসাব শুরু';
                    sign = '';
                } else if (d.type === 'ADJUSTMENT') {
                    typeClass = 'initial';
                    typeText = 'হিসাব সমন্বয় (Reconcile)';
                    sign = (parseFloat(d.amount) || 0) >= 0 ? '+' : '';
                }

                let cleanDate = d.date || '';
                if (cleanDate.includes('T')) {
                    cleanDate = cleanDate.split('T')[0];
                }

                li.innerHTML = `
                    <div class="debt-history-info">
                        <div class="debt-history-badge ${typeClass}">
                            <i class="fas ${d.type === 'GIVEN' ? 'fa-arrow-up' : (d.type === 'GOT' ? 'fa-arrow-down' : 'fa-balance-scale')}"></i>
                        </div>
                        <div>
                            <span class="debt-history-type-title">${typeText}</span>
                            <div class="debt-history-date"><i class="far fa-calendar-alt"></i> ${cleanDate}</div>
                        </div>
                    </div>
                    <div class="debt-history-amount ${typeClass}">
                        ${sign}৳${(parseFloat(d.amount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                `;
                list.appendChild(li);
            });
        } catch (e) {
            console.error(e);
            list.innerHTML = '<p style="color:red; text-align:center;">ইতিহাস লোড হয়নি</p>';
        }
    };

    // Button Listeners for Debt Details
    const btnGive = document.getElementById('btn-give-money');
    const btnGet = document.getElementById('btn-get-money');
    const debtDetailSyncWallet = document.getElementById('debt-detail-sync-wallet');
    const debtDetailSyncAccount = document.getElementById('debt-detail-sync-account');
    if (debtDetailSyncWallet && debtDetailSyncAccount) {
        debtDetailSyncWallet.addEventListener('change', () => {
            debtDetailSyncAccount.classList.toggle('hidden', !debtDetailSyncWallet.checked);
        });
    }
    if (btnGive) btnGive.addEventListener('click', () => window.handleDebtTransaction('GIVEN'));
    if (btnGet) btnGet.addEventListener('click', () => window.handleDebtTransaction('GOT'));

    // 1-Click Full Settle Debt
    const btnSettleDebt = document.getElementById('btn-settle-debt');
    if (btnSettleDebt) {
        btnSettleDebt.addEventListener('click', () => {
            if (!currentActiveDebtContact) return;
            const bal = parseFloat(currentActiveDebtContact.netBalance) || 0;
            if (bal === 0) return showToast('এই হিসাব ইতিমধ্যেই পরিশোধিত (Settled)!', 'info');
            const absBal = Math.abs(bal);
            const settleType = bal > 0 ? 'GOT' : 'GIVEN';
            const actionLabel = bal > 0 ? `৳${absBal.toLocaleString('en-IN')} টাকা পেয়েছেন` : `৳${absBal.toLocaleString('en-IN')} টাকা দিয়েছেন`;
            if (!confirm(`${currentActiveDebtContact.personName} এর সাথে হিসাব ০ (Settled) করতে চান?\n(${actionLabel} হিসেবে রেকর্ড হবে)`)) return;
            document.getElementById('debt-new-amount').value = absBal;
            if (!document.getElementById('debt-new-date').value) {
                document.getElementById('debt-new-date').value = getLocalDateString(new Date());
            }
            window.handleDebtTransaction(settleType);
        });
    }

    // Manual Debt Balance Reconciliation
    const btnReconcileDebt = document.getElementById('btn-reconcile-debt');
    if (btnReconcileDebt) {
        btnReconcileDebt.addEventListener('click', async () => {
            if (!currentUser || !currentActiveDebtContact) return;
            const currentBal = parseFloat(currentActiveDebtContact.netBalance) || 0;
            const input = prompt(
                `${currentActiveDebtContact.personName} এর বর্তমান সঠিক নিট ব্যালেন্স লিখুন:\n• আপনি পাবেন (পাওনা) হলে পজিটিভ লিখুন (যেমন: 1500)\n• আপনি দিবেন (দেনা) হলে মাইনাস দিন (যেমন: -500)\n• পরিশোধিত হলে 0 লিখুন`,
                String(currentBal)
            );
            if (input === null) return;
            const targetBal = parseFloat(input.trim());
            if (!Number.isFinite(targetBal)) return showToast('সঠিক সংখ্যা দিন', 'error');
            const diff = safeMath.sub(targetBal, currentBal);
            if (diff === 0) return showToast('ব্যালেন্স একই আছে', 'info');

            try {
                const id = currentActiveDebtContact.id;
                const todayStr = getLocalDateString(new Date());
                const ledgerRef = db.collection('users').doc(currentUser.uid).collection('ledgers').doc(id);
                await ledgerRef.update({ netBalance: targetBal, lastUpdated: todayStr });
                await ledgerRef.collection('history').add({
                    amount: diff,
                    type: 'ADJUSTMENT',
                    date: todayStr,
                    note: `ম্যানুয়াল ব্যালেন্স সমন্বয় (৳${currentBal} ➔ ৳${targetBal})`,
                    createdAt: new Date().toISOString()
                });
                currentActiveDebtContact.netBalance = targetBal;
                window.updateDebtUI(targetBal);
                window.loadDebtHistory(id);
                loadDebts();
                loadDashboard();
                showToast('দেনা-পাওনা ব্যালেন্স সফলভাবে মেলানো হয়েছে!', 'success');
            } catch (e) {
                console.error(e);
                showToast('সমন্বয় করতে সমস্যা হয়েছে', 'error');
            }
        });
    }

    window.handleDebtTransaction = async (type) => {
        const id = document.getElementById('current-ledger-id').value;
        const amount = parseFloat(document.getElementById('debt-new-amount').value);
        const date = document.getElementById('debt-new-date').value;
        const syncWallet = Boolean(debtDetailSyncWallet && debtDetailSyncWallet.checked);
        const syncAccount = debtDetailSyncAccount ? debtDetailSyncAccount.value : '';

        if (!id || !Number.isFinite(amount) || amount <= 0 || !date) return showToast("সঠিক পরিমাণ (> ০) এবং তারিখ দিন", "error");
        if (syncWallet && !syncAccount) return showToast("ওয়ালেট সিঙ্কের জন্য একাউন্ট সিলেক্ট করুন", "error");

        const btn = type === 'GIVEN' ? document.getElementById('btn-give-money') : document.getElementById('btn-get-money');
        if (btn) {
            btn.innerText = "Processing...";
            btn.disabled = true;
        }

        try {
            const ledgerRef = db.collection('users').doc(currentUser.uid).collection('ledgers').doc(id);

            await db.runTransaction(async (t) => {
                const doc = await t.get(ledgerRef);
                if (!doc.exists) throw new Error("এই কাস্টমারের খাতা পাওয়া যায়নি");
                const currentBal = doc.data().netBalance || 0;
                let change = 0;

                // Logic:
                // GIVEN: I gave money -> Powna increases (+) OR Dena decreases (+)
                // GOT: I got money -> Powna decreases (-) OR Dena increases (-)
                if (type === 'GIVEN') change = amount;
                else change = -amount;

                const newBal = safeMath.add(currentBal, change);

                t.update(ledgerRef, { netBalance: newBal, lastUpdated: date });

                const historyRef = ledgerRef.collection('history').doc();
                t.set(historyRef, {
                    amount: amount,
                    type: type,
                    date: date,
                    createdAt: new Date().toISOString()
                });
            });

            showToast("লেনদেন আপডেট হয়েছে", "success");

            // Refresh UI
            const updatedDoc = await ledgerRef.get();
            if (!updatedDoc.exists) return;
            const updatedData = updatedDoc.data();

            if (syncWallet && syncAccount) {
                const syncTxn = {
                    name: `${type === 'GIVEN' ? 'টাকা দিলাম' : 'টাকা পেলাম'}: ${updatedData.personName || 'গ্রাহক'}`,
                    amount: amount,
                    date: date,
                    account: syncAccount,
                    type: 'debt',
                    debtDirection: type,
                    category: 'দেনা-পাওনা',
                    createdAt: new Date().toISOString()
                };
                await db.collection('users').doc(currentUser.uid).collection('expenses').add(syncTxn);
                await applyTransactionToAccountBalances(syncTxn, false);
                loadDashboard();
                loadFirstPageTransactions();
            }

            currentActiveDebtContact = { id: id, ...updatedData };
            renderDebtContactBadges(currentActiveDebtContact);
            window.updateDebtUI(updatedData.netBalance);
            window.loadDebtHistory(id);
            loadDebts(); // Refresh background list

            document.getElementById('debt-new-amount').value = '';

            // Trigger Post-Save Notification Action Sheet
            openNotifyActionSheet({
                personName: updatedData.personName,
                amount: amount,
                type: type,
                date: date,
                netBalance: updatedData.netBalance,
                dueDate: updatedData.dueDate || '',
                phone: updatedData.phone || '',
                whatsapp: updatedData.whatsapp || updatedData.phone || '',
                email: updatedData.email || ''
            });

        } catch (e) {
            console.error(e);
            showToast("এরর: " + e.message, "error");
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerText = type === 'GIVEN' ? 'টাকা দিলাম (+)' : 'টাকা পেলাম (-)';
            }
        }
    };

    // Name Edit Helper
    document.getElementById('edit-debt-name-btn').addEventListener('click', async () => {
        const id = document.getElementById('current-ledger-id').value;
        const currentName = document.getElementById('debt-person-name').innerText;
        const newName = prompt("নতুন নাম:", currentName);
        if (newName && newName !== currentName) {
            await db.collection('users').doc(currentUser.uid).collection('ledgers').doc(id).update({ personName: newName });
            document.getElementById('debt-person-name').innerText = newName;
            loadDebts();
        }
    });

    const loadUserSettings = async () => {
        const doc = await db.collection('users').doc(currentUser.uid).get();
        // Defaults if data missing
        const defaultCats = ['খাবার', 'যাতায়াত', 'বিল', 'বাজার', 'এন্টারটেইনমেন্ট', 'চিকিৎসা', 'শিক্ষা', 'অন্যান্য'];
        const defaultAccs = ['নগদ', 'বিকাশ', 'রকেট', 'ব্যাংক', 'কার্ড'];

        let categories = defaultCats;
        let accounts = defaultAccs;
        let userName = '';
        let userEmail = currentUser.email;

        if (doc.exists) {
            const data = doc.data();
            categories = (data.categories && data.categories.length > 0) ? data.categories : defaultCats;
            accounts = (data.accounts && data.accounts.length > 0) ? data.accounts : defaultAccs;
            userName = data.name || '';
            window.userPaymentNumber = data.paymentNumber || '';
            window.customSmsApiUrl = data.smsApiUrl || '';
        }

        window.userDisplayName = userName || (currentUser ? currentUser.displayName : '') || 'AmarHishab';

        // Update Settings Modal Inputs
        document.getElementById('settings-name').value = userName;
        document.getElementById('settings-email').value = userEmail;
        const payInput = document.getElementById('settings-payment-number');
        if (payInput) payInput.value = window.userPaymentNumber || '';
        const smsInput = document.getElementById('settings-sms-api-url');
        if (smsInput) smsInput.value = window.customSmsApiUrl || '';

        // Update Welcome Message
        const welcomeNameEl = document.getElementById('welcome-user-name');
        if (welcomeNameEl) {
            // Use full name, fallback to displayName or 'User'
            const displayName = userName || currentUser.displayName || 'User';
            welcomeNameEl.innerText = displayName;
        }

        if (doc.exists && doc.data().openingBalances) {
            openingBalancesMap = { ...doc.data().openingBalances };
        }
        userAccountsList = accounts;
        renderWalletCards(userAccountsList, accountBalancesMap);

        const debtSyncAccSelect = document.getElementById('debt-detail-sync-account');
        if (debtSyncAccSelect) {
            debtSyncAccSelect.innerHTML = '<option value="" disabled selected>একাউন্ট বাছুন</option>';
            accounts.forEach(a => {
                const opt = document.createElement('option');
                opt.value = a;
                opt.textContent = a;
                debtSyncAccSelect.appendChild(opt);
            });
        }

        const accSelect = document.getElementById('t-account');
        const catSelect = document.getElementById('t-category');

        accSelect.innerHTML = '<option value="" disabled selected>একাউন্ট</option>';
        accounts.forEach(a => {
            const opt = document.createElement('option');
            opt.value = a;
            opt.textContent = a;
            accSelect.appendChild(opt);
        });

        catSelect.innerHTML = '<option value="" disabled selected>ক্যাটাগরি</option>';
        categories.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c;
            opt.textContent = c;
            catSelect.appendChild(opt);
        });

        // Populate Filter Account in History
        filterAccount.innerHTML = '<option value="">সকল একাউন্ট</option>';
        accounts.forEach(a => {
            const opt = document.createElement('option');
            opt.value = a;
            opt.textContent = a;
            filterAccount.appendChild(opt);
        });

        const catList = document.getElementById('category-list');
        const accList = document.getElementById('account-list');

        catList.innerHTML = '';
        categories.forEach(c => {
            const li = document.createElement('li');
            const label = document.createTextNode(`${c} `);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.style.cssText = 'color:red;border:none;background:none;cursor:pointer;';
            btn.innerHTML = '<i class="fas fa-trash"></i>';
            btn.addEventListener('click', () => window.removeCategory(c));
            li.appendChild(label);
            li.appendChild(btn);
            catList.appendChild(li);
        });

        accList.innerHTML = '';
        accounts.forEach(a => {
            const li = document.createElement('li');
            const label = document.createTextNode(`${a} `);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.style.cssText = 'color:red;border:none;background:none;cursor:pointer;';
            btn.innerHTML = '<i class="fas fa-trash"></i>';
            btn.addEventListener('click', () => window.removeAccount(a));
            li.appendChild(label);
            li.appendChild(btn);
            accList.appendChild(li);
        });
    };

    // Settings Updates
    // Settings Updates - Safe Listeners
    const safeListener = (id, handler) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', handler);
    };

    safeListener('update-name-btn', async () => {
        const name = document.getElementById('settings-name').value.trim();
        if (!name) return;
        try {
            await db.collection('users').doc(currentUser.uid).set({ name: name }, { merge: true });
            await currentUser.updateProfile({ displayName: name });
            window.userDisplayName = name;
            const welcomeNameEl = document.getElementById('welcome-user-name');
            if (welcomeNameEl) welcomeNameEl.innerText = name;
            showToast("নাম আপডেট হয়েছে");
        } catch (e) { console.error(e); showToast("নাম আপডেট করতে সমস্যা হয়েছে", "error"); }
    });

    safeListener('update-email-btn', async () => {
        const email = document.getElementById('settings-email').value;
        if (!email) return;
        try {
            await currentUser.updateEmail(email);
            showToast("ইমেইল আপডেট হয়েছে! আবার লগইন করুন।");
            auth.signOut();
        } catch (e) { showToast("এরর: " + e.message, 'error'); }
    });

    safeListener('update-pass-btn', async () => {
        const pass = document.getElementById('settings-password').value;
        if (!pass || pass.length < 6) return showToast("পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে", 'error');
        try {
            await currentUser.updatePassword(pass);
            showToast("পাসওয়ার্ড পরিবর্তন হয়েছে!");
            document.getElementById('settings-password').value = '';
        } catch (e) {
            if (e.code === 'auth/requires-recent-login') showToast("নিরাপত্তার স্বার্থে আবার লগইন করে চেষ্টা করুন।", 'error');
            else showToast("এরর: " + e.message, 'error');
        }
    });

    safeListener('update-payment-number-btn', async () => {
        const num = document.getElementById('settings-payment-number').value.trim();
        try {
            await db.collection('users').doc(currentUser.uid).set({ paymentNumber: num }, { merge: true });
            window.userPaymentNumber = num;
            showToast("পেমেন্ট নম্বর সেভ হয়েছে!");
        } catch (e) {
            console.error(e);
            showToast("এরর: " + e.message, "error");
        }
    });

    safeListener('update-sms-api-btn', async () => {
        const url = document.getElementById('settings-sms-api-url').value.trim();
        try {
            await db.collection('users').doc(currentUser.uid).set({ smsApiUrl: url }, { merge: true });
            window.customSmsApiUrl = url;
            showToast("SMS API URL সেভ হয়েছে!");
        } catch (e) {
            console.error(e);
            showToast("এরর: " + e.message, "error");
        }
    });

    window.removeCategory = async (name) => { if (!confirm('মুছে ফেলতে চান?')) return; await db.collection('users').doc(currentUser.uid).update({ categories: firebase.firestore.FieldValue.arrayRemove(name) }); loadUserSettings(); };
    window.removeAccount = async (name) => { if (!confirm('মুছে ফেলতে চান?')) return; await db.collection('users').doc(currentUser.uid).update({ accounts: firebase.firestore.FieldValue.arrayRemove(name) }); loadUserSettings(); };
    window.showToast = (msg, type = 'success') => {
        if (typeof Toastify === 'undefined') { alert(msg); return; }
        Toastify({ text: msg, duration: 3000, gravity: "bottom", position: "center", style: { background: type === 'error' ? "#dc3545" : "#28a745", borderRadius: "8px" } }).showToast();
    };
    function debounce(func, timeout = 300) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => { func.apply(this, args); }, timeout); }; }

    // ==========================================
    // 30-DAY TRASH / RECYCLE BIN SYSTEM (Firestore + LocalStorage Dual-Sync)
    // ==========================================
    const getLocalTrashKey = () => currentUser ? `amarhishab_trash_${currentUser.uid}` : 'amarhishab_trash_guest';

    const getLocalTrashList = () => {
        try {
            const raw = localStorage.getItem(getLocalTrashKey());
            return raw ? JSON.parse(raw) : [];
        } catch (_) {
            return [];
        }
    };

    const saveLocalTrashList = (list) => {
        try {
            localStorage.setItem(getLocalTrashKey(), JSON.stringify(list));
        } catch (e) {
            console.warn("Local trash save warning:", e);
        }
    };

    const moveToTrash = async (sourceCollection, originalId, data) => {
        if (!currentUser) return;
        const now = new Date();
        const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days retention
        const cleanedData = JSON.parse(JSON.stringify(data || {}));
        const trashId = originalId ? `${sourceCollection}_${originalId}` : `trash_${now.getTime()}`;

        const trashPayload = {
            id: trashId,
            sourceCollection: sourceCollection,
            originalId: originalId || trashId,
            data: cleanedData,
            deletedAt: now.toISOString(),
            expiresAt: expiresAt.toISOString()
        };

        // 1. Always save immediately to LocalStorage backup so it never gets lost
        const localList = getLocalTrashList().filter(item => item.id !== trashId && item.originalId !== originalId);
        localList.unshift(trashPayload);
        saveLocalTrashList(localList);

        // 2. Save to Firestore 'trash' collection
        try {
            const trashRef = db.collection('users').doc(currentUser.uid).collection('trash').doc(trashId);
            await trashRef.set(trashPayload);
            console.log("Moved to trash:", trashId);
        } catch (e) {
            console.warn("Firestore trash write warning (kept in local backup):", e);
        }
    };

    const setTrashBadgeUI = (count) => {
        if (!trashBadgeCount) return;
        trashBadgeCount.innerText = count;
        if (count > 0) {
            trashBadgeCount.classList.remove('hidden');
            trashBadgeCount.style.display = 'inline-block';
        } else {
            trashBadgeCount.classList.add('hidden');
            trashBadgeCount.style.display = 'none';
        }
    };

    const updateTrashBadge = async () => {
        if (!currentUser || !trashBadgeCount) return;
        const now = new Date().toISOString();
        const mergedMap = new Map();

        // Include valid local backup items
        getLocalTrashList().forEach(item => {
            if (!item.expiresAt || item.expiresAt >= now) {
                mergedMap.set(item.id || item.originalId, item);
            }
        });

        try {
            const snap = await db.collection('users').doc(currentUser.uid).collection('trash').get();
            snap.forEach(doc => {
                const d = doc.data();
                d.id = doc.id;
                if (!d.expiresAt || d.expiresAt >= now) {
                    mergedMap.set(doc.id, d);
                }
            });
        } catch (e) {
            console.warn("Trash badge Firestore read warning (using local backup):", e);
        }

        setTrashBadgeUI(mergedMap.size);
    };

    const loadTrash = async () => {
        if (!currentUser) return;
        if (trashItemsList) {
            trashItemsList.innerHTML = '<li style="text-align:center; padding:24px; color:var(--secondary-color);"><i class="fas fa-spinner fa-spin"></i> লোড হচ্ছে...</li>';
        }

        const now = new Date().toISOString();
        const mergedMap = new Map();

        // 1. Load from local backup first
        const validLocal = [];
        getLocalTrashList().forEach(item => {
            if (!item.expiresAt || item.expiresAt >= now) {
                const key = item.id || `${item.sourceCollection}_${item.originalId}`;
                item.id = key;
                mergedMap.set(key, item);
                validLocal.push(item);
            }
        });

        // 2. Load from Firestore and merge
        try {
            const snap = await db.collection('users').doc(currentUser.uid).collection('trash').get();
            const expiredDocRefs = [];

            snap.forEach(doc => {
                const d = doc.data();
                d.id = doc.id;
                if (d.expiresAt && d.expiresAt < now) {
                    expiredDocRefs.push(doc.ref);
                } else {
                    // Deduplicate by doc.id or originalId
                    const dupKey = `${d.sourceCollection}_${d.originalId}`;
                    if (mergedMap.has(dupKey) && dupKey !== doc.id) {
                        mergedMap.delete(dupKey);
                    }
                    mergedMap.set(doc.id, d);
                }
            });

            if (expiredDocRefs.length > 0) {
                for (let i = 0; i < expiredDocRefs.length; i += 450) {
                    const batch = db.batch();
                    expiredDocRefs.slice(i, i + 450).forEach(ref => batch.delete(ref));
                    batch.commit().catch(e => console.warn("Auto purge warning:", e));
                }
            }
        } catch (e) {
            console.warn("Load trash Firestore warning (falling back to local):", e);
        }

        const items = Array.from(mergedMap.values()).sort((a, b) => {
            return new Date(b.deletedAt || 0) - new Date(a.deletedAt || 0);
        });

        saveLocalTrashList(items);
        trashItems = items;
        renderTrashItems();
        setTrashBadgeUI(items.length);
    };

    const renderTrashItems = () => {
        if (!trashItemsList || !emptyTrashState) return;
        trashItemsList.innerHTML = '';

        let filtered = trashItems;
        if (currentTrashFilter === 'expense') {
            filtered = trashItems.filter(item => item.sourceCollection === 'expenses');
        } else if (currentTrashFilter === 'debt') {
            filtered = trashItems.filter(item => item.sourceCollection === 'ledgers');
        } else if (currentTrashFilter === 'recurring') {
            filtered = trashItems.filter(item => item.sourceCollection === 'recurring_templates');
        }

        const summaryEl = document.getElementById('trash-summary-text');
        if (summaryEl) {
            const countBn = filtered.length.toLocaleString('bn-BD');
            summaryEl.innerText = `মোট ${countBn}টি রেকর্ড`;
        }
        if (emptyTrashBtn) {
            emptyTrashBtn.disabled = (!trashItems || trashItems.length === 0);
        }

        if (filtered.length === 0) {
            emptyTrashState.style.display = 'block';
            trashItemsList.style.display = 'none';
            return;
        }

        emptyTrashState.style.display = 'none';
        trashItemsList.style.display = 'block';

        filtered.forEach(item => {
            const d = item.data || {};
            const li = document.createElement('li');
            li.className = 'trash-item-card';

            let typeLabel = 'খরচ';
            let typeBadgeClass = 'badge-expense';
            let title = d.name || 'লেনদেন';
            let amountStr = `৳${(parseFloat(d.amount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

            if (item.sourceCollection === 'ledgers') {
                typeLabel = 'দেনা-পাওনা';
                typeBadgeClass = 'badge-debt';
                title = d.personName || 'দেনা-পাওনা';
                const bal = parseFloat(d.netBalance) || 0;
                amountStr = `${bal > 0 ? 'পাবেন' : 'দিতে হবে'} ৳${Math.abs(bal).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            } else if (item.sourceCollection === 'recurring_templates') {
                typeLabel = 'রিকারিং';
                typeBadgeClass = 'badge-recurring';
                title = d.name || 'রিকারিং খরচ';
            } else if (item.sourceCollection === 'savings') {
                typeLabel = 'সেভিংস গোল';
                typeBadgeClass = 'badge-income';
                title = d.name || 'সেভিংস গোল';
                amountStr = `🎯 ৳${(parseFloat(d.target) || 0).toLocaleString('en-IN')}`;
            } else if (d.type === 'income') {
                typeLabel = 'আয়';
                typeBadgeClass = 'badge-income';
            } else if (d.type === 'transfer') {
                typeLabel = 'স্থানান্তর';
                typeBadgeClass = 'badge-transfer';
                title = d.name || `স্থানান্তর: ${d.account} ➔ ${d.toAccount}`;
            }

            // Days left calculation
            const expiresAtDate = item.expiresAt ? new Date(item.expiresAt) : new Date(Date.now() + 30 * 86400000);
            const msLeft = expiresAtDate.getTime() - Date.now();
            const daysLeft = Math.max(1, Math.ceil(msLeft / (1000 * 60 * 60 * 24)));

            const deletedDateStr = item.deletedAt ? new Date(item.deletedAt).toLocaleDateString('bn-BD', {
                year: 'numeric', month: 'short', day: 'numeric'
            }) : '';

            li.innerHTML = `
                <div class="trash-item-top">
                    <div class="trash-item-info">
                        <span class="trash-type-badge ${typeBadgeClass}">${typeLabel}</span>
                        <h4>${escapeHtml(title)}</h4>
                        <div class="trash-item-meta">
                            <span>মুছে ফেলা হয়েছে: ${deletedDateStr}</span>
                            <span class="days-left-badge"><i class="fas fa-clock"></i> ${daysLeft} দিন বাকি</span>
                        </div>
                    </div>
                    <div class="trash-item-amount">${amountStr}</div>
                </div>
                <div class="trash-item-actions">
                    <button type="button" class="btn-restore-trash" data-id="${item.id}">
                        <i class="fas fa-undo-alt"></i> রিস্টোর
                    </button>
                    <button type="button" class="btn-perm-delete-trash" data-id="${item.id}">
                        <i class="fas fa-trash-alt"></i> স্থায়ীভাবে মুছুন
                    </button>
                </div>
            `;

            const restoreBtn = li.querySelector('.btn-restore-trash');
            if (restoreBtn) {
                restoreBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.restoreTrashItem(item.id, restoreBtn);
                });
            }
            const permDelBtn = li.querySelector('.btn-perm-delete-trash');
            if (permDelBtn) {
                permDelBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.permanentDeleteTrash(item.id);
                });
            }

            trashItemsList.appendChild(li);
        });
    };

    window.restoreTrashItem = async (trashDocId, triggerBtn = null) => {
        if (!currentUser) return;
        if (triggerBtn) {
            if (triggerBtn.disabled) return;
            triggerBtn.disabled = true;
        }
        try {
            let trashData = trashItems.find(item => item.id === trashDocId);
            const trashRef = db.collection('users').doc(currentUser.uid).collection('trash').doc(trashDocId);

            if (!trashData) {
                try {
                    const trashSnap = await trashRef.get();
                    if (trashSnap.exists) trashData = trashSnap.data();
                } catch (_) { /* fallback to local */ }
            }

            if (!trashData) {
                showToast("রেকর্ডটি পাওয়া যায়নি", "error");
                loadTrash();
                return;
            }

            const { sourceCollection, originalId } = trashData;
            const data = JSON.parse(JSON.stringify(trashData.data || {}));
            delete data.id;
            const userRef = db.collection('users').doc(currentUser.uid);

            if (sourceCollection === 'expenses') {
                if (data.amount !== undefined) data.amount = parseFloat(data.amount) || 0;
                const targetRef = originalId ? userRef.collection('expenses').doc(originalId) : userRef.collection('expenses').doc();
                await targetRef.set(data);
                if (data.type === 'income' || data.type === 'expense') {
                    await updateStats(data.amount, data.type, false);
                }
                await applyTransactionToAccountBalances(data, false);
                loadDashboard();
                loadFirstPageTransactions();
            } else if (sourceCollection === 'recurring_templates') {
                if (data.amount !== undefined) data.amount = parseFloat(data.amount) || 0;
                const targetRef = originalId ? userRef.collection('recurring_templates').doc(originalId) : userRef.collection('recurring_templates').doc();
                await targetRef.set(data);
                loadRecurringTemplates();
            } else if (sourceCollection === 'savings') {
                if (data.target !== undefined) data.target = parseFloat(data.target) || 0;
                const targetRef = originalId ? userRef.collection('savings').doc(originalId) : userRef.collection('savings').doc();
                await targetRef.set(data);
                loadSavingsGoals();
                loadHomeSavings();
            } else if (sourceCollection === 'ledgers') {
                const targetRef = originalId ? userRef.collection('ledgers').doc(originalId) : userRef.collection('ledgers').doc();
                const historyData = data._subcollectionHistory || [];
                delete data._subcollectionHistory;
                if (data.netBalance !== undefined) data.netBalance = parseFloat(data.netBalance) || 0;

                await targetRef.set(data);

                for (const h of historyData) {
                    if (h.id && h.data) {
                        const hClean = { ...h.data };
                        if (hClean.amount !== undefined) hClean.amount = parseFloat(hClean.amount) || 0;
                        await targetRef.collection('history').doc(h.id).set(hClean);
                    }
                }
                loadDebts();
                loadDashboard();
            }

            // Remove from local backup & Firestore trash
            const updatedLocal = getLocalTrashList().filter(item => item.id !== trashDocId && item.originalId !== originalId);
            saveLocalTrashList(updatedLocal);
            try { await trashRef.delete(); } catch (_) {}
            if (originalId && trashDocId !== `${sourceCollection}_${originalId}`) {
                try { await userRef.collection('trash').doc(`${sourceCollection}_${originalId}`).delete(); } catch (_) {}
            }

            showToast("সফলভাবে রিস্টোর করা হয়েছে!", "success");
            loadTrash();
        } catch (e) {
            console.error("Restore error:", e);
            showToast("রিস্টোর করতে সমস্যা হয়েছে: " + e.message, "error");
            if (triggerBtn) triggerBtn.disabled = false;
        }
    };

    window.permanentDeleteTrash = async (trashDocId) => {
        if (!confirm("স্থায়ীভাবে মুছে ফেলতে চান? এটি আর কখনোই পুনরুদ্ধার করা যাবে না।")) return;
        try {
            const targetItem = trashItems.find(i => i.id === trashDocId);
            const updatedLocal = getLocalTrashList().filter(item => item.id !== trashDocId && (!targetItem || item.originalId !== targetItem.originalId));
            saveLocalTrashList(updatedLocal);
            try {
                await db.collection('users').doc(currentUser.uid).collection('trash').doc(trashDocId).delete();
            } catch (_) {}
            showToast("স্থায়ীভাবে মুছে ফেলা হয়েছে");
            loadTrash();
        } catch (e) {
            console.error("Permanent delete error:", e);
            showToast("এরর: " + e.message, "error");
        }
    };

    window.emptyTrash = async () => {
        if (!trashItems || trashItems.length === 0) {
            showToast("রিসাইকেল বিন ইতিমধ্যেই খালি!", "info");
            return;
        }
        if (!confirm("রিসাইকেল বিনের সব আইটেম স্থায়ীভাবে মুছে ফেলতে চান? এটি আর ফিরিয়ে আনা যাবে না।")) return;
        try {
            const snap = await db.collection('users').doc(currentUser.uid).collection('trash').get();
            const docs = snap.docs;
            for (let i = 0; i < docs.length; i += 450) {
                const batch = db.batch();
                docs.slice(i, i + 450).forEach(doc => batch.delete(doc.ref));
                await batch.commit();
            }
            saveLocalTrashList([]);
            showToast("রিসাইকেল বিন সম্পূর্ণ খালি করা হয়েছে");
            loadTrash();
        } catch (e) {
            console.error("Empty trash error:", e);
            showToast("এরর: " + e.message, "error");
        }
    };

    // ==========================================
    // MULTI-CHANNEL NOTIFICATION ENGINE & VOUCHER SLIP
    // ==========================================
    const generateDebtVoucherText = (personName, amount, type, date, netBalance, dueDate = '') => {
        const isGiven = type === 'GIVEN' || type === 'lend';
        const typeText = isGiven ? 'টাকা দেওয়া হয়েছে (Lent)' : 'টাকা পাওয়া গেছে (Received)';
        let balanceText = '';
        if (netBalance > 0) {
            balanceText = `৳${Math.abs(netBalance).toLocaleString('en-IN')} (পাওনা)`;
        } else if (netBalance < 0) {
            balanceText = `৳${Math.abs(netBalance).toLocaleString('en-IN')} (দেনা)`;
        } else {
            balanceText = `৳০ (হিসাব পরিশোধিত)`;
        }

        const dueDateLine = dueDate ? `\n📅 টাকা ফেরতের নির্ধারিত তারিখ: ${dueDate}` : '';
        const paymentNumber = window.userPaymentNumber ? `\n💳 বিকাশ/নগদ মারফত পরিশোধ করতে: ${window.userPaymentNumber}` : '';
        const sender = window.userDisplayName || 'AmarHishab';

        return `🧾 লেনদেন ভাউচার - AmarHishab\n────────────────────────\nসম্মানিত ${personName},\nআপনার সাথে একটি নতুন লেনদেন রেকর্ড করা হয়েছে:\n\n🔹 ধরন: ${typeText}\n🔹 পরিমাণ: ৳${parseFloat(amount || 0).toLocaleString('en-IN')}\n🔹 তারিখ: ${date}${dueDateLine}\n────────────────────────\n📌 বর্তমান অবশিষ্ট মোট হিসাব: ${balanceText}${paymentNumber}\n\nধন্যবাদান্তে,\n${sender} (AmarHishab)`;
    };

    const sendWhatsAppNotification = (rawPhone, text) => {
        let cleanPhone = (rawPhone || '').replace(/[^0-9]/g, '');
        if (cleanPhone.startsWith('01')) {
            cleanPhone = '88' + cleanPhone;
        }
        if (cleanPhone) {
            window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, '_blank');
        } else {
            window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
        }
    };

    const sendSmsNotification = async (rawPhone, text) => {
        const cleanPhone = (rawPhone || '').replace(/[^0-9+]/g, '');
        if (!cleanPhone) {
            showToast("প্রাপকের মোবাইল নম্বর দেওয়া নেই। কন্টাক্ট এডিটে গিয়ে নম্বর দিন।", "error");
            return;
        }

        // Check if custom SMS API is configured in settings
        if (window.customSmsApiUrl && window.customSmsApiUrl.trim()) {
            try {
                showToast("SMS গেটওয়েতে পাঠানো হচ্ছে...", "info");
                let targetUrl = window.customSmsApiUrl
                    .replace('{phone}', encodeURIComponent(cleanPhone))
                    .replace('{number}', encodeURIComponent(cleanPhone))
                    .replace('{to}', encodeURIComponent(cleanPhone))
                    .replace('{text}', encodeURIComponent(text))
                    .replace('{message}', encodeURIComponent(text))
                    .replace('{msg}', encodeURIComponent(text));

                if (!window.customSmsApiUrl.includes('{phone}') && !window.customSmsApiUrl.includes('{to}') && !window.customSmsApiUrl.includes('{number}')) {
                    const sep = targetUrl.includes('?') ? '&' : '?';
                    targetUrl += `${sep}to=${encodeURIComponent(cleanPhone)}&message=${encodeURIComponent(text)}`;
                }

                await fetch(targetUrl, { mode: 'no-cors' });
                showToast("SMS সফলভাবে পাঠানো হয়েছে!", "success");
                return;
            } catch (err) {
                console.warn("SMS Gateway warning, falling back to SIM:", err);
            }
        }

        // Universal SIM SMS intent fallback
        window.location.href = `sms:${cleanPhone}?body=${encodeURIComponent(text)}`;
    };

    const sendEmailNotification = async (email, personName, text) => {
        if (!email) {
            showToast("প্রাপকের ইমেইল এড্রেস দেওয়া নেই। কন্টাক্ট এডিটে গিয়ে ইমেইল দিন।", "error");
            return;
        }
        try {
            if (typeof emailjs !== 'undefined') {
                showToast("ইমেইল পাঠানো হচ্ছে...", "info");
                await emailjs.send("amarhishab", "template_7btl1nj", {
                    to_email: email,
                    to_name: personName,
                    message: text,
                    subject: `AmarHishab লেনদেন ভাউচার - ${personName}`
                });
                showToast("ইমেইল সফলভাবে পাঠানো হয়েছে!", "success");
                return;
            }
        } catch (e) {
            console.warn("EmailJS send warning:", e);
        }
        window.location.href = `mailto:${email}?subject=${encodeURIComponent('AmarHishab লেনদেন ভাউচার')}&body=${encodeURIComponent(text)}`;
    };

    const openNotifyActionSheet = (data) => {
        pendingNotificationData = data;
        if (!notifyActionSheetModal) return;

        const voucherText = generateDebtVoucherText(
            data.personName,
            data.amount,
            data.type,
            data.date,
            data.netBalance,
            data.dueDate
        );

        if (voucherSlipPreviewText) voucherSlipPreviewText.innerText = voucherText;
        if (notifyRecipientSubtitle) notifyRecipientSubtitle.innerText = `${data.personName}-কে ডিজিটাল ভাউচার নোটিফিকেশন পাঠান`;

        if (btnSheetWhatsapp) {
            const waTarget = data.whatsapp || data.phone;
            btnSheetWhatsapp.innerHTML = `<i class="fab fa-whatsapp" style="font-size: 1.25rem;"></i> WhatsApp এ স্লিপ পাঠান ${waTarget ? `(${escapeHtml(waTarget)})` : ''}`;
        }
        if (btnSheetSms) {
            btnSheetSms.innerHTML = `<i class="fas fa-comment-dots" style="font-size: 1.15rem;"></i> SMS পাঠান ${data.phone ? `(${escapeHtml(data.phone)})` : ''}`;
        }
        if (btnSheetEmail) {
            btnSheetEmail.innerHTML = `<i class="fas fa-envelope" style="font-size: 1.15rem;"></i> Email এ রসিদ পাঠান ${data.email ? `(${escapeHtml(data.email)})` : ''}`;
        }

        notifyActionSheetModal.classList.add('open');
    };

    if (btnSheetWhatsapp) {
        btnSheetWhatsapp.addEventListener('click', () => {
            if (!pendingNotificationData) return;
            const voucherText = generateDebtVoucherText(
                pendingNotificationData.personName,
                pendingNotificationData.amount,
                pendingNotificationData.type,
                pendingNotificationData.date,
                pendingNotificationData.netBalance,
                pendingNotificationData.dueDate
            );
            sendWhatsAppNotification(pendingNotificationData.whatsapp || pendingNotificationData.phone, voucherText);
            notifyActionSheetModal.classList.remove('open');
        });
    }

    if (btnSheetSms) {
        btnSheetSms.addEventListener('click', () => {
            if (!pendingNotificationData) return;
            const voucherText = generateDebtVoucherText(
                pendingNotificationData.personName,
                pendingNotificationData.amount,
                pendingNotificationData.type,
                pendingNotificationData.date,
                pendingNotificationData.netBalance,
                pendingNotificationData.dueDate
            );
            sendSmsNotification(pendingNotificationData.phone, voucherText);
            notifyActionSheetModal.classList.remove('open');
        });
    }

    if (btnSheetEmail) {
        btnSheetEmail.addEventListener('click', () => {
            if (!pendingNotificationData) return;
            const voucherText = generateDebtVoucherText(
                pendingNotificationData.personName,
                pendingNotificationData.amount,
                pendingNotificationData.type,
                pendingNotificationData.date,
                pendingNotificationData.netBalance,
                pendingNotificationData.dueDate
            );
            sendEmailNotification(pendingNotificationData.email, pendingNotificationData.personName, voucherText);
            notifyActionSheetModal.classList.remove('open');
        });
    }

    if (btnSheetSkip) {
        btnSheetSkip.addEventListener('click', () => {
            if (notifyActionSheetModal) notifyActionSheetModal.classList.remove('open');
        });
    }

    // ==========================================
    // DEBT CONTACT BADGES & CUSTOMER KHOTIYAN PDF
    // ==========================================
    const renderDebtContactBadges = (data) => {
        if (!debtContactBadges) return;
        debtContactBadges.innerHTML = '';
        if (!data) return;

        let hasAny = false;

        if (data.phone) {
            hasAny = true;
            const cleanTel = String(data.phone).replace(/[^0-9+]/g, '');
            debtContactBadges.innerHTML += `
                <a href="tel:${escapeHtml(cleanTel)}" class="contact-badge" title="কল করুন">
                    <i class="fas fa-phone"></i> ${escapeHtml(data.phone)}
                </a>
            `;
        }

        if (data.whatsapp || data.phone) {
            hasAny = true;
            const rawWa = String(data.whatsapp || data.phone).replace(/[^\d]/g, '');
            const cleanWa = rawWa.startsWith('01') ? '88' + rawWa : rawWa;
            debtContactBadges.innerHTML += `
                <a href="https://wa.me/${escapeHtml(cleanWa)}" target="_blank" rel="noopener noreferrer" class="contact-badge wa" title="WhatsApp চ্যাট">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </a>
            `;
        }

        if (data.email) {
            hasAny = true;
            debtContactBadges.innerHTML += `
                <a href="mailto:${escapeHtml(encodeURIComponent(data.email))}" class="contact-badge email" title="ইমেইল করুন">
                    <i class="fas fa-envelope"></i> Email
                </a>
            `;
        }

        if (data.dueDate) {
            hasAny = true;
            const todayStr = getLocalDateString(new Date());
            const diffMs = new Date(data.dueDate) - new Date(todayStr);
            const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
            let badgeClass = 'contact-badge due';
            let dueText = `ফেরত: ${data.dueDate}`;
            if (daysLeft < 0) {
                badgeClass += ' overdue';
                dueText = `মেয়াদ শেষ (${data.dueDate})`;
            } else if (daysLeft === 0) {
                dueText = `আজ ফেরত দিতে হবে`;
            } else if (daysLeft <= 3) {
                dueText = `${daysLeft} দিন বাকি (${data.dueDate})`;
            }
            debtContactBadges.innerHTML += `
                <span class="${badgeClass}">
                    <i class="fas fa-calendar-alt"></i> ${dueText}
                </span>
            `;
        }

        if (!hasAny) {
            debtContactBadges.innerHTML = `
                <span style="font-size: 0.75rem; color: var(--secondary-color); opacity: 0.8;">
                    (কোনো কন্টাক্ট নম্বর বা ইমেইল সেট করা নেই)
                </span>
            `;
        }
    };

    // Open Contact Modal Listener
    if (btnOpenContactModal) {
        btnOpenContactModal.addEventListener('click', () => {
            if (!currentActiveDebtContact) return;
            editContactLedgerId.value = currentActiveDebtContact.id;
            const sub = document.getElementById('debt-contact-modal-subtitle');
            if (sub) sub.innerText = `${currentActiveDebtContact.personName}-এর কন্টাক্ট তথ্য`;
            if (editContactPhone) editContactPhone.value = currentActiveDebtContact.phone || '';
            if (editContactWhatsapp) editContactWhatsapp.value = currentActiveDebtContact.whatsapp || '';
            if (editContactEmail) editContactEmail.value = currentActiveDebtContact.email || '';
            if (editContactDueDate) editContactDueDate.value = currentActiveDebtContact.dueDate || '';
            debtContactModal.classList.add('open');
        });
    }

    // Save Contact Modal Listener
    if (saveDebtContactBtn) {
        saveDebtContactBtn.addEventListener('click', async () => {
            const id = editContactLedgerId.value;
            if (!id || !currentUser) return;
            const phone = editContactPhone.value.trim();
            const whatsapp = editContactWhatsapp.value.trim();
            const email = editContactEmail.value.trim();
            const dueDate = editContactDueDate.value;

            saveDebtContactBtn.disabled = true;
            saveDebtContactBtn.innerText = "সেভ হচ্ছে...";

            try {
                const ledgerRef = db.collection('users').doc(currentUser.uid).collection('ledgers').doc(id);
                await ledgerRef.update({
                    phone: phone,
                    whatsapp: whatsapp,
                    email: email,
                    dueDate: dueDate
                });

                if (currentActiveDebtContact) {
                    currentActiveDebtContact.phone = phone;
                    currentActiveDebtContact.whatsapp = whatsapp;
                    currentActiveDebtContact.email = email;
                    currentActiveDebtContact.dueDate = dueDate;
                    renderDebtContactBadges(currentActiveDebtContact);
                }

                debtContactModal.classList.remove('open');
                showToast("কন্টাক্ট তথ্য আপডেট হয়েছে!", "success");
                loadDebts();
            } catch (e) {
                console.error("Save contact error:", e);
                showToast("এরর: " + e.message, "error");
            } finally {
                saveDebtContactBtn.disabled = false;
                saveDebtContactBtn.innerText = "কন্টাক্ট সেভ করুন";
            }
        });
    }

    // Customer Statement (খতিয়ান) PDF & Print Generator (Clean Bengali Support)
    const generateCustomerStatementPdf = async (ledgerId) => {
        try {
            showToast("খতিয়ান রিপোর্ট তৈরি হচ্ছে...", "info");
            const userRef = db.collection('users').doc(currentUser.uid);
            const ledgerDoc = await userRef.collection('ledgers').doc(ledgerId).get();
            if (!ledgerDoc.exists) return showToast("হিসাব পাওয়া যায়নি", "error");

            const lData = ledgerDoc.data();
            const personName = lData.personName || 'গ্রাহক';
            const netBal = parseFloat(lData.netBalance) || 0;
            const phone = lData.phone || 'N/A';
            const email = lData.email || '';

            const histSnap = await userRef.collection('ledgers').doc(ledgerId).collection('history').orderBy('date', 'asc').get();
            let totalGiven = 0;
            let totalGot = 0;
            let rowsHtml = '';
            let sl = 1;

            histSnap.forEach(h => {
                const hd = h.data();
                const amt = parseFloat(hd.amount) || 0;
                const isGiven = hd.type === 'GIVEN';
                const isInitial = hd.type === 'INITIAL' || hd.type === 'ADJUSTMENT';

                if (isGiven) {
                    totalGiven = safeMath.add(totalGiven, Math.abs(amt));
                } else if (isInitial) {
                    if (amt >= 0) totalGiven = safeMath.add(totalGiven, amt);
                    else totalGot = safeMath.add(totalGot, Math.abs(amt));
                } else {
                    totalGot = safeMath.add(totalGot, Math.abs(amt));
                }

                const amtFormatted = `৳${Math.abs(amt).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                const typeBadge = isGiven
                    ? '<span style="color:#059669; font-weight:600; background:rgba(5,150,105,0.1); padding:3px 8px; border-radius:4px;">টাকা দিলাম (Lent)</span>'
                    : (isInitial
                        ? `<span style="color:#6b7280; font-weight:600; background:rgba(107,114,128,0.12); padding:3px 8px; border-radius:4px;">${hd.type === 'ADJUSTMENT' ? 'হিসাব সমন্বয় (Adjust)' : 'প্রারম্ভিক হিসাব (Initial)'}</span>`
                        : '<span style="color:#2563eb; font-weight:600; background:rgba(37,99,235,0.1); padding:3px 8px; border-radius:4px;">টাকা পেলাম (Received)</span>');

                const showInGivenCol = isGiven || (isInitial && amt >= 0);
                const showInGotCol = (!isGiven && !isInitial) || (isInitial && amt < 0);

                rowsHtml += `
                    <tr style="border-bottom: 1px solid #e5e7eb;">
                        <td style="padding: 10px; text-align: center; color: #6b7280;">${sl++}</td>
                        <td style="padding: 10px; font-weight: 500;">${escapeHtml(hd.date || '')}</td>
                        <td style="padding: 10px;">${typeBadge}${hd.note ? `<div style="font-size: 11px; color: #6b7280; margin-top: 3px;">বিবরণ: ${escapeHtml(hd.note)}</div>` : ''}</td>
                        <td style="padding: 10px; text-align: right; color: #059669; font-weight: 600;">${showInGivenCol ? amtFormatted : '-'}</td>
                        <td style="padding: 10px; text-align: right; color: #2563eb; font-weight: 600;">${showInGotCol ? amtFormatted : '-'}</td>
                    </tr>
                `;
            });

            if (histSnap.empty) {
                rowsHtml = '<tr><td colspan="5" style="text-align:center; padding:30px; color:#9ca3af;">কোনো লেনদেনের রেকর্ড পাওয়া যায়নি</td></tr>';
            }

            const statusText = netBal > 0 ? 
                `<span style="color: #059669;">পাওনা: ৳${Math.abs(netBal).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>` : 
                (netBal < 0 ? `<span style="color: #dc2626;">দেনা: ৳${Math.abs(netBal).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>` : 
                `<span style="color: #4b5563;">পরিশোধিত (Settled)</span>`);

            const htmlContent = `
                <!DOCTYPE html>
                <html lang="bn">
                <head>
                    <meta charset="UTF-8">
                    <title>খতিয়ান বিবরণী - ${escapeHtml(personName)}</title>
                    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
                    <style>
                        * { box-sizing: border-box; margin: 0; padding: 0; }
                        body {
                            font-family: 'Hind Siliguri', 'Poppins', sans-serif, Arial;
                            color: #1f2937;
                            background: #f8fafc;
                            padding: 24px;
                            font-size: 13.5px;
                        }
                        .container {
                            max-width: 820px;
                            margin: 0 auto;
                            background: #ffffff;
                            border-radius: 12px;
                            box-shadow: 0 4px 20px rgba(0,0,0,0.06);
                            padding: 32px;
                        }
                        .action-bar {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            margin-bottom: 20px;
                            padding-bottom: 16px;
                            border-bottom: 1px solid #e5e7eb;
                        }
                        .btn {
                            display: inline-flex;
                            align-items: center;
                            gap: 8px;
                            padding: 10px 18px;
                            border-radius: 8px;
                            font-size: 14px;
                            font-weight: 600;
                            cursor: pointer;
                            border: none;
                        }
                        .btn-primary { background: #4f46e5; color: #ffffff; }
                        .btn-secondary { background: #e5e7eb; color: #374151; }
                        .header {
                            display: flex;
                            justify-content: space-between;
                            align-items: flex-start;
                            border-bottom: 2px solid #4f46e5;
                            padding-bottom: 18px;
                            margin-bottom: 22px;
                        }
                        .brand h1 { color: #4f46e5; font-size: 24px; font-weight: 700; }
                        .brand p { color: #6b7280; font-size: 12px; margin-top: 2px; }
                        .doc-title { text-align: right; }
                        .doc-title h2 { font-size: 18px; color: #111827; }
                        .doc-title p { color: #6b7280; font-size: 12px; margin-top: 2px; }
                        .customer-box {
                            background: #f8fafc;
                            border: 1px solid #e2e8f0;
                            border-radius: 10px;
                            padding: 14px 20px;
                            margin-bottom: 20px;
                            display: flex;
                            justify-content: space-between;
                            flex-wrap: wrap;
                            gap: 12px;
                        }
                        .customer-box div { font-size: 13px; }
                        .customer-box strong { color: #0f172a; }
                        .summary-grid {
                            display: grid;
                            grid-template-columns: repeat(3, 1fr);
                            gap: 14px;
                            margin-bottom: 24px;
                        }
                        .summary-card {
                            padding: 14px;
                            border-radius: 10px;
                            text-align: center;
                            border: 1px solid #e5e7eb;
                        }
                        .summary-card.given { background: #ecfdf5; border-color: #a7f3d0; }
                        .summary-card.got { background: #eff6ff; border-color: #bfdbfe; }
                        .summary-card.balance { background: #faf5ff; border-color: #e9d5ff; }
                        .summary-card .lbl { font-size: 12px; color: #4b5563; margin-bottom: 4px; }
                        .summary-card .val { font-size: 18px; font-weight: 700; }
                        table {
                            width: 100%;
                            border-collapse: collapse;
                            margin-bottom: 24px;
                        }
                        th {
                            background: #4f46e5;
                            color: #ffffff;
                            padding: 11px 12px;
                            font-size: 13px;
                            font-weight: 600;
                            text-align: left;
                        }
                        th:nth-child(4), th:nth-child(5) { text-align: right; }
                        tr:nth-child(even) td { background: #f9fafb; }
                        .footer {
                            border-top: 1px solid #e5e7eb;
                            padding-top: 18px;
                            text-align: center;
                            font-size: 12px;
                            color: #9ca3af;
                            line-height: 1.6;
                        }
                        @media print {
                            body { background: #ffffff; padding: 0; }
                            .container { box-shadow: none; border-radius: 0; padding: 0; max-width: 100%; }
                            .action-bar { display: none !important; }
                            @page { size: A4 portrait; margin: 12mm; }
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="action-bar">
                            <button class="btn btn-primary" onclick="window.print()">🖨️ প্রিন্ট / সেভ PDF (Print or Save PDF)</button>
                            <button class="btn btn-secondary" onclick="window.close()">✕ বন্ধ করুন</button>
                        </div>

                        <div class="header">
                            <div class="brand">
                                <h1>AmarHishab (আমারহিসাব)</h1>
                                <p>ব্যক্তিগত ও ব্যবসায়িক আয়-ব্যয় এবং দেনা-পাওনার হিসাব</p>
                            </div>
                            <div class="doc-title">
                                <h2>কাস্টমার হিসাব খতিয়ান</h2>
                                <p>তারিখ: ${new Date().toLocaleDateString('bn-BD')} (${new Date().toLocaleDateString('en-GB')})</p>
                            </div>
                        </div>

                        <div class="customer-box">
                            <div><strong>গ্রাহকের নাম:</strong> ${escapeHtml(personName)}</div>
                            <div><strong>মোবাইল:</strong> ${escapeHtml(phone)}</div>
                            ${email ? `<div><strong>ইমেইল:</strong> ${escapeHtml(email)}</div>` : ''}
                            <div><strong>রিপোর্ট সময়:</strong> ${new Date().toLocaleTimeString()}</div>
                        </div>

                        <div class="summary-grid">
                            <div class="summary-card given">
                                <div class="lbl">মোট দিলাম (Lent)</div>
                                <div class="val" style="color: #059669;">৳${totalGiven.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            </div>
                            <div class="summary-card got">
                                <div class="lbl">মোট পেলাম (Received)</div>
                                <div class="val" style="color: #2563eb;">৳${totalGot.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            </div>
                            <div class="summary-card balance">
                                <div class="lbl">বর্তমান স্থিতি (Balance)</div>
                                <div class="val">${statusText}</div>
                            </div>
                        </div>

                        <table>
                            <thead>
                                <tr>
                                    <th style="width: 40px; text-align: center;">ক্রম</th>
                                    <th style="width: 110px;">তারিখ</th>
                                    <th>লেনদেনের বিবরণ</th>
                                    <th style="text-align: right; width: 140px;">টাকা দিলাম (+)</th>
                                    <th style="text-align: right; width: 140px;">টাকা পেলাম (-)</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rowsHtml}
                            </tbody>
                        </table>

                        <div class="footer">
                            <p>এটি একটি কম্পিউটার জেনারেটেড ডিজিটাল খতিয়ান বিবরণী।</p>
                            <p>Developed with ❤️ by MD.Tanvir Ahamed Siddike - fb.com/tanviras615 | amarhishab.web.app</p>
                        </div>
                    </div>
                    <script>
                        window.onload = function() {
                            setTimeout(function() { window.print(); }, 400);
                        };
                    </script>
                </body>
                </html>
            `;

            const printWin = window.open('', '_blank', 'width=900,height=750');
            if (printWin) {
                printWin.document.open();
                printWin.document.write(htmlContent);
                printWin.document.close();
            } else {
                const iframe = document.createElement('iframe');
                iframe.style.position = 'fixed';
                iframe.style.right = '0';
                iframe.style.bottom = '0';
                iframe.style.width = '0';
                iframe.style.height = '0';
                iframe.style.border = '0';
                document.body.appendChild(iframe);
                iframe.contentWindow.document.open();
                iframe.contentWindow.document.write(htmlContent);
                iframe.contentWindow.document.close();
                iframe.contentWindow.focus();
                setTimeout(() => {
                    iframe.contentWindow.print();
                    setTimeout(() => document.body.removeChild(iframe), 3000);
                }, 600);
            }

            showToast("খতিয়ান প্রিন্ট ও PDF উইন্ডো প্রস্তুত!", "success");
        } catch (e) {
            console.error("PDF statement error:", e);
            showToast("খতিয়ান রিপোর্ট তৈরি করতে সমস্যা হয়েছে: " + e.message, "error");
        }
    };

    if (btnDebtStatementPdf) {
        btnDebtStatementPdf.addEventListener('click', () => {
            const id = document.getElementById('current-ledger-id')?.value;
            if (id) {
                generateCustomerStatementPdf(id);
            }
        });
    }

    // Add modal toggle & same-as-phone listeners
    if (toggleDebtContactBtn && debtOptionalContactInputs) {
        toggleDebtContactBtn.addEventListener('click', () => {
            debtOptionalContactInputs.classList.toggle('hidden');
            toggleDebtContactBtn.innerHTML = debtOptionalContactInputs.classList.contains('hidden') ?
                '<i class="fas fa-plus-circle"></i> তথ্য দিন' : '<i class="fas fa-minus-circle"></i> লুকান';
        });
    }

    if (tDebtSameAsPhone && tDebtPhone && tDebtWhatsapp) {
        tDebtSameAsPhone.addEventListener('change', () => {
            if (tDebtSameAsPhone.checked) {
                tDebtWhatsapp.value = tDebtPhone.value;
                tDebtWhatsapp.readOnly = true;
            } else {
                tDebtWhatsapp.readOnly = false;
            }
        });
        tDebtPhone.addEventListener('input', () => {
            if (tDebtSameAsPhone.checked) {
                tDebtWhatsapp.value = tDebtPhone.value;
            }
        });
    }

    // Upgraded WhatsApp Debt Reminder Button with Contact & bKash info
    if (btnDebtReminder) {
        btnDebtReminder.addEventListener('click', () => {
            const personName = (currentActiveDebtContact && currentActiveDebtContact.personName) || document.getElementById('debt-person-name')?.innerText || 'গ্রাহক';
            const bal = currentActiveDebtContact ? (parseFloat(currentActiveDebtContact.netBalance) || 0) : 0;

            if (bal <= 0) {
                showToast("এই ব্যক্তির কাছে আপনার কোনো পাওনা নেই।", "info");
                return;
            }

            const formattedBal = bal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const paymentText = window.userPaymentNumber ? `\nবিকাশ/নগদ মারফত পরিশোধ করতে: ${window.userPaymentNumber}` : '';
            const msg = `আসসালামু আলাইকুম ${personName}, আমারহিসাব অ্যাপের রেকর্ড অনুযায়ী আপনার কাছে ৳${formattedBal} পাওনা রয়েছে।${paymentText}\nঅনুগ্রহ করে সুবিধাজনক সময়ে পরিশোধ করবেন। ধন্যবাদ!`;

            const targetPhone = currentActiveDebtContact ? (currentActiveDebtContact.whatsapp || currentActiveDebtContact.phone || '') : '';
            const choice = confirm(`তাগাদা মেসেজ:\n"${msg}"\n\nWhatsApp-এ পাঠাতে চান? (Cancel চাপলে SMS অ্যাপে খুলবে)`);
            if (choice) {
                sendWhatsAppNotification(targetPhone, msg);
            } else {
                sendSmsNotification(targetPhone, msg);
            }
        });
    }

    // ==========================================
    // SMART SMS PARSER (bKash / Nagad / Bank)
    // ==========================================
    if (btnParseSms && smsInputText) {
        btnParseSms.addEventListener('click', () => {
            const text = smsInputText.value.trim();
            if (!text) {
                showToast("অনুগ্রহ করে SMS টেক্সট পেস্ট করুন", "error");
                return;
            }

            let parsedAmount = null;
            let parsedType = 'expense';
            let parsedAccount = 'বিকাশ';
            let parsedName = '';

            // Detect Account
            if (/bkash/i.test(text)) {
                parsedAccount = 'বিকাশ';
            } else if (/nagad/i.test(text)) {
                parsedAccount = 'নগদ';
            } else if (/rocket/i.test(text)) {
                parsedAccount = 'রকেট';
            } else if (/bank|card|acct|a\/c|credited|debited/i.test(text)) {
                parsedAccount = 'ব্যাংক';
            }

            // Detect Amount
            const amountMatch = text.match(/(?:Tk\.?|BDT|৳)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i) || 
                               text.match(/([0-9,]+(?:\.[0-9]{1,2})?)\s*(?:Tk|BDT|টাকা)/i);
            if (amountMatch) {
                parsedAmount = parseFloat(amountMatch[1].replace(/,/g, ''));
            }

            // Detect Type
            if (/cash\s*in|received|credited|deposit|recharge\s*received/i.test(text)) {
                parsedType = 'income';
            } else if (/cash\s*out|send\s*money|payment|debited|purchase|fee/i.test(text)) {
                parsedType = 'expense';
            }

            // Detect Counterparty or TrxID
            const counterMatch = text.match(/(?:to|from|at)\s+([A-Za-z0-9\s._-]+?)(?=\.|\s+TrxID|\s+on|\s+at|\s+balance|$)/i);
            const trxMatch = text.match(/TrxID\s+([A-Za-z0-9]+)/i);

            if (counterMatch && counterMatch[1]) {
                parsedName = `${parsedAccount}: ${counterMatch[1].trim()}`;
            } else if (trxMatch) {
                parsedName = `${parsedAccount} Trx: ${trxMatch[1]}`;
            } else {
                parsedName = `${parsedAccount} লেনদেন`;
            }

            if (!parsedAmount || isNaN(parsedAmount)) {
                showToast("SMS থেকে টাকার পরিমাণ শনাক্ত করা যায়নি। ম্যানুয়ালি লিখুন।", "error");
                return;
            }

            if (smsParserModal) smsParserModal.classList.remove('open');
            openQuickAdd(parsedType);

            tName.value = parsedName;
            tAmount.value = parsedAmount;
            tDate.value = getLocalDateString(new Date());

            for (let i = 0; i < tAccount.options.length; i++) {
                const optVal = (tAccount.options[i].value || '').trim().toLowerCase();
                if (!optVal) continue;
                if (optVal.includes(parsedAccount.toLowerCase()) ||
                    parsedAccount.toLowerCase().includes(optVal)) {
                    tAccount.selectedIndex = i;
                    break;
                }
            }

            smsInputText.value = '';
            showToast(`SMS থেকে ৳${parsedAmount} শনাক্ত করা হয়েছে!`, "success");
        });
    }

    // ==========================================
    // ANDROID HARDWARE BACK BUTTON & PWA POPSTATE
    // ==========================================
    const setupAndroidBackButton = () => {
        const handleBackAction = () => {
            // 1. Close any open modal first
            const openModals = document.querySelectorAll('.modal.open');
            if (openModals.length > 0) {
                openModals[openModals.length - 1].classList.remove('open');
                return true;
            }

            // 2. Return to home view if on another tab
            const homeView = views.home;
            if (homeView && !homeView.classList.contains('active')) {
                switchTab('home');
                return true;
            }

            return false;
        };

        try {
            if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
                window.Capacitor.Plugins.App.addListener('backButton', ({ canGoBack }) => {
                    const wasHandled = handleBackAction();
                    if (!wasHandled) {
                        window.Capacitor.Plugins.App.exitApp();
                    }
                });
            }
        } catch (e) {
            console.log("Capacitor BackButton warning:", e);
        }

        window.addEventListener('popstate', () => {
            const wasHandled = handleBackAction();
            if (wasHandled) {
                history.pushState(null, document.title, location.href);
            }
        });
        history.pushState(null, document.title, location.href);
    };

    // ==========================================
    // PHASE 2 & 3: ACCENT THEMES, i18n, PIN LOCK,
    // VOICE QUICK-ADD, RECEIPT UPLOAD & MESS SPLITTER
    // ==========================================
    const clearPendingReceipt = () => {
        pendingReceiptData = null;
        const inp = document.getElementById('t-receipt-input');
        const wrap = document.getElementById('t-receipt-preview-wrap');
        const img = document.getElementById('t-receipt-preview');
        const lbl = document.getElementById('t-receipt-label-text');
        if (inp) inp.value = '';
        if (img) img.src = '';
        if (wrap) wrap.classList.add('hidden');
        if (lbl) lbl.textContent = 'রসিদের ছবি যুক্ত করুন (ঐচ্ছিক)';
    };

    const compressReceiptImage = (file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('File read failed'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('Invalid image'));
            img.onload = () => {
                const maxDim = 720;
                let { width, height } = img;
                if (width > maxDim || height > maxDim) {
                    const ratio = Math.min(maxDim / width, maxDim / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                let dataUrl = canvas.toDataURL('image/jpeg', 0.72);
                if (dataUrl.length > 140000) {
                    dataUrl = canvas.toDataURL('image/jpeg', 0.48);
                }
                if (dataUrl.length > 145000) {
                    return reject(new Error('ছবিটি অনেক বড়, অনুগ্রহ করে ছোট ছবি দিন'));
                }
                resolve(dataUrl);
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });

    const parseVoiceTextToTxn = (transcript) => {
        const bnMap = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
        const normalized = String(transcript || '').replace(/[০-৯]/g, d => bnMap[d]).trim();
        const amtMatch = normalized.match(/(\d+(?:\.\d{1,2})?)/);
        const amount = amtMatch ? parseFloat(amtMatch[1]) : null;
        const isIncome = /(আয়|বেতন|পাইছি|পেলাম|income|salary|received|earned)/i.test(normalized);
        let accountHint = '';
        if (/(বিকাশ|bkash)/i.test(normalized)) accountHint = 'বিকাশ';
        else if (/(নগদ|nagad)/i.test(normalized)) accountHint = 'নগদ';
        else if (/(রকেট|rocket)/i.test(normalized)) accountHint = 'রকেট';
        else if (/(ব্যাংক|bank)/i.test(normalized)) accountHint = 'ব্যাংক';
        else if (/(ক্যাশ|cash)/i.test(normalized)) accountHint = 'ক্যাশ';

        const cleanedName = normalized
            .replace(/(\d+(?:\.\d{1,2})?)/g, '')
            .replace(/(টাকা|taka|tk|bdt|বিকাশ|bkash|নগদ|nagad|রকেট|rocket|ব্যাংক|bank|ক্যাশ|cash)/gi, '')
            .replace(/\s+/g, ' ')
            .trim();

        return {
            name: cleanedName || normalized,
            amount,
            type: isIncome ? 'income' : 'expense',
            accountHint
        };
    };

    const setupVoiceAndReceipt = () => {
        const receiptInput = document.getElementById('t-receipt-input');
        const receiptClear = document.getElementById('t-receipt-clear');
        const receiptWrap = document.getElementById('t-receipt-preview-wrap');
        const receiptImg = document.getElementById('t-receipt-preview');
        const receiptLbl = document.getElementById('t-receipt-label-text');

        if (receiptInput) {
            receiptInput.addEventListener('change', async (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                try {
                    if (receiptLbl) receiptLbl.textContent = 'রসিদ কমপ্রেস হচ্ছে...';
                    pendingReceiptData = await compressReceiptImage(file);
                    if (receiptImg) receiptImg.src = pendingReceiptData;
                    if (receiptWrap) receiptWrap.classList.remove('hidden');
                    if (receiptLbl) receiptLbl.textContent = 'রসিদ যুক্ত হয়েছে (পরিবর্তন করুন)';
                } catch (err) {
                    clearPendingReceipt();
                    showToast(err.message || 'রসিদ যুক্ত করা যায়নি', 'error');
                }
            });
        }
        if (receiptClear) {
            receiptClear.addEventListener('click', clearPendingReceipt);
        }

        const voiceBtn = document.getElementById('voice-quick-add-btn');
        if (voiceBtn) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            voiceBtn.addEventListener('click', () => {
                if (!SpeechRecognition) {
                    return showToast('আপনার ব্রাউজারে ভয়েস ইনপুট সাপোর্ট করে না', 'info');
                }
                const recognition = new SpeechRecognition();
                recognition.lang = localStorage.getItem('app_lang') === 'en' ? 'en-US' : 'bn-BD';
                recognition.interimResults = false;
                recognition.maxAlternatives = 1;
                voiceBtn.classList.add('listening');
                showToast('বলুন... যেমন: "বাজার ৫০০ টাকা বিকাশ"', 'info');

                recognition.onresult = (event) => {
                    const transcript = event.results[0][0].transcript;
                    const parsed = parseVoiceTextToTxn(transcript);
                    if (parsed.name) tName.value = parsed.name;
                    if (parsed.amount) tAmount.value = parsed.amount;
                    if (parsed.accountHint && tAccount) {
                        for (let i = 0; i < tAccount.options.length; i++) {
                            const val = (tAccount.options[i].value || '').toLowerCase();
                            if (val && (val.includes(parsed.accountHint.toLowerCase()) || parsed.accountHint.toLowerCase().includes(val))) {
                                tAccount.selectedIndex = i;
                                break;
                            }
                        }
                    }
                    showToast(`শনাক্ত হয়েছে: "${transcript}"`, 'success');
                };
                recognition.onerror = () => showToast('ভয়েস শোনা যায়নি, আবার চেষ্টা করুন', 'error');
                recognition.onend = () => voiceBtn.classList.remove('listening');
                recognition.start();
            });
        }
    };

    const setupAccentThemes = () => {
        const themeMetaColors = {
            indigo: '#4f46e5',
            emerald: '#059669',
            ocean: '#0284c7',
            violet: '#7c3aed'
        };
        const applyAccent = (themeId) => {
            const valid = themeMetaColors[themeId] ? themeId : 'indigo';
            document.documentElement.dataset.accent = valid;
            localStorage.setItem('accent_theme', valid);
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute('content', themeMetaColors[valid]);
            document.querySelectorAll('input[name="accent-theme"]').forEach(r => {
                r.checked = r.value === valid;
            });
        };
        applyAccent(localStorage.getItem('accent_theme') || 'indigo');
        document.querySelectorAll('input[name="accent-theme"]').forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.checked) {
                    applyAccent(radio.value);
                    showToast('থিম কালার আপডেট হয়েছে!', 'success');
                }
            });
        });
    };

    const setupLanguageToggle = () => {
        const langBtn = document.getElementById('lang-toggle-btn');
        const dict = {
            en: {
                subtitle: "Today's Income & Expense Summary",
                nav_home: 'Home',
                nav_history: 'History',
                nav_debt: 'Khata',
                nav_recurring: 'Recurring',
                nav_menu: 'Menu',
                qa_expense: 'Expense',
                qa_income: 'Income',
                qa_sms: 'SMS Parser',
                qa_debt: 'Debt Khata',
                bal_title: 'Current Balance'
            },
            bn: {
                subtitle: 'আপনার আজকের আয়-ব্যয়ের হিসাব',
                nav_home: 'হোম',
                nav_history: 'হিস্ট্রি',
                nav_debt: 'দেনা-পাওনা',
                nav_recurring: 'রিকারিং',
                nav_menu: 'মেনু',
                qa_expense: 'খরচ',
                qa_income: 'আয়',
                qa_sms: 'SMS পার্সার',
                qa_debt: 'দেনা-পাওনা',
                bal_title: 'বর্তমান ব্যালেন্স'
            }
        };

        const applyLang = (lang) => {
            const l = lang === 'en' ? 'en' : 'bn';
            localStorage.setItem('app_lang', l);
            document.documentElement.lang = l;
            if (langBtn) langBtn.textContent = l === 'en' ? 'বাং' : 'EN';
            const t = dict[l];

            const subEl = document.querySelector('.welcome-subtitle');
            if (subEl) subEl.textContent = t.subtitle;
            const balH4 = document.querySelector('.balance-header-row h4');
            if (balH4) balH4.textContent = t.bal_title;

            const navMap = { home: t.nav_home, history: t.nav_history, debt: t.nav_debt, recurring: t.nav_recurring, menu: t.nav_menu };
            document.querySelectorAll('.nav-item').forEach(btn => {
                const target = btn.getAttribute('data-target');
                const span = btn.querySelector('span');
                if (span && navMap[target]) span.textContent = navMap[target];
            });

            const qaMap = {
                'quick-add-expense': t.qa_expense,
                'quick-add-income': t.qa_income,
                'quick-sms-parser': t.qa_sms,
                'quick-go-debt': t.qa_debt
            };
            Object.entries(qaMap).forEach(([id, label]) => {
                const span = document.querySelector(`#${id} span`);
                if (span) span.textContent = label;
            });
        };

        applyLang(localStorage.getItem('app_lang') || 'bn');
        if (langBtn) {
            langBtn.addEventListener('click', () => {
                const next = localStorage.getItem('app_lang') === 'en' ? 'bn' : 'en';
                applyLang(next);
                showToast(next === 'en' ? 'Switched to English' : 'বাংলা ভাষা চালু হয়েছে', 'info');
            });
        }
    };

    const setupPinLock = () => {
        const overlay = document.getElementById('app-lock-overlay');
        const dots = document.querySelectorAll('#pin-dots span');
        const errorMsg = document.getElementById('pin-error-msg');
        const statusBadge = document.getElementById('pin-status-badge');
        const savePinBtn = document.getElementById('save-pin-btn');
        const removePinBtn = document.getElementById('remove-pin-btn');
        const pinInput = document.getElementById('settings-pin-input');
        let enteredPin = '';
        let hiddenSince = 0;

        const hashPin = async (pin) => {
            const salted = `amarhishab_v1_${pin}`;
            if (window.crypto && window.crypto.subtle) {
                const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted));
                return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
            }
            return btoa(salted);
        };

        const refreshPinSettingsUI = () => {
            const hasPin = Boolean(localStorage.getItem('amarhishab_pin_hash'));
            if (statusBadge) {
                statusBadge.textContent = hasPin ? 'চালু আছে' : 'বন্ধ আছে';
                statusBadge.classList.toggle('active', hasPin);
            }
            if (removePinBtn) removePinBtn.classList.toggle('hidden', !hasPin);
        };

        const renderDots = () => {
            dots.forEach((d, idx) => d.classList.toggle('filled', idx < enteredPin.length));
        };

        const showLockScreen = () => {
            if (!overlay || !localStorage.getItem('amarhishab_pin_hash')) return;
            enteredPin = '';
            renderDots();
            if (errorMsg) errorMsg.classList.add('hidden');
            overlay.classList.remove('hidden');
        };

        const handleDigit = async (digit) => {
            if (enteredPin.length >= 4) return;
            triggerHaptic('light');
            enteredPin += digit;
            renderDots();
            if (errorMsg) errorMsg.classList.add('hidden');

            if (enteredPin.length === 4) {
                const hashed = await hashPin(enteredPin);
                if (hashed === localStorage.getItem('amarhishab_pin_hash')) {
                    if (overlay) overlay.classList.add('hidden');
                    enteredPin = '';
                    renderDots();
                } else {
                    if (errorMsg) errorMsg.classList.remove('hidden');
                    enteredPin = '';
                    setTimeout(renderDots, 250);
                }
            }
        };

        document.querySelectorAll('.pin-key[data-digit]').forEach(btn => {
            btn.addEventListener('click', () => handleDigit(btn.getAttribute('data-digit')));
        });
        const pinClearBtn = document.getElementById('pin-clear-btn');
        if (pinClearBtn) pinClearBtn.addEventListener('click', () => { enteredPin = ''; renderDots(); });
        const pinBackBtn = document.getElementById('pin-back-btn');
        if (pinBackBtn) pinBackBtn.addEventListener('click', () => { enteredPin = enteredPin.slice(0, -1); renderDots(); });

        if (savePinBtn && pinInput) {
            savePinBtn.addEventListener('click', async () => {
                const raw = pinInput.value.trim();
                if (!/^\d{4}$/.test(raw)) {
                    return showToast('ঠিক ৪টি ইংরেজি সংখ্যা (0-9) দিন', 'error');
                }
                const hashed = await hashPin(raw);
                localStorage.setItem('amarhishab_pin_hash', hashed);
                pinInput.value = '';
                refreshPinSettingsUI();
                showToast('৪-সংখ্যার PIN লক চালু হয়েছে!', 'success');
            });
        }

        if (removePinBtn) {
            removePinBtn.addEventListener('click', () => {
                if (!confirm('অ্যাপ PIN লক বন্ধ করতে চান?')) return;
                localStorage.removeItem('amarhishab_pin_hash');
                refreshPinSettingsUI();
                showToast('PIN লক বন্ধ করা হয়েছে', 'info');
            });
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                hiddenSince = Date.now();
            } else if (hiddenSince && Date.now() - hiddenSince > 30000 && localStorage.getItem('amarhishab_pin_hash')) {
                showLockScreen();
            }
        });

        refreshPinSettingsUI();
        if (localStorage.getItem('amarhishab_pin_hash')) {
            showLockScreen();
        }
    };

    const setupMessSplitter = () => {
        const modal = document.getElementById('mess-splitter-modal');
        const menuBtn = document.getElementById('menu-mess-splitter');
        const modeBtns = document.querySelectorAll('.mess-mode-btn');
        const billInputs = document.getElementById('mess-bill-inputs');
        const mealInputs = document.getElementById('mess-meal-inputs');
        const membersContainer = document.getElementById('mess-members-rows');
        const addMemberBtn = document.getElementById('btn-add-mess-member');
        const calcBtn = document.getElementById('btn-calculate-split');
        const resultBox = document.getElementById('mess-result-box');
        const resultSummary = document.getElementById('mess-result-summary');
        const resultList = document.getElementById('mess-result-list');
        const shareWaBtn = document.getElementById('btn-share-mess-wa');
        const postDebtBtn = document.getElementById('btn-post-mess-debt');

        if (!modal) return;
        let currentMessMode = 'bill';
        let lastSplitShareText = '';
        let lastDueEntries = [];

        const addMemberRow = (name = '', meals = '', deposit = '') => {
            if (!membersContainer) return;
            const row = document.createElement('div');
            row.className = 'mess-member-row';
            row.innerHTML = `
                <input type="text" class="mm-name" placeholder="নাম" value="${escapeHtml(name)}">
                <input type="number" class="mm-meals" placeholder="মিল" min="0" step="0.5" value="${escapeHtml(meals)}">
                <input type="number" class="mm-deposit" placeholder="জমা (৳)" min="0" value="${escapeHtml(deposit)}">
                <button type="button" class="mess-remove-row-btn" title="সরান">&times;</button>
            `;
            row.querySelector('.mess-remove-row-btn').addEventListener('click', () => row.remove());
            membersContainer.appendChild(row);
        };

        if (menuBtn) {
            menuBtn.addEventListener('click', () => {
                modal.classList.add('open');
                if (membersContainer && membersContainer.children.length === 0) {
                    addMemberRow('আমি', '', '');
                    addMemberRow('সদস্য ২', '', '');
                    addMemberRow('সদস্য ৩', '', '');
                }
            });
        }

        modeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                modeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentMessMode = btn.getAttribute('data-mess-mode') || 'bill';
                if (billInputs) billInputs.classList.toggle('hidden', currentMessMode !== 'bill');
                if (mealInputs) mealInputs.classList.toggle('hidden', currentMessMode !== 'meal');
                if (resultBox) resultBox.classList.add('hidden');
            });
        });

        if (addMemberBtn) addMemberBtn.addEventListener('click', () => addMemberRow());

        if (calcBtn) {
            calcBtn.addEventListener('click', () => {
                lastDueEntries = [];
                if (resultList) resultList.innerHTML = '';

                if (currentMessMode === 'bill') {
                    const title = (document.getElementById('split-bill-title')?.value || 'গ্রুপ বিল').trim();
                    const total = parseFloat(document.getElementById('split-bill-total')?.value);
                    const members = (document.getElementById('split-bill-members')?.value || '')
                        .split(/[,\n]+/).map(s => s.trim()).filter(Boolean);

                    if (!Number.isFinite(total) || total <= 0 || members.length < 2) {
                        return showToast('সঠিক বিল (> ০) এবং অন্তত ২ জন সদস্যের নাম দিন', 'error');
                    }

                    const perPerson = Math.round((total / members.length) * 100) / 100;
                    if (resultSummary) {
                        resultSummary.textContent = `${title} • মোট ৳${total.toLocaleString('en-IN')} • জনপ্রতি ৳${perPerson.toLocaleString('en-IN')}`;
                    }
                    const lines = [`*${title} (AmarHishab বিল ভাগ)*`, `মোট বিল: ৳${total}`, `জনপ্রতি: ৳${perPerson}`, ''];
                    members.forEach(m => {
                        const li = document.createElement('li');
                        li.innerHTML = `<span>${escapeHtml(m)}</span><strong style="color:var(--primary-color);">৳${perPerson.toLocaleString('en-IN')}</strong>`;
                        resultList.appendChild(li);
                        lines.push(`• ${m}: ৳${perPerson}`);
                        if (!/^(আমি|me|self)$/i.test(m)) {
                            lastDueEntries.push({ personName: m, amount: perPerson });
                        }
                    });
                    lastSplitShareText = lines.join('\n');
                } else {
                    const rows = Array.from(membersContainer.querySelectorAll('.mess-member-row'));
                    const parsed = rows.map(r => ({
                        name: r.querySelector('.mm-name').value.trim(),
                        meals: parseFloat(r.querySelector('.mm-meals').value) || 0,
                        deposit: parseFloat(r.querySelector('.mm-deposit').value) || 0
                    })).filter(m => m.name);

                    const totalMeals = parsed.reduce((acc, m) => safeMath.add(acc, m.meals), 0);
                    const totalDeposits = parsed.reduce((acc, m) => safeMath.add(acc, m.deposit), 0);
                    const bazarInput = parseFloat(document.getElementById('mess-total-bazar')?.value);
                    const totalBazar = Number.isFinite(bazarInput) && bazarInput > 0 ? bazarInput : totalDeposits;

                    if (parsed.length === 0 || totalMeals <= 0 || totalBazar <= 0) {
                        return showToast('সদস্যের নাম, মোট মিল (> ০) এবং বাজার/জমা দিন', 'error');
                    }

                    const mealRate = Math.round((totalBazar / totalMeals) * 100) / 100;
                    if (resultSummary) {
                        resultSummary.textContent = `মিল রেট: ৳${mealRate.toFixed(2)} • মোট বাজার: ৳${totalBazar.toLocaleString('en-IN')} • মোট মিল: ${totalMeals}`;
                    }
                    const lines = [`*মেস মিল হিসাব (AmarHishab)*`, `মোট বাজার: ৳${totalBazar} | মোট মিল: ${totalMeals}`, `মিল রেট: ৳${mealRate.toFixed(2)}`, ''];
                    parsed.forEach(m => {
                        const cost = Math.round(m.meals * mealRate * 100) / 100;
                        const net = safeMath.sub(m.deposit, cost); // >0 পাবে, <0 দিবে
                        const status = net >= 0
                            ? `<strong style="color:var(--success-color);">পাবে ৳${net.toLocaleString('en-IN')}</strong>`
                            : `<strong style="color:var(--danger-color);">দিবে ৳${Math.abs(net).toLocaleString('en-IN')}</strong>`;
                        const li = document.createElement('li');
                        li.innerHTML = `<span>${escapeHtml(m.name)} (${m.meals} মিল)</span>${status}`;
                        resultList.appendChild(li);
                        lines.push(`• ${m.name} (${m.meals} মিল, জমা ৳${m.deposit}): ${net >= 0 ? `পাবে ৳${net}` : `দিবে ৳${Math.abs(net)}`}`);
                        if (net < 0 && !/^(আমি|me|self)$/i.test(m.name)) {
                            lastDueEntries.push({ personName: m.name, amount: Math.abs(net) });
                        }
                    });
                    lastSplitShareText = lines.join('\n');
                }

                if (resultBox) resultBox.classList.remove('hidden');
            });
        }

        if (shareWaBtn) {
            shareWaBtn.addEventListener('click', () => {
                if (!lastSplitShareText) return;
                window.open(`https://wa.me/?text=${encodeURIComponent(lastSplitShareText)}`, '_blank', 'noopener,noreferrer');
            });
        }

        if (postDebtBtn) {
            postDebtBtn.addEventListener('click', async () => {
                if (!currentUser || lastDueEntries.length === 0) {
                    return showToast('দেনা-পাওনায় যোগ করার মতো কোনো বকেয়া সদস্য নেই', 'info');
                }
                if (!confirm(`${lastDueEntries.length} জন সদস্যের বকেয়া দেনা-পাওনা খাতায় পাওনা হিসেবে যোগ করতে চান?`)) return;
                try {
                    const userRef = db.collection('users').doc(currentUser.uid);
                    const todayStr = getLocalDateString(new Date());
                    for (const entry of lastDueEntries) {
                        const snap = await userRef.collection('ledgers').where('personName', '==', entry.personName).get();
                        if (!snap.empty) {
                            const doc = snap.docs[0];
                            const newBal = safeMath.add(doc.data().netBalance || 0, entry.amount);
                            await doc.ref.update({ netBalance: newBal, lastUpdated: todayStr });
                            await doc.ref.collection('history').add({ amount: entry.amount, type: 'GIVEN', date: todayStr, note: 'মেস/বিল ভাগ', createdAt: new Date().toISOString() });
                        } else {
                            const newRef = await userRef.collection('ledgers').add({ personName: entry.personName, netBalance: entry.amount, lastUpdated: todayStr });
                            await newRef.collection('history').add({ amount: entry.amount, type: 'GIVEN', date: todayStr, note: 'মেস/বিল ভাগ', createdAt: new Date().toISOString() });
                        }
                    }
                    showToast(`${lastDueEntries.length} জনের বকেয়া দেনা-পাওনা খাতায় যুক্ত হয়েছে!`, 'success');
                    loadDebts();
                    loadDashboard();
                    modal.classList.remove('open');
            } catch (e) {
                console.error(e);
                showToast('দেনা-পাওনায় যোগ করতে সমস্যা হয়েছে', 'error');
            }
        });
    }
};

    // ==========================================
    // PERSONAL CALENDAR VIEW, INLINE CALCULATOR,
    // SAVINGS DEPOSIT, FORECAST, OFFLINE & BACKUP
    // ==========================================
    let selectedCalendarDate = null;

    const renderHistoryCalendar = (items) => {
        const container = document.getElementById('history-calendar-container');
        if (!container) return;

        const now = new Date();
        let year = now.getFullYear();
        let month = now.getMonth();
        if (filterDate && filterDate.value) {
            const [yStr, mStr] = filterDate.value.split('-');
            const y = parseInt(yStr, 10);
            const m = parseInt(mStr, 10) - 1;
            if (Number.isFinite(y) && Number.isFinite(m)) {
                year = y;
                month = m;
            }
        }

        const monthNamesBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const todayStr = getLocalDateString(now);

        const dayMap = {};
        items.forEach(t => {
            if (!t.date) return;
            if (!dayMap[t.date]) dayMap[t.date] = { inc: 0, exp: 0, list: [] };
            const amt = parseFloat(t.amount) || 0;
            if (t.type === 'income') dayMap[t.date].inc = safeMath.add(dayMap[t.date].inc, amt);
            else if (t.type === 'expense') dayMap[t.date].exp = safeMath.add(dayMap[t.date].exp, amt);
            dayMap[t.date].list.push(t);
        });

        const fmtShort = (n) => n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : `${Math.round(n)}`;

        let cellsHtml = '';
        for (let i = 0; i < firstDay; i++) {
            cellsHtml += '<div class="cal-day-cell empty"></div>';
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const info = dayMap[dateStr];
            const isToday = dateStr === todayStr ? 'today' : '';
            const isSel = dateStr === selectedCalendarDate ? 'selected' : '';
            cellsHtml += `
                <button type="button" class="cal-day-cell ${isToday} ${isSel}" data-cal-date="${dateStr}">
                    <span class="cal-day-num">${translateNumber(d)}</span>
                    ${info && info.inc > 0 ? `<span class="cal-day-inc">+${fmtShort(info.inc)}</span>` : ''}
                    ${info && info.exp > 0 ? `<span class="cal-day-exp">-${fmtShort(info.exp)}</span>` : ''}
                </button>
            `;
        }

        container.innerHTML = `
            <div class="cal-header-row">
                <h4>${monthNamesBn[month]} ${translateNumber(year)}</h4>
                ${selectedCalendarDate ? `<button type="button" id="cal-clear-day" class="section-link-btn">সব দিন দেখুন</button>` : '<span style="font-size:0.72rem; color:var(--secondary-color);">দিনে ট্যাপ করুন</span>'}
            </div>
            <div class="cal-weekdays"><span>রবি</span><span>সোম</span><span>মঙ্গল</span><span>বুধ</span><span>বৃহঃ</span><span>শুক্র</span><span>শনি</span></div>
            <div class="cal-days-grid">${cellsHtml}</div>
        `;

        container.querySelectorAll('.cal-day-cell[data-cal-date]').forEach(btn => {
            btn.addEventListener('click', () => {
                triggerHaptic('light');
                const clicked = btn.getAttribute('data-cal-date');
                selectedCalendarDate = selectedCalendarDate === clicked ? null : clicked;
                renderHistoryCalendar(items);
            });
        });

        const clearBtn = document.getElementById('cal-clear-day');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                selectedCalendarDate = null;
                renderHistoryCalendar(items);
            });
        }

        mainTransactionList.innerHTML = '';
        const listToShow = selectedCalendarDate ? (dayMap[selectedCalendarDate]?.list || []) : items.slice(0, 20);
        if (listToShow.length === 0) {
            noMoreDataEl.classList.remove('hidden');
        } else {
            noMoreDataEl.classList.add('hidden');
            listToShow.forEach(item => renderTransactionItem(item));
        }
    };

    window.depositToSavings = async (goalId, goalName, currentSaved) => {
        if (!currentUser) return;
        const raw = prompt(`${goalName} গোলে কত টাকা জমা করবেন? (৳)`);
        if (raw === null) return;
        const addAmt = parseFloat(raw.trim());
        if (!Number.isFinite(addAmt) || addAmt <= 0) return showToast('সঠিক পরিমাণ (> ০) দিন', 'error');
        try {
            const newSaved = safeMath.add(currentSaved || 0, addAmt);
            await db.collection('users').doc(currentUser.uid).collection('savings').doc(goalId).update({ saved: newSaved });
            triggerHaptic('success');
            showToast(`৳${addAmt.toLocaleString('en-IN')} সেভিংস গোলে জমা হয়েছে!`, 'success');
            loadSavingsGoals();
            loadHomeSavings();
        } catch (e) {
            console.error(e);
            showToast('জমা করতে সমস্যা হয়েছে', 'error');
        }
    };

    const loadCashflowForecast = async (userRef, today) => {
        const pill = document.getElementById('cashflow-forecast-pill');
        if (!pill) return;
        try {
            const todayStr = getLocalDateString(today);
            const endOfMonthStr = getLocalDateString(new Date(today.getFullYear(), today.getMonth() + 1, 0));
            const recSnap = await userRef.collection('recurring_templates').where('active', '==', true).get();
            let upcomingBills = 0;
            recSnap.forEach(doc => {
                const d = doc.data();
                if (d.nextDueDate && d.nextDueDate > todayStr && d.nextDueDate <= endOfMonthStr) {
                    upcomingBills = safeMath.add(upcomingBills, parseFloat(d.amount) || 0);
                }
            });
            const projected = safeMath.sub(currentBalanceValue, upcomingBills);
            pill.classList.remove('hidden');
            pill.innerHTML = `
                <span><i class="fas fa-chart-line" style="margin-right:5px;"></i>মাস শেষে আনুমানিক ব্যালেন্স:</span>
                <strong>${formatCurrencyDisplay(projected)}</strong>
            `;
        } catch (e) {
            console.warn('Forecast warning:', e);
        }
    };

    const setupAmountCalculator = () => {
        const preview = document.getElementById('t-amount-calc-preview');
        if (!tAmount || !preview) return;
        tAmount.addEventListener('input', () => {
            const raw = tAmount.value.trim();
            if (/[+\-*/]/.test(raw)) {
                const res = evaluateSafeMathExpr(raw);
                if (Number.isFinite(res) && res > 0) {
                    preview.textContent = `= ৳${res.toLocaleString('en-IN')}`;
                    preview.classList.remove('hidden');
                    return;
                }
            }
            preview.classList.add('hidden');
        });
        tAmount.addEventListener('blur', () => {
            const raw = tAmount.value.trim();
            if (/[+\-*/]/.test(raw)) {
                const res = evaluateSafeMathExpr(raw);
                if (Number.isFinite(res) && res > 0) {
                    tAmount.value = res;
                    preview.classList.add('hidden');
                }
            }
        });
    };

    const setupOfflineAndBackup = () => {
        const banner = document.getElementById('offline-status-banner');
        const syncOfflineUI = (showToastOnOnline = false) => {
            const isOffline = !navigator.onLine;
            if (banner) banner.classList.toggle('hidden', !isOffline);
            if (!isOffline && showToastOnOnline) {
                showToast('ইন্টারনেট সংযোগ ফিরেছে — ডাটা সিঙ্ক হচ্ছে!', 'success');
            }
        };
        syncOfflineUI(false);
        window.addEventListener('online', () => syncOfflineUI(true));
        window.addEventListener('offline', () => syncOfflineUI(false));

        const backupBtn = document.getElementById('btn-json-backup');
        const restoreBtn = document.getElementById('btn-json-restore');
        const restoreInput = document.getElementById('json-restore-file');

        if (backupBtn) {
            backupBtn.addEventListener('click', async () => {
                if (!currentUser) return;
                try {
                    showToast('সম্পূর্ণ ব্যাকআপ তৈরি হচ্ছে...', 'info');
                    const userRef = db.collection('users').doc(currentUser.uid);
                    const [profileSnap, expSnap, recSnap, savSnap, ledSnap] = await Promise.all([
                        userRef.get(),
                        userRef.collection('expenses').get(),
                        userRef.collection('recurring_templates').get(),
                        userRef.collection('savings').get(),
                        userRef.collection('ledgers').get()
                    ]);

                    const ledgers = [];
                    for (const ldoc of ledSnap.docs) {
                        const hSnap = await ldoc.ref.collection('history').get();
                        ledgers.push({
                            id: ldoc.id,
                            data: ldoc.data(),
                            history: hSnap.docs.map(h => ({ id: h.id, data: h.data() }))
                        });
                    }

                    const payload = {
                        app: 'AmarHishab',
                        version: APP_VERSION,
                        exportedAt: new Date().toISOString(),
                        profile: profileSnap.exists ? profileSnap.data() : {},
                        expenses: expSnap.docs.map(d => ({ id: d.id, data: d.data() })),
                        recurring_templates: recSnap.docs.map(d => ({ id: d.id, data: d.data() })),
                        savings: savSnap.docs.map(d => ({ id: d.id, data: d.data() })),
                        ledgers
                    };

                    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `AmarHishab_Backup_${getLocalDateString(new Date())}.json`;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    URL.revokeObjectURL(url);
                    showToast('সম্পূর্ণ JSON ব্যাকআপ ডাউনলোড হয়েছে!', 'success');
                } catch (e) {
                    console.error(e);
                    showToast('ব্যাকআপ তৈরি করতে সমস্যা হয়েছে', 'error');
                }
            });
        }

        if (restoreBtn && restoreInput) {
            restoreBtn.addEventListener('click', () => restoreInput.click());
            restoreInput.addEventListener('change', async (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file || !currentUser) return;
                if (!confirm('এই ব্যাকআপ ফাইল থেকে ডাটা রিস্টোর করতে চান? (বিদ্যমান রেকর্ডগুলোর সাথে মার্জ হবে)')) {
                    restoreInput.value = '';
                    return;
                }
                try {
                    const text = await file.text();
                    const parsed = JSON.parse(text);
                    if (!parsed || parsed.app !== 'AmarHishab') {
                        throw new Error('এটি সঠিক AmarHishab ব্যাকআপ ফাইল নয়');
                    }
                    const userRef = db.collection('users').doc(currentUser.uid);
                    if (parsed.profile && typeof parsed.profile === 'object') {
                        await userRef.set(parsed.profile, { merge: true });
                    }
                    const restoreCol = async (colName, items = []) => {
                        for (let i = 0; i < items.length; i += 400) {
                            const batch = db.batch();
                            items.slice(i, i + 400).forEach(it => {
                                if (it && it.id && it.data) {
                                    batch.set(userRef.collection(colName).doc(it.id), it.data, { merge: true });
                                }
                            });
                            await batch.commit();
                        }
                    };
                    await restoreCol('expenses', parsed.expenses);
                    await restoreCol('recurring_templates', parsed.recurring_templates);
                    await restoreCol('savings', parsed.savings);
                    if (Array.isArray(parsed.ledgers)) {
                        for (const l of parsed.ledgers) {
                            if (!l || !l.id || !l.data) continue;
                            const lRef = userRef.collection('ledgers').doc(l.id);
                            await lRef.set(l.data, { merge: true });
                            if (Array.isArray(l.history)) {
                                for (const h of l.history) {
                                    if (h && h.id && h.data) await lRef.collection('history').doc(h.id).set(h.data, { merge: true });
                                }
                            }
                        }
                    }
                    showToast('ব্যাকআপ সফলভাবে রিস্টোর হয়েছে!', 'success');
                    await recalculateStats();
                    loadUserSettings();
                    loadDebts();
                    loadRecurringTemplates();
                    loadSavingsGoals();
                    loadHomeSavings();
                    loadFirstPageTransactions();
                } catch (err) {
                    console.error(err);
                    showToast(err.message || 'রিস্টোর করতে সমস্যা হয়েছে', 'error');
                } finally {
                    restoreInput.value = '';
                }
            });
        }
    };

    // Auto-Run Init
    // Only initialize once
    if (!window.appInitialized) {
        window.appInitialized = true;
        try {
            console.log('Initializing App...');
            init();
        } catch (e) {
            console.error("Init Error:", e);
            alert("App Init Error: " + e.message);
        }
    }
});