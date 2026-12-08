import { grayDark, blueDark, redDark, greenDark, indigoDark, indigo, blue, red, green } from "@radix-ui/colors"

export type Colors = typeof colors.light & typeof colors.dark

// 和の配色：生成り（きなり）の紙色＋墨色の文字
const washi = {
  gray1: "#fdfbf6", // カードの背景（白練）
  gray2: "#f6f1e7", // ページの背景（生成り）
  gray3: "#efe8da",
  gray4: "#e6ddcb", // 枠線・タグ背景
  gray5: "#dbd0ba",
  gray6: "#cbbfa6", // 区切り線
  gray7: "#b6a98e",
  gray8: "#9c8f74",
  gray9: "#857a63",
  gray10: "#6e6553", // 補足の文字
  gray11: "#544c3f", // 本文
  gray12: "#2f2a24", // 見出し（墨色）
}

export const colors = {
  light: {
    ...indigo,
    ...blue,
    ...red,
    ...green,
    ...washi,
  },
  dark: {
    ...indigoDark,
    ...grayDark,
    ...blueDark,
    ...redDark,
    ...greenDark,
  },
}
