import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal.PlainDateTime - タイムゾーンなしの日時 ===\n');

// 日時の作成
const dt1 = new Temporal.PlainDateTime(2026, 2, 14, 14, 30, 0);
console.log('日時の作成:', dt1.toString());

// 文字列から日時を作成
const dt2 = Temporal.PlainDateTime.from('2026-12-25T18:00:00');
console.log('文字列から作成:', dt2.toString());

// オブジェクトから日時を作成
const dt3 = Temporal.PlainDateTime.from({
  year: 2026,
  month: 1,
  day: 1,
  hour: 0,
  minute: 0,
  second: 0
});
console.log('オブジェクトから作成:', dt3.toString());

// PlainDateとPlainTimeから作成
const date = new Temporal.PlainDate(2026, 3, 15);
const time = new Temporal.PlainTime(9, 30);
const dt4 = date.toPlainDateTime(time);
console.log('DateとTimeから作成:', dt4.toString());

// 日時の各要素を取得
console.log('\n日時の要素:');
console.log('年:', dt1.year);
console.log('月:', dt1.month);
console.log('日:', dt1.day);
console.log('時:', dt1.hour);
console.log('分:', dt1.minute);
console.log('秒:', dt1.second);

// 日付と時刻の取得
console.log('\n日付と時刻の分離:');
console.log('日付部分:', dt1.toPlainDate().toString());
console.log('時刻部分:', dt1.toPlainTime().toString());

// 日時の計算
console.log('\n日時の計算:');
const later = dt1.add({ days: 7, hours: 3, minutes: 30 });
console.log('7日3時間30分後:', later.toString());

const earlier = dt1.subtract({ months: 1, hours: 2 });
console.log('1ヶ月2時間前:', earlier.toString());

// 日時の比較
console.log('\n日時の比較:');
console.log('dt1 vs dt2:', Temporal.PlainDateTime.compare(dt1, dt2));
console.log('dt1 < dt2:', Temporal.PlainDateTime.compare(dt1, dt2) < 0);

// 2つの日時の差
console.log('\n日時の差:');
const diff = dt2.since(dt1, { largestUnit: 'days' });
console.log(`${dt1}から${dt2}まで:`, diff.toString());
console.log('時間数:', diff.total({ unit: 'hours' }), '時間');
console.log('日数:', diff.total({ unit: 'days' }), '日');

// 日時の調整
console.log('\n日時の調整:');
const modified = dt1.with({
  day: 1,
  hour: 0,
  minute: 0,
  second: 0
}); // 月初の0時に変更
console.log('月初0時に調整:', modified.toString());

// 四捨五入
console.log('\n時刻の丸め:');
const rounded = dt1.round({ smallestUnit: 'hour', roundingMode: 'halfExpand' });
console.log('時間単位に丸め:', rounded.toString());

const roundedMinute = dt1.round({ smallestUnit: 'minute' });
console.log('分単位に丸め:', roundedMinute.toString());

// タイムゾーン付き日時への変換
console.log('\nタイムゾーン付き日時への変換:');
const zonedDT = dt1.toZonedDateTime('Asia/Tokyo');
console.log('東京タイムゾーン:', zonedDT.toString());

// 実用的な使用例
console.log('\n実用例: 営業時間のチェック');
const businessStart = Temporal.PlainTime.from('09:00:00');
const businessEnd = Temporal.PlainTime.from('18:00:00');
const currentTime = new Temporal.PlainTime(15, 30);

const isBusinessHours =
  Temporal.PlainTime.compare(currentTime, businessStart) >= 0 &&
  Temporal.PlainTime.compare(currentTime, businessEnd) < 0;

console.log(`現在時刻 ${currentTime} は営業時間${isBusinessHours ? '内' : '外'}です`);
