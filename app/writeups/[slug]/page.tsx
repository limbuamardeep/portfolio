import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { DecryptText } from "@/components/DecryptText";
import { formatDate, getWriteup, getWriteups } from "@/lib/writeups";
import type { Metadata } from "next";
import { createMetadata, siteName, siteUrl } from "@/lib/seo";

export async function generateStaticParams() {
  const writeups = await getWriteups();
  return writeups.map((writeup) => ({ slug: writeup.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const writeup = await getWriteup(slug);
  if (!writeup) return {};

  return createMetadata({
    title: writeup.title,
    description: writeup.summary,
    path: `/writeups/${writeup.slug}`,
    type: "article",
    publishedTime: writeup.date,
  });
}

export default async function WriteupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const writeup = await getWriteup(slug);
  if (!writeup) notFound();

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: writeup.title,
    description: writeup.summary,
    datePublished: writeup.date,
    author: {
      "@type": "Person",
      name: siteName,
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/writeups/${writeup.slug}`,
  };

  return (
    <article className="page-width rise-in py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />
      <Link
        href="/writeups"
        className="text-link"
      >
        <ArrowLeft aria-hidden="true" />
        All writeups
      </Link>
      <header className="max-w-3xl pb-10 pt-12 md:pb-14 md:pt-16">
        <p className="text-sm text-muted">{writeup.tags.join(" · ") || "Writeup"}</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-balance md:text-5xl">
          <DecryptText text={writeup.title} />
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">{writeup.summary}</p>
        <time className="mt-5 block text-sm text-muted" dateTime={writeup.date}>
          {formatDate(writeup.date)}
        </time>
      </header>
      <div className="markdown-content max-w-3xl border-t border-border pt-8">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{writeup.content}</ReactMarkdown>
      </div>
    </article>
  );
}
