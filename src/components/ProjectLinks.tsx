import Link from "next/link";
import type { ProjectItem } from "@/data/portfolio";

/** The case study, live and code links for a project, showing only the ones it has. */
export function ProjectLinks({ project, caseStudy = true }: { project: ProjectItem; caseStudy?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {caseStudy && (
        <Link href={`/projects/${project.slug}`} className="link">
          Details<span className="sr-only"> about {project.name}</span>
        </Link>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">
          Live site<span className="sr-only"> for {project.name}</span>
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">
          Code<span className="sr-only"> for {project.name}</span>
        </a>
      )}
    </div>
  );
}
