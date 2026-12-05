import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal.Duration - 期間を扱う ===\n');

// Durationの作成
const duration1 = Temporal.Duration.from({
  hours: 2,
  minutes: 30,
  seconds: 15
});
console.log('期間の作成:', duration1.toString());

// 文字列から作成（ISO 8601形式）
const duration2 = Temporal.Duration.from('PT5H30M'); // 5時間30分
console.log('文字列から作成:', duration2.toString());

const duration3 = Temporal.Duration.from('P3DT4H'); // 3日4時間
console.log('日数を含む期間:', duration3.toString());

const duration4 = Temporal.Duration.from('P1Y2M10D'); // 1年2ヶ月10日
console.log('年月を含む期間:', duration4.toString());

// より詳細なDuration
const duration5 = Temporal.Duration.from({
  years: 1,
  months: 2,
  weeks: 3,
  days: 4,
  hours: 5,
  minutes: 6,
  seconds: 7,
  milliseconds: 8,
  microseconds: 9,
  nanoseconds: 10
});
console.log('詳細な期間:', duration5.toString());

// Durationの各要素を取得
console.log('\n期間の要素:');
console.log('年:', duration4.years);
console.log('月:', duration4.months);
console.log('日:', duration4.days);
console.log('時:', duration1.hours);
console.log('分:', duration1.minutes);
console.log('秒:', duration1.seconds);

// Durationの計算
console.log('\nDurationの計算:');
const sum = duration1.add(duration2);
console.log(`${duration1} + ${duration2} =`, sum.toString());

const diff = duration2.subtract(duration1);
console.log(`${duration2} - ${duration1} =`, diff.toString());

// 負のDuration
const negative = duration1.negated();
console.log('負の期間:', negative.toString());

// Durationの絶対値
const absolute = negative.abs();
console.log('絶対値:', absolute.toString());

// 単位変換と合計値の取得
console.log('\n単位変換:');
const workTime = Temporal.Duration.from({ hours: 8, minutes: 30 });
console.log('勤務時間:', workTime.toString());
console.log('→ 分:', workTime.total({ unit: 'minutes' }), '分');
console.log('→ 秒:', workTime.total({ unit: 'seconds' }), '秒');

// 日数の計算
const projectDuration = Temporal.Duration.from({ days: 45 });
const projectStart = Temporal.PlainDate.from('2026-01-01');
console.log('\nプロジェクト期間:', projectDuration.toString());
console.log('→ 週:', projectDuration.total({ unit: 'weeks', relativeTo: projectStart }).toFixed(2), '週');
console.log('→ 時間:', projectDuration.total({ unit: 'hours' }), '時間');

// 期間の丸め
console.log('\n期間の丸め:');
const precise = Temporal.Duration.from({ hours: 2, minutes: 47, seconds: 33 });
console.log('元の期間:', precise.toString());

const roundedHour = precise.round({ largestUnit: 'hours', smallestUnit: 'hours' });
console.log('時間単位に丸め:', roundedHour.toString());

const roundedMinute = precise.round({ smallestUnit: 'minutes' });
console.log('分単位に丸め:', roundedMinute.toString());

// 日付への期間の適用
console.log('\n日付への適用:');
const startDate = Temporal.PlainDate.from('2026-01-01');
const period = Temporal.Duration.from({ months: 3, days: 15 });
const endDate = startDate.add(period);
console.log('開始日:', startDate.toString());
console.log('期間:', period.toString());
console.log('終了日:', endDate.toString());

// 2つの日付/時刻間の期間を計算
console.log('\n期間の計算:');
const date1 = Temporal.PlainDateTime.from('2026-01-01T09:00:00');
const date2 = Temporal.PlainDateTime.from('2026-03-15T17:30:00');
const elapsed = date1.until(date2, { largestUnit: 'days' });
console.log(`${date1}から${date2}まで:`, elapsed.toString());
console.log('→ 日数:', elapsed.total({ unit: 'days' }), '日');
console.log('→ 時間数:', elapsed.total({ unit: 'hours' }), '時間');

// 期間の比較
console.log('\n期間の比較:');
const dur1 = Temporal.Duration.from({ hours: 2 });
const dur2 = Temporal.Duration.from({ minutes: 120 });
console.log('2時間:', dur1.toString());
console.log('120分:', dur2.toString());
console.log('合計秒数で比較 - 等しい?:',
  dur1.total({ unit: 'seconds' }) === dur2.total({ unit: 'seconds' }));

// 実用例: 作業時間の集計
console.log('\n実用例: 作業時間の集計');
const tasks = [
  Temporal.Duration.from({ hours: 2, minutes: 30 }),
  Temporal.Duration.from({ hours: 1, minutes: 45 }),
  Temporal.Duration.from({ hours: 3, minutes: 15 }),
  Temporal.Duration.from({ minutes: 50 })
];

let totalWork = Temporal.Duration.from({ hours: 0 });
tasks.forEach((task, index) => {
  console.log(`タスク${index + 1}: ${task}`);
  totalWork = totalWork.add(task);
});

console.log('\n合計作業時間:', totalWork.toString());
console.log('→', totalWork.total({ unit: 'hours' }).toFixed(2), '時間');

// SLA（サービスレベル契約）の期限計算
console.log('\n実用例: SLA期限計算');
const incidentReported = Temporal.ZonedDateTime.from({
  year: 2026,
  month: 2,
  day: 14,
  hour: 10,
  minute: 30,
  timeZone: 'Asia/Tokyo'
});
const slaResponse = Temporal.Duration.from({ hours: 4 }); // 4時間以内に対応
const deadline = incidentReported.add(slaResponse);

console.log('インシデント報告:', incidentReported.toString());
console.log('SLA応答時間:', slaResponse.toString());
console.log('対応期限:', deadline.toString());
