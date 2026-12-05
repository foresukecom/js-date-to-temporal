import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal.Instant - 絶対的な時点 ===\n');

// 現在のInstantを取得
const now = Temporal.Now.instant();
console.log('現在のInstant:', now.toString());

// エポック秒から作成
const instant1 = Temporal.Instant.fromEpochSeconds(1700000000);
console.log('エポック秒から作成:', instant1.toString());

// エポックミリ秒から作成
const instant2 = Temporal.Instant.fromEpochMilliseconds(Date.now());
console.log('エポックミリ秒から作成:', instant2.toString());

// 文字列から作成（ISO 8601形式）
const instant3 = Temporal.Instant.from('2026-02-14T14:30:00Z');
console.log('文字列から作成:', instant3.toString());

// Instantの情報を取得
console.log('\nInstantの情報:');
console.log('エポック秒:', now.epochSeconds);
console.log('エポックミリ秒:', now.epochMilliseconds);
console.log('エポックマイクロ秒:', now.epochMicroseconds);
console.log('エポックナノ秒:', now.epochNanoseconds);

// Instantの計算
console.log('\nInstantの計算:');
const later = now.add({ hours: 2, minutes: 30 });
console.log('2時間30分後:', later.toString());

const earlier = now.subtract({ hours: 168 }); // 7日 = 168時間
console.log('7日前 (168時間前):', earlier.toString());

// 2つのInstantの差
console.log('\nInstantの差:');
const diff = later.since(now);
console.log(`差:`, diff.toString());
console.log('→ 秒:', diff.total({ unit: 'seconds' }), '秒');

// Instantの比較
console.log('\nInstantの比較:');
console.log('now vs later:', Temporal.Instant.compare(now, later));
console.log('now < later:', Temporal.Instant.compare(now, later) < 0);
console.log('now.equals(later):', now.equals(later));

// タイムゾーン付き日時への変換
console.log('\nタイムゾーン付き日時への変換:');
const zonedTokyo = now.toZonedDateTimeISO('Asia/Tokyo');
const zonedNY = now.toZonedDateTimeISO('America/New_York');
const zonedLondon = now.toZonedDateTimeISO('Europe/London');

console.log('同じ瞬間を各タイムゾーンで表示:');
console.log('東京:', zonedTokyo.toString());
console.log('ニューヨーク:', zonedNY.toString());
console.log('ロンドン:', zonedLondon.toString());

// Instantの丸め
console.log('\nInstantの丸め:');
const rounded = now.round({ smallestUnit: 'second' });
console.log('元:', now.toString());
console.log('秒単位に丸め:', rounded.toString());

const roundedMinute = now.round({ smallestUnit: 'minute' });
console.log('分単位に丸め:', roundedMinute.toString());

// DateオブジェクトとInstantの相互変換
console.log('\nDateオブジェクトとの変換:');
const jsDate = new Date();
const fromDate = Temporal.Instant.fromEpochMilliseconds(jsDate.getTime());
console.log('Date:', jsDate.toISOString());
console.log('→ Instant:', fromDate.toString());

const backToDate = new Date(now.epochMilliseconds);
console.log('Instant:', now.toString());
console.log('→ Date:', backToDate.toISOString());

// 実用例: APIレスポンスのタイムスタンプ
console.log('\n実用例: APIレスポンスタイムスタンプ');
const apiResponse = {
  timestamp: Temporal.Now.instant().epochSeconds,
  data: { message: 'Success' }
};
console.log('APIレスポンス:', apiResponse);

const responseInstant = Temporal.Instant.fromEpochSeconds(apiResponse.timestamp);
const responseTime = responseInstant.toZonedDateTimeISO('Asia/Tokyo');
console.log('レスポンス時刻（東京）:', responseTime.toString());

// 実用例: パフォーマンス測定
console.log('\n実用例: パフォーマンス測定');
const startTime = Temporal.Now.instant();

// 何か処理を実行（シミュレーション）
let sum = 0;
for (let i = 0; i < 1000000; i++) {
  sum += i;
}

const endTime = Temporal.Now.instant();
const executionTime = endTime.since(startTime);

console.log('開始:', startTime.toString());
console.log('終了:', endTime.toString());
console.log('実行時間:', executionTime.total({ unit: 'milliseconds' }), 'ミリ秒');

// 実用例: キャッシュの有効期限チェック
console.log('\n実用例: キャッシュの有効期限');
const cachedAt = Temporal.Now.instant();
const cacheDuration = Temporal.Duration.from({ minutes: 5 });
const expiresAt = cachedAt.add(cacheDuration);

console.log('キャッシュ作成時刻:', cachedAt.toString());
console.log('有効期限:', expiresAt.toString());

// 後で確認
const checkTime = Temporal.Now.instant();
const isExpired = Temporal.Instant.compare(checkTime, expiresAt) > 0;
console.log('確認時刻:', checkTime.toString());
console.log('期限切れ:', isExpired);

// UNIXタイムスタンプの扱い
console.log('\nUNIXタイムスタンプとの変換:');
const unixTimestamp = 1708000000; // 例: 2024-02-15のタイムスタンプ
const fromUnix = Temporal.Instant.fromEpochSeconds(unixTimestamp);
console.log('UNIXタイムスタンプ:', unixTimestamp);
console.log('→ Instant:', fromUnix.toString());
console.log('→ 日時（東京）:', fromUnix.toZonedDateTimeISO('Asia/Tokyo').toString());
