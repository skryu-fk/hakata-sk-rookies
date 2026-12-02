/**
 * オフシーズンのお知らせ
 *
 * 期間に入ると自動で出て、期間が終わると自動で消える。
 * 戻し忘れが起きないように、手で切り替える方式にはしていない。
 *
 * 時刻は日本時間（+09:00）で書く。
 * 次のシーズンも同じように出したいときは、日付と表記を書き換えるだけでよい。
 */

export const OFFSEASON = {
  /** 開始（この時刻から表示） */
  from: "2026-12-01T00:00:00+09:00",
  /** 終了（この時刻で表示をやめる＝3月1日になったら消える） */
  to: "2027-03-01T00:00:00+09:00",
  /** 画面に出す期間の表記 */
  periodLabel: "2026年12月 〜 2027年2月",
  /** 短い表記（帯に出す） */
  shortLabel: "12月〜2月",
  /** 次のシーズンの始まり */
  resumeLabel: "2027年3月",
} as const;

/** いまオフシーズン中かどうか */
export function inOffseason(now: Date = new Date()): boolean {
  const t = now.getTime();
  return t >= Date.parse(OFFSEASON.from) && t < Date.parse(OFFSEASON.to);
}
