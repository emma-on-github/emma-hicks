/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {CertificationsSection} from './components/CertificationsSection';
import {EducationAndCommunity} from './components/EducationAndCommunity';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsAndMemberships} from './components/SkillsAndMemberships';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <SkillsAndMemberships />
        <CertificationsSection />
        <EducationAndCommunity />
      </main>
      <Footer />
    </div>
  );
}
