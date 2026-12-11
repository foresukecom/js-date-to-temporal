# Date vs Temporal 比較サンプル集

**従来のJavaScript `Date`と次世代API `Temporal`を徹底比較！**

JavaScriptの時刻操作は長年`Date`オブジェクトに依存してきましたが、多くの問題を抱えています。このリポジトリでは、次世代のTemporal APIと従来のDateを**実際のコード**で比較し、Temporalの利点を体感できます。

## 🎯 このリポジトリの特徴

- ✅ **11の観点でDate vs Temporalを並べて比較**
- ✅ **実際に動作するコードで違いを体感**
- ✅ **Temporalの全機能を網羅した8つのサンプル**
- ✅ **実用的な使用例も多数収録**
- ✅ **日本語による詳細な解説**

## ⚠️ 重要：Temporalについて

> **Temporal APIはまだ正式リリースされていません（2026年2月時点）**

### 現在の状況
- 📋 **Stage 3提案** - TC39プロセスで仕様策定中
- ❌ **ネイティブサポートなし** - Node.js・ブラウザには未実装
- ✅ **polyfillで利用可能** - このプロジェクトで使用中

### このリポジトリでの対応
このプロジェクトでは **[@js-temporal/polyfill](https://github.com/js-temporal/temporal-polyfill)** を使用しています。

```javascript
// すべてのサンプルでpolyfillを使用
import { Temporal } from '@js-temporal/polyfill';
```

### 本番環境での使用について
- ⚠️ **API変更の可能性** - Stage 3のため、まだ仕様変更の可能性あり
- ✅ **polyfillは安定** - 本番環境でも使用可能（自己責任で）
- 📦 **バンドルサイズ** - 約40-50KB（gzip後）の追加
- 🔮 **将来**: Stage 4確定後、ブラウザ・Node.jsに実装予定

詳細は「[技術情報](#-技術情報)」セクションを参照してください。

## 🛠️ 開発環境

Node.js は Nix（`flake.nix`）で用意します。ホストに直接インストールする必要はありません。

前提: [Nix](https://determinate.systems/nix-installer/) と [direnv](https://direnv.net/) がホストに入っていること。

```bash
direnv allow   # 初回のみ。以降はディレクトリに入るだけで環境が有効になる
# direnv を使わない場合は nix develop
```

VS Code では拡張機能 `mkhl.direnv` を入れると、エディタからも同じ環境が使えます。

## 🚀 クイックスタート

```bash
# 依存関係をインストール
npm install

# まずはこれ！Date vs Temporal の比較を実行
npm run compare

# または個別のサンプルを実行
npm run 01  # Temporal.Now
npm run 02  # PlainDate
# ... など

# すべてのサンプルを実行
npm run all
```

## 🌟 メインコンテンツ：Date vs Temporal 比較

**[09-comparison-with-date.js](examples/09-comparison-with-date.js)** - 必見！

従来の`Date`とTemporalを11の観点で徹底比較：

### 比較内容

| # | 項目 | Dateの問題点 | Temporalの利点 |
|---|------|------------|--------------|
| 1 | **現在の日時を取得** | 限定的な取得方法 | 用途別に明確な型で取得可能 |
| 2 | **特定の日時を作成** | 月が0始まり（0=1月） | 月は1始まりで直感的 |
| 3 | **文字列から作成** | タイムゾーン処理が曖昧 | 明確な型で安全に処理 |
| 4 | **各要素を取得** | getFullYear()など冗長 | year, month など簡潔 |
| 5 | **日時の計算** | setメソッドで元の値が変更 | add/subtractで新しい値を返す |
| 6 | **複雑な計算** | 複数のsetメソッドが必要 | 一度に複数単位を指定可能 |
| 7 | **2つの日時の差** | ミリ秒計算が必要でエラーが起きやすい | until/sinceで様々な単位で取得 |
| 8 | **フォーマット** | 手動で整形が必要 | 日付・時刻を型安全に分離 |
| 9 | **タイムゾーン** | 操作が限定的 | 簡単に変換・操作可能 |
| 10 | **イミュータブル性** | ⚠️ ミュータブルで予期しない変更 | ✓ イミュータブルで安全 |
| 11 | **実用例（年齢計算）** | 複雑な条件分岐が必要 | シンプルで分かりやすい |

### 実行例

```bash
npm run compare
```

<details>
<summary>出力例を見る</summary>

```
【1】現在の日時を取得

■ Date の場合:
new Date(): 2026-02-14T14:30:21.215Z
⚠️ 限定的な取得方法

■ Temporal の場合:
Instant: 2026-02-14T14:30:21.215421203Z
PlainDate: 2026-02-14
PlainTime: 23:30:21.219421219
ZonedDateTime: 2026-02-14T23:30:21.216421215+09:00[Asia/Tokyo]
✓ 用途に応じて明確に取得できる！

【2】特定の日時を作成（2026年2月14日 15:30:00）

■ Date の場合:
new Date(2026, 1, 14, 15, 30, 0)  // ← 2月なのに1を指定！
⚠️ 月は0始まりで分かりにくい

■ Temporal の場合:
new PlainDateTime(2026, 2, 14, 15, 30, 0)  // ← 2月は2
✓ 月は1始まりで直感的！
```

</details>

## 📚 Temporal 完全ガイド

Dateとの比較以外にも、Temporalの全機能を網羅したサンプルを用意しています。

### [01-now.js](examples/01-now.js) - 現在の日時を取得
```bash
npm run 01
```
- Temporal.Now.instant() - 絶対的な時点
- Temporal.Now.plainDateISO() - 日付のみ
- Temporal.Now.plainTimeISO() - 時刻のみ
- Temporal.Now.zonedDateTimeISO() - タイムゾーン付き日時

### [02-plain-date.js](examples/02-plain-date.js) - 日付操作
```bash
npm run 02
```
- 日付の作成（コンストラクタ、文字列、オブジェクト）
- 日付の計算（add/subtract）
- 日付の比較
- 曜日の取得

### [03-plain-time.js](examples/03-plain-time.js) - 時刻操作
```bash
npm run 03
```
- 時刻の作成
- 時刻の計算
- 12時間表記への変換
- ナノ秒精度の扱い

### [04-plain-datetime.js](examples/04-plain-datetime.js) - 日時操作
```bash
npm run 04
```
- PlainDateとPlainTimeの結合
- 日時の計算
- 時刻の丸め処理
- タイムゾーン付き日時への変換

### [05-zoned-datetime.js](examples/05-zoned-datetime.js) - タイムゾーン
```bash
npm run 05
```
- タイムゾーン間の変換
- 夏時間（DST）を考慮した計算
- グローバル会議時間の調整
- フライト時刻の計算

### [06-duration.js](examples/06-duration.js) - 期間の計算
```bash
npm run 06
```
- 期間の作成（ISO 8601形式）
- 期間の計算（加算、減算）
- 単位変換（秒、分、時間、日、週）
- 作業時間の集計

### [07-instant.js](examples/07-instant.js) - 絶対的な時点
```bash
npm run 07
```
- エポック秒・ミリ秒からの変換
- タイムゾーン付き日時への変換
- Dateオブジェクトとの相互変換
- パフォーマンス測定

### [08-practical-examples.js](examples/08-practical-examples.js) - 実用例
```bash
npm run 08
```
- 営業時間チェック
- サブスクリプション請求日計算
- 年齢計算
- イベントカウントダウン
- グローバル会議のスケジューリング
- 作業時間トラッカー
- リマインダー機能
- ログのソート
- 定期イベントの計算

## ❓ なぜTemporal？Date の問題点

### Dateの主な問題

1. **ミュータブル（変更可能）** - 予期しないバグの原因に
```javascript
const date = new Date(2026, 1, 14);
const copy = date;  // 参照のコピー
copy.setDate(21);
console.log(date);  // 元の値も変わってしまう！
```

2. **月が0始まり** - 直感に反する
```javascript
new Date(2026, 1, 14)  // 2月14日（1=2月）
new Date(2026, 0, 1)   // 1月1日（0=1月）
```

3. **タイムゾーン処理が不完全**
```javascript
// タイムゾーンの変換が困難
// getTimezoneOffset() しか提供されていない
```

4. **型の区別がない** - 日付のみ・時刻のみを扱えない
```javascript
// Dateは常に日時を持つ
// 日付だけ、時刻だけを扱う方法がない
```

### Temporalの解決策

1. **イミュータブル** - 安全で予測可能
```javascript
const date = Temporal.PlainDate.from('2026-02-14');
const modified = date.add({ days: 7 });
// dateは変更されず、新しいオブジェクトが返る
```

2. **月は1-12** - 直感的
```javascript
new Temporal.PlainDate(2026, 2, 14)  // 2月14日（2=2月）
new Temporal.PlainDate(2026, 1, 1)   // 1月1日（1=1月）
```

3. **完全なタイムゾーンサポート**
```javascript
const tokyo = Temporal.ZonedDateTime.from({
  year: 2026, month: 2, day: 14, hour: 15,
  timeZone: 'Asia/Tokyo'
});
const ny = tokyo.withTimeZone('America/New_York');
```

4. **用途別の型** - 型安全
```javascript
Temporal.PlainDate      // 日付のみ（2026-02-14）
Temporal.PlainTime      // 時刻のみ（15:30:00）
Temporal.PlainDateTime  // タイムゾーンなし日時
Temporal.ZonedDateTime  // タイムゾーン付き日時
Temporal.Duration       // 期間
Temporal.Instant        // 絶対的な時点（UTC）
```

## 📖 Temporal API の基本

### 主要な型

```javascript
// 現在の日時を取得
const now = Temporal.Now.instant();
const today = Temporal.Now.plainDateISO();

// 日付のみ（タイムゾーンなし）
const date = new Temporal.PlainDate(2026, 2, 14);

// 時刻のみ（タイムゾーンなし）
const time = new Temporal.PlainTime(14, 30, 0);

// 日時（タイムゾーンなし）
const datetime = new Temporal.PlainDateTime(2026, 2, 14, 14, 30, 0);

// タイムゾーン付き日時
const zoned = Temporal.ZonedDateTime.from({
  year: 2026, month: 2, day: 14,
  hour: 14, minute: 30,
  timeZone: 'Asia/Tokyo'
});

// 期間
const duration = Temporal.Duration.from({ hours: 2, minutes: 30 });

// 絶対的な時点（常にUTC）
const instant = Temporal.Instant.fromEpochSeconds(1700000000);
```

### よくある使用例

#### 日付の比較
```javascript
const date1 = Temporal.PlainDate.from('2026-02-14');
const date2 = Temporal.PlainDate.from('2026-12-25');

if (Temporal.PlainDate.compare(date1, date2) < 0) {
  console.log('date1 is earlier');
}
```

#### 日数の計算
```javascript
const start = Temporal.PlainDate.from('2026-01-01');
const end = Temporal.PlainDate.from('2026-12-31');
const days = start.until(end).total({ unit: 'days' });
console.log(`${days}日間`);
```

#### タイムゾーンの変換
```javascript
const tokyo = Temporal.ZonedDateTime.from({
  year: 2026, month: 2, day: 14,
  hour: 15, minute: 0,
  timeZone: 'Asia/Tokyo'
});

const ny = tokyo.withTimeZone('America/New_York');
console.log(`東京 ${tokyo.hour}:00 = NY ${ny.hour}:00`);
```

## 🔧 技術情報

### Temporalの実装状況（2026年2月時点）

#### ネイティブサポート
| 環境 | サポート状況 | 補足 |
|------|------------|------|
| Node.js | ❌ 未実装 | v24でも未対応 |
| Chrome/Edge | ❌ 未実装 | 開発中 |
| Firefox | ❌ 未実装 | 開発中 |
| Safari | ❌ 未実装 | 開発中 |
| Deno | ❌ 未実装 | - |
| Bun | ❌ 未実装 | - |

#### Polyfillでの対応

このプロジェクトでは **[@js-temporal/polyfill](https://github.com/js-temporal/temporal-polyfill)** を使用しています。

```bash
# インストール
npm install @js-temporal/polyfill
```

```javascript
// 使用方法
import { Temporal } from '@js-temporal/polyfill';

const now = Temporal.Now.instant();
const date = Temporal.PlainDate.from('2026-02-15');
```

#### Polyfillの特徴
- ✅ **完全な実装** - Temporal APIの全機能をサポート
- ✅ **高品質** - TC39提案に基づく公式実装
- ✅ **本番利用可能** - 多くのプロジェクトで使用実績あり
- ⚠️ **バンドルサイズ** - 約40-50KB（gzip後）
- ⚠️ **API変更の可能性** - Stage 3のため、まだ仕様変更の可能性あり

### 対応環境

- **Node.js**: 14以降（ES Modules対応）
- **ブラウザ**: モダンブラウザすべて（polyfill使用）
  - Chrome 90+
  - Firefox 88+
  - Safari 14+
  - Edge 90+
- **その他**: Deno、Bun（polyfill使用）

### 将来のネイティブサポート

```javascript
// 現在（polyfill使用）
import { Temporal } from '@js-temporal/polyfill';
const now = Temporal.Now.instant();

// 将来（ネイティブサポート後）
// グローバルのTemporalオブジェクトを使用
const now = Temporal.Now.instant();
```

**Stage 4確定後、数年以内にブラウザ・Node.jsに実装される見込みです。**

## 📚 参考リンク

- [Temporal提案（GitHub）](https://github.com/tc39/proposal-temporal)
- [Temporal公式ドキュメント](https://tc39.es/proposal-temporal/docs/)
- [Temporal Cookbook](https://tc39.es/proposal-temporal/docs/cookbook.html)
- [@js-temporal/polyfill](https://github.com/js-temporal/temporal-polyfill)

## 🎓 学習の進め方

### 初めての方

1. **まず比較を見る** - `npm run compare` で DateとTemporalの違いを理解
2. **基本から学ぶ** - `npm run 01` から順番に実行して基本概念を理解
3. **実用例を見る** - `npm run 08` で実際の使用例を確認

### 既にDateを使っている方

1. **比較サンプルで移行のメリットを確認** - `npm run compare`
2. **該当する機能のサンプルを確認**
   - 日付操作 → `npm run 02`
   - タイムゾーン → `npm run 05`
   - 期間計算 → `npm run 06`
3. **実用例で実装パターンを学習** - `npm run 08`

## 🤝 コントリビューション

このプロジェクトへの貢献を歓迎します！

- バグ報告
- 新しいサンプルの追加
- ドキュメントの改善
- 翻訳

## 📄 ライセンス

MIT

---

**Date からTemporal へ - より安全で直感的な時刻操作を！** 🚀
