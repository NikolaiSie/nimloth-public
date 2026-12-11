import { Fragment, type ReactNode } from "react";
import { ShareLinks } from "@/components/share-links";
import type { ContentEntry, EmbedName } from "@/lib/content";

type ArticlePageProps = {
  article: ContentEntry;
  /** Interactive embeds, rendered only where the post has a `{{name}}` marker. */
  embeds?: Partial<Record<EmbedName, ReactNode>>;
};

export function ArticlePage({ article, embeds = {} }: ArticlePageProps) {
  return (
    <div className="container">
      <header className="article-header">
        <h1>{article.title}</h1>
        <p className="article-meta">
          <time dateTime={article.publishedAt}>{article.publishedAtLabel}</time>
          <span aria-hidden="true"> · </span>
          {article.readingTimeLabel}
        </p>
        <ShareLinks slug={article.slug} title={article.title} summary={article.summary} />
      </header>
      <article className="article">
        {article.segments.map((segment, index) => {
          if (segment.kind === "embed") {
            return <Fragment key={`embed-${segment.name}-${index}`}>{embeds[segment.name]}</Fragment>;
          }

          const followsEmbed = article.segments[index - 1]?.kind === "embed";
          return (
            <div
              className={followsEmbed ? "prose prose--after-embed" : "prose"}
              dangerouslySetInnerHTML={{ __html: segment.html }}
              key={`html-${index}`}
            />
          );
        })}
        <ShareLinks
          className="share-links--end"
          slug={article.slug}
          title={article.title}
          summary={article.summary}
        />
      </article>
    </div>
  );
}
