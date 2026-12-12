import type { CSSProperties } from "react";

/** Độ trễ cho hiệu ứng xuất hiện (biến CSS --d, đơn vị ms). */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
