import {ArrowUpRight, BadgeCheck, ExternalLink} from 'lucide-react';
import {
  CORE_SYSTEMS_EXPERTISE,
  MEMBERSHIPS,
  VERIFIED_SKILLS,
} from '../data/portfolioData';

export function SkillsAndMemberships() {
  return (
    <section
      id="skills-certifications"
      className="py-16 sm:py-20 border-t border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white text-balance">
            Technical Skills &amp; Professional Memberships
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Enterprise systems administration paired with verified programming credentials and chartered professional standing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Core Systems & Data Expertise */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#0F172A] dark:text-white tracking-tight mb-6">
              Core Systems &amp; Data Expertise
            </h3>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800">
              {CORE_SYSTEMS_EXPERTISE.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <dt className="text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-slate-100">
                    {item.title}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Professional Memberships + Verified Programming Skills */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Professional Memberships */}
            <div className="bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white tracking-tight mb-5">
                Professional Memberships
              </h3>
              <div className="space-y-4">
                {MEMBERSHIPS.map((member) => (
                  <a
                    key={member.organization}
                    href={member.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 p-4 rounded-lg border border-slate-100 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 hover:border-[#2563EB] dark:hover:border-[#60A5FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                        {member.organization}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {member.role}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] shrink-0 mt-0.5 transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Verified Programming Skills (clickable pills with external verification icons) */}
            <div className="bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8 flex-1">
              <div className="flex items-center justify-between gap-3 mb-2">
                <h3 className="text-lg font-bold text-[#0F172A] dark:text-white tracking-tight">
                  Verified Programming Skills
                </h3>
                <BadgeCheck className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                Select any credential to open the official W3Schools verification record.
              </p>

              <div className="flex flex-wrap gap-3">
                {VERIFIED_SKILLS.map((skill) => (
                  <a
                    key={skill.name}
                    href={skill.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${skill.name} certification`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/70 font-mono text-xs sm:text-[13px] font-medium text-[#0F172A] dark:text-slate-100 hover:border-[#0D9488] dark:hover:border-[#2DD4BF] hover:text-[#0D9488] dark:hover:text-[#2DD4BF] hover:bg-white dark:hover:bg-slate-800 transition-all duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <span>{skill.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
