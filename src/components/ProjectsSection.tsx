import {ExternalLink} from 'lucide-react';
import {FEATURED_PROJECTS} from '../data/portfolioData';

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
            Featured AI &amp; Software Projects
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Client-side assessment studios, privacy-first publishing, and generative AI applications built for real-world utility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8 transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                    {project.index}. {project.title}
                  </h3>
                </div>

                {/* Clean unboxed monospace tech-stack metadata */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#0D9488] dark:text-[#2DD4BF] mb-5">
                  {project.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      <span>{tag}</span>
                      {idx < project.tags.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <p className="text-[15px] leading-[1.65] text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                  {project.url.replace(/^https?:\/\//, '')}
                </span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] dark:bg-[#2563EB] hover:bg-[#0D9488] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                >
                  <span>Launch App</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
