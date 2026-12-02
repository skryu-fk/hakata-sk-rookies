/**
 * オフシーズンのお知らせ
 *
 *   - OffseasonBoard … トップページのヒーロー直下に出す大きな案内
 *   - OffseasonStrip … 下層ページのヘッダー直下に出す1行
 *
 * 期間と表記は src/data/offseason.ts に集めてある。
 * 期間外は何も出さない。
 */
import Link from "next/link";
import { OFFSEASON, inOffseason } from "@/data/offseason";
import OffseasonGuard from "@/components/OffseasonGuard";

const X_URL = "https://x.com/SK_rookies_FK";

/* ── トップページ用 ───────────────────────────────────── */
/**
 * 読み込み直後から確実に見えていてほしいので、表示アニメーション（.reveal）は付けない。
 */
export function OffseasonBoard() {
  if (!inOffseason()) return null;
  return (
    <OffseasonGuard until={OFFSEASON.to}>
      <section
        id="offseason"
        aria-label="オフシーズンのお知らせ"
        style={{ background: "#d10024", color: "#fff", position: "relative", overflow: "hidden" }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute", inset: 0, opacity: 0.12,
            backgroundImage: "repeating-linear-gradient(135deg, #fff 0 2px, transparent 2px 22px)",
          }}
        />
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 relative" style={{ paddingTop: 30, paddingBottom: 30 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ fontSize: 12, fontWeight: 900, letterSpacing: "0.12em", background: "#fff", color: "#d10024", padding: "4px 12px" }}>
              重要なお知らせ
            </span>
            <span style={{ fontFamily: "var(--font-oswald),sans-serif", fontSize: 12, letterSpacing: "0.38em", color: "rgba(255,255,255,0.85)" }}>
              OFF SEASON
            </span>
          </div>

          <h2 style={{ fontFamily: "var(--font-zen),sans-serif", fontSize: "clamp(24px,4vw,38px)", fontWeight: 900, lineHeight: 1.35, margin: 0 }}>
            {OFFSEASON.shortLabel}は<br className="sm:hidden" />オフシーズンです
          </h2>

          <dl className="grid grid-cols-1 sm:grid-cols-3" style={{ margin: "20px 0 0", gap: 1, background: "rgba(255,255,255,0.25)", border: "1px solid rgba(255,255,255,0.25)" }}>
            {[
              ["期間", OFFSEASON.periodLabel],
              ["シーズン再開", `${OFFSEASON.resumeLabel}から（予定）`],
              ["期間中の予定", "下のスケジュールでお知らせします"],
            ].map(([k, v]) => (
              <div key={k} style={{ background: "#b8001f", padding: "14px 18px" }}>
                <dt style={{ fontSize: 11.5, fontWeight: 700, color: "rgba(255,255,255,0.7)", letterSpacing: "0.08em" }}>{k}</dt>
                <dd style={{ margin: "4px 0 0", fontSize: 15.5, fontWeight: 900 }}>{v}</dd>
              </div>
            ))}
          </dl>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 18 }}>
            <a href="#schedule" style={{ color: "#fff", fontSize: 13.5, fontWeight: 700, textDecoration: "none" }}>
              スケジュールを見る →
            </a>
            <a href={X_URL} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.85)", fontSize: 13.5, fontWeight: 700, textDecoration: "none" }}>
              最新情報は公式Xで（𝕏）→
            </a>
          </div>
        </div>
      </section>
    </OffseasonGuard>
  );
}

/* ── 下層ページ用の1行 ────────────────────────────────── */
export function OffseasonStrip() {
  if (!inOffseason()) return null;
  return (
    <OffseasonGuard until={OFFSEASON.to}>
      <div role="note" style={{ background: "#d10024", color: "#fff" }}>
        <div
          className="max-w-[1280px] mx-auto px-5 md:px-8"
          style={{ paddingTop: 9, paddingBottom: 9, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}
        >
          <span style={{ fontSize: 10.5, fontWeight: 900, letterSpacing: "0.1em", background: "#fff", color: "#d10024", padding: "2px 8px" }}>
            重要
          </span>
          <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.6 }}>
            {OFFSEASON.periodLabel}はオフシーズンです。{OFFSEASON.resumeLabel}からシーズン再開予定。
          </span>
          <Link href="/#offseason" className="hover:underline" style={{ fontSize: 12.5, color: "#fff", fontWeight: 700, textDecoration: "none", opacity: 0.9 }}>
            くわしく →
          </Link>
        </div>
      </div>
    </OffseasonGuard>
  );
}
