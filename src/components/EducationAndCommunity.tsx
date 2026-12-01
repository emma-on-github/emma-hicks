import {ExternalLink, GraduationCap} from 'lucide-react';
import {EDUCATION_ITEMS, PROSTATE_CANCER_UK} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export function EducationAndCommunity() {
  return (
    <>
      {/* Education Section */}
      <section id="education" className="py-16 sm:py-20 border-t border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
              Education
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Academic grounding in computing, mathematics, and business management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {EDUCATION_ITEMS.map((item) => (
              <div
                key={item.institution}
                className="bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-mono text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF]">
                      {item.institution}
                    </span>
                    <GraduationCap className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                    {item.qualification}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Support & Contact Anchor Section */}
      <section id="contact" className="py-16 sm:py-20 border-t border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 lg:col-span-4 flex items-center justify-center bg-white rounded-xl p-8">
                <ResilientImage
                  src={PROSTATE_CANCER_UK.logoUrl}
                  alt="Supporting Prostate Cancer UK"
                  fallbackTitle="Supporting Prostate Cancer UK"
                  fallbackVariant="logo"
                  className="w-full max-w-[220px] h-auto object-contain"
                />
              </div>

              <div className="md:col-span-8 lg:col-span-8 space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                  Supporting Prostate Cancer UK
                </h2>
                <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700">
                  Proudly supporting Prostate Cancer UK independently by raising awareness. To learn more about their
                  vital work or to check your risk, visit{' '}
                  <a
                    href={PROSTATE_CANCER_UK.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                  >
                    <span>Prostate Cancer UK</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  .
                </p>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {PROSTATE_CANCER_UK.charityNumbers}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
