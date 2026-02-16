import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal.Now - 現在の日時を取得 ===\n');

// 現在の絶対時刻（Instant）を取得
const now = Temporal.Now.instant();
console.log('現在の絶対時刻（Instant）:');
console.log(now.toString());

// 現在のタイムゾーン付き日時を取得
const zonedNow = Temporal.Now.zonedDateTimeISO();
console.log('\n現在のタイムゾーン付き日時（ZonedDateTime）:');
console.log(zonedNow.toString());

// 特定のタイムゾーンでの現在時刻を取得
const tokyoNow = Temporal.Now.zonedDateTimeISO('Asia/Tokyo');
const newYorkNow = Temporal.Now.zonedDateTimeISO('America/New_York');
console.log('\n東京の現在時刻:', tokyoNow.toString());
console.log('ニューヨークの現在時刻:', newYorkNow.toString());

// 現在の日付のみを取得
const today = Temporal.Now.plainDateISO();
console.log('\n今日の日付（PlainDate）:');
console.log(today.toString());

// 現在の時刻のみを取得
const currentTime = Temporal.Now.plainTimeISO();
console.log('\n現在の時刻（PlainTime）:');
console.log(currentTime.toString());

// 現在のタイムゾーンなし日時を取得
const plainNow = Temporal.Now.plainDateTimeISO();
console.log('\n現在のタイムゾーンなし日時（PlainDateTime）:');
console.log(plainNow.toString());
