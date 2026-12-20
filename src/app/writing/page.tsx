import { ARTICLES } from "@/data/portfolio";

export default function WritingPage() {
  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-4 border-b border-outline-variant/40 pb-10">
          <p className="text-label-caps text-on-surface-variant">WRITING</p>
          <h1 className="text-headline-xl text-on-surface">
            Engineering Notes
          </h1>
          <p className="text-base text-on-surface-variant max-w-2xl">
            Engineering deep dives on RAG embedding optimization, dual-LLM
            evaluation playgrounds, and applied cryptography at DRDO.
          </p>
        </header>

        <div className="space-y-10">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="border border-outline-variant/60 bg-surface-container-low p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-on-surface-variant">
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="text-2xl font-display font-semibold text-on-surface">
                {article.title}
              </h2>

              <p className="text-sm sm:text-base font-medium text-on-surface-variant">
                {article.summary}
              </p>

              <div className="space-y-3 pt-2 border-t border-outline-variant/40 font-serif text-base leading-relaxed text-on-surface-variant">
                {article.content.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-outline-variant/60 bg-surface px-2.5 py-1 font-mono text-[11px] text-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
