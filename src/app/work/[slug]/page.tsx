import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { CaseStudyView } from "@/components/CaseStudyView";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Not Found", robots: { index: false, follow: false } };
  }
  const canonicalPath = `/work/${project.slug}`;
  return {
    title: project.title.en,
    description: project.oneLiner.en,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      title: project.title.en,
      description: project.oneLiner.en,
      url: canonicalPath,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: project.title.en,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title.en,
      description: project.oneLiner.en,
      images: ["/og-image.png"],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }
  return <CaseStudyView project={project} />;
}
