/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { 
  PageHeader, 
  Card, 
  StatisticCard, 
  ProgrammeCard, 
  ProjectCard, 
  GalleryCard, 
  NewsCard, 
  PartnerLogo,
  PrimaryButton,
  DynamicIcon,
  HeroBanner,
  AnimatedCounter,
  PageMeta,
  SafeImage,
  EmptyState
} from '../components/GlobalComponents';
import { useContent } from '../context/ContentContext';
import { EditableSectionWrapper } from '../components/EditableSectionWrapper';
import { 
  programmes, 
  projects, 
  newsArticles, 
  galleryItems, 
  partners, 
  impactStatistics, 
  staffMembers, 
  reports, 
  successStories 
} from '../data/mockData';

// ----------------------------------------------------
// HOMEPAGE VIEW
// ----------------------------------------------------
export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { content } = useContent();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubmitted(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setNewsletterSubmitted(false);
      }, 4000);
    }
  };

  // Live core programmes from ContentContext
  const coreProgrammesList = content.programmes;

  return (
    <div className="space-y-12 pb-12 bg-slate-50/50 font-sans">
      <PageMeta 
        title="Grassroots Development & Climate Adaptation in Malawi" 
        description="Official portal of Tiphedzane Community Support Organisation (TICOSO). Operating in Nsanje District, Malawi, delivering audited interventions in agriculture, health, education, and disaster management." 
      />
      
      
      {/* 1. HERO SECTION WITH DEEP OVERLAYS & ENTRANCE ANIMATIONS */}
      <EditableSectionWrapper section="hero" label="Hero Banner">
        <section className="relative min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] bg-slate-950 text-white flex items-center justify-center py-12 sm:py-16 lg:py-20 xl:py-24 overflow-hidden">
          {/* Absolute Background Image */}
          <div className="absolute inset-0 z-0">
            <SafeImage 
              src={content.hero.bgImageUrl || ""} 
              alt="TICOSO Community Work" 
              imagePosition={content.hero.bgImagePosition || 'center'}
              className="w-full h-full object-cover opacity-50 transform scale-101 transition-transform duration-10000"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-900/40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(18,110,69,0.22),transparent_70%)]" />
          </div>

          <div className="responsive-container w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 space-y-5 lg:space-y-6 text-left"
            >
              {/* Chichewa Translation Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs lg:text-sm font-sans font-bold uppercase tracking-wider text-brand-green-100 bg-brand-green-950/90 border border-brand-green-700/50 rounded-full shadow-lg backdrop-blur-xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green-500"></span>
                </span>
                <span>{content.hero.badge}</span>
              </div>

              <div className="space-y-3 lg:space-y-4">
                <span className="text-brand-green-400 text-xs sm:text-sm lg:text-base font-sans font-black uppercase tracking-widest block">
                  {content.hero.orgTitle}
                </span>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-tight text-white">
                  {content.hero.titleMain}<br />
                  <span className="font-serif italic font-normal text-brand-green-200">{content.hero.titleAccent}</span><br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green-400 via-emerald-300 to-amber-200">{content.hero.titleGradient}</span>
                </h1>
              </div>

              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-slate-300 font-light leading-relaxed max-w-3xl font-sans">
                {content.hero.description}
              </p>

              <div className="flex flex-wrap gap-3.5 lg:gap-5 pt-2">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <PrimaryButton 
                    variant="primary" 
                    size="lg" 
                    icon="ArrowRight" 
                    onClick={() => navigate('/programmes')}
                    className="bg-brand-green-600 hover:bg-brand-green-700 shadow-lg shadow-brand-green-900/30 font-bold px-7 py-3.5 rounded-xl transition-all duration-300 text-sm lg:text-base"
                  >
                    {content.hero.primaryCta}
                  </PrimaryButton>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <PrimaryButton 
                    variant="outline" 
                    size="lg" 
                    className="border-white/30 text-white hover:bg-white/10 hover:border-white font-bold cursor-pointer px-7 py-3.5 rounded-xl transition-all duration-300 backdrop-blur-xs text-sm lg:text-base"
                    onClick={() => navigate('/contact')}
                  >
                    {content.hero.secondaryCta}
                  </PrimaryButton>
                </motion.div>
              </div>
            </motion.div>

            {/* Map Highlighting Nsanje */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-4 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-4 shadow-2xl relative overflow-hidden flex flex-col h-[300px] sm:h-[340px] lg:h-[380px]"
            >
              {/* Ambient decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green-600/15 blur-2xl rounded-full -mr-8 -mt-8 pointer-events-none" />
              
              <div className="flex items-center justify-between mb-3 px-1.5 pt-0.5 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-brand-green-600/20 text-brand-green-400 rounded-lg border border-brand-green-500/20">
                    <Icons.MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Operating Region</span>
                </div>
                <span className="text-[10px] font-mono text-brand-green-400 font-semibold bg-brand-green-950/50 px-2 py-1 rounded-md border border-brand-green-800/50">Nsanje, Malawi</span>
              </div>
              
              <div className="flex-grow rounded-2xl overflow-hidden relative z-10 border border-slate-700/50">
                <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-white/10 z-20"></div>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122283.79373979603!2d35.15573479951717!3d-16.918928628042574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18d098e9b6ea4557%3A0xcb1b9e2c658f8e8a!2sNsanje%2C%20Malawi!5e0!3m2!1sen!2sus!4v1705607310457!5m2!1sen!2sus" 
                  className="w-full h-full opacity-90 grayscale-[20%]"
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Nsanje District Map"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </section>
      </EditableSectionWrapper>

      {/* 2. DYNAMIC IMPACT STATISTICS SECTION */}
      <EditableSectionWrapper section="stats" label="Impact Statistics">
        <section className="responsive-container relative z-10 -mt-8 lg:-mt-12">
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 lg:p-8 shadow-[0_12px_40px_rgba(15,23,42,0.04)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {content.stats.map((st, idx) => (
              <div key={st.id || idx} className={`text-center flex flex-col items-center pt-6 sm:pt-0 ${idx > 0 ? 'sm:pl-4 lg:pl-6' : ''}`}>
                <div className="p-3.5 bg-brand-green-50/60 text-brand-green-600 rounded-2xl mb-4">
                  {idx === 0 && <Icons.Award className="w-6 h-6" />}
                  {idx === 1 && <Icons.HeartPulse className="w-6 h-6" />}
                  {idx === 2 && <Icons.GraduationCap className="w-6 h-6" />}
                  {idx === 3 && <Icons.Sprout className="w-6 h-6" />}
                  {idx >= 4 && <Icons.Trees className="w-6 h-6" />}
                </div>
                <span className="font-display text-2xl lg:text-3xl xl:text-4xl font-extrabold text-slate-900 tracking-tight block">
                  {st.number}
                </span>
                <h4 className="font-sans font-bold text-slate-800 mt-2 text-xs uppercase tracking-wider">{st.label}</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed font-sans max-w-[180px]">
                  {st.subtext}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </EditableSectionWrapper>


      {/* 2.5. ABOUT PREVIEW SECTION */}
      <EditableSectionWrapper section="aboutPreview" label="Who We Are">
        <section className="responsive-container py-8 lg:py-12">
          <div className="bg-gradient-to-br from-emerald-950/5 via-white to-slate-50 border border-brand-green-100/80 rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
            <div className="space-y-4 max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green-700 bg-brand-green-100/60 px-4 py-1.5 rounded-full inline-block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                Who We Are
              </h2>
              <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
                Founded in 2003, Tiphedzane Community Support Organisation (TICOSO) works alongside communities to improve lives through sustainable development programmes. Our work focuses on supporting vulnerable people, strengthening local institutions and creating opportunities that help families build a better future.
              </p>
            </div>
            <PrimaryButton 
              variant="primary" 
              size="lg" 
              icon="ArrowRight" 
              onClick={() => navigate('/about')}
              className="bg-brand-green-600 hover:bg-brand-green-700 font-bold px-8 py-4 rounded-xl shadow-lg shrink-0 cursor-pointer text-base"
            >
              Learn More
            </PrimaryButton>
          </div>
        </section>
      </EditableSectionWrapper>


      {/* 3. CORE PROGRAMMES SECTION */}
      <EditableSectionWrapper section="programmes" label="Core Programmes">
        <section className="responsive-container space-y-12 lg:space-y-16 py-8 lg:py-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
            Our Key Focus Areas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Our Programmes
          </h2>
          <p className="text-sm lg:text-base xl:text-lg text-slate-500 leading-relaxed font-sans max-w-2xl mx-auto">
            Working hand-in-hand with Malawian communities to build health, education, food security, and environmental sustainability.
          </p>
        </div>

        {/* Dynamic Grid Layout for Core Programmes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {coreProgrammesList.map((prog) => (
            <motion.div 
              key={prog.id}
              whileHover={{ y: -6 }}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group"
              onClick={() => navigate('/programmes')}
            >
              {prog.imageUrl && (
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <SafeImage
                    src={prog.imageUrl}
                    alt={prog.title}
                    imagePosition={prog.imagePosition || 'center'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
              )}
              <div className="p-6 space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-brand-green-50 text-brand-green-600 border border-brand-green-100">
                    <DynamicIcon name={prog.icon || 'Sparkles'} className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-slate-900 text-xl leading-tight">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-sans">
                    {prog.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-50 flex items-center justify-between text-xs font-mono font-bold text-brand-green-600">
                <span>Learn More</span>
                <Icons.ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      </EditableSectionWrapper>


      {/* 4. FEATURED PROJECTS SECTION */}
      <EditableSectionWrapper section="projects" label="Featured Projects">
        <section className="bg-slate-900 text-white py-20 lg:py-28 xl:py-32 relative overflow-hidden">
        {/* Soft atmospheric radial background */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-brand-green-950/30 blur-[140px] pointer-events-none" />
        
        <div className="responsive-container space-y-14 lg:space-y-20 relative z-10">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-800 pb-8">
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest text-brand-green-400 font-bold uppercase block">
                OUR DAILY ACTION
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-white tracking-tight">
                Current Actions We Are Taking on the Ground
              </h2>
            </div>
            <PrimaryButton 
              variant="outline" 
              size="md" 
              onClick={() => navigate('/projects')}
              icon="ArrowRight"
              className="mt-6 md:mt-0 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 font-bold cursor-pointer"
            >
              All Active Projects
            </PrimaryButton>
          </div>

          {/* Asymmetric Magazine Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* Left Column: Big Featured Project Hero Card (2/3 width) */}
            <div className="lg:col-span-8 bg-slate-950 border border-slate-800/80 rounded-3xl overflow-hidden flex flex-col justify-between group shadow-2xl">
              {/* Image banner with gradient */}
              <div className="h-64 sm:h-80 md:h-96 lg:h-[420px] xl:h-[480px] overflow-hidden relative bg-slate-900">
                <SafeImage 
                  src={projects[0]?.imageUrl || ""} 
                  alt={projects[0]?.title || "Field Project"} 
                  imagePosition={(projects[0] as any)?.imagePosition || 'top'}
                  className="w-full h-full object-cover transform group-hover:scale-[1.01] transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Visual Accent Badge */}
                <div className="absolute top-6 left-6 flex items-center gap-2.5">
                  <span className="px-3.5 py-1.5 bg-brand-green-950/90 text-brand-green-300 border border-brand-green-800 text-xs font-bold uppercase tracking-wider rounded-lg backdrop-blur-xs">
                    Primary Operational Spotlight
                  </span>
                  <span className="px-3.5 py-1.5 bg-slate-950/80 text-slate-300 border border-slate-800 text-xs font-mono rounded-lg backdrop-blur-xs">
                    Active Delivery
                  </span>
                </div>

                {/* Location overlay */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2 text-xs lg:text-sm font-semibold text-slate-200 bg-slate-950/80 px-4 py-2 rounded-xl border border-slate-800/60 backdrop-blur-xs">
                  <Icons.MapPin className="w-4 h-4 text-brand-green-400" />
                  <span>{projects[0]?.location || 'Nsanje'}, Nsanje</span>
                </div>
              </div>

              {/* Body content */}
              <div className="p-8 lg:p-10 xl:p-12 flex-grow flex flex-col justify-between text-left space-y-8">
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white group-hover:text-brand-green-400 transition-colors tracking-tight leading-snug">
                    {projects[0]?.title || "Community Field Intervention"}
                  </h3>
                  <p className="text-sm lg:text-base xl:text-lg text-slate-400 font-light leading-relaxed font-sans max-w-3xl">
                    {projects[0]?.description || "Grassroots project implementation in Nsanje District."}
                  </p>
                </div>

                {/* Dynamic Metrics and Milestones */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-slate-800/80">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs lg:text-sm font-mono text-slate-400">
                      <span>Delivery Milestone</span>
                      <span className="font-bold text-white">78% Complete</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-green-500 rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 text-xs lg:text-sm sm:text-right">
                    <div className="text-left sm:text-right">
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">Beneficiary Target</span>
                      <strong className="text-base lg:text-lg text-white font-mono font-black">
                        {(projects[0]?.beneficiaryTarget ?? 1750).toLocaleString()} Residents
                      </strong>
                    </div>
                    <button 
                      onClick={() => navigate('/projects')}
                      className="text-brand-green-400 hover:text-brand-green-300 font-bold inline-flex items-center gap-1.5 cursor-pointer text-xs lg:text-sm group/btn shrink-0"
                    >
                      Audit Details <Icons.ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Mini Vertical Timeline list of Other Projects (1/3 width) */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              <div className="bg-slate-950 border border-slate-800/80 rounded-3xl p-8 text-left space-y-6 flex-grow">
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 border-b border-slate-800/60 pb-4 font-bold">
                  Other Active Interventions
                </h4>
                
                <div className="space-y-8">
                  {projects.filter(p => p.featured).slice(1, 3).map(proj => {
                    const pct = proj.id === 'proj-maternal' ? 45 : 100;
                    return (
                      <div 
                        key={proj.id}
                        className="group flex flex-col justify-between space-y-4 pb-6 border-b border-slate-800/40 last:border-0 last:pb-0"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-slate-900 border border-slate-800/60">
                            <SafeImage 
                              src={proj.imageUrl} 
                              alt={proj.title} 
                              imagePosition={(proj as any)?.imagePosition || 'top'}
                              className="w-full h-full object-cover grayscale-20 group-hover:grayscale-0 transition-all duration-300"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                                {proj.location}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-slate-700" />
                              <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded-md ${
                                proj.status === 'completed' 
                                  ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/40' 
                                  : 'bg-blue-950/80 text-brand-blue-400 border border-blue-900/40'
                              }`}>
                                {proj.status === 'completed' ? 'Done' : 'Active'}
                              </span>
                            </div>
                            <h5 className="font-display font-bold text-slate-100 text-sm lg:text-base group-hover:text-brand-green-400 transition-colors leading-snug line-clamp-1">
                              {proj.title}
                            </h5>
                          </div>
                        </div>

                        <p className="text-xs lg:text-sm text-slate-400 font-sans leading-relaxed line-clamp-2 pl-1">
                          {proj.description}
                        </p>

                        <div className="space-y-2 pl-1">
                          <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                            <span>Milestone Rate</span>
                            <span className="font-bold text-white">{pct}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-green-500 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Action Button */}
              <button 
                onClick={() => navigate('/projects')}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-4 px-6 rounded-2xl text-xs lg:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm border border-slate-700/60"
              >
                <Icons.Database className="w-4 h-4 text-brand-green-400" /> Inspect Transparency Registry
              </button>
            </div>

          </div>

          {/* District Interactive spotlight */}
          <div className="border border-slate-800/80 bg-slate-950 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
            <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-brand-green-900/10 blur-3xl pointer-events-none" />
            
            <div className="space-y-4 max-w-3xl text-left z-10">
              <span className="inline-block px-3.5 py-1.5 bg-brand-green-950 text-brand-green-300 border border-brand-green-900/60 text-xs font-bold uppercase tracking-wider rounded-lg">
                Interactive Regional Spotlight
              </span>
              <h3 className="text-2xl lg:text-3xl xl:text-4xl font-display font-bold text-white tracking-tight">
                Nsanje District Intervention Map
              </h3>
              <p className="text-sm lg:text-base text-slate-400 leading-relaxed font-sans font-light">
                Our operations target extreme flood zones and water-scarce aquifer villages in the Lower Shire Basin. Explore our community points directly on our active digital project atlas.
              </p>
              <div className="flex flex-wrap gap-5 text-xs lg:text-sm font-mono text-slate-300 pt-2">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-brand-green-500 shadow-sm shadow-brand-green-500/50" /> Makhanga dry crops</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-brand-blue-500 shadow-sm shadow-brand-blue-500/50" /> Ndamera solar wells</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-brand-warm-500 shadow-sm shadow-brand-warm-500/50" /> School porridge hubs</span>
              </div>
            </div>

            <PrimaryButton 
              variant="accent" 
              size="lg" 
              icon="Map" 
              onClick={() => navigate('/projects')}
              className="font-bold shrink-0 z-10 cursor-pointer shadow-lg hover:shadow-brand-green-500/10"
            >
              Launch Interaction Map
            </PrimaryButton>
          </div>
        </div>
      </section>
      </EditableSectionWrapper>


      {/* 5. SUCCESS STORIES (HUMAN-CENTRIC EDITORIAL) */}
      <EditableSectionWrapper section="about" label="Success Stories & Impact">
        <section className="responsive-container space-y-14 lg:space-y-20 py-12 lg:py-20">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
            Lives Changed
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-slate-900 tracking-tight">
            Real Stories from the Families We Serve
          </h2>
          <p className="text-sm lg:text-base xl:text-lg text-slate-500 leading-relaxed font-sans max-w-xl mx-auto">
            Discover how local smallholder farmers and community water committees build resilience across Nsanje District.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16">
          {successStories.length === 0 ? (
            <div className="col-span-full flex justify-center py-12">
              <EmptyState 
                title="No content available" 
                description="Ready in CMS dashboard to post a new story." 
                icon="AlertCircle" 
              />
            </div>
          ) : (
            successStories.map((story, idx) => (
            <div 
              key={story.id}
              className="bg-[#FAF9F6] border border-amber-100/60 rounded-3xl p-8 lg:p-12 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-8 text-left items-start relative overflow-hidden"
            >
              {/* Corner natural illustration stamp decorative count */}
              <div className="absolute top-4 right-6 text-7xl font-serif text-brand-green-950/[0.04] select-none font-bold italic">
                0{idx + 1}
              </div>

              {/* Picture frame */}
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shrink-0 bg-slate-50 border-2 border-white shadow-md rotate-[-1.5deg] group hover:rotate-0 transition-transform duration-300">
                <SafeImage 
                  src={story.imageUrl} 
                  alt={story.beneficiaryName} 
                  imagePosition={(story as any)?.imagePosition || 'top'}
                  className="w-full h-full object-cover grayscale-15"
                />
              </div>

              <div className="space-y-5 flex-grow relative z-10">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-200/50 pb-3">
                  <span className="text-lg lg:text-xl font-display font-bold text-slate-900">{story.beneficiaryName}</span>
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 shrink-0">
                    <Icons.MapPin className="w-4 h-4 text-brand-green-500" /> {story.location}
                  </span>
                </div>

                <div className="relative pt-1">
                  <Icons.Quote className="w-10 h-10 text-brand-green-600/10 absolute -top-5 -left-4 rotate-180" />
                  <p className="text-base lg:text-lg italic text-slate-800 font-serif leading-relaxed relative z-10 pl-6 border-l-2 border-brand-green-500/60">
                    &quot;{story.quote}&quot;
                  </p>
                </div>

                <p className="text-xs lg:text-sm text-slate-500 font-sans leading-relaxed pl-6 font-light">
                  {story.story}
                </p>

                <div className="pl-6 pt-2">
                  <span className="inline-block px-3.5 py-1.5 bg-brand-green-50 text-brand-green-700 text-xs font-mono font-bold rounded-lg border border-brand-green-100/50">
                    FIELD TOPIC: {story.id === 'story-elena' ? 'Climate-Smart Agriculture' : 'Youth & WASH Interventions'}
                  </span>
                </div>
              </div>
            </div>
          ))
          )}
        </div>
      </section>
      </EditableSectionWrapper>


      {/* 6. LATEST NEWS PREVIEW */}
      <EditableSectionWrapper section="news" label="Latest News & Activity">
        <section className="bg-[#FCFAF7] py-20 lg:py-28 xl:py-32 border-y border-slate-200/40">
        <div className="responsive-container space-y-12 lg:space-y-16">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-amber-900/[0.08] pb-8">
            <div className="space-y-3 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green-700 bg-brand-green-100/50 px-3.5 py-1.5 rounded-lg">
                UPDATES FROM THE FIELD
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-slate-900 tracking-tight">
                Our Latest Activity &amp; Community Updates
              </h2>
            </div>
            <PrimaryButton 
              variant="outline" 
              size="md" 
              onClick={() => navigate('/resources')}
              icon="ArrowRight"
              className="mt-6 md:mt-0 border-slate-200 text-slate-700 hover:text-brand-green-700 font-bold cursor-pointer bg-white shadow-2xs hover:shadow-xs"
            >
              View Document Center
            </PrimaryButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {newsArticles.length === 0 ? (
              <div className="col-span-full flex justify-center py-12">
                <EmptyState 
                  title="No content available" 
                  description="Ready in CMS dashboard to post news." 
                  icon="AlertCircle" 
                />
              </div>
            ) : (
              newsArticles.map(article => (
              <div 
                key={article.id}
                onClick={() => navigate('/resources')}
                className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-2xs hover:shadow-lg hover:border-slate-300 transition-all duration-300 flex flex-col h-full cursor-pointer group"
              >
                {/* Image Frame */}
                <div className="h-52 lg:h-60 overflow-hidden relative bg-slate-100">
                  <SafeImage 
                    src={article.imageUrl} 
                    alt={article.title} 
                    imagePosition={(article as any)?.imagePosition || 'top'}
                    className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500 grayscale-15 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-slate-800 border border-slate-200 text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-wide">
                    {article.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8 flex flex-col flex-grow text-left space-y-4 justify-between">
                  <div className="space-y-2.5">
                    <span className="text-xs font-mono text-slate-400 font-semibold uppercase tracking-wider block">
                      Published {article.publishDate} &bull; {article.readTime} read
                    </span>
                    <h3 className="font-serif font-bold text-slate-900 text-lg lg:text-xl leading-snug group-hover:text-brand-green-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm lg:text-base text-slate-500 font-sans leading-relaxed line-clamp-3 font-light">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs lg:text-sm font-mono font-bold text-brand-green-700">
                    <span>Read Bulletin</span>
                    <Icons.ArrowUpRight className="w-4 h-4 lg:w-5 lg:h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))
            )}
          </div>
        </div>
      </section>
      </EditableSectionWrapper>


      {/* 7. PRESTIGE PARTNERS SECTION */}
      <EditableSectionWrapper section="partners" label="Partners & Donors">
        <section className="responsive-container space-y-10 lg:space-y-14 py-12 lg:py-16">
          <div className="text-center">
            <span className="text-xs uppercase font-mono font-bold tracking-widest text-slate-400">
              Certified &amp; Audited in Collaboration with Sovereign &amp; Academic Entities
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6 items-stretch justify-center opacity-75 hover:opacity-95 transition-opacity duration-300">
            {partners.map(part => (
              <div 
                key={part.id}
                className="bg-transparent border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-slate-300 hover:bg-slate-50/50 transition-all duration-300"
              >
                {/* Desaturated fallback logo representation */}
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2.5 text-slate-500 font-mono font-extrabold text-xs border border-slate-200/30">
                  {part.name.substring(0, 2).toUpperCase()}
                </div>
                <span className="text-xs lg:text-sm font-sans font-bold text-slate-800 line-clamp-1 leading-none">{part.name}</span>
                <span className="text-[10px] lg:text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mt-1.5 block">
                  {part.type} Partner
                </span>
              </div>
            ))}
          </div>
        </section>
      </EditableSectionWrapper>


      {/* 7.5. CALL TO ACTION SECTION */}
      <EditableSectionWrapper section="callToAction" label="Call To Action">
        <section className="responsive-container py-8 lg:py-12">
          <div className="bg-gradient-to-r from-brand-green-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4 z-10 relative">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white">
                Together We Can Build Stronger Communities
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-brand-green-100 font-sans leading-relaxed font-light">
                Every partnership, volunteer, donor and community member contributes to creating healthier, safer and more resilient communities across Malawi.
              </p>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 pt-4">
                <PrimaryButton 
                  variant="primary" 
                  size="lg" 
                  icon="Heart" 
                  onClick={() => navigate('/donate')}
                  className="bg-brand-green-500 hover:bg-brand-green-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg cursor-pointer text-base"
                >
                  Partner With Us
                </PrimaryButton>
                <PrimaryButton 
                  variant="outline" 
                  size="lg" 
                  icon="Mail" 
                  onClick={() => navigate('/contact')}
                  className="border-white/40 text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl cursor-pointer text-base"
                >
                  Contact Us
                </PrimaryButton>
              </div>
            </div>
          </div>
        </section>
      </EditableSectionWrapper>


      {/* 8. PRE-FOOTER NEWSLETTER & SUPPORT ACTION CALLOUT */}
      <section className="responsive-container py-8 lg:py-12">
        <div className="bg-gradient-to-br from-[#0C412C] to-[#062418] rounded-3xl p-8 sm:p-14 lg:p-16 text-white relative overflow-hidden shadow-2xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Subtle natural patterns and overlays */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(18,110,69,0.15),transparent_50%)] pointer-events-none" />
          <div className="absolute top-4 right-8 text-8xl lg:text-9xl font-serif text-white/[0.02] select-none font-bold italic rotate-6">
            Dispatch
          </div>
          
          <div className="space-y-4 max-w-xl z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-green-950/80 text-brand-green-300 border border-brand-green-900/40 text-xs font-bold uppercase tracking-wider rounded-lg">
              <Icons.Mail className="w-4 h-4" /> Monthly Field Dispatches
            </div>
            <h3 className="text-2xl sm:text-3.5xl lg:text-4xl font-display font-extrabold leading-tight tracking-tight">
              Stay Connected to the Grassroots
            </h3>
            <p className="text-sm lg:text-base text-brand-green-200 font-sans leading-relaxed font-light">
              Subscribe to our monthly Field Dispatch report. Get raw field updates, transparent financial audits, and video success stories delivered directly from Nsanje Boma.
            </p>
          </div>

          <div className="w-full max-w-md z-10 space-y-3">
            <AnimatePresence mode="wait">
              {newsletterSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-brand-green-900/60 border border-brand-green-800 p-6 rounded-2xl text-center text-sm text-brand-green-100 font-medium font-sans shadow-inner"
                >
                  <Icons.CheckCircle className="w-7 h-7 text-brand-green-300 mx-auto mb-2 animate-bounce" />
                  Thank you! You are subscribed to our monthly Field Dispatch.
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your email address" 
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-grow bg-slate-900/40 border border-brand-green-800/80 text-white placeholder-brand-green-300 text-xs px-4.5 py-3.5 rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-brand-green-400 focus:border-transparent"
                  />
                  <button 
                    type="submit"
                    className="bg-white hover:bg-brand-green-50 text-brand-green-800 font-bold px-6 py-3.5 rounded-2xl text-xs transition-colors shrink-0 cursor-pointer shadow-md"
                  >
                    Subscribe
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
            <div className="text-[10px] text-brand-green-250 mt-1 font-sans text-center md:text-left font-light">
              * Your privacy is secure. Unsubscribe at any time. We never share your data.
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

// ----------------------------------------------------
// ABOUT US VIEW
// ----------------------------------------------------
export const AboutUs: React.FC = () => {
  const navigate = useNavigate();
  const { content } = useContent();

  const coreValues = [
    'Integrity',
    'Accountability',
    'Transparency',
    'Community Participation',
    'Respect',
    'Inclusion',
    'Sustainability'
  ];

  const orgInformation = [
    {
      title: 'Non-Profit Organisation',
      desc: 'Established in 2003 in Nsanje District, Malawi as a registered non-profit organisation working to uplift communities.',
      icon: 'Award'
    },
    {
      title: 'HIV & AIDS Response',
      desc: 'Founded in response to the growing impact of HIV and AIDS on vulnerable households, delivering compassionate community support.',
      icon: 'HeartPulse'
    },
    {
      title: 'Multi-Sectoral Development',
      desc: 'Expanded over two decades to improve health, education, livelihoods, environmental sustainability and social wellbeing.',
      icon: 'Sprout'
    },
    {
      title: 'Community Empowerment',
      desc: 'Partnering hand-in-hand with local communities and stakeholders to build self-reliance and lasting resilience across Malawi.',
      icon: 'Users'
    }
  ];

  return (
    <div className="bg-slate-50/40 min-h-screen">
      <PageMeta 
        title="About Tiphedzane Community Support Organisation" 
        description="Tiphedzane Community Support Organisation (TICOSO) is a registered Malawian non-profit organisation established in 2003." 
      />
      <PageHeader
        title="About Tiphedzane Community Support Organisation"
        description="Tiphedzane Community Support Organisation (TICOSO) is a registered Malawian non-profit organisation established in 2003. The organisation was founded in response to the growing impact of HIV and AIDS on vulnerable households in Nsanje District. Over the years, TICOSO has expanded its work to improve health, education, livelihoods, environmental sustainability and community resilience."
        breadcrumbs={[{ label: 'About Us' }]}
        variant="about"
      />
      
      <div className="responsive-container py-12 lg:py-16 space-y-16">
        
        {/* Section 1: Introduction Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
              Established 2003
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-tight">
              About Tiphedzane Community Support Organisation
            </h2>
            <p className="text-slate-600 leading-relaxed font-sans text-base lg:text-lg">
              Tiphedzane Community Support Organisation (TICOSO) is a registered Malawian non-profit organisation established in 2003. The organisation was founded in response to the growing impact of HIV and AIDS on vulnerable households in Nsanje District.
            </p>
            <p className="text-slate-600 leading-relaxed font-sans text-base lg:text-lg">
              Over the years, TICOSO has expanded its work to improve health, education, livelihoods, environmental sustainability and community resilience.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <PrimaryButton 
                onClick={() => navigate('/programmes')} 
                icon="ArrowRight"
                className="bg-brand-green-600 hover:bg-brand-green-700 font-bold px-6 py-3.5"
              >
                Our Programmes
              </PrimaryButton>
              <PrimaryButton 
                variant="outline" 
                onClick={() => navigate('/contact')}
                className="text-slate-600 border-slate-200 hover:bg-slate-50 font-bold px-6 py-3.5"
              >
                Get Involved
              </PrimaryButton>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white p-6 flex flex-col">
            <div className="flex-1 min-h-[300px] w-full bg-slate-900 rounded-2xl overflow-hidden relative group">
              <SafeImage 
                src="https://res.cloudinary.com/zv3kqqqa/image/upload/v1785827812/480005774_927924282871773_4734693489975509862_n.jpg_stbfdo.jpg" 
                alt="Tiphedzane Community Support Organisation" 
                imagePosition="center"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-left">
                <span className="text-xs font-mono text-brand-green-400 font-bold uppercase tracking-wider">COMMUNITY OUTREACH</span>
                <p className="text-sm text-slate-100 font-semibold font-sans mt-0.5">Tiphedzane Community Support Organisation (TICOSO)</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs lg:text-sm text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Icons.MapPin className="w-4 h-4 text-brand-green-500" /> Nsanje District, Malawi
              </span>
              <span>Est. 2003</span>
            </div>
          </div>
        </div>

        {/* Section 2: Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-gradient-to-br from-brand-green-950 to-emerald-950 text-white rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden flex flex-col justify-between border border-emerald-900/40 shadow-sm">
            <div className="space-y-6 z-10 text-left">
              <span className="text-xs font-sans font-extrabold uppercase tracking-widest text-brand-green-400 bg-brand-green-900/60 border border-brand-green-800/60 px-4 py-1.5 rounded-full inline-block">
                Our Vision
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight mt-2 text-white">
                Vision
              </h2>
              <p className="text-brand-green-100 leading-relaxed font-sans text-base lg:text-xl font-medium">
                Healthy, empowered and resilient communities living with dignity.
              </p>
            </div>
            <div className="h-1.5 w-20 bg-brand-green-500 rounded-full mt-8" />
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-emerald-900 text-white rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden flex flex-col justify-between border border-slate-800 shadow-sm">
            <div className="space-y-6 z-10 text-left">
              <span className="text-xs font-sans font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-4 py-1.5 rounded-full inline-block">
                Our Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight mt-2 text-white">
                Mission
              </h2>
              <p className="text-emerald-100 leading-relaxed font-sans text-base lg:text-xl font-medium">
                To empower communities through sustainable development programmes that improve quality of life and promote self-reliance.
              </p>
            </div>
            <div className="h-1.5 w-20 bg-emerald-500 rounded-full mt-8" />
          </div>
        </div>

        {/* Section 3: Core Values */}
        <section className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 lg:p-14 space-y-8 shadow-xs">
          <div className="text-left max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
              Our Foundations
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900">
              Core Values
            </h3>
            <p className="text-sm lg:text-base text-slate-500 font-sans leading-relaxed">
              Our work and decision-making across all community programmes are guided by our core values:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              'Integrity',
              'Accountability',
              'Transparency',
              'Community Participation',
              'Respect',
              'Inclusion',
              'Sustainability'
            ].map((val, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-slate-100/80 rounded-2xl p-5 text-left flex items-center gap-4 hover:border-brand-green-200 transition-colors"
              >
                <div className="p-2.5 bg-brand-green-100/80 text-brand-green-700 rounded-xl shrink-0">
                  <Icons.CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="font-display font-bold text-slate-800 text-base">
                  {val}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Organisational Information */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
              Organisational Profile
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900">
              Organisational Overview
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed font-sans">
              Key organizational principles that define TICOSO's approach and impact across Malawi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {orgInformation.map((info, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-100 rounded-3xl p-6 lg:p-8 text-left flex flex-col justify-between hover:shadow-xs transition-shadow duration-300"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-brand-green-50 text-brand-green-600 rounded-2xl inline-block border border-brand-green-100">
                    <DynamicIcon name={info.icon} className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display font-bold text-slate-900 text-base lg:text-lg">{info.title}</h4>
                    <p className="text-xs lg:text-sm text-slate-500 font-sans leading-relaxed">{info.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Leadership & Staff */}
        <EditableSectionWrapper section="team" label="Leadership & Ground Team">
          <section className="space-y-12 pt-4">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
                Our People
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900">
                Leadership & Ground Team
              </h3>
              <p className="text-sm lg:text-base text-slate-500 leading-relaxed font-sans">
                Meet the dedicated professionals leading Tiphedzane Community Support Organisation and driving our daily operations in Nsanje District.
              </p>
            </div>
            
            {content.team && content.team.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                {content.team.map((member) => (
                  <div key={member.id} className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col text-left">
                    <div className="aspect-square bg-slate-100 relative overflow-hidden">
                      {member.imageUrl ? (
                        <SafeImage 
                          src={member.imageUrl} 
                          alt={member.name} 
                          imagePosition={(member as any).imagePosition || 'top'}
                          className="w-full h-full object-cover grayscale-15 hover:grayscale-0 transition-all duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-50 text-slate-300">
                          <Icons.User className="w-16 h-16" />
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h4 className="font-display font-extrabold text-slate-900 text-lg">{member.name}</h4>
                      <span className="text-xs font-mono font-bold text-brand-green-600 uppercase tracking-wider mt-1 block">
                        {member.role}
                      </span>
                      {member.email && (
                        <a 
                          href={`mailto:${member.email}`}
                          className="text-xs text-slate-600 hover:text-brand-green-600 font-sans mt-2.5 flex items-center gap-1.5 transition-colors"
                        >
                          <Icons.Mail className="w-3.5 h-3.5 text-brand-green-600 shrink-0" />
                          <span className="truncate">{member.email}</span>
                        </a>
                      )}
                      {member.bio && (
                        <p className="text-sm text-slate-500 mt-3 font-sans leading-relaxed line-clamp-3">
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex justify-center py-8">
                <EmptyState 
                  title="No staff profiles available" 
                  description="Use the visual builder to add leadership and ground team members." 
                  icon="Users" 
                />
              </div>
            )}
          </section>
        </EditableSectionWrapper>

      </div>
    </div>
  );
};

// ----------------------------------------------------
// VISION & MISSION VIEW
// ----------------------------------------------------
export const VisionMission: React.FC = () => {
  const { content } = useContent();
  const about = content.about || {
    vision: 'An active, self-reliant, and strong community in Nsanje District where women, youth, and children enjoy good health, food security, and stable livelihoods safe from recurring floods and droughts.',
    mission: 'To work hand-in-hand with families in Nsanje to build local skills and handle weather changes. We do this by working together on simple, helpful projects in farming, clean water, child health, and support for girls.'
  };
  const valuesList = [
    {
      title: 'Working Together as Neighbors',
      tagline: 'Chichewa: Tiphedzane',
      desc: 'We are not outsiders giving handouts; we are neighbors standing together. We believe real development is built on mutual respect, deep empathy, and working together.',
      icon: 'Heart',
      badgeColor: 'bg-rose-50 text-rose-600 border-rose-100'
    },
    {
      title: 'Preparing for Weather Changes',
      tagline: 'Planning Ahead',
      desc: 'Since southern Malawi faces extreme weather like floods and droughts, we build all our projects to be strong enough to withstand major storms and keep water flowing for years.',
      icon: 'ShieldAlert',
      badgeColor: 'bg-brand-blue-50 text-brand-blue-600 border-brand-blue-100'
    },
    {
      title: 'Honest & Open',
      tagline: 'Checking Every Dollar',
      desc: 'We publish all our financial reports and keep clear registers in every village. We treat every donation with deep care to make sure not a single dollar is wasted.',
      icon: 'Receipt',
      badgeColor: 'bg-brand-green-50 text-brand-green-600 border-brand-green-100'
    }
  ];

  const objectives = [
    {
      num: '01',
      title: 'Stop Child Malnutrition',
      target: 'Help children stay healthy so that malnutrition drops to almost zero in 22 local villages by 2028.',
      focus: 'Nutritional screenings, organic soy porridge distribution, and community health centers.'
    },
    {
      num: '02',
      title: 'Support Safe Farming All Year',
      target: 'Help 3,200 farmers use solar water pumps so they do not rely only on unpredictable rain.',
      focus: 'Cooperative training, climate-resilient crop seeds, and gravity-fed piping grids.'
    },
    {
      num: '03',
      title: 'Clean Drinking Water for Everyone',
      target: 'Set up 50 clean solar water wells and train local committees to maintain them.',
      focus: 'Water point testing, mechanics certification, and community-financed spare-parts lockers.'
    },
    {
      num: '04',
      title: 'Help Girls Stay in School',
      target: 'Build clean, private, separate toilets for boys and girls in 12 local primary schools.',
      focus: 'Preventing school dropouts, providing sanitation, and upgrading classroom ventilation.'
    },
    {
      num: '05',
      title: 'Grow Local Savings Groups',
      target: 'Support 120 local savings groups so families can borrow money safely to start businesses.',
      focus: 'Ledger bookkeeping, micro-credits for climate tools, and emergency community buffers.'
    }
  ];

  return (
    <div className="bg-slate-50/40 min-h-screen">
      <PageMeta 
        title="Our Vision & Goals - What We Believe" 
        description="Explore the vision, mission, core values, and specific goals of Tiphedzane Community Support Organisation as we work to build a better future in Nsanje." 
      />
      <PageHeader
        title="Vision, Mission & Core Values"
        description="Our simple goals and concrete milestones as we work to build a stronger and safer Nsanje District."
        breadcrumbs={[{ label: 'About Us', path: '/about' }, { label: 'Vision & Mission' }]}
        variant="about"
      />
      
      <div className="responsive-container py-12 lg:py-16 space-y-16">
        
        {/* Vision & Mission Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-gradient-to-br from-brand-green-950 to-emerald-950 text-white rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden flex flex-col justify-between border border-emerald-900/40 shadow-xs">
            <div className="absolute -right-12 -top-12 text-brand-green-500/10 pointer-events-none">
              <DynamicIcon name="Eye" className="w-56 h-56" />
            </div>
            
            <div className="space-y-6 z-10 text-left">
              <span className="text-xs font-sans font-extrabold uppercase tracking-widest text-brand-green-400 bg-brand-green-900/60 border border-brand-green-800/60 px-4 py-1.5 rounded-full inline-block">
                Our Dream
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight mt-2">
                Our Vision
              </h2>
              <p className="text-brand-green-100 leading-relaxed font-sans text-base lg:text-lg">
                {about.vision}
              </p>
            </div>
            
            <div className="h-1.5 w-20 bg-brand-green-500 rounded-full mt-12" />
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-brand-blue-950 text-white rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden flex flex-col justify-between border border-slate-800 shadow-xs">
            <div className="absolute -right-12 -top-12 text-brand-blue-500/10 pointer-events-none">
              <DynamicIcon name="Target" className="w-56 h-56" />
            </div>
            
            <div className="space-y-6 z-10 text-left">
              <span className="text-xs font-sans font-extrabold uppercase tracking-widest text-brand-blue-400 bg-blue-900/60 border border-blue-800/60 px-4 py-1.5 rounded-full inline-block">
                Our Daily Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight mt-2">
                Our Mission
              </h2>
              <p className="text-brand-blue-100 leading-relaxed font-sans text-base lg:text-lg">
                {about.mission}
              </p>
            </div>
            
            <div className="h-1.5 w-20 bg-brand-blue-500 rounded-full mt-12" />
          </div>
        </div>

        {/* Section 2: Core Values */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
              Values in Action
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900">
              What We Stand For
            </h3>
            <p className="text-sm lg:text-base text-slate-500 font-sans leading-relaxed">
              These three simple beliefs guide every dollar we spend and every project we build.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {valuesList.map((val, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-100 rounded-3xl p-8 lg:p-10 text-left space-y-5 hover:shadow-xs transition-shadow duration-300"
              >
                <div className={`p-3 rounded-2xl border inline-block ${val.badgeColor}`}>
                  <DynamicIcon name={val.icon} className="w-6 h-6" />
                </div>
                
                <div className="space-y-1.5">
                  <span className="text-xs font-sans font-extrabold text-slate-400 uppercase tracking-widest block">
                    {val.tagline}
                  </span>
                  <h4 className="font-display font-bold text-slate-900 text-lg lg:text-xl">
                    {val.title}
                  </h4>
                </div>

                <p className="text-sm lg:text-base text-slate-500 font-sans leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Strategic Objectives */}
        <section className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 lg:p-16 space-y-12 shadow-xs">
          <div className="text-left max-w-3xl space-y-3">
            <span className="text-xs font-sans font-extrabold text-brand-green-600 uppercase tracking-wider block">
              OUR 2030 ROADMAP
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
              Our Specific, Measurable Goals
            </h3>
            <p className="text-sm lg:text-base text-slate-500 font-sans leading-relaxed">
              We turn our mission into clear, practical milestones. These goals help us measure our progress and are verified openly every year.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {objectives.map((obj, index) => (
              <div 
                key={index} 
                className="py-8 sm:py-10 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start text-left"
              >
                <div className="md:col-span-2 font-display font-black text-4xl lg:text-5xl text-slate-200 tracking-tight">
                  {obj.num}
                </div>
                <div className="md:col-span-5 space-y-1.5">
                  <h4 className="font-display font-bold text-slate-900 text-base sm:text-lg lg:text-xl leading-snug">
                    {obj.title}
                  </h4>
                  <p className="text-xs lg:text-sm text-brand-green-600 font-semibold font-sans">
                    Focus: {obj.focus}
                  </p>
                </div>
                <div className="md:col-span-5 text-sm lg:text-base text-slate-500 font-sans leading-relaxed">
                  {obj.target}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

// ----------------------------------------------------
// OUR STORY VIEW
// ----------------------------------------------------
export const OurStory: React.FC = () => {
  const navigate = useNavigate();

  const timelineMilestones = [
    {
      year: '2003',
      title: 'Organisational Foundation',
      subtitle: 'HIV and AIDS response & community care',
      desc: 'In response to the growing impact of HIV and AIDS on vulnerable households in Nsanje District, Tiphedzane Community Support Organisation volunteers pool resources to deliver vital health and community support.',
      icon: 'Heart',
      metric: '1,200 displaced families served',
      badgeColor: 'bg-rose-50 text-rose-600 border-rose-100',
      image: ''
    },
    {
      year: '2014',
      title: 'Formal TICOSO NGO Charter',
      subtitle: 'Government registration & structured systems',
      desc: 'Recognizing that short-term relief is insufficient, the voluntary circle officially registers as Tiphedzane Community Support Organisation (TICOSO). We establish our headquarters at Nsanje Boma and secure our first grant to drill high-yield deepwells.',
      icon: 'FileText',
      metric: 'First 4 deep-water wells completed',
      badgeColor: 'bg-brand-blue-50 text-brand-blue-600 border-brand-blue-100',
      image: ''
    },
    {
      year: '2018',
      title: 'School Nutrition & WASH Expansion',
      subtitle: 'Combating chronic infant school dropouts',
      desc: 'In alliance with rural school boards, we launch our flagship high-energy school porridge kitchens and install our first sanitary gender-segregated school latrine blocks, dramatically reversing local infant dropout rates.',
      icon: 'GraduationCap',
      metric: '4,000+ pupils fed daily',
      badgeColor: 'bg-amber-50 text-amber-600 border-amber-100',
      image: ''
    },
    {
      year: '2021',
      title: 'Climate-Smart Irrigation Pivot',
      subtitle: 'From emergency relief to climate sovereignty',
      desc: 'Moving past manual hand-pumps, we design and commission high-capacity solar arrays on the banks of Makhanga. By delivering off-season solar-powered gravity irrigation, we enable smallholder farmers to harvest grain twice annually.',
      icon: 'Sprout',
      metric: '15 hectares under active solar feed',
      badgeColor: 'bg-brand-green-50 text-brand-green-600 border-brand-green-100',
      image: ''
    },
    {
      year: '2024',
      title: 'Integrated Hub and Ledger Transparency',
      subtitle: 'Transitioning to global auditing standards',
      desc: 'TICOSO implements standard double-entry bookkeeping ledgers and live coordinate tracking systems. We register as an active partner of UNICEF and local Malawian ministries, cementing our status as a trusted high-accountability NGO.',
      icon: 'CheckCircle2',
      metric: '100% auditable digital ledgers',
      badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      image: ''
    }
  ];

  return (
    <div className="bg-slate-50/40 min-h-screen font-sans">
      <PageMeta 
        title="Our Story & History - Over a Decade of Service" 
        description="Follow the history of Tiphedzane (TICOSO), from an informal volunteer disaster response group meeting under a baobab tree in 2012 to a fully registered, internationally backed NGO." 
      />
      <PageHeader
        title="Our Story & Historical Timeline"
        description="From an informal community disaster response group meeting under a baobab tree to a fully audited, registered non-governmental organization powering climate adaptation in Nsanje."
        breadcrumbs={[{ label: 'About Us', path: '/about' }, { label: 'Our Story' }]}
        variant="about"
      />
      
      <div className="responsive-container py-12 lg:py-16 space-y-16">
        
        {/* Narrative Genesis Card */}
        <section className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left shadow-xs">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase text-brand-green-600 bg-brand-green-50 px-4 py-1.5 rounded-full inline-block">
              Historical Foundation
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-slate-900 tracking-tight leading-tight">
              A Covenant of Mutual Aid Born in Response to HIV and AIDS
            </h3>
            <p className="text-base lg:text-lg text-slate-600 leading-relaxed font-sans">
              Established in 2003, Tiphedzane Community Support Organisation (TICOSO) was founded in response to the growing impact of HIV and AIDS on vulnerable households in Nsanje District.
            </p>
            <p className="text-base lg:text-lg text-slate-600 leading-relaxed font-sans">
              Over the years, TICOSO has expanded its work to improve health, education, livelihoods, environmental sustainability and community resilience across Malawi.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-3xl overflow-hidden aspect-4/3 relative border border-slate-100 bg-slate-50">
            <SafeImage 
              src="" 
              alt="TICOSO community meeting" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-left">
              <span className="text-xs font-sans font-extrabold text-brand-green-400 uppercase tracking-wider">GENESIS SITE</span>
              <p className="text-sm text-white font-semibold font-sans mt-0.5">Tengani Village Meeting, 2012</p>
            </div>
          </div>
        </section>

        {/* High-Impact Interactive Timeline Grid */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-sans tracking-widest text-brand-blue-600 uppercase font-extrabold">
              THE DEVELOPMENT TIMELINE
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-slate-900 tracking-tight">
              Twelve Years of Grassroots Uplift
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed font-sans">
              Trace how our community scale moved from basic local survival to climate-smart infrastructure modeling.
            </p>
          </div>

          <div className="relative border-l-2 border-slate-200 pl-6 sm:pl-10 space-y-16 ml-4 sm:ml-8 text-left">
            {timelineMilestones.map((item, idx) => (
              <div key={idx} className="relative group">
                
                {/* Visual Timeline Circle Marker */}
                <span className="absolute -left-12 sm:-left-16 top-1.5 w-10 h-10 rounded-full border-4 border-slate-50 bg-brand-green-600 text-white flex items-center justify-center font-display font-black text-xs sm:text-sm shadow-sm group-hover:scale-105 transition-transform duration-300">
                  {item.year.substring(2)}
                </span>

                {/* Milestone Detail Card */}
                <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xs transition-shadow duration-300 grid grid-cols-1 md:grid-cols-12 gap-8 p-8">
                  
                  {/* Text Content */}
                  <div className="md:col-span-8 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-sans font-extrabold text-brand-green-600 tracking-wider">
                          YEAR {item.year}
                        </span>
                        <span className="h-1.5 w-1.5 bg-slate-300 rounded-full" />
                        <span className="text-xs font-sans font-semibold text-slate-400 uppercase tracking-wider">
                          {item.subtitle}
                        </span>
                      </div>
                      
                      <h4 className="font-display font-extrabold text-slate-900 text-lg sm:text-xl lg:text-2xl tracking-tight leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-sm lg:text-base text-slate-500 font-sans leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className={`py-2.5 px-4 rounded-xl border self-start flex items-center gap-2 text-xs lg:text-sm font-sans font-extrabold ${item.badgeColor}`}>
                      <DynamicIcon name={item.icon} className="w-4 h-4 shrink-0" />
                      <span>{item.metric}</span>
                    </div>
                  </div>

                  {/* Visual Image */}
                  <div className="md:col-span-4 aspect-16/10 md:aspect-square rounded-2xl overflow-hidden bg-slate-50 relative">
                    <SafeImage 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover grayscale-15 group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                </div>

              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-brand-green-50 border border-brand-green-100 rounded-3xl p-8 sm:p-14 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Help Us Write the Next Chapter
          </h3>
          <p className="text-sm lg:text-base text-slate-600 font-sans max-w-2xl mx-auto leading-relaxed">
            Our timeline is not finished. With your partnership, we are securing land titles, expanding solar-irrigation cooperatives, and distributing maternal medical packs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <PrimaryButton onClick={() => navigate('/volunteer')} icon="Users" className="bg-brand-green-600 hover:bg-brand-green-700 font-bold px-6 py-3.5">
              Volunteer With Us
            </PrimaryButton>
            <PrimaryButton variant="outline" onClick={() => navigate('/donate')} icon="Heart" className="text-brand-green-700 border-brand-green-200 hover:bg-brand-green-100/30 font-bold px-6 py-3.5">
              Support Active Delivery
            </PrimaryButton>
          </div>
        </section>

      </div>
    </div>
  );
};

// ----------------------------------------------------
// PROGRAMMES VIEW
// ----------------------------------------------------

interface RichProgramme {
  id: string;
  category: 'Health' | 'Education' | 'Food Security' | 'Governance' | 'Livelihoods';
  title: string;
  tagline: string;
  description: string;
  image: string;
  icon: string;
  themeColor: {
    bg: string;
    text: string;
    border: string;
    accent: string;
    pill: string;
  };
  objectives: string[];
  impacts: {
    metric: string;
    label: string;
  }[];
}

const detailedProgrammes: RichProgramme[] = [
  {
    id: 'prog-health',
    category: 'Health',
    title: 'Health & Nutrition Outreach',
    tagline: 'Bringing healthcare and nutritious food to remote villages.',
    description: 'We bring medical support to remote, hard-to-reach villages across Nsanje. By setting up weekly clinics, training community volunteers in health and hygiene, and providing nutritious food supplements, we help babies grow healthy and support expectant mothers.',
    image: '',
    icon: 'Heart',
    themeColor: {
      bg: 'bg-rose-50 border-rose-100',
      text: 'text-rose-700',
      border: 'border-rose-100',
      accent: 'bg-rose-600 hover:bg-rose-700',
      pill: 'bg-rose-100/80 text-rose-800'
    },
    objectives: [
      'Run weekly health and nutrition checkups in 15 remote marshland villages.',
      'Check young children for signs of malnutrition to catch issues early.',
      'Provide solar-powered medicine coolers to local maternity clinics.',
      'Train local volunteers to help mothers during childbirth and get medical help fast.'
    ],
    impacts: [
      { metric: '18,500+', label: 'Mothers & Babies Reached' },
      { metric: '64%', label: 'Malnutrition Rates Reduced' },
      { metric: '12', label: 'Mobile Clinic Points Active' }
    ]
  },
  {
    id: 'prog-education',
    category: 'Education',
    title: 'Youth Education & WASH Integration',
    tagline: 'Helping children stay healthy, well-fed, and ready to learn.',
    description: 'Going to school is the best way for Nsanje’s children to build a better future, but hunger and poor sanitation often get in the way. We build clean school bathrooms with private areas for girls, distribute hygiene kits, and cook hot meals every morning so students can focus on learning.',
    image: '',
    icon: 'BookOpen',
    themeColor: {
      bg: 'bg-amber-50 border-amber-100',
      text: 'text-amber-700',
      border: 'border-amber-100',
      accent: 'bg-amber-600 hover:bg-amber-700',
      pill: 'bg-amber-100/80 text-amber-800'
    },
    objectives: [
      'Build clean school toilets with private, safe spaces for adolescent girls.',
      'Provide hygiene kits and run friendly workshops about health and cleanliness.',
      'Cook and serve a hot cup of nutritious corn-soy porridge to every student each morning.',
      'Give solar-powered study lights to children living in homes without electricity.'
    ],
    impacts: [
      { metric: '8,200+', label: 'Vulnerable Pupils Fed Daily' },
      { metric: '85%', label: 'Adolescent Girls Attendance Gain' },
      { metric: '24', label: 'Partner Schools Supported' }
    ]
  },
  {
    id: 'prog-food',
    category: 'Food Security',
    title: 'Climate-Smart Food Security',
    tagline: 'Helping families grow food and harvest crops all year round.',
    description: 'Nsanje District is highly vulnerable to seasonal floods and long dry periods. We help family farming groups move from relying only on unpredictable rains to using sustainable solar irrigation. This lets farmers plant and harvest crops three times a year, securing their food supply.',
    image: '',
    icon: 'Sprout',
    themeColor: {
      bg: 'bg-emerald-50 border-emerald-100',
      text: 'text-emerald-700',
      border: 'border-emerald-100',
      accent: 'bg-brand-green-600 hover:bg-brand-green-700',
      pill: 'bg-emerald-100/80 text-emerald-800'
    },
    objectives: [
      'Install solar water pumps that draw from deep underground wells on the farming plains.',
      'Share seeds for hardy, drought-resistant crops like cowpeas and sorghum.',
      'Build raised grain storage silos to protect harvests from water and pests.',
      'Train local farming groups in healthy soil care, organic composting, and water saving.'
    ],
    impacts: [
      { metric: '12,400+', label: 'Cooperative Farmers Supported' },
      { metric: '3.1x', label: 'Average Household Harvest Gain' },
      { metric: '35', label: 'Hectares Under Solar Pipelines' }
    ]
  },
  {
    id: 'prog-governance',
    category: 'Governance',
    title: 'Community Governance & Gender Equity',
    tagline: 'Empowering women to save, lead, and run local small businesses.',
    description: 'We believe communities thrive when they manage their own resources and support each other. We help village women organize local savings groups, teach basic business skills, and support women-led committees so that everyone has a voice.',
    image: '',
    icon: 'Scale',
    themeColor: {
      bg: 'bg-purple-50 border-purple-100',
      text: 'text-purple-700',
      border: 'border-purple-100',
      accent: 'bg-purple-600 hover:bg-purple-700',
      pill: 'bg-purple-100/80 text-purple-800'
    },
    objectives: [
      'Provide secure savings boxes and record books for local women savings groups.',
      'Teach simple bookkeeping, savings management, and business planning.',
      'Host community meetings to discuss family rights, stop early marriage, and support fairness.',
      'Train village water committees to manage repair funds and take care of their water pumps.'
    ],
    impacts: [
      { metric: '6,100+', label: 'Active VSLA Members' },
      { metric: '$42K+', label: 'Grassroots Community Reserves' },
      { metric: '100%', label: 'Women-Led Executive Boards' }
    ]
  },
  {
    id: 'prog-livelihoods',
    category: 'Livelihoods',
    title: 'Resilient Livelihoods & Eco-DRR',
    tagline: 'Protecting our environment and teaching young people practical skills.',
    description: 'We help local families prepare for climate challenges so that heavy storms do not lead to deep poverty. We hire local youth to plant trees and grass along eroding riverbanks, and offer training scholarships in helpful crafts like masonry and tailoring.',
    image: '',
    icon: 'Briefcase',
    themeColor: {
      bg: 'bg-blue-50 border-blue-100',
      text: 'text-blue-700',
      border: 'border-blue-100',
      accent: 'bg-brand-blue-600 hover:bg-brand-blue-700',
      pill: 'bg-blue-100/80 text-blue-800'
    },
    objectives: [
      'Work with volunteers to plant bamboo along the Shire River to prevent erosion.',
      'Provide reliable solar-powered radios and setup local emergency sirens.',
      'Offer full scholarships for youth to learn tailoring, bricklaying, and metalwork.',
      'Map out safe escape routes and build raised shelters for flood emergencies.'
    ],
    impacts: [
      { metric: '22,000+', label: 'Residents Protected by Early Warning' },
      { metric: '150K', label: 'Bamboo Seedlings Propagated' },
      { metric: '340+', label: 'Certified Vocational Scholars' }
    ]
  }
];

export const Programmes: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<'All' | 'Health' | 'Education' | 'Food Security' | 'Governance' | 'Livelihoods'>('All');

  const categories: ('All' | 'Health' | 'Education' | 'Food Security' | 'Governance' | 'Livelihoods')[] = [
    'All', 'Health', 'Education', 'Food Security', 'Governance', 'Livelihoods'
  ];

  const filteredProgrammes = activeCategory === 'All'
    ? detailedProgrammes
    : detailedProgrammes.filter(prog => prog.category === activeCategory);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Health': return 'Heart';
      case 'Education': return 'BookOpen';
      case 'Food Security': return 'Sprout';
      case 'Governance': return 'Scale';
      case 'Livelihoods': return 'Briefcase';
      default: return 'Layers';
    }
  };

  return (
    <div className="bg-slate-50/40 min-h-screen font-sans">
      <PageMeta 
        title="Our Key Programmes - Impact Pillars" 
        description="Explore the five key developmental and climate-smart programs of Tiphedzane (TICOSO): Health, Education, Food Security, Governance, and Livelihoods." 
      />
      <PageHeader
        title="Our Main Programmes"
        description="We deliver five structured, high-accountability intervention systems designed to systematically eliminate vulnerability across southern Malawi."
        breadcrumbs={[{ label: 'Programmes' }]}
        variant="programmes"
      />

      <div className="responsive-container py-12 lg:py-16 space-y-12">
        
        {/* Navigation / Filter UI */}
        <div className="flex flex-wrap justify-center gap-2 pb-4 border-b border-slate-100">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl cursor-pointer transition-all duration-200 flex items-center gap-2 ${
                  isActive 
                    ? 'bg-brand-green-600 text-white shadow-sm' 
                    : 'bg-white text-slate-500 hover:text-slate-900 border border-slate-100 hover:border-slate-200'
                }`}
              >
                <DynamicIcon name={getCategoryIcon(cat)} className="w-4 h-4 shrink-0" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Detailed Program Listing Grid */}
        <div className="space-y-16">
          {filteredProgrammes.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-sm transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10"
            >
              {/* Media Column */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="rounded-2xl overflow-hidden aspect-4/3 relative border border-slate-100 bg-slate-50">
                  <SafeImage
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover grayscale-15 hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  <span className={`absolute bottom-4 left-4 text-[10px] font-mono uppercase font-bold tracking-wider px-3 py-1 rounded-md ${prog.themeColor.pill}`}>
                    {prog.category} Program
                  </span>
                </div>

                {/* Quantitative Impact Counters Row */}
                <div className="grid grid-cols-3 gap-3">
                  {prog.impacts.map((imp, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-100 p-3 sm:p-4 rounded-2xl text-center flex flex-col justify-center">
                      <span className="font-display text-base sm:text-lg font-black text-slate-800 tracking-tight font-mono">
                        {imp.metric}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider leading-tight mt-1">
                        {imp.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contents Column */}
              <div className="lg:col-span-7 text-left space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl border ${prog.themeColor.bg}`}>
                      <DynamicIcon name={prog.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block font-bold">
                        TICOSO INTERVENTION SYSTEM
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                        {prog.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-slate-700 italic">
                    &quot;{prog.tagline}&quot;
                  </p>

                  <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                    {prog.description}
                  </p>

                  {/* Strategic Objectives Subsection */}
                  <div className="space-y-3 pt-2">
                    <h4 className="font-display font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wider border-b border-slate-50 pb-2 flex items-center gap-2">
                      <Icons.Target className="w-4 h-4 text-brand-green-500" />
                      <span>Strategic Objectives</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {prog.objectives.map((obj, i) => (
                        <div key={i} className="flex gap-2 items-start text-xs text-slate-500 leading-relaxed font-sans">
                          <Icons.Check className="w-4 h-4 text-brand-green-500 shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Action triggers */}
                <div className="pt-6 border-t border-slate-50 flex flex-wrap gap-3">
                  <PrimaryButton
                    onClick={() => navigate(`/projects?category=${encodeURIComponent(prog.category)}`)}
                    icon="ArrowRight"
                    className="bg-brand-green-600 hover:bg-brand-green-700 font-bold text-xs"
                    size="sm"
                  >
                    View Active Projects
                  </PrimaryButton>
                  <PrimaryButton
                    variant="outline"
                    onClick={() => navigate('/donate')}
                    icon="Heart"
                    className="text-slate-600 border-slate-200 hover:bg-slate-50 font-bold text-xs"
                    size="sm"
                  >
                    Support This Program
                  </PrimaryButton>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Informative footer layout block */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden text-left shadow-lg">
          <div className="absolute inset-0 z-0 opacity-5 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-mono font-bold text-brand-green-400 uppercase tracking-widest block">
                RIGOROUS IMPACT COMPLIANCE
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight">
                Empowered Communities, Verifiable Progress
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans max-w-2xl">
                TICOSO operates strictly through participatory engagement models. 100% of our water committees, agricultural unions, savings networks, and disaster warnings are governed internally by village citizens. We verify expenditures transparently.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-end">
              <PrimaryButton
                variant="accent"
                onClick={() => navigate('/resources')}
                icon="Download"
                className="font-bold text-xs w-full lg:w-auto"
              >
                Download Field Manuals
              </PrimaryButton>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

// ----------------------------------------------------
// PROJECTS VIEW
// ----------------------------------------------------

interface RichProject {
  id: string;
  title: string;
  category: 'Health' | 'Education' | 'Food Security' | 'Governance' | 'Livelihoods';
  location: string;
  status: 'planning' | 'ongoing' | 'completed';
  description: string;
  longDescription: string;
  beneficiaryTarget: number;
  budgetUSD: number;
  startDate: string;
  endDate: string;
  images: string[];
}

const detailedProjects: RichProject[] = [
  {
    id: 'proj-solar-irr',
    title: 'Shire Valley Solar Drip Irrigation Scheme',
    category: 'Food Security',
    location: 'Makhanga Area, Nsanje',
    status: 'ongoing',
    description: 'Constructing high-volume photovoltaic solar pump networks along major floodplains to secure three crop harvests annually for family cooperatives.',
    longDescription: 'This project resolves intense dry season crop failures in low-lying makhanga loam zones. By installing elevated solar PV pump panels and piping directly to smallholder farming strips, over 350 family plots receive reliable gravity water. This allows them to harvest sweet potato and cereal crops three times annually instead of relying on erratic weather patterns.',
    beneficiaryTarget: 1750,
    budgetUSD: 45000,
    startDate: '2025-02-15',
    endDate: '2026-08-30',
    images: [
      '',
      '',
      ''
    ]
  },
  {
    id: 'proj-wash-school',
    title: 'School WASH Sanitation Infrastructure',
    category: 'Education',
    location: 'Tengani and Chimombo Primary Schools',
    status: 'completed',
    description: 'Building separate Ventilated Improved Pit (VIP) latrines with privacy rooms to eliminate adolescent girl school dropouts.',
    longDescription: 'By creating clean school water links and constructing modern, gender-segregated toilet structures with safe, private changing blocks for menstruating girls, we are reversing chronic educational exclusion in rural Nsanje. This project also coordinates student health and handwashing councils.',
    beneficiaryTarget: 3400,
    budgetUSD: 28000,
    startDate: '2024-05-10',
    endDate: '2025-03-15',
    images: [
      '',
      '',
      ''
    ]
  },
  {
    id: 'proj-mobile-nutrition',
    title: 'Borderlands Maternal Emergency Outreach',
    category: 'Health',
    location: 'Ndamera Border Outposts',
    status: 'ongoing',
    description: 'Launching weekly medical assessments and therapeutic supplements for babies suffering from acute wasting.',
    longDescription: 'In response to local crop volatility, our clinical response teams travel to remote borders along the Mozambique boundary. We perform mid-upper arm assessments (MUAC) for children under five, distribute life-saving therapeutic nutritional supplements (RUTF), and counsel mothers on localized cooking recipes.',
    beneficiaryTarget: 5000,
    budgetUSD: 32000,
    startDate: '2025-01-10',
    endDate: '2026-01-10',
    images: [
      '',
      '',
      ''
    ]
  },
  {
    id: 'proj-tree-planting',
    title: 'Shire Riverbank Ecological Bio-Shield',
    category: 'Livelihoods',
    location: 'Sorgin and Mbenje Banks',
    status: 'ongoing',
    description: 'Community-led propagation of 150,000 deep-rooted seedlings to build living dikes against cyclical flash overflows.',
    longDescription: 'This ecological risk mitigation initiative provides stipends to local young people to plant and cultivate millions of protective indigenous bamboo and vetiver grass lines. The biological shield holds fragile Shire River banks, preventing land slips and guarding crop fields from flash sand deposits.',
    beneficiaryTarget: 12000,
    budgetUSD: 19500,
    startDate: '2025-10-01',
    endDate: '2026-12-31',
    images: [
      '',
      '',
      ''
    ]
  },
  {
    id: 'proj-vsla-women',
    title: 'Women VSLA Lockbox & Capital Mobilization',
    category: 'Governance',
    location: 'Nsanje District Villages',
    status: 'completed',
    description: 'Fostering financial inclusion by creating 20 local savings cooperatives trained in ledger bookkeeping.',
    longDescription: 'We help local women organize safe, self-governed weekly savings rings. By providing heavy steel lockboxes, physical accounting notebooks, and enterprise training, village groups can safely distribute microloans, enabling mothers to launch shops and buy fertilizer without predatory interests.',
    beneficiaryTarget: 600,
    budgetUSD: 12000,
    startDate: '2024-03-01',
    endDate: '2025-02-28',
    images: [
      '',
      '',
      ''
    ]
  },
  {
    id: 'proj-evac-hub',
    title: 'Nyachilenda Solar Emergency Assembly Hub',
    category: 'Livelihoods',
    location: 'Nyachilenda Point, Southern Nsanje',
    status: 'planning',
    description: 'Co-designing a high-ground solid emergency shelter backed by off-grid power, storage, and early weather alerts.',
    longDescription: 'Currently in the engineering design and participatory community layout phase, this solid multi-functional building serves as an educational cooperative space normally, and shifts to a dry safe haven during severe cyclones, providing solar light, water distillation, and emergency rations.',
    beneficiaryTarget: 4500,
    budgetUSD: 60000,
    startDate: '2026-01-15',
    endDate: '2027-02-28',
    images: [
      '',
      '',
      ''
    ]
  }
];

export const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Filtering states pre-populated from query search params if present
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [selectedProj, setSelectedProj] = useState<RichProject | null>(null);
  
  // Thumbnail slider tracker for active photo in modal
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  // Lock body scroll when project brief modal is active
  React.useEffect(() => {
    if (selectedProj) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProj]);

  // Sync category state if the search parameter updates
  React.useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  // Handle setting category filter pill
  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredProjects = detailedProjects.filter(proj => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || proj.status === selectedStatus;
    
    const term = (searchQuery || '').toLowerCase().trim();
    const matchesSearch = term === '' || 
      (proj.title || '').toLowerCase().includes(term) || 
      (proj.location || '').toLowerCase().includes(term) ||
      (proj.description || '').toLowerCase().includes(term);

    return matchesCategory && matchesStatus && matchesSearch;
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'completed':
        return { bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', text: 'Completed Outcome' };
      case 'ongoing':
        return { bg: 'bg-blue-50 text-blue-700 border-blue-200', text: 'Active Delivery' };
      case 'planning':
        return { bg: 'bg-amber-50 text-amber-700 border-amber-200', text: 'Co-Design & Planning' };
      default:
        return { bg: 'bg-slate-50 text-slate-700 border-slate-200', text: 'Status Pending' };
    }
  };

  return (
    <div className="bg-slate-50/40 min-h-screen font-sans">
      <PageMeta 
        title="Our Ground-Level Projects - Transparent Milestones" 
        description="Verify active NGO operations on Nsanje District floodplains. Browse our localized developmental projects, budgets, and beneficiary counts." 
      />
      <PageHeader
        title="Our Ground-Level Projects"
        description="Verify active operations on Nsanje District floodplains. Browse through our localized projects below."
        breadcrumbs={[{ label: 'Projects' }]}
        variant="projects"
      />

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        
        {/* INTERACTIVE SEARCH & FILTER BOX (REUSABLE LAYOUT) */}
        <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-3xs text-left space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-stretch justify-between">
            
            {/* Search Input */}
            <div className="relative flex-grow max-w-lg">
              <Icons.Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects by title, location, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-100 focus:border-brand-green-500 rounded-xl focus:outline-hidden font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 font-bold text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Status Selector dropdown */}
            <div className="flex items-center gap-2">
              <Icons.SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="text-xs font-bold font-sans bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 focus:outline-hidden focus:border-brand-green-500 cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="ongoing">Active Delivery</option>
                <option value="completed">Completed Outcomes</option>
                <option value="planning">Co-Design &amp; Planning</option>
              </select>
            </div>
          </div>

          {/* Category Pill Filters */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
              Filter by Programme Category:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Health', 'Education', 'Food Security', 'Governance', 'Livelihoods'].map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleSelectCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-brand-green-600 text-white shadow-3xs'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RESULTS METRIC COUNTER */}
        <div className="flex justify-between items-center text-xs font-mono text-slate-500 text-left px-2">
          <span>
            Showing <strong className="text-slate-800">{filteredProjects.length}</strong> project{filteredProjects.length !== 1 ? 's' : ''} on the ground
          </span>
          {(selectedCategory !== 'All' || selectedStatus !== 'All' || searchQuery !== '') && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
                setSearchQuery('');
                searchParams.delete('category');
                setSearchParams(searchParams);
              }}
              className="text-brand-green-600 hover:text-brand-green-700 font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* PROJECTS GRID CARD COMPONENT */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => {
              const statusCfg = getStatusConfig(proj.status);
              return (
                <div
                  key={proj.id}
                  className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col h-full text-left"
                >
                  {/* Photo Head */}
                  <div className="relative h-52 overflow-hidden bg-slate-50">
                    <SafeImage
                      src={proj.images[0]}
                      alt={proj.title}
                      className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Status Label Overlay */}
                    <span className={`absolute top-4 left-4 px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-full border shadow-sm ${statusCfg.bg}`}>
                      {statusCfg.text}
                    </span>

                    {/* Category overlay */}
                    <span className="absolute bottom-4 left-4 bg-slate-900/85 backdrop-blur-xs text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md">
                      {proj.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow space-y-4">
                    <div className="flex items-center gap-1 text-slate-400 text-xs font-mono font-bold">
                      <Icons.MapPin className="w-3.5 h-3.5 text-brand-green-500" />
                      <span>{proj.location}</span>
                    </div>

                    <h3 className="font-display text-lg font-extrabold text-slate-900 leading-snug line-clamp-1">
                      {proj.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans line-clamp-3">
                      {proj.description}
                    </p>

                    {/* Progress representation */}
                    <div className="space-y-1.5 pt-2">
                      <div className="flex justify-between items-center text-[10px] font-mono uppercase text-slate-400">
                        <span>Project Progress</span>
                        <span className="text-slate-700 font-bold">
                          {proj.status === 'completed' ? '100% Complete' : proj.status === 'ongoing' ? '75% Active' : 'Planning Phases'}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${proj.status === 'completed' ? 'bg-emerald-500' : proj.status === 'ongoing' ? 'bg-brand-blue-500' : 'bg-amber-400'}`}
                          style={{ width: proj.status === 'completed' ? '100%' : proj.status === 'ongoing' ? '75%' : '15%' }}
                        />
                      </div>
                    </div>

                    {/* Reusable triggers */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs mt-auto">
                      <span className="text-slate-400">
                        Target: <strong className="text-slate-700 font-mono font-bold">{(proj.beneficiaryTarget ?? 0).toLocaleString()}</strong>
                      </span>
                      <button
                        onClick={() => {
                          setSelectedProj(proj);
                          setActiveImageIdx(0);
                        }}
                        className="text-brand-green-600 hover:text-brand-green-700 font-black inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        Read Brief <Icons.ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center space-y-4 max-w-md mx-auto">
            <div className="p-4 bg-slate-50 text-slate-400 rounded-full inline-block">
              <Icons.Inbox className="w-8 h-8" />
            </div>
            <h4 className="font-display font-bold text-slate-800 text-lg">No projects match criteria</h4>
            <p className="text-sm text-slate-500 leading-relaxed font-sans">
              There are no projects matching your combined search and filter categories. Try resetting parameters.
            </p>
            <PrimaryButton
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
                setSearchQuery('');
                searchParams.delete('category');
                setSearchParams(searchParams);
              }}
              className="bg-brand-green-600 text-white font-bold text-xs"
              size="sm"
            >
              Clear Search filters
            </PrimaryButton>
          </div>
        )}

        {/* HIGH-IMPACT MULTI-IMAGE GALLERY DETAIL MODAL */}
        {selectedProj && (
          <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 z-50 animate-fade-in text-left">
            <Card className="max-w-3xl w-full p-0 overflow-hidden border border-slate-800/20 max-h-[90vh] overflow-y-auto flex flex-col relative bg-white rounded-3xl">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProj(null)}
                className="absolute top-4 right-4 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full p-2 z-20 cursor-pointer transition-colors shadow-sm"
              >
                <Icons.X className="w-5 h-5" />
              </button>

              {/* Top Section: Multi-Image Showcase Gallery */}
              <div className="relative bg-slate-100">
                <div className="h-60 sm:h-80 w-full relative">
                  <SafeImage
                    src={selectedProj.images[activeImageIdx]}
                    alt={`${selectedProj.title} scene ${activeImageIdx + 1}`}
                    className="w-full h-full object-cover transition-opacity duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                  
                  {/* Overlay Category badge */}
                  <span className="absolute bottom-4 left-4 bg-brand-green-600 text-white text-[10px] font-sans font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
                    {selectedProj.category} Portfolio
                  </span>
                </div>

                {/* Plural Images Row Thumbnail Selector */}
                {selectedProj.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 flex gap-1.5 z-10 bg-slate-950/40 p-1.5 rounded-xl border border-white/10 backdrop-blur-xs">
                    {selectedProj.images.map((imgUrl, idx) => {
                      const isActive = idx === activeImageIdx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIdx(idx)}
                          className={`w-10 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            isActive ? 'border-brand-green-400 scale-102 shadow-sm' : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <SafeImage
                            src={imgUrl}
                            alt="thumbnail selection"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Bottom Section: Details & Technical Metrics */}
              <div className="p-6 sm:p-10 space-y-6">
                
                {/* Headers */}
                <div className="space-y-2 text-left">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-extrabold text-brand-green-600">
                    <span>PROJECT FIELD BRIEF</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    <span>{selectedProj.location}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                    {selectedProj.title}
                  </h3>
                </div>

                {/* Long description text */}
                <div className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-5 space-y-4 text-left">
                  <p className="font-bold text-slate-800 italic">
                    {selectedProj.description}
                  </p>
                  <p>
                    {selectedProj.longDescription}
                  </p>
                </div>

                {/* Detailed metadata specs block */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-5 text-xs font-sans text-left">
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest block font-extrabold text-[10px]">OPERATIONAL STATUS</span>
                    <span className="font-bold text-slate-800 capitalize block pt-1">
                      {selectedProj.status === 'completed' ? 'Completed Outcome' : selectedProj.status === 'ongoing' ? 'Active Delivery' : 'Co-Design & Planning'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest block font-bold text-[10px]">BENEFICIARY GOAL</span>
                    <span className="font-bold text-slate-800 block pt-1">{(selectedProj.beneficiaryTarget ?? 0).toLocaleString()} Residents</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest block font-bold text-[10px]">FUNDING ALLOCATION</span>
                    <span className="font-bold text-slate-800 block pt-1">${(selectedProj.budgetUSD ?? 0).toLocaleString()} USD</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest block font-bold text-[10px]">TIME BOUNDS</span>
                    <span className="font-bold text-slate-800 block pt-1">{(selectedProj.startDate || '2025').substring(0, 4)} – {(selectedProj.endDate || '2026').substring(0, 4)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <PrimaryButton
                    variant="outline"
                    onClick={() => setSelectedProj(null)}
                    className="font-bold text-xs"
                    size="sm"
                  >
                    Close Portfolio Brief
                  </PrimaryButton>
                  <PrimaryButton
                    onClick={() => {
                      setSelectedProj(null);
                      navigate('/donate');
                    }}
                    icon="Heart"
                    className="bg-brand-green-600 hover:bg-brand-green-700 font-bold text-xs"
                    size="sm"
                  >
                    Sponsor This Project
                  </PrimaryButton>
                </div>

              </div>

            </Card>
          </div>
        )}

      </div>
    </div>
  );
};

// ----------------------------------------------------
// IMPACT VIEW
// ----------------------------------------------------
export const Impact: React.FC = () => {
  const navigate = useNavigate();

  const achievements = [
    {
      title: 'Water Point Autonomy',
      metric: '45+ Deep Wells',
      desc: 'Formed and certified 45 local water committees to handle routine mechanical operations, maintaining a 98.4% pump uptime across 12 years.',
      icon: 'Droplet',
      theme: 'text-brand-blue-600 bg-brand-blue-50 border-brand-blue-100'
    },
    {
      title: 'Agricultural Transition',
      metric: '35 Hectares Irr.',
      desc: 'Designed gravity solar grids along the Shire River, enabling farmers to move from risky maize crops to stable sweet potato yields.',
      icon: 'Sprout',
      theme: 'text-brand-green-600 bg-brand-green-50 border-brand-green-100'
    },
    {
      title: 'Maternal Walk-Time Cuts',
      metric: '-50% Travel Time',
      desc: 'Constructed local waiting bays and maternal health clinics in Ndamera, dropping critical emergency transit times to a fraction of the historical baseline.',
      icon: 'Heart',
      theme: 'text-rose-600 bg-rose-50 border-rose-100'
    }
  ];

  const developmentAreas = [
    {
      region: 'Ndamera & Nyachilenda (Southern Border)',
      focus: 'High-Density WASH & Maternal Facilities',
      intensity: 'Critical Need Zone',
      desc: 'This extreme southern section experiences high groundwater salinity. Our priority is drilling deep aquifers and equipping central infant clinics.',
      purityRate: '92% Salinity Deflected'
    },
    {
      region: 'Makhanga & Tengani (Shire River West Bank)',
      focus: 'Solar Micro-Grid Drip Irrigation',
      intensity: 'Agro-Economic Zone',
      desc: 'Low-lying, flood-prone loam soils are highly fertile but highly volatile. We deploy elevated solar solar pumps to feed year-round gravity irrigation grids.',
      purityRate: '35 Hectares Protected'
    },
    {
      region: 'Nsanje Boma & Sorgin (Central Core)',
      focus: 'Maternal Nutrition & Girls\' Education WASH',
      intensity: 'Educational Center Hub',
      desc: 'Central school networks suffer from sanitary dropouts. We construct gender-separated school kitchens and support girls sanitation kits.',
      purityRate: '4,000 pupils sustained'
    }
  ];

  const targetMetrics = [
    { label: 'Clean Water Safe Aquifer Delivery', target: 95, current: 91, suffix: '%' },
    { label: 'Subsistence Farm Income Diversification', target: 85, current: 78, suffix: '%' },
    { label: 'Under-5 Nutritional Recovery Rate', target: 98, current: 94, suffix: '%' },
    { label: 'Primary School Girls Attendance Rate', target: 90, current: 86, suffix: '%' }
  ];

  return (
    <div className="bg-slate-50/40 min-h-screen font-sans">
      <PageMeta 
        title="Our Tangible Impact - M&E Verified Outcomes" 
        description="Review cumulative developmental indices, historic achievements, and district vulnerability maps audited by independent monitoring and evaluation teams." 
      />
      <PageHeader
        title="Our Tangible Impact"
        description="We measure results down to the household level, reporting community impact metrics transparently to secure donor and government trust."
        breadcrumbs={[{ label: 'Impact' }]}
        variant="impact"
      />
      
      <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
        
        {/* Core Statistics counters */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-green-600 bg-brand-green-50 px-3 py-1 rounded-full">
              Field Registry Indices
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900 mt-2">
              Verified Cumulative Statistics
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStatistics.map(stat => (
              <StatisticCard
                key={stat.id}
                value={stat.value}
                label={stat.label}
                subtext={stat.subtext}
                icon={stat.icon}
              />
            ))}
          </div>
        </section>

        {/* Section 2: Top Achievements Cards */}
        <section className="space-y-10">
          <div className="text-left max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase text-brand-blue-600 tracking-wider">
              NGO Milestones
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight">
              Our Key Historic Achievements
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              We focus on structural shifts rather than transient handouts. Here are three systemic solutions we have established and maintained.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {achievements.map((ach, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-100 rounded-3xl p-8 text-left space-y-5 hover:shadow-xs transition-shadow duration-300"
              >
                <div className={`p-3 rounded-2xl border inline-block ${ach.theme}`}>
                  <DynamicIcon name={ach.icon} className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-display font-bold text-slate-900 text-lg">{ach.title}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-green-600 bg-brand-green-50 px-2.5 py-0.5 rounded-md inline-block">
                    {ach.metric}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed pt-1">
                    {ach.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Development Areas / Targeting Matrix */}
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-brand-green-600 bg-brand-green-50 px-3.5 py-1 rounded-full">
              Nsanje Vulnerability Mapping
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900">
              Thematic Development Areas
            </h3>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              We map specific district areas to localized interventions, countering the diverse climate threats.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {developmentAreas.map((area, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-100 rounded-3xl p-8 text-left flex flex-col justify-between hover:shadow-sm transition-all duration-300 space-y-6"
              >
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-brand-blue-600 bg-brand-blue-50 border border-brand-blue-100 px-2 py-0.5 rounded-md">
                      {area.intensity}
                    </span>
                    <h4 className="font-display font-bold text-slate-900 text-base md:text-lg leading-tight pt-1">
                      {area.region}
                    </h4>
                  </div>
                  
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-800 block">Focus: {area.focus}</span>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">{area.desc}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Current Metric</span>
                  <strong className="text-brand-green-600">{area.purityRate}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Progress Meters / Target VS Achieved */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-lg">
          <div className="absolute inset-0 z-0 opacity-5 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Narrative Info */}
            <div className="lg:col-span-5 text-left space-y-4">
              <span className="text-xs font-mono font-bold text-brand-green-400 uppercase tracking-wider block">
                M&amp;E COMPLIANCE AUDITING
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black leading-tight">
                How We Track Milestone Delivery
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                TICOSO maintains a full-time Monitoring and Evaluation officer. We coordinate with local community leaders to track water-point contamination, clinic consultation logs, agricultural yield dry weights, and primary school attendance sheets.
              </p>
              <div className="pt-2">
                <PrimaryButton onClick={() => navigate('/resources')} icon="Download" className="bg-brand-green-600 hover:bg-brand-green-700 font-bold">
                  Download M&amp;E Auditor Sheets
                </PrimaryButton>
              </div>
            </div>

            {/* Target Progress bars */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h4 className="font-display font-bold text-slate-200 text-sm uppercase tracking-wider border-b border-slate-800 pb-3">
                Strategic Goal Tracking (Target vs Current)
              </h4>

              <div className="space-y-5">
                {targetMetrics.map((met, idx) => {
                  return (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-baseline text-xs font-sans">
                        <span className="text-slate-300 font-semibold">{met.label}</span>
                        <div className="space-x-1.5">
                          <span className="text-slate-400 font-mono">Current: <strong className="text-slate-100">{met.current}{met.suffix}</strong></span>
                          <span className="text-slate-500 font-mono">/</span>
                          <span className="text-brand-green-400 font-mono font-bold">Goal: {met.target}{met.suffix}</span>
                        </div>
                      </div>
                      
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden relative">
                        {/* Target line indicator */}
                        <div 
                          className="absolute top-0 bottom-0 w-0.5 bg-brand-green-500/50 z-10" 
                          style={{ left: `${met.target}%` }} 
                        />
                        {/* Current progress */}
                        <div 
                          className="h-full bg-brand-green-500 rounded-full" 
                          style={{ width: `${met.current}%` }} 
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

// ----------------------------------------------------
// SUCCESS STORIES VIEW
// ----------------------------------------------------
export const SuccessStories: React.FC = () => {
  const { content } = useContent();
  const storiesList = content?.stories && content.stories.length > 0 ? content.stories : successStories;

  return (
    <div>
      <PageMeta 
        title="Beneficiary Success Stories - Voices from Nsanje" 
        description="Read unedited profiles and quotes from real people in southern Malawi whose lives have been transformed through solar irrigation schemes and WASH kitchen networks." 
      />
      <PageHeader
        title="Beneficiary Success Stories"
        description="The true measure of our success lies in the resilience and stories of the families we support in Nsanje."
        breadcrumbs={[{ label: 'Impact', path: '/impact' }, { label: 'Success Stories' }]}
        variant="impact"
      />
      <EditableSectionWrapper section="stories" label="Beneficiary Stories">
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
          {storiesList.length === 0 ? (
            <div className="flex justify-center py-12">
              <EmptyState 
                title="No content available" 
                description="Ready in CMS dashboard to post a new story." 
                icon="AlertCircle" 
              />
            </div>
          ) : (
            storiesList.map((story, index) => (
            <Card key={story.id} hoverEffect={true} className="p-0 overflow-hidden border border-slate-100 text-left">
              <div className={`grid grid-cols-1 md:grid-cols-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:col-span-4 h-64 md:h-auto overflow-hidden relative bg-slate-50">
                  <SafeImage 
                    src={story.imageUrl} 
                    alt={story.beneficiaryName} 
                    imagePosition={(story as any)?.imagePosition || 'top'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 p-6 sm:p-10 flex flex-col justify-center space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-bold tracking-wider text-brand-green-600 bg-brand-green-50 px-2.5 py-1 rounded-md self-start font-mono">
                      {story.location}
                    </span>
                    {(story as any).topic && (
                      <span className="text-xs font-mono font-bold text-slate-400">
                        {(story as any).topic}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 leading-tight">
                    {(story as any).title || `${story.beneficiaryName}'s Story`}
                  </h3>
                  <blockquote className="border-l-4 border-brand-green-500 pl-4 text-slate-600 font-sans italic text-sm md:text-base leading-relaxed">
                    &quot;{story.quote}&quot;
                  </blockquote>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed pt-2">
                    {story.story}
                  </p>
                  <div className="pt-2 text-xs font-mono text-slate-400">
                    Beneficiary Name: <strong className="text-slate-800">{story.beneficiaryName}</strong>
                  </div>
                </div>
              </div>
            </Card>
          ))
          )}
        </div>
      </EditableSectionWrapper>
    </div>
  );
};

// ----------------------------------------------------
// NEWS VIEW
// ----------------------------------------------------
export const News: React.FC = () => {
  const { content } = useContent();
  const articles = content.news && content.news.length > 0 ? content.news : newsArticles;

  return (
    <div>
      <PageMeta 
        title="News & Field Announcements" 
        description="Stay up to date with the latest field developments, harvest assessments, and emergency disaster response announcements from Nsanje Boma." 
      />
      <PageHeader
        title="News & Publications"
        description="Stay informed with early warnings, harvest assessments, and operational announcements from southern Malawi."
        breadcrumbs={[{ label: 'News' }]}
        variant="news"
      />
      <EditableSectionWrapper section="news" label="News & Field Articles">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {articles.length === 0 ? (
            <div className="flex justify-center py-12">
              <EmptyState 
                title="No content available" 
                description="Ready in CMS dashboard to post news." 
                icon="AlertCircle" 
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map(art => (
              <NewsCard
                key={art.id}
                title={art.title}
                summary={art.summary}
                category={art.category}
                publishDate={art.publishDate}
                readTime={(art as any).readTime || '3 min read'}
                imageUrl={art.imageUrl}
                onClick={() => alert(`Full Article: ${art.title}\n\nBy ${art.author} (${art.publishDate})\n\n${art.content}`)}
              />
            ))}
            </div>
          )}
        </div>
      </EditableSectionWrapper>
    </div>
  );
};

// ----------------------------------------------------
// GALLERY VIEW
// ----------------------------------------------------
export const Gallery: React.FC = () => {
  return (
    <div>
      <PageMeta 
        title="Action Photo Gallery - Ground Presence" 
        description="Browse photo records showcasing live solar pump installations, classroom porridge programs, and deep-aquifer borehole testing in Nsanje." 
      />
      <PageHeader
        title="Action Photo Gallery"
        description="Visual moments from dry-season fields, clean well installations, and childhood health programs."
        breadcrumbs={[{ label: 'Gallery' }]}
        variant="gallery"
      />
      <EditableSectionWrapper section="gallery" label="Action Photo Gallery">
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryItems.map(item => (
              <GalleryCard
                key={item.id}
                title={item.title}
                description={item.description}
                imageUrl={item.imageUrl}
                location={item.location}
                category={item.category}
                date={item.date}
              />
            ))}
          </div>
        </div>
      </EditableSectionWrapper>
    </div>
  );
};

// ----------------------------------------------------
// RESOURCES VIEW
// ----------------------------------------------------
export const Resources: React.FC = () => {
  const { content } = useContent();
  const docsList = content.documents || [];

  const handleDownloadFile = (doc: any) => {
    if (doc.fileDataUrl && doc.fileDataUrl.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = doc.fileDataUrl;
      a.download = `${doc.title.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      alert(`Downloading official TICOSO PDF: ${doc.title}`);
    }
  };

  return (
    <div>
      <PageMeta 
        title="Resources & Document Center - Total Transparency" 
        description="Download unedited audited financial portfolios, regional development briefs, and annual field evaluation reports." 
      />
      <PageHeader
        title="Resources & Publications"
        description="Download audited financial charts, district briefs, and community field newsletters."
        breadcrumbs={[{ label: 'Resources' }]}
        variant="default"
      />
      <EditableSectionWrapper section="resources" label="Resources & Public Documents">
        <div className="max-w-4xl mx-auto px-6 py-12 space-y-6">
          <div className="text-center mb-8 max-w-xl mx-auto space-y-2">
            <h2 className="text-xl font-display font-bold text-slate-800">Transparency Library</h2>
            <p className="text-sm text-slate-500 font-sans">
              We provide full unedited PDF digital outputs of our administrative metrics, as part of our total donor accountability guidelines.
            </p>
          </div>
          
          <div className="space-y-4">
            {docsList.length === 0 ? (
              <p className="text-center py-8 text-sm text-slate-500">No public documents currently published.</p>
            ) : (
              docsList.map(doc => (
                <div key={doc.id} className="bg-white border border-slate-100 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs hover:shadow-sm hover:border-slate-200 transition-all duration-200">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] font-bold text-brand-green-700 bg-brand-green-50 rounded-md uppercase font-mono">
                        {doc.category || 'Official Document'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold">DATE: {doc.uploadDate || '2026'}</span>
                    </div>
                    <h3 className="font-display font-semibold text-slate-800 text-sm md:text-base leading-snug">{doc.title}</h3>
                    <p className="text-xs text-slate-500 font-sans">{doc.description}</p>
                  </div>

                  <div className="shrink-0 flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start border-t sm:border-t-0 border-slate-50 pt-3 sm:pt-0">
                    <span className="text-[10px] text-slate-400 font-mono font-bold">{doc.fileSize || 'PDF'}</span>
                    <PrimaryButton 
                      size="sm" 
                      variant="outline" 
                      icon="Download" 
                      onClick={() => handleDownloadFile(doc)}
                    >
                      Download File
                    </PrimaryButton>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </EditableSectionWrapper>
    </div>
  );
};

// ----------------------------------------------------
// PARTNERS VIEW
// ----------------------------------------------------
export const Partners: React.FC = () => {
  return (
    <div>
      <PageMeta 
        title="Our Partners & Donors - Multilateral Trusts" 
        description="Learn about our institutional sponsors, bilateral developmental partners, and global trusts powering climate adaptation and WASH projects in Nsanje." 
      />
      <PageHeader
        title="Partners & Donors"
        description="We work collaboratively with national ministries and international development organizations."
        breadcrumbs={[{ label: 'Partners' }]}
        variant="default"
      />
      <EditableSectionWrapper section="partners" label="Partners & Sponsors">
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase text-brand-green-600">Institutional Alliances</span>
            <h2 className="text-2xl font-display font-bold text-slate-900">Sponsors of Nsanje’s Future</h2>
            <p className="text-sm text-slate-500 font-sans">
              Our multi-year programs are made possible by co-financing setups with the Malawi Government, bilateral development agencies, and private charitable trusts.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {partners.map(part => (
              <PartnerLogo
                key={part.id}
                name={part.name}
                logoUrl={part.logoUrl}
                type={part.type}
              />
            ))}
          </div>
        </div>
      </EditableSectionWrapper>
    </div>
  );
};

// ----------------------------------------------------
// VOLUNTEER VIEW
// ----------------------------------------------------
interface VolunteerOpportunity {
  id: string;
  title: string;
  location: string;
  category: 'Agriculture' | 'Health' | 'Education' | 'Disaster Response';
  commitment: string;
  duration: string;
  description: string;
  tasks: string[];
  requirements: string[];
  spots: number;
}

const volunteerRoles: VolunteerOpportunity[] = [
  {
    id: 'vol-nutrition',
    title: 'Infant Nutrition Assessment Officer',
    location: 'Ndamera Borderland Clinics',
    category: 'Health',
    commitment: 'Part-Time (10-15 hrs/week)',
    duration: '3 - 6 Months',
    description: 'Assist our clinical health team during weekly borderland nutrition assessment rounds. Volunteers support MUAC measurements, log weight registries, and distribute high-energy peanut nutrition supplements to mothers.',
    tasks: [
      'Maintain digital and paper nutrition logs for infants under five.',
      'Assist clinical volunteers with rapid mid-upper arm circumference screenings.',
      'Coordinate the safe distribution of therapeutic nutrition pouches.',
      'Present basic preventative hygiene pamphlets to local parent councils.'
    ],
    requirements: [
      'Basic background in nursing, nutrition, public health, or community welfare.',
      'Sufficient physical stamina to walk short distances between border points.',
      'Strong empathy and willingness to work in off-grid rural structures.',
      'Local language skills (Chichewa or Sena) are highly beneficial.'
    ],
    spots: 4
  },
  {
    id: 'vol-agri',
    title: 'Solar Irrigation Field Hand',
    location: 'Makhanga Farming Cooperative',
    category: 'Agriculture',
    commitment: 'Flexible (Daily / Weekly)',
    duration: '1 - 3 Months',
    description: 'Work hand-in-hand with Nsanje smallholder farming unions. Support agricultural coordinators with solar-powered gravity drip pipeline assemblies, water pump checks, and organic compost layering clinics.',
    tasks: [
      'Assist local technicians with the assembly of polyvinyl drip pipes along family strips.',
      'Help dig and shape gravity flow channels across elevated flood plains.',
      'Participate in cooperative seed packing and distribution drives.',
      'Support local records keeping for daily crop water delivery schedules.'
    ],
    requirements: [
      'No formal degree required; passion for sustainable farming and climate resilience.',
      'Comfortable with manual outdoor work in hot Shire Valley weather.',
      'Willingness to learn participatory community development models.',
      'Excellent collaborative spirit for working directly with farming families.'
    ],
    spots: 6
  },
  {
    id: 'vol-wash',
    title: 'WASH School Porridge Aide',
    location: 'Tengani Primary School grounds',
    category: 'Education',
    commitment: 'Part-Time (Morning shifts)',
    duration: '2 - 4 Weeks',
    description: 'Provide ground assistance to school sanitation and hygiene committees. Help prepare daily high-energy corn-soya porridge (likuni phala) mugs for over 800 pupils and coordinate sanitization kit distributions.',
    tasks: [
      'Assist community volunteers in safe wood-fire or solar porridge cooking.',
      'Coordinate orderly handwashing lines before pupils receive breakfast.',
      'Help pack and distribute reusable menstrual hygiene kits to adolescent girls.',
      'Report school WASH tank water levels and inspect handwashing stations.'
    ],
    requirements: [
      'Punctuality and commitment to early morning food preparation shifts.',
      'Strong safety consciousness regarding sanitation, boiling water, and food handling.',
      'Energetic and friendly personality suitable for primary school environments.',
      'Adherence to child protection guidelines and school code of conduct.'
    ],
    spots: 3
  },
  {
    id: 'vol-disaster',
    title: 'Early Warning Network Drill Specialist',
    location: 'Sorgin & Mbenje Evacuation Hubs',
    category: 'Disaster Response',
    commitment: 'Occasional (Weekend exercises)',
    duration: 'Event-based',
    description: 'Support local disaster warning units in testing mechanical evacuation sirens, distributing solar-recharged weather radios, and facilitating flood evacuation simulation path walkthroughs.',
    tasks: [
      'Verify backup batteries on local elevated mechanical storm warning sirens.',
      'Co-facilitate flood mock-evacuation drills with local village committees.',
      'Map and log households requiring emergency transit assistance (elderly, infants).',
      'Distribute early warning brochures and radio batteries to headmans.'
    ],
    requirements: [
      'Background in logistics, engineering, public safety, or emergency training.',
      'Calm temperament under simulated stress environments.',
      'Excellent presentation and communication skills for diverse audiences.',
      'Familiarity with rural communication tools and community safety mapping.'
    ],
    spots: 5
  }
];

export const Volunteer: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<'browse' | 'apply'>('browse');
  const [selectedRole, setSelectedRole] = useState<string>('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'Prefer not to say',
    roleId: '',
    availability: '3months',
    experience: '',
    motivation: '',
    consent: false
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleRoleApply = (roleId: string) => {
    setSelectedRole(roleId);
    setFormData(prev => ({ ...prev, roleId }));
    setActiveTab('apply');
    
    // Smooth scroll down to application area if needed
    setTimeout(() => {
      const applySection = document.getElementById('volunteer-form-anchor');
      if (applySection) {
        applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email format';
    }
    if (!formData.roleId) errors.roleId = 'Please select a volunteer opportunity';
    if (!formData.consent) errors.consent = 'You must consent to our field safety guidelines';
    if (!formData.motivation.trim()) errors.motivation = 'Please share your brief motivation';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      dob: '',
      gender: 'Prefer not to say',
      roleId: '',
      availability: '3months',
      experience: '',
      motivation: '',
      consent: false
    });
    setSelectedRole('');
    setFormErrors({});
    setActiveTab('browse');
  };

  return (
    <div className="bg-slate-50/40 min-h-screen font-sans">
      <PageMeta 
        title="Volunteer Openings - Grassroots Collaboration" 
        description="Contribute your professional skills, agricultural background, or medical field experience to help remote developmental hubs in southern Malawi." 
      />
      <PageHeader
        title="Volunteer with TICOSO"
        description="Contribute your time, background skills, and physical energy to empower remote agricultural, health, and disaster resilience hubs in Nsanje."
        breadcrumbs={[{ label: 'Volunteer' }]}
        variant="volunteer"
      />

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        
        {/* Navigation Tab bar */}
        <div className="flex justify-center border-b border-slate-200 pb-px">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('browse')}
              className={`pb-4 text-sm font-bold tracking-tight border-b-2 cursor-pointer transition-all duration-200 ${
                activeTab === 'browse'
                  ? 'border-brand-green-600 text-slate-900'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              1. Browse Opportunities
            </button>
            <button
              onClick={() => setActiveTab('apply')}
              className={`pb-4 text-sm font-bold tracking-tight border-b-2 cursor-pointer transition-all duration-200 ${
                activeTab === 'apply'
                  ? 'border-brand-green-600 text-slate-900'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              2. Digital Application Form {selectedRole && ' (1 Selected)'}
            </button>
          </div>
        </div>

        {activeTab === 'browse' ? (
          <div className="space-y-12 text-left">
            
            {/* Introductory Info */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-3xs">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-mono font-bold uppercase text-brand-green-600 tracking-wider">
                  Field Collaboration Hub
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight leading-none">
                  Make a Lasting Grassroots Difference
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                  Unlike traditional top-down development handouts, TICOSO volunteers work entirely within local-governed committees. You will be paired with seasoned Malawian field coordinators who have lived in these communities for years, fostering true cultural exchange and sustainable, high-impact capacity sharing.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3 text-xs text-slate-500 font-sans">
                    <Icons.ShieldAlert className="w-5 h-5 text-brand-green-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 block font-semibold">Strict Safety Norms</strong>
                      All field projects are coordinated and registered with Nsanje District Civil Authorities.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-slate-500 font-sans">
                    <Icons.Home className="w-5 h-5 text-brand-green-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800 block font-semibold">Shared Office Lodging</strong>
                      We offer basic, secure, solar-powered lodgings at our central Nsanje Boma office.
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 h-56 sm:h-64 rounded-2xl overflow-hidden relative border border-slate-100 bg-slate-50">
                <SafeImage
                  src=""
                  alt="TICOSO Field Volunteers"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-[10px] font-mono text-white bg-slate-900/80 px-2.5 py-1 rounded-md">
                  Nsanje District Central, Malawi
                </span>
              </div>
            </div>

            {/* Opportunities List Grid */}
            <div className="space-y-6">
              <h4 className="font-display font-bold text-slate-900 text-lg sm:text-xl tracking-tight">
                Current On-Ground Openings
              </h4>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {volunteerRoles.map(role => {
                  const isSelected = selectedRole === role.id;
                  return (
                    <div
                      key={role.id}
                      className={`bg-white border rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:shadow-sm transition-all duration-300 ${
                        isSelected ? 'border-brand-green-500 ring-2 ring-brand-green-100' : 'border-slate-100'
                      }`}
                    >
                      <div className="space-y-4">
                        {/* Tags Row */}
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                          <span className="px-2.5 py-0.5 font-bold text-brand-green-800 bg-brand-green-50 rounded-md uppercase">
                            {role.category} Focus
                          </span>
                          <span className="px-2.5 py-0.5 text-slate-400 bg-slate-50 rounded-md flex items-center gap-1 font-bold">
                            <Icons.Clock className="w-3 h-3" /> {role.commitment}
                          </span>
                          <span className="px-2.5 py-0.5 text-slate-400 bg-slate-50 rounded-md flex items-center gap-1 font-bold">
                            <Icons.Calendar className="w-3 h-3" /> {role.duration}
                          </span>
                        </div>

                        {/* Title */}
                        <div className="space-y-1">
                          <h5 className="font-display font-extrabold text-slate-900 text-lg leading-tight">
                            {role.title}
                          </h5>
                          <span className="text-xs text-slate-400 font-mono font-bold flex items-center gap-1">
                            <Icons.MapPin className="w-3.5 h-3.5 text-brand-green-500" />
                            {role.location}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                          {role.description}
                        </p>

                        {/* Core Tasks lists */}
                        <div className="space-y-2 pt-2">
                          <h6 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                            Typical Tasks Include:
                          </h6>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {role.tasks.map((task, idx) => (
                              <div key={idx} className="flex gap-2 items-start text-xs text-slate-500 leading-relaxed">
                                <Icons.Check className="w-4 h-4 text-brand-green-500 shrink-0 mt-0.5" />
                                <span>{task}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Requirements */}
                        <div className="space-y-2 pt-2">
                          <h6 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                            Who we are looking for:
                          </h6>
                          <div className="space-y-1.5">
                            {role.requirements.map((req, idx) => (
                              <div key={idx} className="flex gap-2 items-start text-xs text-slate-500 leading-relaxed">
                                <Icons.UserCheck className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                                <span>{req}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Action trigger */}
                      <div className="pt-6 mt-6 border-t border-slate-50 flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">
                          Remaining Spots: <strong className="text-slate-800 font-bold">{role.spots}</strong>
                        </span>
                        <PrimaryButton
                          onClick={() => handleRoleApply(role.id)}
                          icon="ArrowRight"
                          className="bg-brand-green-600 hover:bg-brand-green-700 font-bold text-xs"
                          size="sm"
                        >
                          Apply to Volunteer
                        </PrimaryButton>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        ) : (
          <div id="volunteer-form-anchor" className="max-w-3xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-3xs text-left">
            {submitted ? (
              <div className="text-center py-10 space-y-6">
                <div className="p-5 bg-brand-green-50 text-brand-green-600 rounded-full inline-block">
                  <Icons.CheckCircle className="w-14 h-14" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-black text-slate-900 tracking-tight">
                    Application Logged Successfully!
                  </h3>
                  <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-md inline-block">
                    REGISTRATION TOKEN: TICOSO-VOL-{Math.floor(1000 + Math.random() * 9000)}
                  </span>
                  <p className="text-sm text-slate-500 font-sans max-w-lg mx-auto leading-relaxed pt-2">
                    Thank you for stepping forward, <strong>{formData.name}</strong>. Our volunteer coordinators are reviewing your profile against the needs of <strong>{volunteerRoles.find(r => r.id === formData.roleId)?.title || 'Selected Program'}</strong>. We will message you at <strong>{formData.email}</strong> within 3 working days.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl max-w-md mx-auto text-xs text-slate-500 space-y-2 font-mono">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span>Selected Role:</span>
                    <strong className="text-slate-800">{volunteerRoles.find(r => r.id === formData.roleId)?.title}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span>Availability:</span>
                    <strong className="text-slate-800 capitalize">{formData.availability}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Reference Status:</span>
                    <span className="text-brand-green-600 font-bold">Awaiting Document Audit</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-center gap-4">
                  <PrimaryButton variant="outline" size="sm" onClick={handleReset}>
                    Submit Another Application
                  </PrimaryButton>
                  <PrimaryButton variant="primary" size="sm" onClick={() => setActiveTab('browse')}>
                    Go to Browse
                  </PrimaryButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-black text-slate-900 tracking-tight">
                    TICOSO Volunteer Registry Form
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                    Provide accurate credentials. Registered credentials are treated as confidential under our NGO Data Security Policy. Fields marked with <span className="text-rose-500 font-bold">*</span> are mandatory.
                  </p>
                </div>

                {/* Grid 1: Basic Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5 text-xs">
                    <label className="font-bold text-slate-700 block">Your Full Name <span className="text-rose-500">*</span></label>
                    <input
                      type="text"
                      placeholder="e.g. Kondwani Phiri"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full border rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                        formErrors.name ? 'border-rose-300 focus:border-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.name && <span className="text-[10px] text-rose-600 font-semibold flex items-center gap-1"><Icons.AlertCircle className="w-3.5 h-3.5" />{formErrors.name}</span>}
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label className="font-bold text-slate-700 block">Email Address <span className="text-rose-500">*</span></label>
                    <input
                      type="email"
                      placeholder="e.g. kondwani@gmail.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full border rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                        formErrors.email ? 'border-rose-300 focus:border-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.email && <span className="text-[10px] text-rose-600 font-semibold flex items-center gap-1"><Icons.AlertCircle className="w-3.5 h-3.5" />{formErrors.email}</span>}
                  </div>
                </div>

                {/* Grid 2: Additional Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5 text-xs">
                    <label className="font-bold text-slate-700 block">Phone Number (with country code)</label>
                    <input
                      type="tel"
                      placeholder="e.g. +265 888 12 34 56"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans"
                    />
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label className="font-bold text-slate-700 block">Date of Birth</label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={e => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans text-slate-500"
                    />
                  </div>
                </div>

                {/* Grid 3: Selected Opening & Availability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5 text-xs">
                    <label className="font-bold text-slate-700 block">Target Volunteer Opening <span className="text-rose-500">*</span></label>
                    <select
                      value={formData.roleId}
                      onChange={e => setFormData({ ...formData, roleId: e.target.value })}
                      className={`w-full border rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                        formErrors.roleId ? 'border-rose-300 focus:border-rose-500' : 'border-slate-200'
                      }`}
                    >
                      <option value="">-- Choose Opportunity --</option>
                      {volunteerRoles.map(role => (
                        <option key={role.id} value={role.id}>
                          {role.title} ({role.location})
                        </option>
                      ))}
                    </select>
                    {formErrors.roleId && <span className="text-[10px] text-rose-600 font-semibold flex items-center gap-1"><Icons.AlertCircle className="w-3.5 h-3.5" />{formErrors.roleId}</span>}
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label className="font-bold text-slate-700 block">When are you available?</label>
                    <select
                      value={formData.availability}
                      onChange={e => setFormData({ ...formData, availability: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans"
                    >
                      <option value="immediate">Immediately (Within next 2 weeks)</option>
                      <option value="3months">Within the next 3 months</option>
                      <option value="nextdry">Next dry agricultural season</option>
                      <option value="flexible">Flexible / Contact me later</option>
                    </select>
                  </div>
                </div>

                {/* Text 1: Background Experience */}
                <div className="space-y-1.5 text-xs">
                  <label className="font-bold text-slate-700 block">Brief Background / Skills Summary</label>
                  <textarea
                    rows={3}
                    placeholder="Briefly state your studies, current profession, agricultural skills, or language capabilities."
                    value={formData.experience}
                    onChange={e => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans"
                  />
                </div>

                {/* Text 2: Motivation */}
                <div className="space-y-1.5 text-xs">
                  <label className="font-bold text-slate-700 block">Why do you want to volunteer with TICOSO? <span className="text-rose-500">*</span></label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what drives you to join our team in Nsanje. What do you hope to contribute or learn?"
                    value={formData.motivation}
                    onChange={e => setFormData({ ...formData, motivation: e.target.value })}
                    className={`w-full border rounded-xl p-3 bg-slate-50/30 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                      formErrors.motivation ? 'border-rose-300 focus:border-rose-500' : 'border-slate-200'
                    }`}
                  />
                  {formErrors.motivation && <span className="text-[10px] text-rose-600 font-semibold flex items-center gap-1"><Icons.AlertCircle className="w-3.5 h-3.5" />{formErrors.motivation}</span>}
                </div>

                {/* Consent checkbox */}
                <div className="space-y-1 text-xs">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 rounded border-slate-300 text-brand-green-600 focus:ring-brand-green-500 cursor-pointer w-4 h-4"
                    />
                    <span className="text-slate-500 font-sans leading-relaxed select-none">
                      I understand that TICOSO operates in remote, dry rural centers. I consent to our field safety guidelines and acknowledge that I will cooperate with community coordinators. <span className="text-rose-500 font-bold">*</span>
                    </span>
                  </label>
                  {formErrors.consent && <span className="text-[10px] text-rose-600 font-semibold flex items-center gap-1 block pt-1"><Icons.AlertCircle className="w-3.5 h-3.5" />{formErrors.consent}</span>}
                </div>

                {/* Submission triggers */}
                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('browse')}
                    className="px-5 py-2.5 text-xs font-bold font-sans text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <PrimaryButton
                    type="submit"
                    variant="primary"
                    icon="Send"
                    className="bg-brand-green-600 hover:bg-brand-green-700 font-bold"
                  >
                    Submit Volunteer Registration
                  </PrimaryButton>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

// ----------------------------------------------------
// CAREERS VIEW
// ----------------------------------------------------
interface JobPosting {
  id: string;
  title: string;
  department: 'Programs' | 'Field Operations' | 'Technical' | 'Administration';
  location: string;
  type: string;
  salary: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  deadline: string;
}

const jobOpportunities: JobPosting[] = [];

export const Careers: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeJob, setActiveJob] = useState<JobPosting | null>(null);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    whyTicoso: '',
    cvLink: '',
    consent: false
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const filteredJobs = selectedFilter === 'All'
    ? jobOpportunities
    : jobOpportunities.filter(j => j.department === selectedFilter);

  const handleApplyClick = (job: JobPosting) => {
    setActiveJob(job);
    setSubmitted(false);
    setFormErrors({});
    setFormData({
      name: '',
      email: '',
      phone: '',
      experience: '',
      whyTicoso: '',
      cvLink: '',
      consent: false
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your full name';
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    if (!formData.experience.trim()) errors.experience = 'Please provide a brief background summary';
    if (!formData.cvLink.trim() && !formData.cvLink.startsWith('http')) {
      errors.cvLink = 'Please provide a valid URL link to your online resume (Google Drive, LinkedIn, etc.)';
    }
    if (!formData.consent) errors.consent = 'You must confirm document accuracy';

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-slate-50/40 min-h-screen font-sans">
      <PageMeta 
        title="Careers & Job Openings - Join Our Ground Team" 
        description="Explore 100% merit-based career opportunities at Tiphedzane (TICOSO). We are recruiting senior M&E coordinators, field agronomists, and WASH technicians." 
      />
      <PageHeader
        title="Careers & Opportunities"
        description="Join our team of high-integrity field agronomists, public health officers, and community technicians in southern Malawi."
        breadcrumbs={[{ label: 'Careers' }]}
        variant="volunteer"
      />

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        
        {/* Anti-corruption declaration block */}
        <div className="bg-emerald-900 text-white rounded-3xl p-6 sm:p-8 text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-md relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="md:col-span-9 space-y-2 relative z-10">
            <span className="text-xs font-mono font-bold text-brand-green-400 uppercase tracking-widest block">
              100% MERIT-BASED RECRUITMENT
            </span>
            <h4 className="text-lg sm:text-xl font-display font-black tracking-tight">
              Our Zero-Bribery Employment Policy
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              TICOSO operates with total transparency. We do NOT charge application fees, require backroom favors, or accept financial facilitation at any point in our recruitment process. All jobs are selected objectively based on qualifications, character references, and physical assessment tests in Nsanje.
            </p>
          </div>
          <div className="md:col-span-3 flex justify-end relative z-10">
            <div className="bg-white/10 px-4 py-3 rounded-2xl border border-white/10 text-center w-full">
              <span className="text-[10px] font-mono text-brand-green-400 block font-bold uppercase tracking-wider">SECURE WHISTLEBLOWER HOTLINE</span>
              <span className="text-base font-bold font-mono text-white block mt-0.5">+265 999 522 971</span>
            </div>
          </div>
        </div>

        {/* Categories / Filter row */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 text-xs">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold mr-2">Filter Jobs:</span>
          {['All', 'Programs', 'Field Operations', 'Technical'].map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedFilter(dept)}
              className={`px-3.5 py-2 font-bold rounded-xl transition-all cursor-pointer ${
                selectedFilter === dept
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-500 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {dept === 'All' ? 'All Roles' : dept}
            </button>
          ))}
        </div>

        {/* Jobs Listing section */}
        <div className="grid grid-cols-1 gap-8 text-left">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <div
                key={job.id}
                className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row justify-between gap-8 hover:shadow-xs transition-shadow duration-300"
              >
                {/* Information block */}
                <div className="space-y-4 lg:max-w-4xl flex-grow">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 text-[9px] font-mono font-bold text-slate-800 bg-slate-50 rounded-md uppercase border border-slate-100">
                      {job.department}
                    </span>
                    <span className="px-2 py-0.5 text-[9px] font-mono font-bold text-brand-blue-700 bg-brand-blue-50 rounded-md uppercase">
                      {job.type}
                    </span>
                    <span className="text-[10px] font-mono text-rose-500 font-bold ml-auto sm:ml-0">
                      Deadline: {job.deadline}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-slate-900 text-xl tracking-tight leading-snug">
                      {job.title}
                    </h4>
                    <span className="text-xs text-slate-400 font-mono font-bold flex items-center gap-1">
                      <Icons.MapPin className="w-3.5 h-3.5 text-brand-green-500" />
                      {job.location}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                    {job.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Responsibilities list */}
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                        Core Responsibilities:
                      </span>
                      <div className="space-y-1.5">
                        {job.responsibilities.map((resp, i) => (
                          <div key={i} className="flex gap-2 items-start text-xs text-slate-500 leading-relaxed font-sans">
                            <Icons.CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Qualifications list */}
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                        Required Qualifications:
                      </span>
                      <div className="space-y-1.5">
                        {job.qualifications.map((qual, i) => (
                          <div key={i} className="flex gap-2 items-start text-xs text-slate-500 leading-relaxed font-sans">
                            <Icons.ArrowRightCircle className="w-4 h-4 text-brand-blue-500 shrink-0 mt-0.5" />
                            <span>{qual}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Salary & Application sidebar */}
                <div className="lg:w-80 shrink-0 bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider block">
                      Salary Compensation
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-800 font-bold text-sm">
                      <Icons.DollarSign className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="font-mono text-xs">{job.salary}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-sans block pt-1">
                      (Backed by verified multi-year donor funding schedules. Subject to local tax brackets.)
                    </span>
                  </div>

                  <div className="space-y-2">
                    <PrimaryButton
                      onClick={() => handleApplyClick(job)}
                      icon="ArrowUpRight"
                      className="w-full bg-brand-green-600 hover:bg-brand-green-700 font-bold text-xs"
                      size="sm"
                    >
                      Apply for this Role
                    </PrimaryButton>
                    <span className="text-[9px] text-slate-400 text-center block font-mono">
                      No recruitment fee. Ever.
                    </span>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="bg-white border border-slate-100 rounded-3xl p-10 text-center max-w-md mx-auto space-y-4 shadow-3xs">
              <div className="p-3.5 bg-amber-50 text-amber-600 rounded-2xl inline-block border border-amber-100">
                <Icons.AlertCircle className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h5 className="font-display font-bold text-slate-800 text-base">No active vacancies at this moment</h5>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  We welcome expressions of interest. For prospective applications or career enquiries, reach our team directly at:
                </p>
              </div>
              <a 
                href="mailto:career@tiphedzane.org" 
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-green-600 hover:bg-brand-green-700 text-white rounded-xl text-xs font-bold font-sans transition-colors shadow-2xs"
              >
                <Icons.Mail className="w-4 h-4" />
                <span>career@tiphedzane.org</span>
              </a>
            </div>
          )}
        </div>

        {/* Application Modal Overlay */}
        <AnimatePresence>
          {activeJob && (
            <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-2xl w-full bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto flex flex-col relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveJob(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full cursor-pointer transition-colors z-20"
                >
                  <Icons.X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="bg-slate-900 text-white p-6 sm:p-8 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-green-400 font-bold block">
                    TICOSO INTERACTIVE JOB PORTAL
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-black tracking-tight leading-none">
                    Apply: {activeJob.title}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono block">
                    Division: {activeJob.department} | Code: {activeJob.id.toUpperCase()}
                  </span>
                </div>

                {/* Form contents */}
                <div className="p-6 sm:p-8 flex-grow">
                  {submitted ? (
                    <div className="text-center py-8 space-y-4">
                      <div className="p-4 bg-brand-green-50 text-brand-green-600 rounded-full inline-block">
                        <Icons.Check className="w-10 h-10" />
                      </div>
                      <h4 className="font-display text-xl font-black text-slate-900 tracking-tight">
                        Application Successfully Logged!
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans max-w-md mx-auto">
                        Thank you, <strong>{formData.name}</strong>. Your profile for the <strong>{activeJob.title}</strong> role has been registered. Our HR administrator will reply to you at <strong>{formData.email}</strong> within 5 working days.
                      </p>
                      
                      <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl max-w-sm mx-auto text-left text-xs font-mono space-y-1.5 text-slate-500">
                        <div className="flex justify-between border-b border-slate-100 pb-1.5">
                          <span>Applicant:</span>
                          <span className="text-slate-800 font-bold">{formData.name}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-1.5">
                          <span>Target Vacancy:</span>
                          <span className="text-slate-800 truncate" title={activeJob.title}>{activeJob.title.split(' ')[0]}...</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Application Reference:</span>
                          <span className="text-brand-green-600 font-bold">TICOSO-HR-{Math.floor(1000 + Math.random()*9000)}</span>
                        </div>
                      </div>

                      <div className="pt-4">
                        <PrimaryButton
                          variant="outline"
                          size="sm"
                          onClick={() => setActiveJob(null)}
                        >
                          Close Portal Window
                        </PrimaryButton>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-sans">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="font-bold text-slate-700 block">Your Full Name *</label>
                          <input
                            type="text"
                            placeholder="e.g. Kondwani Phiri"
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className={`w-full border rounded-xl p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                              formErrors.name ? 'border-rose-300' : 'border-slate-200'
                            }`}
                          />
                          {formErrors.name && <span className="text-[10px] text-rose-600 font-semibold">{formErrors.name}</span>}
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-slate-700 block">Email Address *</label>
                          <input
                            type="email"
                            placeholder="e.g. k.phiri@domain.com"
                            required
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className={`w-full border rounded-xl p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                              formErrors.email ? 'border-rose-300' : 'border-slate-200'
                            }`}
                          />
                          {formErrors.email && <span className="text-[10px] text-rose-600 font-semibold">{formErrors.email}</span>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="font-bold text-slate-700 block">Phone Number</label>
                          <input
                            type="tel"
                            placeholder="e.g. +265 888 123456"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-slate-700 block">Digital Resume Link (Drive, Dropbox, LinkedIn) *</label>
                          <input
                            type="url"
                            placeholder="e.g. https://linkedin.com/in/k-phiri"
                            required
                            value={formData.cvLink}
                            onChange={e => setFormData({ ...formData, cvLink: e.target.value })}
                            className={`w-full border rounded-xl p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                              formErrors.cvLink ? 'border-rose-300' : 'border-slate-200'
                            }`}
                          />
                          {formErrors.cvLink ? (
                            <span className="text-[10px] text-rose-600 font-semibold">{formErrors.cvLink}</span>
                          ) : (
                            <span className="text-[9px] text-slate-400 block font-mono">Link must begin with http:// or https://</span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 block">Summary of Key NGO/Field Accomplishments *</label>
                        <textarea
                          rows={3}
                          required
                          placeholder="Briefly detail any relevant metrics you have verified, projects managed, or farming cooperatives coordinates..."
                          value={formData.experience}
                          onChange={e => setFormData({ ...formData, experience: e.target.value })}
                          className={`w-full border rounded-xl p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                            formErrors.experience ? 'border-rose-300' : 'border-slate-200'
                          }`}
                        />
                        {formErrors.experience && <span className="text-[10px] text-rose-600 font-semibold">{formErrors.experience}</span>}
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 block">Why are you suited for our Nsanje Head Office / Shire Valley Field operations?</label>
                        <textarea
                          rows={3}
                          placeholder="What unique insights or professional integrity elements can you bring to this specific role?"
                          value={formData.whyTicoso}
                          onChange={e => setFormData({ ...formData, whyTicoso: e.target.value })}
                          className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="flex items-start gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            required
                            checked={formData.consent}
                            onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                            className="mt-0.5 rounded border-slate-300 text-brand-green-600 focus:ring-brand-green-500 cursor-pointer w-4 h-4"
                          />
                          <span className="text-[10px] text-slate-500 font-sans leading-relaxed select-none">
                            I verify that all information, resume link credentials, and accomplishments compiled here are authentic. I recognize that falsified logs results in immediate application exclusion. *
                          </span>
                        </label>
                        {formErrors.consent && <span className="text-[10px] text-rose-600 font-semibold block">{formErrors.consent}</span>}
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveJob(null)}
                          className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <PrimaryButton
                          type="submit"
                          variant="primary"
                          icon="Send"
                          className="bg-brand-green-600 hover:bg-brand-green-700 font-bold"
                        >
                          Submit Job Application
                        </PrimaryButton>
                      </div>

                    </form>
                  )}
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

// ----------------------------------------------------
// CONTACT VIEW
// ----------------------------------------------------
export const Contact: React.FC = () => {
  const { addLead } = useContent();
  const [submitted, setSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: 'General Inquiry',
    message: '',
    consent: false
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!contactForm.name.trim()) errors.name = 'Please provide your name';
    if (!contactForm.email.trim()) {
      errors.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(contactForm.email)) {
      errors.email = 'Please provide a valid email format';
    }
    if (!contactForm.message.trim()) errors.message = 'Please write your message';
    if (!contactForm.consent) errors.consent = 'You must consent to our GDPR privacy terms';

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      addLead({
        name: contactForm.name.trim(),
        email: contactForm.email.trim(),
        phone: contactForm.phone.trim(),
        category: contactForm.category,
        subject: contactForm.subject.trim() || contactForm.category,
        message: contactForm.message.trim()
      });
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setContactForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: 'General Inquiry',
      message: '',
      consent: false
    });
    setFormErrors({});
  };

  return (
    <div className="bg-slate-50/40 min-h-screen font-sans text-left">
      <PageMeta 
        title="Contact Us - Reach Tiphedzane (TICOSO)" 
        description="Get in touch with the Tiphedzane (TICOSO) head office in Nsanje, Malawi. Access phone hotlines, administrative mailboxes, and secure contact forms." 
      />
      <PageHeader
        title="Contact TICOSO"
        description="Verify our Boma Office coordinates, access our administrative mailboxes, or send an instant message for rapid support."
        breadcrumbs={[{ label: 'Contact' }]}
        variant="contact"
      />

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        
        {/* Contact info grid (Bento Grid Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Main Head Office */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-2xs transition-shadow duration-300">
            <div className="space-y-4">
              <div className="p-3 bg-brand-green-50 border border-brand-green-100 text-brand-green-600 rounded-2xl inline-block">
                <Icons.MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-slate-900 text-base">Nsanje Head Office</h4>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  Tiphedzane Plot 14, Boma Road,<br />
                  Nsanje District Centre,<br />
                  Southern Region, Malawi
                </p>
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[10px] font-mono text-slate-400 space-y-0.5">
              <span>Coordinates:</span>
              <strong className="text-slate-700 block">-16.9213° S, 35.2618° E</strong>
            </div>
          </div>

          {/* Card 2: Hotlines & Hours */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-2xs transition-shadow duration-300">
            <div className="space-y-4">
              <div className="p-3 bg-brand-blue-50 border border-brand-blue-100 text-brand-blue-600 rounded-2xl inline-block">
                <Icons.Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-slate-900 text-base">Telephone Lines</h4>
                <div className="space-y-1 text-xs text-slate-500 font-mono">
                  <div className="flex justify-between">
                    <span>Office:</span>
                    <strong className="text-slate-800">+265 888 522 971</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Field cell:</span>
                    <strong className="text-slate-800">+265 888 522 971</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-[10px] font-mono text-slate-400">
              Operational: <strong className="text-slate-700">Mon - Fri, 8 AM - 5 PM CAT</strong>
            </div>
          </div>

          {/* Card 3: Administrative Email Boxes */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-2xs transition-shadow duration-300">
            <div className="space-y-4">
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl inline-block">
                <Icons.Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-slate-900 text-base">Official Inboxes</h4>
                <div className="space-y-2 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">General Enquiries:</span>
                    <a href="mailto:info@tiphedzane.org" className="block text-slate-600 hover:text-brand-green-600 font-semibold truncate">
                      info@tiphedzane.org
                    </a>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">Careers & Volunteering:</span>
                    <a href="mailto:career@tiphedzane.org" className="block text-slate-600 hover:text-brand-green-600 font-semibold truncate">
                      career@tiphedzane.org
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-[10px] font-mono text-slate-400">
              Avg. response time: <strong className="text-brand-green-600">&lt; 24 Hours</strong>
            </div>
          </div>

          {/* Card 4: Social Media Hub */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-2xs transition-shadow duration-300">
            <div className="space-y-4">
              <div className="p-3 bg-purple-50 border border-purple-100 text-purple-600 rounded-2xl inline-block">
                <Icons.Globe className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-slate-900 text-base">Social Media</h4>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  Follow us for daily photo briefs and early weather warnings.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-50 hover:bg-brand-blue-50 border border-slate-100 rounded-xl hover:text-brand-blue-600 text-slate-400 transition-all flex items-center justify-center"
              >
                <Icons.Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-100 rounded-xl text-slate-400 transition-all flex items-center justify-center"
              >
                <Icons.Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-100 rounded-xl text-slate-400 transition-all flex items-center justify-center"
              >
                <Icons.Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-50 hover:bg-rose-500 hover:text-white border border-slate-100 rounded-xl text-slate-400 transition-all flex items-center justify-center"
              >
                <Icons.Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Layout containing map illustration and interactive form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map mock / Trust indices column */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden shadow-lg border border-slate-850">
            <div className="absolute inset-0 z-0 opacity-5 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
            
            <div className="space-y-4 relative z-10">
              <span className="text-xs font-mono font-bold text-brand-green-400 uppercase tracking-wider block">
                NGO ACCREDITATIONS &amp; LEGALS
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-black tracking-tight">
                Our Legal Standing in Malawi
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                TICOSO (Tidziwane Community Support Organization) is a fully registered Non-Governmental Organization (NGO) operating within southern Malawi. We comply strictly with all national audit codes.
              </p>
              
              <div className="space-y-3 pt-2 text-xs font-mono">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">NGO Board Registration:</span>
                  <span className="text-slate-200 font-bold">NGO/R/12/45</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">CONGOMA Membership No:</span>
                  <span className="text-slate-200 font-bold">C-155/2012</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">M&amp;E Oversight Entity:</span>
                  <span className="text-brand-green-400 font-bold">Nsanje District Council</span>
                </div>
              </div>
            </div>

            {/* Custom stylized map layout */}
            <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-3 relative z-10 text-xs">
              <span className="text-[10px] font-mono font-bold text-slate-500 block">MAP LOCATION SYSTEM GUIDE</span>
              <div className="h-40 bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-800">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122283.79373979603!2d35.15573479951717!3d-16.918928628042574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18d098e9b6ea4557%3A0xcb1b9e2c658f8e8a!2sNsanje%2C%20Malawi!5e0!3m2!1sen!2sus!4v1705607310457!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Nsanje District Map"
                ></iframe>
              </div>
              <div className="flex items-start gap-2 text-[10px] text-slate-400 font-sans leading-relaxed">
                <Icons.Info className="w-4 h-4 text-brand-green-400 shrink-0 mt-0.5" />
                <span>Our head office is situated 150m south of the main Nsanje Boma Post Office, along the tarmac Boma Road. Look for the white and green TICOSO signpost.</span>
              </div>
            </div>

          </div>

          {/* Contact message form column */}
          <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-3xs flex flex-col justify-between">
            {submitted ? (
              <div className="text-center py-12 space-y-6 my-auto">
                <div className="p-5 bg-brand-green-50 text-brand-green-600 rounded-full inline-block">
                  <Icons.CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-2xl font-black text-slate-900 tracking-tight">
                    Inquiry Message Sent!
                  </h4>
                  <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-md inline-block">
                    INQUIRY REFERENCE: TICOSO-REF-{Math.floor(1000 + Math.random() * 9000)}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-md mx-auto leading-relaxed pt-2">
                    Thank you, <strong>{contactForm.name}</strong>. Your message regarding <strong>{contactForm.category}</strong> has been logged inside our central administration register. A response will be issued to <strong>{contactForm.email}</strong> shortly.
                  </p>
                </div>

                <div className="pt-4">
                  <PrimaryButton
                    variant="outline"
                    size="sm"
                    onClick={resetForm}
                  >
                    Send Another Message
                  </PrimaryButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSend} className="space-y-5">
                <div className="space-y-1.5">
                  <h4 className="font-display font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight">
                    Send a Secure Digital Message
                  </h4>
                  <p className="text-xs text-slate-500 font-sans">
                    Your transmission is fully encrypted and will be channeled directly to the appropriate desk (media, finance, or operations).
                  </p>
                </div>

                {/* Grid 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">Your Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Alinafe Tembo"
                      required
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      className={`w-full border rounded-xl p-3 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden ${
                        formErrors.name ? 'border-rose-300' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.name && <span className="text-[10px] text-rose-600 font-semibold">{formErrors.name}</span>}
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">Email Address *</label>
                    <input
                      type="email"
                      placeholder="e.g. tembo@gmail.com"
                      required
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      className={`w-full border rounded-xl p-3 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden ${
                        formErrors.email ? 'border-rose-300' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.email && <span className="text-[10px] text-rose-600 font-semibold">{formErrors.email}</span>}
                  </div>
                </div>

                {/* Grid 2: Phone & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">Phone Number (optional)</label>
                    <input
                      type="tel"
                      placeholder="e.g. +265..."
                      value={contactForm.phone}
                      onChange={e => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 block">Inquiry Category *</label>
                    <select
                      value={contactForm.category}
                      onChange={e => setContactForm({ ...contactForm, category: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans"
                    >
                      <option value="General Inquiry">General Inquiry / General Questions</option>
                      <option value="Partnerships & Funding">Partnership &amp; Co-financing</option>
                      <option value="Volunteer Programs">Volunteer Opportunities Info</option>
                      <option value="Audits & Transparency">M&amp;E or Financial Audits</option>
                      <option value="Media Inquiry">Media / Press Statements</option>
                    </select>
                  </div>
                </div>

                {/* Input: Subject */}
                <div className="space-y-1 text-xs font-sans">
                  <label className="font-bold text-slate-700 block">Subject Heading</label>
                  <input
                    type="text"
                    placeholder="e.g. Funding Opportunity, Field visit inquiry"
                    value={contactForm.subject}
                    onChange={e => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans"
                  />
                </div>

                {/* Textarea: Message */}
                <div className="space-y-1 text-xs font-sans">
                  <label className="font-bold text-slate-700 block">Your Message *</label>
                  <textarea
                    rows={4}
                    placeholder="Provide detailed context. Please outline any dates, project tags, or reference locations if applicable..."
                    required
                    value={contactForm.message}
                    onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                    className={`w-full border rounded-xl p-3 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans ${
                      formErrors.message ? 'border-rose-300' : 'border-slate-200'
                    }`}
                  />
                  {formErrors.message && <span className="text-[10px] text-rose-600 font-semibold">{formErrors.message}</span>}
                </div>

                {/* GDPR Privacy check */}
                <div className="space-y-1 text-xs">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contactForm.consent}
                      onChange={e => setContactForm({ ...contactForm, consent: e.target.checked })}
                      className="mt-0.5 rounded border-slate-300 text-brand-green-600 focus:ring-brand-green-500 cursor-pointer w-4 h-4"
                    />
                    <span className="text-slate-500 font-sans leading-relaxed select-none">
                      I agree to the storage and recording of my submitted credentials to allow the TICOSO administrative desk to correspond with my inquiry. *
                    </span>
                  </label>
                  {formErrors.consent && <span className="text-[10px] text-rose-600 font-semibold block pt-1">{formErrors.consent}</span>}
                </div>

                {/* Submit trigger */}
                <div className="pt-3 border-t border-slate-100 flex justify-end">
                  <PrimaryButton
                    type="submit"
                    variant="primary"
                    icon="Send"
                    className="bg-brand-green-600 hover:bg-brand-green-700 font-bold w-full sm:w-auto"
                  >
                    Send Message
                  </PrimaryButton>
                </div>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

// ----------------------------------------------------
// EVENTS VIEW
// ----------------------------------------------------
export const Events: React.FC = () => {
  const [signUpSubmitted, setSignUpSubmitted] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [signUpForm, setSignUpForm] = useState({ name: '', email: '', phone: '', role: 'Attendee' });

  const eventsList = [
    {
      id: 'evt-disaster-drill',
      title: 'Shire Valley Disaster Response Simulation',
      description: 'Community emergency response drills, boat evacuation routes training, and early siren warnings activation.',
      date: 'Aug 14, 2026',
      time: '09:00 AM - 02:00 PM',
      location: 'Makhanga Safe Shelter, Nsanje',
      category: 'Climate Resilience',
      icon: 'Shield',
      slots: 120
    },
    {
      id: 'evt-field-day',
      title: 'Winter Crop Field Day & Solar Pump Demo',
      description: 'Field-level training clinic demonstrating high crop yields under dry-season solar drip irrigation systems.',
      date: 'Sep 05, 2026',
      time: '08:30 AM - 12:30 PM',
      location: 'Sorgin Cooperative Scheme, Nsanje',
      category: 'Agriculture Focus',
      icon: 'Sprout',
      slots: 75
    },
    {
      id: 'evt-wash-schools',
      title: 'School Hygiene & Sanitation Drive',
      description: 'Interactive handwashing sessions, sanitization kit handouts, and sanitation facility maintenance guidelines.',
      date: 'Oct 10, 2026',
      time: '10:00 AM - 03:00 PM',
      location: 'Tengani Primary School, Nsanje',
      category: 'Youth & Health',
      icon: 'Droplets',
      slots: 50
    },
    {
      id: 'evt-nutrition-check',
      title: 'Infant Health MUAC Screening Day',
      description: 'Nutrition checks, mid-upper arm circumference screenings, and child-safe peanut supplement allotments.',
      date: 'Nov 20, 2026',
      time: '08:00 AM - 04:00 PM',
      location: 'Ndamera Health Post, Nsanje',
      category: 'Maternal Health',
      icon: 'Heart',
      slots: 200
    }
  ];

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpForm.name || !signUpForm.email || !selectedEvent) {
      alert("Please fill in your name, email, and select an event.");
      return;
    }
    setSignUpSubmitted(true);
  };

  const getEventTitle = (id: string) => {
    return eventsList.find(evt => evt.id === id)?.title || 'Selected Action';
  };

  return (
    <div>
      <PageMeta 
        title="Upcoming Community Events - Join Our Field Days" 
        description="Register to participate in local climate drills, winter harvest agronomist days, or school WASH hygiene campaigns on the ground in Nsanje." 
      />
      <PageHeader
        title="Community Events Calendar"
        description="Join our field officers and local community leaders on the ground in Nsanje District. Register to attend or support our upcoming activities."
        breadcrumbs={[{ label: 'Events' }]}
        variant="events"
      />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
          {/* Left: Events List */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-display font-extrabold text-slate-900 leading-tight">Upcoming Field Interventions</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              We practice full community participation. All our training field days, disaster protection exercises, and clinic deployments are open to local village councils, external sponsors, and authorized volunteers.
            </p>

            <div className="space-y-4 pt-2">
              {eventsList.map(evt => (
                <div 
                  key={evt.id} 
                  className="bg-white border border-slate-100 rounded-xl p-6 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row items-start gap-4"
                >
                  <div className="p-3 bg-slate-50 text-brand-green-600 rounded-xl self-start">
                    <DynamicIcon name={evt.icon} className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 flex-grow">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] font-bold text-brand-blue-700 bg-brand-blue-50 rounded-md uppercase font-mono">
                        {evt.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold flex items-center gap-1">
                        <DynamicIcon name="Users" className="w-3 h-3" /> {evt.slots} SLOTS
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base md:text-lg leading-tight">{evt.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{evt.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-[11px] text-slate-400 font-mono">
                      <div className="flex items-center gap-1">
                        <DynamicIcon name="Calendar" className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-slate-600">{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DynamicIcon name="Clock" className="w-3.5 h-3.5 text-slate-400" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-center gap-1 sm:col-span-1">
                        <DynamicIcon name="MapPin" className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate" title={evt.location}>{evt.location.split(',')[0]}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedEvent(evt.id);
                      const element = document.getElementById('registration-box');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="sm:self-center bg-slate-50 text-slate-700 hover:bg-brand-blue-50 hover:text-brand-blue-600 border border-slate-200 hover:border-brand-blue-300 font-semibold text-xs px-3.5 py-2 rounded-lg cursor-pointer transition-all shrink-0 w-full sm:w-auto text-center"
                  >
                    Select Event
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Signup Box */}
          <div id="registration-box" className="lg:col-span-5">
            <div className="sticky top-24 bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden">
              {/* Soft decorative background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              
              {signUpSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="p-4 bg-brand-blue-50 text-brand-blue-500 rounded-full inline-block">
                    <DynamicIcon name="Check" className="w-10 h-10" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">Registration Successful!</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Thank you, <strong>{signUpForm.name}</strong>. We have saved a slot for you at <strong>{getEventTitle(selectedEvent)}</strong>. A confirmation code has been dispatched to <strong>{signUpForm.email}</strong>.
                  </p>
                  <p className="text-xs text-slate-400 font-mono italic">
                    Coordinates and field transport details will be updated 48h prior to departure.
                  </p>
                  <PrimaryButton variant="outline" size="sm" onClick={() => { setSignUpSubmitted(false); setSelectedEvent(''); }}>
                    Register for Another Event
                  </PrimaryButton>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-slate-900">Event Participant Sign-Up</h3>
                    <p className="text-xs text-slate-400">
                      Request to participate in an active on-site training or community service project.
                    </p>
                  </div>

                  <form onSubmit={handleSignUp} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 block">Select Target Event *</label>
                      <select 
                        required
                        value={selectedEvent}
                        onChange={e => setSelectedEvent(e.target.value)}
                        className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-blue-500 focus:outline-hidden font-sans font-medium"
                      >
                        <option value="">-- Choose an Event --</option>
                        {eventsList.map(evt => (
                          <option key={evt.id} value={evt.id}>
                            {evt.date.split(',')[0]} - {evt.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 block">Your Full Name *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Alinafe Maseko" 
                        value={signUpForm.name}
                        onChange={e => setSignUpForm({ ...signUpForm, name: e.target.value })}
                        className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-blue-500 focus:outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 block">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        placeholder="e.g. alinafe@domain.org" 
                        value={signUpForm.email}
                        onChange={e => setSignUpForm({ ...signUpForm, email: e.target.value })}
                        className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-blue-500 focus:outline-hidden"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-semibold text-slate-700 block">Phone / Mobile Money No.</label>
                        <input 
                          type="text" 
                          placeholder="e.g. +265 888..." 
                          value={signUpForm.phone}
                          onChange={e => setSignUpForm({ ...signUpForm, phone: e.target.value })}
                          className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-semibold text-slate-700 block">Your Desired Role</label>
                        <select 
                          value={signUpForm.role}
                          onChange={e => setSignUpForm({ ...signUpForm, role: e.target.value })}
                          className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-blue-500 focus:outline-hidden"
                        >
                          <option value="Attendee">Local Attendee</option>
                          <option value="Volunteer">Field Volunteer</option>
                          <option value="Sponsor">Sponsor Representative</option>
                          <option value="Media">Media Partner</option>
                        </select>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 leading-normal">
                      * By submitting, you acknowledge that travel inside Nsanje floodplains can be rough. Safe logistical measures are guided by civil security briefs.
                    </p>

                    <PrimaryButton type="submit" variant="secondary" icon="CalendarPlus" className="w-full font-bold">
                      Confirm My Slot
                    </PrimaryButton>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// DONATE VIEW
// ----------------------------------------------------
export const Donate: React.FC = () => {
  const [donateSubmitted, setDonateSubmitted] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'card' | 'mobile'>('card');
  const [donationFrequency, setDonationFrequency] = useState<'once' | 'monthly'>('once');
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  
  const [cardForm, setCardForm] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [mobileForm, setMobileForm] = useState({ provider: 'Airtel Money', phone: '' });

  const impactTiers = [
    {
      amount: 25,
      impact: "Semesterly Porridge Bowl",
      detail: "Feeds a primary school child with highly nutritious fortified corn-soy porridge for a whole semester, boosting classroom attendance."
    },
    {
      amount: 50,
      impact: "Resilient Crops Seed Packs",
      detail: "Distributes heat-tolerant maize, cowpea, and pigeon-pea seeds to 5 farming households in Sorgin, cushioning them against dry spells."
    },
    {
      amount: 150,
      impact: "Solar Pump Well Restoration",
      detail: "Buys spare parts, solar panel mounts, and faucet taps to repair or maintain drinking water boreholes for over 100 residents."
    },
    {
      amount: 500,
      impact: "Mobile Clinic Nurse Patrol",
      detail: "Covers the full travel and emergency medical supply kits for a nurse team to conduct rapid maternal and pediatric screenings in Malolo."
    }
  ];

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmt = customAmount ? parseFloat(customAmount) : selectedAmount;
    if (!finalAmt || finalAmt <= 0) {
      alert("Please choose or enter a valid donation amount.");
      return;
    }
    setDonateSubmitted(true);
  };

  const activeAmount = customAmount ? parseFloat(customAmount) : selectedAmount;

  return (
    <div>
      <PageMeta 
        title="Sponsor Our Programs - Secure Donations" 
        description="Every dollar translates into direct, auditable grassroots relief. Sponsor safe boreholes, solar farms, and school meals in Nsanje." 
      />
      <PageHeader
        title="Donate & Fund Direct Action"
        description="Every dollar translates into direct, auditable grassroots relief. Support safe boreholes, solar farms, and school meals in Nsanje."
        breadcrumbs={[{ label: 'Donate' }]}
        variant="donate"
      />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Transparent Tiers & Promises */}
          <div className="lg:col-span-7 space-y-8 font-sans">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase text-brand-green-600 bg-brand-green-50 px-3 py-1 rounded-full">Our 100% Commitment</span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 leading-tight">Where Your Support Flows</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                TICOSO operates with complete administrative segregation. <strong>100% of individual public donations are routed directly into ground operations in Nsanje.</strong> Our administrative overheads, office rents, and core staff payroll are fully covered by multi-year bilateral trusts and corporate foundation partnerships.
              </p>
            </div>

            {/* Impact Tiers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {impactTiers.map(tier => (
                <div 
                  key={tier.amount}
                  onClick={() => {
                    setSelectedAmount(tier.amount);
                    setCustomAmount('');
                  }}
                  className={`border rounded-xl p-5 text-left cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    activeAmount === tier.amount 
                      ? 'border-brand-green-500 bg-brand-green-50/50 shadow-xs' 
                      : 'border-slate-100 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-2xl font-sans font-black text-brand-green-600">${tier.amount}</span>
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">USD</span>
                  </div>
                  <h4 className="font-display font-bold text-slate-800 text-sm mb-1">{tier.impact}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{tier.detail}</p>
                  
                  {activeAmount === tier.amount && (
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-brand-green-500" />
                  )}
                </div>
              ))}
            </div>

            {/* Transparency details */}
            <div className="bg-slate-900 text-slate-300 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
              <div className="relative z-10 space-y-4 text-xs">
                <div className="flex items-center gap-2 text-brand-green-400">
                  <DynamicIcon name="CheckCircle" className="w-5 h-5" />
                  <span className="font-sans font-bold tracking-wider uppercase text-[10px]">Independent Financial Audits</span>
                </div>
                <h3 className="font-sans font-bold text-white text-base">Our Promise of Transparency</h3>
                <p className="text-slate-300 leading-relaxed font-sans">
                  Tiphedzane (TICOSO) is a fully registered community NGO in Malawi. We believe every donation should go directly to helping communities. To ensure absolute trust, we undergo independent annual financial reviews by local registered auditors, and we publish our full financial reports publicly so that everyone can see where the funds are used.
                </p>
                <div className="flex justify-between items-center border-t border-slate-800 pt-4 text-[10px] text-slate-400 font-sans">
                  <span>ANNUAL FINANCIAL REVIEW</span>
                  <span>REGISTRATION: NGO/R/14/08</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Donation Form (Glassmorphism inspired) */}
          <div className="lg:col-span-5 font-sans">
            <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden sticky top-24">
              {/* Green glow accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green-500/5 rounded-full blur-2xl pointer-events-none" />
              
              {donateSubmitted ? (
                <div className="text-center py-8 space-y-5">
                  <div className="p-4 bg-brand-green-50 text-brand-green-600 rounded-full inline-block">
                    <DynamicIcon name="Heart" className="w-10 h-10 text-brand-green-500" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">Thank You for Your Generosity!</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A gift of <strong>${activeAmount} USD</strong> has been received with deep appreciation. Your support goes straight to the field to secure food, water, and healthcare for vulnerable households in Nsanje District.
                  </p>
                  <p className="text-xs text-slate-400 font-mono">
                    An official tax-deductible receipt has been dispatched. Our team will keep you updated with quarterly project status reports.
                  </p>
                  <PrimaryButton variant="primary" size="sm" onClick={() => { setDonateSubmitted(false); setSelectedAmount(50); setCustomAmount(''); }}>
                    Submit Another Gift
                  </PrimaryButton>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">Secure Donation</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Empower grassroots change with a safe digital donation.
                    </p>
                  </div>

                  {/* Frequency toggle */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1.5 rounded-lg text-xs font-semibold">
                    <button 
                      onClick={() => setDonationFrequency('once')}
                      className={`py-2 rounded-md transition-colors cursor-pointer text-center ${donationFrequency === 'once' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Give One-Time
                    </button>
                    <button 
                      onClick={() => setDonationFrequency('monthly')}
                      className={`py-2 rounded-md transition-colors cursor-pointer text-center ${donationFrequency === 'monthly' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Give Monthly (Sponsor)
                    </button>
                  </div>

                  {/* Quick amounts */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Choose Amount (USD)</span>
                    <div className="grid grid-cols-4 gap-2">
                      {[25, 50, 150, 500].map(amt => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(amt);
                            setCustomAmount('');
                          }}
                          className={`py-2 px-1 rounded-lg border font-sans font-bold text-xs transition-colors cursor-pointer text-center ${
                            activeAmount === amt 
                              ? 'bg-brand-green-600 border-brand-green-600 text-white' 
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          ${amt}
                        </button>
                      ))}
                    </div>

                    <div className="relative mt-2 font-sans font-semibold">
                      <span className="absolute left-3.5 top-2.5 text-slate-400 font-semibold text-xs">$</span>
                      <input 
                        type="number" 
                        placeholder="Or enter custom amount (USD)" 
                        value={customAmount}
                        onChange={e => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(0);
                        }}
                        className="w-full border border-slate-200 rounded-lg p-2.5 pl-7 text-xs bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans font-semibold text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Payment Mode */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Payment Gateway</span>
                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                      <button 
                        type="button"
                        onClick={() => setPaymentMode('card')}
                        className={`py-2.5 rounded-lg border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          paymentMode === 'card' 
                            ? 'bg-white border-slate-900 text-slate-900 shadow-xs' 
                            : 'bg-slate-50 border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <DynamicIcon name="CreditCard" className="w-4 h-4" /> Credit/Debit Card
                      </button>
                      <button 
                        type="button"
                        onClick={() => setPaymentMode('mobile')}
                        className={`py-2.5 rounded-lg border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          paymentMode === 'mobile' 
                            ? 'bg-white border-slate-900 text-slate-900 shadow-xs' 
                            : 'bg-slate-50 border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <DynamicIcon name="Smartphone" className="w-4 h-4" /> Mobile Money (MW)
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleDonate} className="space-y-4 text-xs font-sans">
                    {paymentMode === 'card' ? (
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-700 block">Cardholder Name *</label>
                          <input 
                            type="text" 
                            required
                            placeholder="e.g. Elena Phiri" 
                            value={cardForm.name}
                            onChange={e => setCardForm({ ...cardForm, name: e.target.value })}
                            className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-700 block">Card Number *</label>
                          <input 
                            type="text" 
                            required
                            placeholder="•••• •••• •••• ••••" 
                            value={cardForm.number}
                            onChange={e => setCardForm({ ...cardForm, number: e.target.value })}
                            className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans font-semibold tracking-wider"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="font-semibold text-slate-700 block">Expiry Date *</label>
                            <input 
                              type="text" 
                              required
                              placeholder="MM/YY" 
                              value={cardForm.expiry}
                              onChange={e => setCardForm({ ...cardForm, expiry: e.target.value })}
                              className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans font-semibold"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="font-semibold text-slate-700 block">CVV *</label>
                            <input 
                              type="password" 
                              required
                              maxLength={4}
                              placeholder="•••" 
                              value={cardForm.cvv}
                              onChange={e => setCardForm({ ...cardForm, cvv: e.target.value })}
                              className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans font-semibold"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-700 block">Mobile Network Provider *</label>
                          <select 
                            required
                            value={mobileForm.provider}
                            onChange={e => setMobileForm({ ...mobileForm, provider: e.target.value })}
                            className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden"
                          >
                            <option value="Airtel Money">Airtel Money Malawi</option>
                            <option value="TNM Mpamba">TNM Mpamba</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-700 block">Mobile Money Phone Number *</label>
                          <input 
                            type="tel" 
                            required
                            placeholder="e.g. +265 888 123 456" 
                            value={mobileForm.phone}
                            onChange={e => setMobileForm({ ...mobileForm, phone: e.target.value })}
                            className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 focus:border-brand-green-500 focus:outline-hidden font-sans font-semibold"
                          />
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal font-sans">
                          Upon submission, a prompt will trigger on your mobile device to enter your security PIN and authorize the transaction.
                        </p>
                      </div>
                    )}

                    <PrimaryButton type="submit" variant="primary" icon="Heart" className="w-full font-bold">
                      Process My Gift of ${activeAmount} USD
                    </PrimaryButton>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// PRIVACY POLICY VIEW
// ----------------------------------------------------
export const PrivacyPolicy: React.FC = () => {
  const { content } = useContent();
  return (
    <div className="bg-slate-50/40 min-h-screen">
      <PageMeta 
        title="Privacy Policy & Data Protection - TICOSO" 
        description="Tiphedzane Community Support Organisation (TICOSO) privacy policy, beneficiary data safety, and community information protection." 
      />
      <PageHeader
        title="Privacy Policy & Data Protection"
        description="How Tiphedzane (TICOSO) collects, uses, and safeguards personal data and community records in Nsanje District, Malawi."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        variant="about"
      />
      <EditableSectionWrapper section="about" label="Privacy Policy & Beneficiary Protection">
        <div className="responsive-container py-12 lg:py-16 max-w-4xl mx-auto space-y-8 text-left font-sans">
          <div className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-2xl font-display font-extrabold text-slate-900">1. Data Ownership & Transparency</h2>
            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
              Tiphedzane Community Support Organisation (TICOSO) respects the confidentiality and dignity of every community member, donor, and website visitor. Under Malawi NGO Board License NGO/R/14/08, all personal data collected through field surveys, contact forms, or volunteer applications is strictly guarded.
            </p>
            
            <h2 className="text-2xl font-display font-extrabold text-slate-900">2. Beneficiary Information Safeguards</h2>
            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
              Photos, testimonials, and village health metrics published on this portal are shared only after receiving informed consent from participants and village development committees. Child protection protocols strictly forbid publishing unconsented identity data of minors.
            </p>

            <h2 className="text-2xl font-display font-extrabold text-slate-900">3. Contact & Inquiries</h2>
            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
              For privacy requests or dataset removal inquiries, please contact our Data Protection Coordinator at <span className="font-bold text-brand-green-700">{content.contact.email}</span>.
            </p>
          </div>
        </div>
      </EditableSectionWrapper>
    </div>
  );
};

// ----------------------------------------------------
// TERMS OF SERVICE VIEW
// ----------------------------------------------------
export const TermsOfService: React.FC = () => {
  const { content } = useContent();
  return (
    <div className="bg-slate-50/40 min-h-screen">
      <PageMeta 
        title="Terms of Service - TICOSO Portal" 
        description="Terms of service and legal conditions governing the use of the Tiphedzane Community Support Organisation (TICOSO) official web portal." 
      />
      <PageHeader
        title="Terms of Service & NGO Governance"
        description="Legal disclaimers, publication terms, and public domain usage rules for TICOSO field reports and audited documents."
        breadcrumbs={[{ label: 'Terms of Service' }]}
        variant="about"
      />
      <EditableSectionWrapper section="about" label="Terms of Service & Governance Rules">
        <div className="responsive-container py-12 lg:py-16 max-w-4xl mx-auto space-y-8 text-left font-sans">
          <div className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-2xl font-display font-extrabold text-slate-900">1. Acceptance of Terms</h2>
            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
              By accessing the official website of Tiphedzane Community Support Organisation (TICOSO), you agree to comply with these Terms of Service. All content, annual financial reports, and field documentation are provided under Creative Commons licensing for humanitarian research and advocacy.
            </p>
            
            <h2 className="text-2xl font-display font-extrabold text-slate-900">2. Accuracy of Publications</h2>
            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
              All published project impact statistics, borehole locations, and financial audit statements are independently verified by HLB Malawi. Unauthorized modification or misrepresentation of TICOSO documentation is strictly prohibited under Malawian law.
            </p>

            <h2 className="text-2xl font-display font-extrabold text-slate-900">3. Official Address</h2>
            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
              TICOSO Boma Secretariat, {content.contact.address}, {content.contact.district}. Reg: {content.contact.registration}.
            </p>
          </div>
        </div>
      </EditableSectionWrapper>
    </div>
  );
};

// ----------------------------------------------------
// NOT FOUND VIEW
// ----------------------------------------------------
export const NotFound: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto space-y-6">
      <PageMeta 
        title="404 - Page Not Found" 
        description="The requested page could not be located. Continue navigating the Tiphedzane (TICOSO) portal." 
      />
      <div className="p-4 bg-brand-green-50 text-brand-green-600 rounded-full">
        <DynamicIcon name="AlertTriangle" className="w-12 h-12" />
      </div>
      <h1 className="font-display text-4xl font-extrabold text-slate-900">404 — Page Not Found</h1>
      <p className="text-sm text-slate-500 font-sans leading-relaxed">
        The resource you are looking for has been relocated or doesn't exist yet. This is expected as part of our initial setup.
      </p>
      <div className="flex gap-4">
        <PrimaryButton onClick={() => navigate('/')} icon="Home">
          Return Home
        </PrimaryButton>
        <PrimaryButton variant="outline" onClick={() => navigate(-1)} icon="ChevronLeft" iconPosition="left">
          Back
        </PrimaryButton>
      </div>
    </div>
  );
};
