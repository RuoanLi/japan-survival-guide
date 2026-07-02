# 🗾 日本生存手册 Japan Survival Guide

**[🇬🇧 English](#-english) · [🇨🇳 中文](#-中文) · [🇯🇵 日本語](#-日本語)**

A structured handbook site walking newcomers through the confusing parts of
moving to and living in Japan — residency, banking, housing, visas,
healthcare, daily life, phones, and emergencies. 🏯

> ℹ️ The app's actual content is currently written in **Simplified Chinese
> only** (no in-app language switcher yet) — this README describes the
> project in three languages, but the site itself isn't trilingual today.

---

## 🇬🇧 English

### ✨ What it is

A Next.js content site — essentially a categorized wiki/handbook — for
Chinese-speaking newcomers relocating to Japan long-term. It walks users
through the bureaucratic and daily-life processes that are normally
confusing to navigate in a Japanese-only system.

### 📚 Pages & content

- **Home page** — hero banner, a "must-do within 14 days of arrival"
  callout (residence registration / health insurance / My Number), and a
  grid of category cards.
- **Category detail pages** — breadcrumb, auto-generated table of
  contents, and a list of guide sections, each of which can include plain
  content, numbered steps, required documents 📄, tips 💡, and warnings ⚠️.
- **8 categories**, all currently populated:
  - 🏠 入境第一步 (First steps: residence registration, My Number, national health insurance)
  - 🏦 银行开户 (Bank account opening — comparisons + step-by-step guide)
  - 🏡 租房指南 (Housing — costs, guarantor system, move-out)
  - 📋 签证与在留资格 (Visa / residence status, renewal, PR)
  - 🏥 医疗与就医 (Healthcare system, finding Chinese-speaking doctors, night/emergency care)
  - 🛒 日常生活 (Garbage sorting, transit/IC cards, shopping)
  - 📱 手机与网络 (Carrier comparison, SIM, home internet)
  - 🆘 紧急情况 (Emergency numbers, police reports, disaster response)

### 🛠️ Tech stack

Next.js 16 (App Router, static generation via `generateStaticParams`),
React 19, TypeScript 5, Tailwind CSS v4. No database or CMS — all content
lives as typed data in `data/categories.ts`.

### 🚀 Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run start
npm run lint
```

---

## 🇨🇳 中文

### ✨ 项目简介

一个用 Next.js 搭建的内容站点——本质上是一本分类整理好的生存手册/百科，
面向准备长期定居日本的中文使用者，帮你理清那些在纯日语系统里很容易搞不清楚的
行政手续和日常生活流程。

### 📚 页面与内容

- **首页** —— 顶部横幅、"抵日 14 天内必须办的事"提示（住民票登记 /
  国民健康保险 / My Number），以及分类卡片网格。
- **分类详情页** —— 面包屑导航、自动生成的目录，以及一系列指南板块，
  每个板块可以包含正文、编号步骤、所需材料 📄、实用贴士 💡 和注意事项 ⚠️。
- **共 8 个分类，目前全部已有内容**：
  - 🏠 入境第一步（住民票登记、My Number、国民健康保险）
  - 🏦 银行开户（各银行对比 + 邮政银行开户分步教程）
  - 🏡 租房指南（费用构成、保证人制度、退租）
  - 📋 签证与在留资格（在留资格种类、续签、变更、永住）
  - 🏥 医疗与就医（医疗体系、如何找会中文的医生、夜间/急诊）
  - 🛒 日常生活（垃圾分类、交通 IC 卡、便利店与购物）
  - 📱 手机与网络（运营商对比、SIM 卡申请、家庭宽带）
  - 🆘 紧急情况（紧急电话、报警流程、灾害应对）

### 🛠️ 技术栈

Next.js 16（App Router，通过 `generateStaticParams` 静态生成）、React 19、
TypeScript 5、Tailwind CSS v4。没有数据库或 CMS——所有内容都以带类型的数据
形式存放在 `data/categories.ts` 里。

### 🚀 运行方式

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run start
npm run lint
```

---

## 🇯🇵 日本語

### ✨ プロジェクト概要

Next.js で構築されたコンテンツサイトです——実質的には、日本に長期移住する
中国語話者向けに整理されたカテゴリー別ハンドブック/wiki で、日本語のみの
システムでは分かりにくい行政手続きや日常生活のプロセスを順を追って
説明します。

### 📚 ページとコンテンツ

- **ホームページ** —— ヒーローバナー、「来日14日以内に必須の手続き」の
  案内（住民登録 / 健康保険 / マイナンバー）、カテゴリーカードの一覧。
- **カテゴリー詳細ページ** —— パンくずリスト、自動生成される目次、
  ガイドセクションのリスト。各セクションには本文、番号付き手順、
  必要書類 📄、実用的なヒント 💡、注意事項 ⚠️ を含めることができます。
- **全8カテゴリー、すべて現在コンテンツあり**：
  - 🏠 入境第一步（来日直後の手続き：住民登録、マイナンバー、国民健康保険）
  - 🏦 银行开户（銀行比較 + ゆうちょ銀行口座開設の手順ガイド）
  - 🏡 租房指南（住居費用の内訳、保証人制度、退去）
  - 📋 签证与在留资格（在留資格の種類、更新、変更、永住）
  - 🏥 医疗与就医（医療制度、中国語対応医師の探し方、夜間/救急）
  - 🛒 日常生活（ゴミの分別、交通系ICカード、コンビニ・買い物）
  - 📱 手机与网络（キャリア比較、SIM申し込み、家庭用インターネット）
  - 🆘 紧急情况（緊急連絡先、警察への届出、災害対応）

### 🛠️ 技術スタック

Next.js 16（App Router、`generateStaticParams` による静的生成）、
React 19、TypeScript 5、Tailwind CSS v4。データベースや CMS は
使用しておらず、すべてのコンテンツは `data/categories.ts` に型付きの
データとして格納されています。

### 🚀 実行方法

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run start
npm run lint
```
