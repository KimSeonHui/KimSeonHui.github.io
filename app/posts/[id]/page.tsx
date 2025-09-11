import Link from "next/link";
import { getAllPostIds, getPostById } from "../../../lib/markdown";
import markdownToHtml from "../../../lib/markdownToHtml";

export async function generateStaticParams() {
  const posts = getAllPostIds();
  return posts;
}

export default async function Post({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getPostById(id);

  if (!post) {
    return <div>포스트를 찾을 수 없습니다.</div>;
  }

  const contentHtml = await markdownToHtml(post.rawContent);

  return (
    <main className="ios-memo-container">
      <div className="post-container">
        <div className="post-header">
          <Link href="/">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 512"
              className="back-to-posts"
            >
              <path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z" />
            </svg>
          </Link>
          <h1 className="post-title">{post.title}</h1>
          <div className="post-info flex flex-row gap-[12px]">
            <div className="post-author">{`@${post.author}`}</div>
            <div className="post-date">
              {post.date !== "No date"
                ? new Date(post.date).toLocaleDateString("ko-KR")
                : "날짜 없음"}
            </div>
          </div>
          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag: string) => (
                <span key={tag} className="post-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>
    </main>
  );
}
