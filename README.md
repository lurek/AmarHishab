# 💰 AmarHishab (আমারহিসাব) — Smart Personal Money Directory

<div align="center">

<img src="public/icons/app-icon.png" alt="AmarHishab Logo" width="110" style="border-radius: 22px; box-shadow: 0 8px 24px rgba(79, 70, 229, 0.25);" />

### আপনার দৈনিক আয়-ব্যয়, ওয়ালেট ব্যালেন্স ও ব্যক্তিগত দেনা-পাওনার স্মার্ট হিসাব
**All-in-One Smart Personal Finance, Wallet Manager & Lend/Borrow Directory for Web & Android**

[![Live Web App](https://img.shields.io/badge/🌐_Live_Web_App-amarhishab.web.app-4F46E5?style=for-the-badge&logo=googlechrome&logoColor=white)](https://amarhishab.web.app/)
[![Download Android APK](https://img.shields.io/github/v/release/lurek/AmarHishab?color=3DDC84&label=📱%20Download%20Latest%20APK&logo=android&logoColor=white&style=for-the-badge)](https://github.com/lurek/AmarHishab/releases/latest/download/AmarHishab-Release.apk)

[![GitHub Release](https://img.shields.io/github/v/release/lurek/AmarHishab?color=7c3aed&label=Release&style=flat-square)](https://github.com/lurek/AmarHishab/releases)
[![Build Status](https://img.shields.io/github/actions/workflow/status/lurek/AmarHishab/build-apk.yml?label=APK%20Build&style=flat-square&logo=githubactions)](https://github.com/lurek/AmarHishab/actions)
[![Firebase Hosting](https://img.shields.io/badge/Hosted%20With-Firebase%20Hosting-FFA000?style=flat-square&logo=firebase&logoColor=white)](https://amarhishab.web.app/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3%20with%20Attribution-blue.svg?style=flat-square)](LICENSE)
[![Capacitor](https://img.shields.io/badge/Built%20With-Capacitor%20v8-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com/)

[**🌐 Live Website**](https://amarhishab.web.app/) • [**📥 Download APK**](https://github.com/lurek/AmarHishab/releases/latest/download/AmarHishab-Release.apk) • [**✨ Features**](#-key-features) • [**🇧🇩 বাংলা বিবরণ**](#-বাংলা-বিবরণ-ও-প্রধান-সুবিধাসমূহ) • [**⚖️ License & Attribution**](#️-license-copyright--terms-of-use--স্বত্বাধিকার-ও-লাইসেন্স-নীতি)

</div>

---

## 💡 About AmarHishab / আমারহিসাব পরিচিতি

**AmarHishab (আমারহিসাব)** is an intuitive, fast, and 100% free personal money directory designed to simplify daily expense tracking, multi-wallet balance management, budgets, savings goals, mess/group meal splitting, and personal lend/borrow records for Bengali and international users.

From per-account live wallet reconciliation (Cash, bKash, Nagad, Rocket, Bank) and Bengali voice quick-add to 4-digit PIN lock, monthly calendar spending views, and 30-day recycle bin safety, AmarHishab blends native-feeling mobile fintech polish with offline-ready Capacitor Android capabilities.

- 🌐 **Official Web App**: [https://amarhishab.web.app/](https://amarhishab.web.app/)
- 📱 **Official Android Release**: [Download AmarHishab-Release.apk](https://github.com/lurek/AmarHishab/releases/latest/download/AmarHishab-Release.apk)
- 👨‍💻 **Architect & Developer**: [MD. Tanvir Ahamed Siddike](https://github.com/lurek)

---

## ✨ Key Features

### 1. 💳 Per-Account Live Wallets, Manual Balance Adjust & Net Worth
- **Brand-Accented Wallet Cards**: Track live balances individually across Cash, bKash, Nagad, Rocket, and Bank accounts.
- **Tap-to-Reconcile Opening Balance**: Tap any wallet card to enter your exact real-world balance; AmarHishab automatically adjusts the opening balance without altering past history so **Sum of Wallets = Current Balance** to the exact taka.
- **Net Worth Pill (`দেনা-পাওনাসহ নিট ব্যালেন্স`)**: Instantly view `Current Balance + Total Receivable - Total Payable` right on the Balance Card, plus a 1-tap Recalculate button.
- **Account Transfers**: Move money between wallets without skewing monthly income/expense analytics.

### 2. 🤝 Personal Lend / Borrow Directory (দেনা-পাওনা হিসাব)
- **Optional Wallet Sync**: Toggle *"একাউন্ট ব্যালেন্সে প্রভাব ফেলবে"* so lending/repayments automatically adjust your selected wallet without inflating monthly expenses.
- **1-Click Full Settle & Manual Reconcile**: Settle remaining balances in one tap (`সেটেল`) or manually adjust agreed balances (`মিলান`) with full `ADJUSTMENT` history tracking.
- **Smart Due Date Badges & Statements**: Visual alerts for Due Today, X Days Left, and Overdue, plus printable **PDF Statement (খতিয়ান PDF)** and multi-channel WhatsApp, SIM/Cloud SMS, and Email reminders.

### 3. 📊 Budgets, 6-Month Cashflow Trend, Forecast & Savings Progress
- **Overall & Category-Wise Budgets**: Set monthly caps per category with 80% amber warnings, over-budget alerts, and a **Daily Safe-to-Spend** indicator (`দৈনিক খরচযোগ্য: ৳X/দিন`).
- **6-Month Cashflow Trend & End-of-Month Forecast**: Compare 6 months of Income vs. Expense in a grouped bar chart and see your projected end-of-month balance factoring in upcoming recurring bills.
- **Savings Goal Progress & `+ জমা` Deposits**: Track `saved / target` progress bars on both the Dashboard and Savings modal with 1-tap deposits.

### 4. 📅 Calendar Spending View, Voice Quick-Add, Inline Calculator & Receipts
- **Monthly Calendar Grid**: Switch History to `ক্যালেন্ডার` mode to view daily `+Income` and `-Expense` totals on every date cell and tap any day to inspect its transactions.
- **Bengali & English Voice Quick-Add**: Tap the mic in Add Transaction and speak naturally (e.g., *"বাজার ৫০০ টাকা বিকাশ"*) to auto-fill title, amount, and account.
- **Inline Math Calculator**: Type expressions like `250+180+70` directly in the amount field with live preview.
- **Receipt Photo Attachments**: Attach client-compressed receipt photos (`<140 KB`) viewable anytime from the Edit modal.
- **Smart SMS Parser**: Paste bKash, Nagad, Rocket, or Bank SMS to auto-detect transaction type, amount, counterparty/TrxID, and account.

### 5. 🍽️ Mess & Group Bill Splitter (মেস ও গ্রুপ বিল ভাগ)
- **Equal Bill Split & Mess Meal Rate Calculator**: Calculate exact meal rates (`মোট বাজার / মোট মিল`) and each member's receivable/payable balance.
- **1-Click WhatsApp Share & Debt Sync**: Share formatted summaries on WhatsApp or post unpaid shares directly into your Lend/Borrow directory.

### 6. 🔐 Security, Privacy, Backup & 30-Day Recycle Bin
- **4-Digit App PIN Lock**: SHA-256 hashed PIN with frosted-glass keypad and auto-lock after 30s in the background.
- **Privacy Eye Toggle (`👁️`)**: Hide or reveal balances and wallet amounts with one tap.
- **30-Day Recycle Bin (`রিসাইকেল বিন`)**: Deleted transactions, recurring bills, savings goals, and debt records stay restorable for 30 days with full history intact.
- **Full JSON Backup & Restore**: Download or restore your entire personal finance archive anytime for free.

### 7. 📱 Native Mobile App UX, Themes & Bilingual Support
- **Native Capacitor 8 Polish**: Tactile haptic feedback (`@capacitor/haptics`), frosted-glass header & bottom navigation bar, Android notch/safe-area insets, hardware back-button support, and automatic **Offline Mode Banner**.
- **Personalization**: 4 curated Fintech Accent Themes (**Indigo**, **Emerald**, **Ocean**, **Violet**), Dark/Light mode, and instant **বাংলা / English** language toggle.

---

## 🇧🇩 বাংলা বিবরণ ও প্রধান সুবিধাসমূহ

**আমারহিসাব (AmarHishab)** আপনার ব্যক্তিগত আয়-ব্যয়, ওয়ালেট ব্যালেন্স, মাসিক বাজেট, মেস মিল ও দেনা-পাওনার হিসাবকে সহজ, ডিজিটাল এবং সুরক্ষিত রাখার একটি সম্পূর্ণ ফ্রি ব্যক্তিগত ফিনটেক অ্যাপ।

### 🌟 প্রধান সুবিধাসমূহ:
1. **একাউন্টভিত্তিক ওয়ালেট ব্যালেন্স ও ম্যানুয়াল অ্যাডজাস্ট**: নগদ, বিকাশ, নগদ (Nagad), রকেট ও ব্যাংক একাউন্টের আলাদা লাইভ ব্যালেন্স দেখুন এবং যেকোনো কার্ডে ট্যাপ করে বাস্তব ব্যালেন্স মিলিয়ে নিন।
2. **দেনা-পাওনাসহ নিট ব্যালেন্স ও ১-ক্লিক সেটেল**: বর্তমান ব্যালেন্সের সাথে মোট পাওনা ও দেনা মিলিয়ে নিট সম্পদ দেখুন; চাইলে ওয়ালেট সিঙ্ক, ১-ক্লিক সেটেল, ম্যানুয়াল রিকনসাইল, WhatsApp/SMS তাগাদা এবং PDF খতিয়ান ডাউনলোড করুন।
3. **ক্যালেন্ডার ভিউ, ক্যাটাগরি বাজেট ও ৬ মাসের গ্রাফ**: প্রতিদিনের আয়-ব্যয় ক্যালেন্ডারে দেখুন, ক্যাটাগরি অনুযায়ী বাজেট ও দৈনিক খরচযোগ্য সীমা জানুন, এবং ৬ মাসের আয়-ব্যয়ের ধারা ও মাস শেষে আনুমানিক ব্যালেন্স দেখুন।
4. **মেস ও গ্রুপ বিল ভাগ**: মেসের মিল রেট ও কে কত পাবে/দিবে তা মুহূর্তেই হিসাব করে WhatsApp-এ শেয়ার করুন বা দেনা-পাওনায় যুক্ত করুন।
5. **ভয়েস ইনপুট, ক্যালকুলেটর, রসিদ ও SMS পার্সার**: মুখে বলে লেনদেন লিখুন, অ্যামাউন্ট বক্সেই `250+180` যোগ করুন, রসিদের ছবি যুক্ত করুন, অথবা বিকাশ/নগদ/ব্যাংকের SMS পেস্ট করে অটো লেনদেন তৈরি করুন।
6. **৪-সংখ্যার PIN লক, ৩০ দিনের রিসাইকেল বিন ও JSON ব্যাকআপ**: অ্যাপে PIN লক দিন, চোখের আইকনে ব্যালেন্স লুকান, ভুল করে মুছে ফেলা রেকর্ড রিসাইকেল বিন থেকে ফিরিয়ে আনুন এবং সম্পূর্ণ ডাটা JSON ব্যাকআপ রাখুন।
7. **অ্যান্ড্রয়েড অ্যাপ ও লাইভ ওয়েবসাইট**:
   - লাইভ ওয়েবসাইট: [https://amarhishab.web.app/](https://amarhishab.web.app/)
   - অ্যান্ড্রয়েড APK: [AmarHishab-Release.apk](https://github.com/lurek/AmarHishab/releases/latest/download/AmarHishab-Release.apk)

---

## 🛠️ Tech Stack & Architecture

| Component | Technologies Used |
|---|---|
| **Frontend UI/UX** | Semantic HTML5, CSS3 Custom Properties, 4 Accent Themes, Frosted Glass Mobile Shell, Font Awesome 6, Chart.js |
| **Client Engine** | Vanilla JavaScript (ES6+), PWA Service Worker (`sw.js`), Web Speech API, Web Crypto SHA-256, jsPDF, SheetJS |
| **Backend & Security** | Google Firebase Authentication, Cloud Firestore (Owner-Scoped Rules + Composite Indexes), Firebase Hosting (CSP/Security Headers) |
| **Mobile Runtime** | Capacitor 8 (`@capacitor/android`, `@capacitor/app`, `@capacitor/haptics`) |
| **Testing & CI/CD** | Node Built-in Test Runner (`npm test`), GitHub Actions (Ubuntu Latest, Node.js 22 LTS, Java JDK 21, Secret-Signed Gradle Release Build) |

---

## 🚀 Getting Started & Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (Version >= 22.0.0 required for Capacitor 8)
- Java JDK 21 & Android SDK (if building APK locally; or use GitHub Actions for zero-setup cloud build)
- Firebase CLI (`npm install -g firebase-tools`)

### Installation & Testing
```bash
# 1. Clone the repository
git clone https://github.com/lurek/AmarHishab.git
cd AmarHishab

# 2. Install dependencies
npm install

# 3. Run automated quality & security tests
npm test

# 4. Serve locally
npx serve public/
```

### Android Sync
```bash
npx cap sync android
```

---

## ☁️ Continuous Deployment & Automated Builds

- **Android APK Build**: Automated on every push to `main` branch via [.github/workflows/build-apk.yml](.github/workflows/build-apk.yml), running `npm test` before signing the release APK using GitHub Actions Secrets (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`). Releases are published directly to GitHub Releases with a static download link:
  `https://github.com/lurek/AmarHishab/releases/latest/download/AmarHishab-Release.apk`
- **Firebase Hosting Auto-Deploy**: Managed via [.github/workflows/firebase-deploy.yml](.github/workflows/firebase-deploy.yml). Deploys `public/` directory to `amarhishab.web.app` automatically on merge.

---

## ⚖️ License, Copyright & Terms of Use / স্বত্বাধিকার ও লাইসেন্স নীতি

**Copyright (c) 2026 MD. Tanvir Ahamed Siddike. All Rights Reserved.**

This project is licensed under the **GNU General Public License v3.0 (GPLv3)** with **Mandatory Attribution & Name Protection Addendum**:

### 🛡️ Attribution & Anti-Plagiarism Notice:
1. **Mandatory Credit & Attribution**: Any person or organization who copies, forks, modifies, redistributes, or publicly deploys this software (or substantial portions thereof) **MUST preserve prominent and legible attribution** to the original author:
   - **Author**: **MD. Tanvir Ahamed Siddike**
   - **GitHub**: [https://github.com/lurek](https://github.com/lurek)
   - **Profile**: [https://facebook.com/tanviras615](https://facebook.com/tanviras615)
   - **Repository**: [https://github.com/lurek/AmarHishab](https://github.com/lurek/AmarHishab)
2. **No Rebranding / Name Removal**: You may **NOT** remove, hide, or alter the developer credit section in the application settings, UI footer, about dialogs, or source code comments without explicit prior written authorization from the author.
3. **Open Source Reciprocity**: If you modify and distribute this software, your modified source code must also be made publicly available under the terms of GPLv3.

---

## 👨‍💻 Developer & Maintainer

<table border="0">
  <tr>
    <td align="center" width="120">
      <img src="https://github.com/lurek.png" width="90" style="border-radius: 50%; border: 2px solid #4f46e5;" /><br>
      <b>MD. Tanvir Ahamed Siddike</b>
    </td>
    <td>
      <ul>
        <li><b>GitHub:</b> <a href="https://github.com/lurek">@lurek</a></li>
        <li><b>Facebook:</b> <a href="https://facebook.com/tanviras615">MD. Tanvir Ahamed Siddike</a></li>
        <li><b>Email:</b> <a href="mailto:lurek615@gmail.com">lurek615@gmail.com</a></li>
        <li><b>Web App:</b> <a href="https://amarhishab.web.app/">amarhishab.web.app</a></li>
        <li><b>Role:</b> Founder & Lead Software Engineer</li>
      </ul>
    </td>
  </tr>
</table>

<div align="center">
  <sub>Made with ❤️ in Bangladesh for seamless personal finance management.</sub>
</div>
