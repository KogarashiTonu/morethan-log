import Head from "next/head"
import { GetStaticProps } from "next"
import { getPosts } from "src/apis"
import { filterPosts } from "src/libs/utils/notion"
import { CONFIG } from "site.config"

// STUDIOのHPに埋め込む「最新の日記」カード（/embed）
type Item = { slug: string; title: string; date: string }

export const getStaticProps: GetStaticProps = async () => {
  const posts = filterPosts(await getPosts()).slice(0, 3)
  const items: Item[] = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date?.start_date || "",
  }))
  return { props: { items }, revalidate: CONFIG.revalidateTime }
}

const formatDate = (d: string) => {
  const date = new Date(d)
  if (isNaN(date.getTime())) return ""
  return `${date.getFullYear()}.${date.getMonth() + 1}.${date.getDate()}`
}

const EmbedPage = ({ items }: { items: Item[] }) => {
  const base = CONFIG.link.replace(/\/$/, "")
  return (
    <>
      <Head>
        <title>最新の日記</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="wrap">
        <ul className="list">
          {items.map((item) => (
            <li key={item.slug}>
              <a className="card" href={`${base}/${item.slug}`} target="_blank" rel="noreferrer">
                <span className="date">{formatDate(item.date)}</span>
                <span className="title">{item.title}</span>
                <span className="more">読む →</span>
              </a>
            </li>
          ))}
          {items.length === 0 && <li className="empty">まだ日記がありません</li>}
        </ul>
        <div className="all">
          <a href={base} target="_blank" rel="noreferrer">
            日記をすべて見る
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
          gap: 8px;
          height: 100%;
          min-height: 150px;
          padding: 18px 18px 14px;
          background: #fdfbf6;
          border: 1px solid #e6ddcb;
          border-top: 4px solid #b94047;
          border-radius: 10px;
          text-decoration: none;
          color: inherit;
          box-shadow: 0 2px 6px rgba(80, 60, 30, 0.06);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 14px rgba(80, 60, 30, 0.12);
        }
        .date {
          font-size: 12px;
          color: #857a63;
          letter-spacing: 0.08em;
        }
        .title {
          flex: 1;
          font-family: "Zen Old Mincho", serif;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.6;
        }
        .more {
          align-self: flex-end;
          font-size: 12px;
          color: #b94047;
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
        @media (max-width: 640px) {
          .list {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .card {
            min-height: 0;
          }
        }
      `}</style>
    </>
  )
}

EmbedPage.noLayout = true
export default EmbedPage
