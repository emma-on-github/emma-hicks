import {useEffect, useState} from 'react';
import {ExternalLink, Maximize2, X} from 'lucide-react';
import {
  ACCA_CERTIFICATES,
  BadgeItem,
  COURSERA_CERTIFICATES,
  DIGITAL_BADGES,
} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export function CertificationsSection() {
  const [selectedBadge, setSelectedBadge] = useState<BadgeItem | null>(null);

  useEffect(() => {
    if (!selectedBadge) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedBadge(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBadge]);

  return (
    <section className="py-16 sm:py-20 border-t border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
            Certifications &amp; Digital Badges
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Continuous professional development across cloud architecture, generative AI, ethics, and data analytics.
          </p>
        </div>

        {/* Coursera & ACCA Certificates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Coursera Professional Certificates */}
          <div className="bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#0F172A] dark:text-white tracking-tight mb-2">
              Coursera Professional Certificates
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              Verified cloud and artificial intelligence credentials.
            </p>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {COURSERA_CERTIFICATES.map((cert) => (
                <li key={cert.url} className="py-3.5 first:pt-0 last:pb-0">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                  >
                    <div>
                      <span className="block text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                        {cert.title}
                      </span>
                      <span className="block mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {cert.issuer}
                      </span>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] shrink-0 mt-0.5 transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ACCA Certificates */}
          <div className="bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#0F172A] dark:text-white tracking-tight mb-2">
              Association of Chartered Certified Accountants (ACCA)
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              Specialist certificates in governance, ethical AI, fintech, and financial analytics.
            </p>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {ACCA_CERTIFICATES.map((title, index) => (
                <li key={title} className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#0D9488] dark:text-[#2DD4BF] tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                  <span className="text-sm sm:text-[15px] font-medium text-[#0F172A] dark:text-slate-100">
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Visual Badge Showcase: 4 badges in a clean horizontal row */}
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {DIGITAL_BADGES.map((badge) => (
              <button
                key={badge.id}
                type="button"
                onClick={() => setSelectedBadge(badge)}
                aria-label={`View ${badge.title} in full size`}
                className="group relative flex items-center justify-center aspect-square bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0D9488] dark:hover:border-[#2DD4BF] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <ResilientImage
                  src={badge.imageUrl}
                  alt={badge.title}
                  fallbackTitle={badge.title}
                  fallbackVariant="badge"
                  className="w-full h-full object-contain"
                />
                <span className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity p-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Badge Inspection Modal */}
      {selectedBadge && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedBadge.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4"
          onClick={() => setSelectedBadge(null)}
        >
          <div
            className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBadge(null)}
              aria-label="Close badge preview"
              className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="aspect-square w-full max-w-[280px] mx-auto p-4 flex items-center justify-center">
              <ResilientImage
                src={selectedBadge.imageUrl}
                alt={selectedBadge.title}
                fallbackTitle={selectedBadge.title}
                fallbackVariant="badge"
                className="w-full h-full object-contain"
              />
            </div>
            <h4 className="mt-4 text-center text-base font-bold text-[#0F172A]">
              {selectedBadge.title}
            </h4>
            <p className="mt-1 text-center font-mono text-xs text-slate-500">
              {selectedBadge.issuer}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
