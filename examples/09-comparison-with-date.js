import { Temporal } from '@js-temporal/polyfill';

console.log('=== Date vs Temporal の比較 ===\n');

// ========================================
// 1. 現在の日時を取得
// ========================================
console.log('【1】現在の日時を取得');
console.log('\n■ Date の場合:');
const dateNow = new Date();
console.log('new Date():', dateNow);
console.log('ISO形式:', dateNow.toISOString());

console.log('\n■ Temporal の場合:');
const temporalNow = Temporal.Now.instant();
const temporalZoned = Temporal.Now.zonedDateTimeISO('Asia/Tokyo');
console.log('Instant:', temporalNow.toString());
console.log('ZonedDateTime:', temporalZoned.toString());
console.log('PlainDate:', Temporal.Now.plainDateISO().toString());
console.log('PlainTime:', Temporal.Now.plainTimeISO().toString());

// ========================================
// 2. 特定の日時を作成
// ========================================
console.log('\n【2】特定の日時を作成（2026年2月14日 15:30:00）');
console.log('\n■ Date の場合:');
// 注意: 月は0始まり（0=1月, 1=2月）
const date1 = new Date(2026, 1, 14, 15, 30, 0); // 2月は1
console.log('new Date(2026, 1, 14, 15, 30, 0):', date1);
console.log('⚠️ 月は0始まりで分かりにくい！');

console.log('\n■ Temporal の場合:');
const temporal1 = new Temporal.PlainDateTime(2026, 2, 14, 15, 30, 0); // 2月は2
console.log('new PlainDateTime(2026, 2, 14, 15, 30, 0):', temporal1.toString());
console.log('✓ 月は1始まりで直感的！');

// ========================================
// 3. 文字列から日時を作成
// ========================================
console.log('\n【3】文字列から日時を作成');
console.log('\n■ Date の場合:');
const dateFromString = new Date('2026-02-14T15:30:00');
console.log('new Date("2026-02-14T15:30:00"):', dateFromString);
console.log('⚠️ タイムゾーンの扱いが曖昧');

console.log('\n■ Temporal の場合:');
const temporalFromString = Temporal.PlainDateTime.from('2026-02-14T15:30:00');
console.log('PlainDateTime.from("2026-02-14T15:30:00"):', temporalFromString.toString());
console.log('✓ タイムゾーンなし日時として明確に扱える');

// ========================================
// 4. 日時の各要素を取得
// ========================================
console.log('\n【4】日時の各要素を取得');
const dateExample = new Date(2026, 1, 14, 15, 30, 45);
const temporalExample = new Temporal.PlainDateTime(2026, 2, 14, 15, 30, 45);

console.log('\n■ Date の場合:');
console.log('年:', dateExample.getFullYear());
console.log('月:', dateExample.getMonth(), '← 0始まり（実際は2月）');
console.log('日:', dateExample.getDate());
console.log('時:', dateExample.getHours());
console.log('分:', dateExample.getMinutes());
console.log('秒:', dateExample.getSeconds());

console.log('\n■ Temporal の場合:');
console.log('年:', temporalExample.year);
console.log('月:', temporalExample.month, '← 1始まり（2月）');
console.log('日:', temporalExample.day);
console.log('時:', temporalExample.hour);
console.log('分:', temporalExample.minute);
console.log('秒:', temporalExample.second);
console.log('✓ プロパティ名も分かりやすい（getFullYear→year）');

// ========================================
// 5. 日時の計算（1週間後）
// ========================================
console.log('\n【5】1週間後の日時を計算');
console.log('\n■ Date の場合:');
const dateBase = new Date(2026, 1, 14);
console.log('元の日付:', dateBase.toISOString().split('T')[0]);

// ミュータブル（元の値が変更される）
const dateAfterWeek = new Date(dateBase);
dateAfterWeek.setDate(dateAfterWeek.getDate() + 7);
console.log('1週間後:', dateAfterWeek.toISOString().split('T')[0]);
console.log('⚠️ setDateで元のオブジェクトが変更される（ミュータブル）');

console.log('\n■ Temporal の場合:');
const temporalBase = Temporal.PlainDate.from('2026-02-14');
console.log('元の日付:', temporalBase.toString());

// イミュータブル（元の値は変わらず、新しいオブジェクトが返る）
const temporalAfterWeek = temporalBase.add({ weeks: 1 });
console.log('1週間後:', temporalAfterWeek.toString());
console.log('元の日付は変わらない:', temporalBase.toString());
console.log('✓ イミュータブルで安全！');

// ========================================
// 6. 日時の計算（複雑な例：3ヶ月15日後）
// ========================================
console.log('\n【6】3ヶ月15日後の日時を計算');
console.log('\n■ Date の場合:');
const dateComplex = new Date(2026, 1, 14);
console.log('元の日付:', dateComplex.toISOString().split('T')[0]);

const dateAfterComplex = new Date(dateComplex);
dateAfterComplex.setMonth(dateAfterComplex.getMonth() + 3);
dateAfterComplex.setDate(dateAfterComplex.getDate() + 15);
console.log('3ヶ月15日後:', dateAfterComplex.toISOString().split('T')[0]);
console.log('⚠️ 複数のsetメソッドを呼ぶ必要があり、読みにくい');

console.log('\n■ Temporal の場合:');
const temporalComplex = Temporal.PlainDate.from('2026-02-14');
console.log('元の日付:', temporalComplex.toString());

const temporalAfterComplex = temporalComplex.add({ months: 3, days: 15 });
console.log('3ヶ月15日後:', temporalAfterComplex.toString());
console.log('✓ 一度に複数の単位を指定できて分かりやすい！');

// ========================================
// 7. 2つの日時の差を計算
// ========================================
console.log('\n【7】2つの日時の差を計算');
console.log('\n■ Date の場合:');
const date1Diff = new Date(2026, 1, 14);
const date2Diff = new Date(2026, 4, 20);
console.log('開始:', date1Diff.toISOString().split('T')[0]);
console.log('終了:', date2Diff.toISOString().split('T')[0]);

const msInDay = 24 * 60 * 60 * 1000;
const diffMs = date2Diff - date1Diff;
const diffDays = Math.floor(diffMs / msInDay);
console.log('差（日数）:', diffDays, '日');
console.log('⚠️ ミリ秒で計算する必要があり、エラーが起きやすい');

console.log('\n■ Temporal の場合:');
const temporal1Diff = Temporal.PlainDate.from('2026-02-14');
const temporal2Diff = Temporal.PlainDate.from('2026-05-20');
console.log('開始:', temporal1Diff.toString());
console.log('終了:', temporal2Diff.toString());

const diff = temporal1Diff.until(temporal2Diff);
console.log('差:', diff.toString());
console.log('差（日数）:', diff.total({ unit: 'days' }), '日');
console.log('差（週）:', diff.total({ unit: 'weeks', relativeTo: temporal1Diff }).toFixed(2), '週');
console.log('✓ 様々な単位で簡単に取得できる！');

// ========================================
// 8. 日付のフォーマット
// ========================================
console.log('\n【8】日付のフォーマット');
console.log('\n■ Date の場合:');
const dateFormat = new Date(2026, 1, 14, 15, 30, 0);
console.log('デフォルト:', dateFormat.toString());
console.log('ISO:', dateFormat.toISOString());
console.log('日付部分:', dateFormat.toISOString().split('T')[0]);
console.log('ローカル:', dateFormat.toLocaleString('ja-JP'));
console.log('⚠️ 手動でフォーマットする必要がある');

console.log('\n■ Temporal の場合:');
const temporalFormat = new Temporal.PlainDateTime(2026, 2, 14, 15, 30, 0);
console.log('デフォルト:', temporalFormat.toString());
console.log('日付部分:', temporalFormat.toPlainDate().toString());
console.log('時刻部分:', temporalFormat.toPlainTime().toString());
console.log('✓ 日付と時刻を明確に分離できる！');

// ========================================
// 9. タイムゾーンの扱い
// ========================================
console.log('\n【9】タイムゾーンの扱い');
console.log('\n■ Date の場合:');
const dateTimezone = new Date('2026-02-14T15:00:00');
console.log('ローカル時刻:', dateTimezone.toString());
console.log('UTC時刻:', dateTimezone.toUTCString());
console.log('タイムゾーンオフセット（分）:', dateTimezone.getTimezoneOffset());
console.log('⚠️ タイムゾーンの操作が限定的');

console.log('\n■ Temporal の場合:');
const temporalTokyo = Temporal.ZonedDateTime.from({
  year: 2026, month: 2, day: 14, hour: 15,
  timeZone: 'Asia/Tokyo'
});
console.log('東京:', temporalTokyo.toString());
console.log('→ ニューヨーク:', temporalTokyo.withTimeZone('America/New_York').toString());
console.log('→ ロンドン:', temporalTokyo.withTimeZone('Europe/London').toString());
console.log('✓ タイムゾーン間の変換が簡単！');

// ========================================
// 10. イミュータブル vs ミュータブル
// ========================================
console.log('\n【10】イミュータブル vs ミュータブル');
console.log('\n■ Date の場合（ミュータブル）:');
const dateOriginal = new Date(2026, 1, 14);
console.log('元の日付:', dateOriginal.toISOString().split('T')[0]);

const dateCopy = dateOriginal; // 参照をコピー
dateCopy.setDate(dateCopy.getDate() + 7);
console.log('コピーを変更後:', dateCopy.toISOString().split('T')[0]);
console.log('元の日付も変わる:', dateOriginal.toISOString().split('T')[0]);
console.log('⚠️ 予期しない変更が起こりやすい！');

console.log('\n■ Temporal の場合（イミュータブル）:');
const temporalOriginal = Temporal.PlainDate.from('2026-02-14');
console.log('元の日付:', temporalOriginal.toString());

const temporalModified = temporalOriginal.add({ days: 7 }); // 新しいオブジェクト
console.log('変更後の日付:', temporalModified.toString());
console.log('元の日付は不変:', temporalOriginal.toString());
console.log('✓ 安全で予測可能！');

// ========================================
// 11. 実用例：年齢計算
// ========================================
console.log('\n【11】実用例：年齢計算（生年月日: 1990-05-15）');
console.log('\n■ Date の場合:');
const birthDate = new Date(1990, 4, 15); // 5月は4
const today = new Date();
let age = today.getFullYear() - birthDate.getFullYear();
const monthDiff = today.getMonth() - birthDate.getMonth();
if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
  age--;
}
console.log('年齢:', age, '歳');
console.log('⚠️ 複雑な条件分岐が必要');

console.log('\n■ Temporal の場合:');
const birthDateTemporal = Temporal.PlainDate.from('1990-05-15');
const todayTemporal = Temporal.Now.plainDateISO();
const ageTemporal = birthDateTemporal.until(todayTemporal, { largestUnit: 'years' });
console.log('年齢:', ageTemporal.years, '歳');
console.log('✓ シンプルで分かりやすい！');

// ========================================
// まとめ
// ========================================
console.log('\n' + '='.repeat(60));
console.log('【まとめ】Temporal の利点');
console.log('='.repeat(60));
console.log('✓ イミュータブル - 予期しない変更を防ぐ');
console.log('✓ 直感的なAPI - 月は1-12、分かりやすいプロパティ名');
console.log('✓ 型安全 - 日付・時刻・日時を明確に区別');
console.log('✓ タイムゾーン対応 - 簡単に変換できる');
console.log('✓ 簡単な計算 - add/subtractで複数単位を一度に指定可能');
console.log('✓ 正確な差分計算 - 様々な単位で取得できる');
console.log('='.repeat(60));
