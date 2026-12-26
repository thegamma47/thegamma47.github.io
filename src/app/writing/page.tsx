import type { Metadata } from "next";
import { ARTICLES } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes by Abhay Rajpoot on building RAG systems, LLM evaluation and steganography.",
};

export default function WritingPage() {
  return (
    <div className="wrap py-14 sm:py-20">
      <h1 className="title-1">Writing</h1>
      <p className="lead mt-5 max-w-2xl">Notes on problems I ran into and how I solved them.</p>
      <div className="mt-14 max-w-3xl space-y-20">
        {ARTICLES.map((article) => (
          <article key={article.slug} id={article.slug}>
            <h2 className="title-2">{article.title}</h2>
            <p className="mt-3 text-on-surface-variant">
              {article.date}, {article.readTime}
            </p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed">
              {article.content.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
