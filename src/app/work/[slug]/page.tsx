import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/nav/Nav";
import Footer from "@/components/sections/Footer";
import CaseStudyLayout from "@/components/case-study/CaseStudyLayout";
import { getVisibleWork } from "@/data/work";

export function generateStaticParams() {
  return getVisibleWork().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getVisibleWork().find((w) => w.slug === slug);
  if (!item) return { title: "Case Study Not Found — Adam Teja" };
  return {
    title: `${item.title} — Case Study | Adam Teja`,
    description: item.tagline,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { url: `/work/${slug}` },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const items = getVisibleWork();
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const item = items[index];
  const prevItem = index > 0 ? items[index - 1] : null;
  const nextItem = index < items.length - 1 ? items[index + 1] : null;

  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <CaseStudyLayout
            item={item}
            index={index}
            prevItem={prevItem}
            nextItem={nextItem}
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
