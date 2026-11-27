import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Rich } from "@/components/toolkit/Rich";
import { ToolRunner } from "@/components/toolkit/ToolRunner";
import { ToolLayout } from "@/components/ToolLayout";
import { getToolEntry, toolkit } from "@/lib/toolkit";


export async function generateMetadata({
  params,
}: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const tool = getToolEntry((await params).slug);
  if (!tool) return {};
  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
      url: `/tools/${tool.slug}`,
      type: "website",
    },
  };
}

export default async function ToolPage({
  params,
}: PageProps<"/tools/[slug]">) {
  // Unknown tools get a real 404 before anything streams
  if (!getToolEntry((await params).slug)) notFound();
  return (
    <Suspense
      fallback={<div className="mx-auto h-screen max-w-5xl animate-pulse" />}
    >
      <Tool params={params} />
    </Suspense>
  );
}

async function Tool({ params }: { params: Promise<{ slug: string }> }) {
  const tool = getToolEntry((await params).slug);
  if (!tool) notFound();
  return (
    <ToolLayout
      tool={tool}
      intro={tool.intro}
      steps={tool.steps}
      faqs={tool.faqs}
      related={tool.related}
      guide={tool.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li}>
                  <Rich text={li} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    >
      <ToolRunner slug={tool.slug} category={tool.category} />
    </ToolLayout>
  );
}
