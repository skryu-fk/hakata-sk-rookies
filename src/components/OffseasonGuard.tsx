"use client";

/**
 * オフシーズンのお知らせを、期間が終わったら閲覧者の側でも隠す。
 *
 * 作り直しの間隔が長いページや、一度だけ作って配り続けるページでは、
 * サーバーで判定した結果が古いまま残ることがある。
 * 期間が終わっているのに「オフシーズン中」と出し続けないよう、ここで念を押す。
 */
import { useEffect, useState } from "react";

export default function OffseasonGuard({ until, children }: { until: string; children: React.ReactNode }) {
  const [over, setOver] = useState(false);
  useEffect(() => {
    // 画面を開いた時点で終わっていれば消す。
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 表示後に時刻を見て一度だけ切り替える
    if (Date.now() >= Date.parse(until)) setOver(true);
  }, [until]);
  return over ? null : <>{children}</>;
}
