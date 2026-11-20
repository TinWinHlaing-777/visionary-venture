import { notFound } from "next/navigation";
import { projects } from "@/content/portfolio";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { ResponsiveImage } from "@/components/common/ResponsiveImage";
import { createPageMetadata } from "@/lib/metadata";

type ProjectPageProps = { params: Promise<{ slug: string }> };

// Only verified, built projects may own public URLs.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return createPageMetadata(project.title, `/portfolio/${project.slug}`);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <SectionContainer>
      <h1 className="text-display">{project.title}</h1>
      {project.image && (
        <ResponsiveImage
          {...project.image}
          sizes="(min-width: 80rem) 80rem, 100vw"
        />
      )}
      {project.paragraphs.map((paragraph, index) => (
        <p key={`${project.id}-${index}`} className="mt-6 max-w-prose">
          {paragraph}
        </p>
      ))}
    </SectionContainer>
  );
}
