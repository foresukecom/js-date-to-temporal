import { Temporal } from '@js-temporal/polyfill';

console.log('=== Temporal 実用的な使用例 ===\n');

// 1. 予約システム: 営業時間内かチェック
console.log('【1】営業時間チェック');
function isWithinBusinessHours(datetime, timeZone = 'Asia/Tokyo') {
  const zdt = datetime.toZonedDateTime(timeZone);
  const time = zdt.toPlainTime();
  const dayOfWeek = zdt.dayOfWeek; // 1=月, 7=日

  const businessStart = Temporal.PlainTime.from('09:00');
  const businessEnd = Temporal.PlainTime.from('18:00');

  // 土日は休業
  if (dayOfWeek === 6 || dayOfWeek === 7) {
    return false;
  }

  return Temporal.PlainTime.compare(time, businessStart) >= 0 &&
         Temporal.PlainTime.compare(time, businessEnd) < 0;
}

const testDateTime = Temporal.PlainDateTime.from('2026-02-16T14:30:00'); // 月曜14:30
console.log('日時:', testDateTime.toString());
console.log('営業時間内?:', isWithinBusinessHours(testDateTime));

const weekend = Temporal.PlainDateTime.from('2026-02-14T14:30:00'); // 土曜14:30
console.log('日時:', weekend.toString());
console.log('営業時間内?:', isWithinBusinessHours(weekend));

// 2. サブスクリプション: 次回請求日の計算
console.log('\n【2】サブスクリプション次回請求日');
function calculateNextBillingDate(startDate, billingCycle = 'monthly') {
  const today = Temporal.Now.plainDateISO();
  let nextBilling = Temporal.PlainDate.from(startDate);

  while (Temporal.PlainDate.compare(nextBilling, today) <= 0) {
    if (billingCycle === 'monthly') {
      nextBilling = nextBilling.add({ months: 1 });
    } else if (billingCycle === 'yearly') {
      nextBilling = nextBilling.add({ years: 1 });
    }
  }

  return nextBilling;
}

const subscriptionStart = '2026-01-15';
const nextBilling = calculateNextBillingDate(subscriptionStart, 'monthly');
console.log('サブスク開始日:', subscriptionStart);
console.log('次回請求日:', nextBilling.toString());

const daysUntilBilling = Temporal.Now.plainDateISO().until(nextBilling).total({ unit: 'days' });
console.log('請求まで:', Math.ceil(daysUntilBilling), '日');

// 3. 年齢計算
console.log('\n【3】年齢計算');
function calculateAge(birthDate) {
  const today = Temporal.Now.plainDateISO();
  const birth = Temporal.PlainDate.from(birthDate);

  const age = birth.until(today, { largestUnit: 'years' });
  return age.years;
}

const birthDate = '1990-05-15';
const age = calculateAge(birthDate);
console.log('生年月日:', birthDate);
console.log('年齢:', age, '歳');

// 4. カウントダウン
console.log('\n【4】イベントまでのカウントダウン');
function countdown(eventDate) {
  const now = Temporal.Now.plainDateISO();
  const event = Temporal.PlainDate.from(eventDate);

  const diff = now.until(event);
  return {
    days: diff.total({ unit: 'days' }),
    weeks: diff.total({ unit: 'weeks', relativeTo: now }),
    months: Math.floor(diff.total({ unit: 'months', relativeTo: now }))
  };
}

const eventDate = '2026-12-25';
const remaining = countdown(eventDate);
console.log('イベント日:', eventDate);
console.log(`残り: ${Math.floor(remaining.days)}日 (約${Math.floor(remaining.weeks)}週間)`);

// 5. タイムゾーンを跨ぐ会議のスケジューリング
console.log('\n【5】グローバル会議のスケジューリング');
const meetingTime = Temporal.ZonedDateTime.from({
  year: 2026,
  month: 3,
  day: 20,
  hour: 15,
  minute: 0,
  timeZone: 'Asia/Tokyo'
});

console.log('会議設定: 東京時間 15:00');
const locations = [
  { city: '東京', tz: 'Asia/Tokyo' },
  { city: 'シンガポール', tz: 'Asia/Singapore' },
  { city: 'ロンドン', tz: 'Europe/London' },
  { city: 'ニューヨーク', tz: 'America/New_York' },
  { city: 'サンフランシスコ', tz: 'America/Los_Angeles' }
];

console.log('\n各地の時刻:');
locations.forEach(({ city, tz }) => {
  const localTime = meetingTime.withTimeZone(tz);
  const hour = localTime.hour;
  const minute = String(localTime.minute).padStart(2, '0');

  // 深夜・早朝の警告
  let warning = '';
  if (hour < 6 || hour >= 22) {
    warning = ' ⚠️ 深夜・早朝';
  } else if (hour < 9 || hour >= 18) {
    warning = ' ⚠️ 営業時間外';
  }

  console.log(`  ${city}: ${hour}:${minute}${warning}`);
});

// 6. 作業時間の追跡と集計
console.log('\n【6】作業時間トラッカー');
const workSessions = [
  { start: '2026-02-14T09:00:00', end: '2026-02-14T12:30:00' },
  { start: '2026-02-14T13:30:00', end: '2026-02-14T18:00:00' },
  { start: '2026-02-15T09:30:00', end: '2026-02-15T15:45:00' }
];

let totalWork = Temporal.Duration.from({ hours: 0 });

console.log('作業セッション:');
workSessions.forEach((session, index) => {
  const start = Temporal.PlainDateTime.from(session.start);
  const end = Temporal.PlainDateTime.from(session.end);
  const duration = start.until(end);

  totalWork = totalWork.add(duration);

  const hours = duration.total({ unit: 'hours' }).toFixed(2);
  console.log(`  セッション${index + 1}: ${start.toPlainDate()} ${start.toPlainTime()} - ${end.toPlainTime()} (${hours}時間)`);
});

console.log(`\n合計作業時間: ${totalWork.total({ unit: 'hours' }).toFixed(2)}時間`);

// 7. リマインダー: 期限が近いタスク
console.log('\n【7】期限が近いタスクの検出');
const tasks = [
  { name: 'プロジェクト提出', due: '2026-02-16' },
  { name: 'レポート作成', due: '2026-02-20' },
  { name: '定期メンテナンス', due: '2026-03-01' },
  { name: '年次報告', due: '2026-03-31' }
];

const today = Temporal.Now.plainDateISO();
console.log('今日:', today.toString());
console.log('\n期限が近いタスク（7日以内）:');

tasks.forEach(task => {
  const dueDate = Temporal.PlainDate.from(task.due);
  const daysUntil = today.until(dueDate).total({ unit: 'days' });

  if (daysUntil >= 0 && daysUntil <= 7) {
    console.log(`  ${task.name}: ${task.due} (残り${Math.floor(daysUntil)}日)`);
  }
});

// 8. タイムスタンプの比較とソート
console.log('\n【8】ログエントリのソート');
const logEntries = [
  { message: 'Server started', timestamp: '2026-02-14T10:30:00Z' },
  { message: 'User logged in', timestamp: '2026-02-14T10:25:00Z' },
  { message: 'Database connected', timestamp: '2026-02-14T10:28:00Z' },
  { message: 'API request', timestamp: '2026-02-14T10:35:00Z' }
];

const sortedLogs = logEntries
  .map(log => ({
    ...log,
    instant: Temporal.Instant.from(log.timestamp)
  }))
  .sort((a, b) => Temporal.Instant.compare(a.instant, b.instant));

console.log('時系列順のログ:');
sortedLogs.forEach(log => {
  const localTime = log.instant.toZonedDateTimeISO('Asia/Tokyo');
  console.log(`  ${localTime.toPlainTime()}: ${log.message}`);
});

// 9. 定期的なイベントの計算
console.log('\n【9】定期イベント: 次の10回の開催日');
function getRecurringDates(startDate, interval, count) {
  const dates = [];
  let current = Temporal.PlainDate.from(startDate);

  for (let i = 0; i < count; i++) {
    dates.push(current.toString());
    current = current.add(interval);
  }

  return dates;
}

const weeklyMeeting = getRecurringDates(
  '2026-02-17', // 次の月曜
  { weeks: 1 },
  10
);

console.log('毎週月曜の定例会議:');
weeklyMeeting.forEach((date, index) => {
  console.log(`  ${index + 1}回目: ${date}`);
});

console.log('\n=== サンプル完了 ===');
