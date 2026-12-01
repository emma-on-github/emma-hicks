import {ArrowUpRight, Award, BarChart3, Briefcase, Code2, Database} from 'lucide-react';
import {LINKEDIN_URL, SOCIAL_PROFILES, SocialProfile} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

function renderProfileIcon(key: SocialProfile['key']) {
  switch (key) {
    case 'github':
      return <Code2 className="w-4 h-4" aria-hidden="true" />;
    case 'kaggle':
      return <Database className="w-4 h-4" aria-hidden="true" />;
    case 'tableau':
      return <BarChart3 className="w-4 h-4" aria-hidden="true" />;
    case 'credly':
      return <Award className="w-4 h-4" aria-hidden="true" />;
    case 'mygwork':
      return <Briefcase className="w-4 h-4" aria-hidden="true" />;
    default:
      return <ArrowUpRight className="w-4 h-4" aria-hidden="true" />;
  }
}

export function Hero() {
  return (
    <section id="about" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="sr-only">Emma Hicks — Data &amp; Systems Administrator</h1>

        {/* 2-Column Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col justify-between gap-7">
            <p className="text-base sm:text-[17px] leading-[1.7] text-[#0F172A] font-medium">
              Data &amp; Systems Administrator with 20 years’ experience delivering accurate data management across the
              charity, education and engineering sectors. Proven track record in optimising MIS, CRM, Financial
              Management Systems (FMS), and Excel, backed by recent professional development in SQL, Python, and AI.
            </p>

            {/* Primary CTA & Secondary Social Links */}
            <div className="space-y-4">
              <div>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg shadow-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div aria-label="Professional profiles" className="flex flex-wrap items-center gap-2">
                {SOCIAL_PROFILES.map((profile) => (
                  <a
                    key={profile.key}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={profile.label}
                    className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#0D9488] hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    {renderProfileIcon(profile.key)}
                    <span>{profile.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Compact Uploaded Banner */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-white shadow-xs">
              <ResilientImage
                src="/assets/aistudio/Data_and_Systems_Innovation_Banner_151ca9f7.png"
                alt="Data & Systems Administrator — Experience, Insight, Solutions across Charity, Education, Engineering, Data Management, MIS & CRM Systems, Financial Management Systems (FMS), Excel, SQL, Python, and AI"
                fallbackTitle="Emma Hicks · Data & Systems Administrator"
                className="w-full h-auto block object-contain"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credential Summary Row */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E8F0] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
          <div className="p-5 sm:p-6">
            <p className="text-2xl font-bold text-[#0F172A] tabular-nums tracking-tight">20 Years</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Multi-sector data &amp; systems delivery
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-2xl font-bold text-[#0F172A] tabular-nums tracking-tight">5 Verified</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              SQL, MySQL, PostgreSQL, Python &amp; Pandas
            </p>
          </div>
          <div className="p-5 sm:p-6 lg:border-t-0 sm:border-t border-[#E2E8F0]">
            <p className="text-2xl font-bold text-[#0F172A] tabular-nums tracking-tight">
              9 Certificates
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Google Cloud, AWS &amp; ACCA credentials
            </p>
          </div>
          <div className="p-5 sm:p-6 lg:border-t-0 sm:border-t border-[#E2E8F0]">
            <p className="text-2xl font-bold text-[#0F172A] tracking-tight">MBCS · DAMA UK</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              BCS – The Chartered Institute for IT &amp; DAMA UK
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
