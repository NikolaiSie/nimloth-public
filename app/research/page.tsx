import { PostList } from "@/components/post-list";
import { compareContentNewestFirst, getContentIndex } from "@/lib/content";

export const metadata = {
  title: "Blog",
  description: "Public projects and field notes from Nimloth Capital.",
};

export default async function ResearchIndexPage() {
  const [research, posts] = await Promise.all([
    getContentIndex("research"),
    getContentIndex("blog"),
  ]);
  const entries = [...research, ...posts].sort(compareContentNewestFirst);

  return (
    <div className="container page">
      <h1 className="page-title">Blog</h1>
      <p className="page-lede">Research notes, experiments and engineering updates from Nimloth.</p>
      {entries.length > 0 ? <PostList posts={entries} /> : <p>No posts yet.</p>}
    </div>
  );
}
