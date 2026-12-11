import Link from "next/link";
import type { ContentIndexEntry } from "@/lib/content";

type PostListProps = {
  posts: ContentIndexEntry[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/research/${post.slug}`}>
            <p className="post-list__meta">
              <time dateTime={post.publishedAt}>{post.publishedAtLabel}</time>
              <span aria-hidden="true"> · </span>
              {post.readingTimeLabel}
            </p>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
