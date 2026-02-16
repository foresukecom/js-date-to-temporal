import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal.PlainTime - 時刻のみを扱う ===\n');

// 時刻の作成
const time1 = new Temporal.PlainTime(14, 30, 0); // 14:30:00
console.log('時刻の作成:', time1.toString());

// 詳細な時刻を作成（ミリ秒、マイクロ秒、ナノ秒まで）
const time2 = new Temporal.PlainTime(9, 15, 30, 500, 250, 100);
console.log('詳細な時刻:', time2.toString());

// 文字列から時刻を作成
const time3 = Temporal.PlainTime.from('18:45:30');
console.log('文字列から作成:', time3.toString());

// オブジェクトから時刻を作成
const time4 = Temporal.PlainTime.from({ hour: 23, minute: 59, second: 59 });
console.log('オブジェクトから作成:', time4.toString());

// 時刻の各要素を取得
console.log('\n時刻の要素:');
console.log('時:', time1.hour);
console.log('分:', time1.minute);
console.log('秒:', time1.second);
console.log('ミリ秒:', time1.millisecond);
console.log('マイクロ秒:', time1.microsecond);
console.log('ナノ秒:', time1.nanosecond);

// 時刻の計算
console.log('\n時刻の計算:');
const laterTime = time1.add({ hours: 2, minutes: 30 });
console.log('2時間30分後:', laterTime.toString());

const earlierTime = time1.subtract({ minutes: 45 });
console.log('45分前:', earlierTime.toString());

// 日をまたぐ計算
const lateNight = new Temporal.PlainTime(23, 30);
const nextDay = lateNight.add({ hours: 2 }); // 01:30になる
console.log('23:30の2時間後:', nextDay.toString());

// 時刻の比較
console.log('\n時刻の比較:');
console.log('time1 vs time3:', Temporal.PlainTime.compare(time1, time3));
console.log('time1 < time3:', Temporal.PlainTime.compare(time1, time3) < 0);

// 2つの時刻の差
console.log('\n時刻の差:');
const diff = time3.since(time1);
console.log(`${time1}から${time3}まで:`, diff.toString());
console.log('分数:', diff.total({ unit: 'minutes' }), '分');
console.log('秒数:', diff.total({ unit: 'seconds' }), '秒');

// 時刻の調整
console.log('\n時刻の調整:');
const modified = time1.with({ minute: 0, second: 0 }); // 時刻を00分00秒に
console.log('00分00秒に調整:', modified.toString());

// 12時間表記への変換
console.log('\n12時間表記:');
const format12Hour = (time) => {
  const hour = time.hour === 0 ? 12 : time.hour > 12 ? time.hour - 12 : time.hour;
  const period = time.hour < 12 ? 'AM' : 'PM';
  return `${hour}:${String(time.minute).padStart(2, '0')} ${period}`;
};
console.log('time1:', format12Hour(time1));
console.log('time3:', format12Hour(time3));
