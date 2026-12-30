import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/nav/Nav";
import Footer from "@/components/sections/Footer";
import CaseStudyLayout from "@/components/case-study/CaseStudyLayout";
import { getRoutableWork, getVisibleWork } from "@/data/work";

export function generateStaticParams() {
  return getRoutableWork().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getRoutableWork().find((w) => w.slug === slug);
  if (!item) return { title: "Case Study Not Found — Adam Teja" };
  const { pageMetadata } = await import("@/config/siteUrl");
  return {
    ...pageMetadata(`/work/${slug}`, `${item.title} — Case Study | Adam Teja`, item.tagline),
    robots: item.archived ? { index: false } : undefined,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const items = getVisibleWork();
  const item = getRoutableWork().find((work) => work.slug === slug);
  if (!item) notFound();

  const index = items.indexOf(item);
  const prevItem = index > 0 ? items[index - 1] : null;
  const nextItem = index >= 0 && index < items.length - 1 ? items[index + 1] : null;

  return (
    <>
      <Nav />
      <div className="scroll-layer">
        <main id="main-content">
          <CaseStudyLayout
            item={item}
            index={item.archived ? 1 : index}
            prevItem={prevItem}
            nextItem={nextItem}
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
