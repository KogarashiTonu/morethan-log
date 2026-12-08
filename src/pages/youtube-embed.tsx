import Head from "next/head"
import { GetStaticProps } from "next"
import { CONFIG } from "site.config"

// STUDIOのHPに埋め込む「最新の動画」カード（/youtube-embed）
type Video = { id: string; title: string; published: string }

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")

const fetchVideos = async (): Promise<Video[]> => {
  const res = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${CONFIG.youtube.channelId}`
  )
  if (!res.ok) throw new Error(`YouTube RSS status=${res.status}`)
  const xml = await res.text()
  const entries = xml.split("<entry>").slice(1)
  return entries.map((e) => ({
    id: e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] || "",
    title: decode(e.match(/<title>([^<]*)<\/title>/)?.[1] || ""),
    published: e.match(/<published>([^<]+)<\/published>/)?.[1] || "",
  }))
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const videos = (await fetchVideos()).filter((v) => v.id).slice(0, 3)
    return { props: { videos }, revalidate: CONFIG.revalidateTime }
  } catch (error: any) {
    console.error(`TONU_ERROR [youtube] ${error?.message}`)
    // ビルド中だけは空で作る。公開後の更新で失敗したときは、前の表示をそのまま残す
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return { props: { videos: [] }, revalidate: 60 }
    }
    throw error
  }
}

const formatDate = (d: string) => {
  const date = new Date(d)
  if (isNaN(date.getTime())) return ""
  return `${date.getFullYear()}.${date.getMonth() + 1}.${date.getDate()}`
}

const YouTubeEmbedPage = ({ videos }: { videos: Video[] }) => {
  return (
    <>
      <Head>
        <title>最新の動画</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="wrap">
        <ul className="list">
          {videos.map((v) => (
            <li key={v.id}>
              <a
                className="card"
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                    alt=""
                    loading="lazy"
                  />
                  <span className="play">▶</span>
                </span>
                <span className="body">
                  <span className="date">{formatDate(v.published)}</span>
                  <span className="title">{v.title}</span>
                </span>
              </a>
            </li>
          ))}
          {videos.length === 0 && (
            <li className="empty">動画を読み込めませんでした</li>
          )}
        </ul>
        <div className="all">
          <a href={CONFIG.youtube.url} target="_blank" rel="noreferrer">
            YouTubeチャンネルを見る
          </a>
        </div>
      </main>
      <style jsx global>{`
        html,
        body {
          margin: 0;
          background: transparent;
          font-family: "Zen Maru Gothic", sans-serif;
          color: #2f2a24;
        }
        * {
          box-sizing: border-box;
        }
        .wrap {
          padding: 8px 4px 12px;
        }
        .list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .card {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: #fdfbf6;
          border: 1px solid #e6ddcb;
          border-top: 4px solid #b94047;
          border-radius: 10px;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          box-shadow: 0 2px 6px rgba(80, 60, 30, 0.06);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 14px rgba(80, 60, 30, 0.12);
        }
        .thumb {
          position: relative;
          display: block;
          aspect-ratio: 16 / 9;
          background: #e6ddcb;
        }
        .thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .play {
          position: absolute;
          right: 10px;
          bottom: 10px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(185, 64, 71, 0.92);
          color: #fff;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-left: 2px;
        }
        .body {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 12px 14px 14px;
        }
        .date {
          font-size: 12px;
          color: #857a63;
          letter-spacing: 0.08em;
        }
        .title {
          font-family: "Zen Old Mincho", serif;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .empty {
          grid-column: 1 / -1;
          text-align: center;
          color: #857a63;
        }
        .all {
          margin-top: 20px;
          text-align: center;
        }
        .all a {
          display: inline-block;
          padding: 10px 28px;
          border-radius: 999px;
          background: #2f2a24;
          color: #fdfbf6;
          font-size: 14px;
          text-decoration: none;
          letter-spacing: 0.1em;
        }
        .all a:hover {
          background: #b94047;
        }
        /* スマホ：サムネイルを左、文字を右に並べて高さをそろえる */
        @media (max-width: 640px) {
          .list {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .card {
            flex-direction: row;
            border-top: none;
            border-left: 4px solid #b94047;
          }
          .thumb {
            flex: 0 0 42%;
          }
          .play {
            width: 26px;
            height: 26px;
            font-size: 10px;
            right: 6px;
            bottom: 6px;
          }
          .body {
            padding: 8px 10px;
            gap: 4px;
            justify-content: center;
          }
          .title {
            font-size: 13px;
            line-height: 1.5;
          }
          .all {
            margin-top: 14px;
          }
        }
      `}</style>
    </>
  )
}

YouTubeEmbedPage.noLayout = true
export default YouTubeEmbedPage
