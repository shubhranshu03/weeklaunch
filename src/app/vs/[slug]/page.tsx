import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { PlatformPage } from "@/components/PlatformPage";
import {
  getLaunchPlatform,
  launchPlatforms,
  platformVsHref,
} from "@/lib/launchPlatforms";

// "IndieShip vs Product Hunt" and friends, from src/lib/launchPlatforms.ts
export const dynamicParams = false;
export const generateStaticParams = () =>
  launchPlatforms.map((p) => ({ slug: p.slug }));

export async function generateMetadata({
  params,
}: PageProps<"/vs/[slug]">): Promise<Metadata> {
  const p = getLaunchPlatform((await params).slug);
  if (!p) return {};
  return {
    title: p.vs.title,
    description: p.vs.description,
    alternates: { canonical: platformVsHref(p.slug) },
  };
}

export default async function VsPage({ params }: PageProps<"/vs/[slug]">) {
  const p = getLaunchPlatform((await params).slug);
  if (!p) notFound();
  return (
    <div className="flex flex-1 flex-col">
      <PlatformPage platform={p} kind="vs" />
      <Footer cta={false} />
    </div>
  );
}
