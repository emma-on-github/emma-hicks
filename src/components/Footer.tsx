import {ArrowUpRight} from 'lucide-react';
import {LINKEDIN_URL, SOCIAL_PROFILES} from '../data/portfolioData';

export function Footer() {
  const allLinks = [
    {name: 'LinkedIn', url: LINKEDIN_URL, label: 'Connect with Emma Hicks on LinkedIn'},
    ...SOCIAL_PROFILES,
  ];

  return (
    <footer className="border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] transition-colors duration-150">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-1.5">
            <p className="text-base font-bold tracking-tight text-[#0F172A] dark:text-white">
              Emma Hicks
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Data &amp; Systems Administrator · United Kingdom
            </p>
          </div>

          <nav aria-label="Professional profile links" className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {allLinks.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={profile.label}
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
              >
                <span>{profile.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-end text-xs text-slate-500 dark:text-slate-400">
          <p className="text-right">&copy; {new Date().getFullYear()} Emma Hicks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
