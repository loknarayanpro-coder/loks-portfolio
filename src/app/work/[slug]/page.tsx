import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Case Study`,
      description: project.description,
    },
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return (
      <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex items-center justify-center">
        <h1 className="text-4xl font-serif">Project not found</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] pt-32 px-6 md:px-24">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-[var(--off-white)] hover:text-[var(--accent-red)] transition-colors duration-300 mb-16 uppercase tracking-widest text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
        
        <span className="text-sm tracking-[0.2em] uppercase text-[var(--off-white)] mb-4 block">
          {project.category} // {project.year}
        </span>
        <h1 className="text-5xl md:text-8xl font-light font-serif silver-gradient-text mb-8 pb-4">
          {project.title}
        </h1>
        
        <div className="flex flex-col md:flex-row gap-8 mb-16 text-sm tracking-widest uppercase text-[var(--off-white)]">
          <div>
            <strong className="block text-[var(--foreground)] mb-2">Role</strong>
            {project.role}
          </div>
          <div>
            <strong className="block text-[var(--foreground)] mb-2">Tech Stack</strong>
            {project.tech}
          </div>
        </div>
        
        <div className="h-[1px] w-full bg-[var(--soft-black)] my-12" />
        
        <div className="space-y-8 text-lg md:text-xl font-light leading-relaxed text-[var(--off-white)]">
          <p>{project.longDescription}</p>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-serif text-[var(--foreground)] mb-8">Key Features</h3>
          <ul className="space-y-4">
            {project.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-4 text-[var(--off-white)]">
                <span className="text-[var(--accent-red)] mt-1">✦</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
