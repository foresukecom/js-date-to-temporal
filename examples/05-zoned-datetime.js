import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal.ZonedDateTime - タイムゾーン付き日時 ===\n');

// タイムゾーン付き日時の作成
const zdt1 = Temporal.ZonedDateTime.from({
  year: 2026,
  month: 2,
  day: 14,
  hour: 14,
  minute: 30,
  timeZone: 'Asia/Tokyo'
});
console.log('東京の日時:', zdt1.toString());

// 文字列から作成（ISO 8601形式）
const zdt2 = Temporal.ZonedDateTime.from('2026-12-25T18:00:00-05:00[America/New_York]');
console.log('ニューヨークの日時:', zdt2.toString());

// 現在時刻を特定のタイムゾーンで取得
const tokyoNow = Temporal.Now.zonedDateTimeISO('Asia/Tokyo');
const londonNow = Temporal.Now.zonedDateTimeISO('Europe/London');
const newYorkNow = Temporal.Now.zonedDateTimeISO('America/New_York');

console.log('\n世界の現在時刻:');
console.log('東京:', tokyoNow.toString());
console.log('ロンドン:', londonNow.toString());
console.log('ニューヨーク:', newYorkNow.toString());

// タイムゾーン情報の取得
console.log('\nタイムゾーン情報:');
console.log('タイムゾーンID:', zdt1.timeZoneId);
console.log('UTCオフセット:', zdt1.offset);
console.log('エポック秒:', zdt1.epochSeconds);

// 別のタイムゾーンに変換
console.log('\nタイムゾーンの変換:');
const tokyoTime = Temporal.ZonedDateTime.from({
  year: 2026,
  month: 6,
  day: 15,
  hour: 14,
  minute: 0,
  timeZone: 'Asia/Tokyo'
});
console.log('東京 14:00:', tokyoTime.toString());

const sameTimeInNY = tokyoTime.withTimeZone('America/New_York');
console.log('同じ瞬間のニューヨーク:', sameTimeInNY.toString());

const sameTimeInLondon = tokyoTime.withTimeZone('Europe/London');
console.log('同じ瞬間のロンドン:', sameTimeInLondon.toString());

// タイムゾーンを変えずに時刻だけ変更
console.log('\n時刻のみ変更（タイムゾーン維持）:');
const modified = zdt1.withPlainTime('09:00:00');
console.log('9時に変更:', modified.toString());

// 夏時間（DST）を考慮した計算
console.log('\n夏時間を考慮した計算:');
// ニューヨークの夏時間開始付近
const beforeDST = Temporal.ZonedDateTime.from('2026-03-08T01:00:00-05:00[America/New_York]');
console.log('夏時間前:', beforeDST.toString());
console.log('オフセット:', beforeDST.offset);

const afterDST = beforeDST.add({ hours: 2 });
console.log('2時間後:', afterDST.toString());
console.log('オフセット:', afterDST.offset);

// 日時の計算
console.log('\n日時の計算:');
const future = zdt1.add({ days: 7, hours: 3 });
console.log('7日3時間後:', future.toString());

const past = zdt1.subtract({ months: 1 });
console.log('1ヶ月前:', past.toString());

// 異なるタイムゾーン間での時間差
console.log('\n会議時間の調整例:');
const meetingTokyo = Temporal.ZonedDateTime.from({
  year: 2026,
  month: 3,
  day: 20,
  hour: 10,
  minute: 0,
  timeZone: 'Asia/Tokyo'
});

console.log('東京での会議時間:', meetingTokyo.toString());
console.log('→ ニューヨーク:', meetingTokyo.withTimeZone('America/New_York').toString());
console.log('→ ロンドン:', meetingTokyo.withTimeZone('Europe/London').toString());
console.log('→ シドニー:', meetingTokyo.withTimeZone('Australia/Sydney').toString());

// PlainDateTimeとの相互変換
console.log('\nPlainDateTimeとの変換:');
const plainDT = zdt1.toPlainDateTime();
console.log('PlainDateTimeに変換:', plainDT.toString());

// Instantへの変換
const instant = zdt1.toInstant();
console.log('Instantに変換:', instant.toString());

// 実用例: フライトの時刻表示
console.log('\n実用例: フライト時刻');
const departure = Temporal.ZonedDateTime.from({
  year: 2026,
  month: 7,
  day: 1,
  hour: 13,
  minute: 30,
  timeZone: 'Asia/Tokyo'
});

const flightDuration = Temporal.Duration.from({ hours: 12, minutes: 30 });
const arrival = departure.add(flightDuration).withTimeZone('America/Los_Angeles');

console.log('出発（東京）:', departure.toString());
console.log('到着（ロサンゼルス）:', arrival.toString());
console.log('フライト時間:', flightDuration.toString());
