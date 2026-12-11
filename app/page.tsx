import Link from "next/link";
import { PostList } from "@/components/post-list";
import { compareContentNewestFirst, getContentIndex } from "@/lib/content";

export default async function HomePage() {
  // Everything on the site is labelled "Blog", wherever its file lives.
  const [posts, research] = await Promise.all([
    getContentIndex("blog"),
    getContentIndex("research"),
  ]);
  const latestEntries = [...posts, ...research].sort(compareContentNewestFirst).slice(0, 4);

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__inner">
          <div>
            <h1>
              Nimloth Capital is an independent academic research program in market data,
              artificial intelligence, and quantitative trading.
            </h1>
            <Link className="home-hero__link" href="/research">
              Read the blog
            </Link>
          </div>
          <img className="home-hero__tree" src="/fractal-tree.webp" alt="" />
        </div>
      </section>

      <section className="home-about" id="about">
        <div className="container home-about__grid">
          <div>
            <h2>About</h2>
            <img
              className="home-about__portrait"
              src="/C0BAA8F7-94F3-42CE-9D08-5E2A5F4D3E3A.jpeg"
              alt="Nikolai Sie"
            />
            <a className="home-about__email" href="mailto:nikolai.sie@gmail.com">
              nikolai.sie@gmail.com
            </a>
          </div>
          <p>
            I spent the past eight years trading and managing a $15 billion
            Emerging Markets equity portfolio for Norway&apos;s $2 trillion
            Sovereign Wealth Fund. Now I&apos;m returning to school to deepen my
            quantitative investing toolkit through Columbia&apos;s dual MBA/MS
            Engineering program. Nimloth is where I put that work into practice:
            building an end-to-end systematic equities platform and documenting the
            research, engineering, and investment problems I encounter along the way.
          </p>
        </div>
      </section>

      <section className="container home-posts">
        <div className="home-posts__heading">
          <h2>Recent posts</h2>
          <Link href="/research">All posts</Link>
        </div>
        <PostList posts={latestEntries} />
      </section>
    </>
  );
}
