import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal.PlainDate - 日付のみを扱う ===\n');

// 日付の作成
const date1 = new Temporal.PlainDate(2026, 2, 14); // 2026年2月14日
console.log('日付の作成:', date1.toString());

// 文字列から日付を作成
const date2 = Temporal.PlainDate.from('2026-12-25');
console.log('文字列から作成:', date2.toString());

// オブジェクトから日付を作成
const date3 = Temporal.PlainDate.from({ year: 2026, month: 1, day: 1 });
console.log('オブジェクトから作成:', date3.toString());

// 日付の各要素を取得
console.log('\n日付の要素:');
console.log('年:', date1.year);
console.log('月:', date1.month);
console.log('日:', date1.day);
console.log('曜日:', date1.dayOfWeek); // 1=月曜, 7=日曜
console.log('年の通算日:', date1.dayOfYear);

// 日付の計算
console.log('\n日付の計算:');
const tomorrow = date1.add({ days: 1 });
console.log('明日:', tomorrow.toString());

const nextWeek = date1.add({ weeks: 1 });
console.log('1週間後:', nextWeek.toString());

const nextMonth = date1.add({ months: 1 });
console.log('1ヶ月後:', nextMonth.toString());

const nextYear = date1.add({ years: 1 });
console.log('1年後:', nextYear.toString());

const yesterday = date1.subtract({ days: 1 });
console.log('昨日:', yesterday.toString());

// 日付の比較
console.log('\n日付の比較:');
console.log('date1 == date2:', Temporal.PlainDate.compare(date1, date2));
console.log('date1 < date2:', Temporal.PlainDate.compare(date1, date2) < 0);
console.log('date1.equals(date2):', date1.equals(date2));

// 2つの日付の差を計算
console.log('\n日付の差:');
const diff = date2.since(date1);
console.log(`${date1}から${date2}まで:`, diff.toString());
console.log('日数:', diff.total({ unit: 'days' }), '日');

// 日付の調整
console.log('\n日付の調整:');
const modified = date1.with({ day: 1 }); // 月初に変更
console.log('月初:', modified.toString());

const endOfMonth = date1.with({ day: date1.daysInMonth }); // 月末に変更
console.log('月末:', endOfMonth.toString());

// 曜日を日本語で表示
const weekdays = ['月', '火', '水', '木', '金', '土', '日'];
console.log('\n曜日:', weekdays[date1.dayOfWeek - 1] + '曜日');
