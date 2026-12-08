const CONFIG = {
  // profile setting (required)
  profile: {
    name: "凩とぬ",
    image: "/avatar.png", // public/avatar.png を自分のアイコン画像に差し替えてね
    role: "VTuber・クリエイター",
    bio: "凩とぬの日常です。日々の気づきや最新情報をお届けします。不定期更新。",
    email: "",
    linkedin: "",
    github: "",
    instagram: "",
  },
  projects: [
    { name: "凩とぬ 公式HP", href: "https://kogarashitonuhp.jp/" },
    { name: "ポートフォリオ", href: "https://kogarashitonuhp.jp/3" },
    { name: "BOOTH", href: "https://tonudiary.booth.pm/" },
  ],
  // YouTube（HP埋め込み用 /youtube-embed）
  youtube: {
    channelId: "UCr8Y_MPPB9C5ItH2gXgzRHw",
    url: "https://www.youtube.com/@KogarashiTonu_Diary",
  },
  // blog setting (required)
  blog: {
    title: "凩とぬ ゆるゆる続ける日記",
    description: "凩とぬの日常です。不定期更新。",
    scheme: "light", // 'light' | 'dark' | 'system'
  },

  // CONFIG configration (required)
  link: "https://morethan-log-q27j.vercel.app",
  since: 2025, // If leave this empty, current year will be used.
  lang: "ja-JP", // ['en-US', 'zh-CN', 'zh-HK', 'zh-TW', 'ja-JP', 'es-ES', 'ko-KR']
  ogImageGenerateURL: "https://og-image-korean.vercel.app", // The link to generate OG image, don't end with a slash

  // notion configuration (required)
  notionConfig: {
    pageId: process.env.NOTION_PAGE_ID,
  },

  // plugin configuration (optional)
  googleAnalytics: {
    enable: false,
    config: {
      measurementId: process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID || "",
    },
  },
  googleSearchConsole: {
    enable: false,
    config: {
      siteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
    },
  },
  naverSearchAdvisor: {
    enable: false,
    config: {
      siteVerification: process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION || "",
    },
  },
  utterances: {
    enable: false,
    config: {
      repo: process.env.NEXT_PUBLIC_UTTERANCES_REPO || "",
      "issue-term": "og:title",
      label: "💬 Utterances",
    },
  },
  cusdis: {
    enable: false,
    config: {
      host: "https://cusdis.com",
      appid: "", // Embed Code -> data-app-id value
    },
  },
  isProd: process.env.VERCEL_ENV === "production", // distinguish between development and production environment (ref: https://vercel.com/docs/environment-variables#system-environment-variables)
  revalidateTime: 600, // Notionの更新を約10分ごとに反映 // revalidate time for [slug], index
}

module.exports = { CONFIG }
