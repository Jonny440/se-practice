import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Briefcase, ChevronDown, Code2, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, User, X } from 'lucide-react';
import profilePhoto from './assets/profile-transparent.png';
import { profile, translations, type Job, type Language } from './data';
import { useReveal, useScrolled } from './hooks';

const navKeys = [
  { href: '#about', key: 'about' },
  { href: '#experience', key: 'experience' },
  { href: '#skills', key: 'skills' },
  { href: '#education', key: 'education' },
  { href: '#contact', key: 'contact' },
] as const;
const languages: { key: Language; label: string }[] = [
  { key: 'kk', label: 'ҚАЗ' },
  { key: 'ru', label: 'РУС' },
  { key: 'en', label: 'ENG' },
];

function Section({ id, icon, title, subtitle, children }: { id: string; icon: ReactNode; title: string; subtitle: string; children: ReactNode }) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <section id={id} ref={ref} className={`max-w-5xl mx-auto px-6 py-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <div className='flex items-center gap-3 mb-3 text-mint-400'>
        {icon}
        <span className='text-sm font-semibold uppercase tracking-[0.2em]'>{subtitle}</span>
      </div>
      <h2 className='text-3xl md:text-4xl font-bold text-white mb-10'>{title}</h2>
      {children}
    </section>
  );
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`relative pl-8 md:pl-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: `${index * 120}ms` }}>
      <span className='absolute left-0 top-2 w-3 h-3 rounded-full bg-mint-400 ring-4 ring-mint-400/20' />
      <div className='rounded-2xl bg-night-900/70 border border-white/5 p-6 md:p-8 hover:border-mint-400/30 hover:bg-night-800/70 transition-colors duration-300'>
        <div className='flex flex-wrap items-baseline justify-between gap-2 mb-1'>
          <h3 className='text-xl font-semibold text-white'>{job.role} <span className='text-mint-400'>· {job.company}</span></h3>
          <span className='text-sm text-slate-400'>{job.period}</span>
        </div>
        <p className='text-slate-400 text-sm mb-4'>{job.summary}</p>
        <ul className='space-y-2.5'>
          {job.points.map((point) => <li key={point} className='flex gap-3 text-slate-300 leading-relaxed'><span className='mt-2 w-1.5 h-1.5 rounded-full bg-mint-400/70 shrink-0' /><span>{point}</span></li>)}
        </ul>
      </div>
    </div>
  );
}

export default function App() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    document.documentElement.lang = language;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [language, t]);

  const changeLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    setMenuOpen(false);
  };

  return (
    <div className='min-h-screen bg-night-950 text-slate-200 antialiased'>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-night-950/90 backdrop-blur border-b border-white/5 shadow-lg shadow-black/20' : 'bg-transparent'}`}>
        <div className='max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-5'>
          <a href='#top' className='font-bold text-white tracking-tight'>ZB<span className='text-mint-400'>.</span></a>
          <nav className='hidden lg:flex items-center gap-7'>
            {navKeys.map((link) => <a key={link.href} href={link.href} className='text-sm text-slate-400 hover:text-white transition-colors'>{t.nav[link.key]}</a>)}
          </nav>
          <div className='flex items-center gap-3 ml-auto'>
            <div className='flex items-center rounded-full border border-white/10 bg-night-900/60 p-1' aria-label='Language selector'>
              {languages.map((item) => <button key={item.key} type='button' onClick={() => changeLanguage(item.key)} className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider transition-colors ${language === item.key ? 'bg-mint-400 text-night-950' : 'text-slate-400 hover:text-white'}`} aria-pressed={language === item.key}>{item.label}</button>)}
            </div>
            <button className='lg:hidden text-slate-300 hover:text-white' onClick={() => setMenuOpen((open) => !open)} aria-label='Toggle menu' aria-expanded={menuOpen} aria-controls='mobile-nav'>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && <nav id='mobile-nav' className='lg:hidden bg-night-950/95 backdrop-blur border-b border-white/5 px-6 py-4 flex flex-col gap-4'>{navKeys.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className='text-slate-300 hover:text-white transition-colors'>{t.nav[link.key]}</a>)}</nav>}
      </header>

      <section id='top' className='relative overflow-hidden'>
        <div className='absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full bg-mint-500/10 blur-[140px] pointer-events-none' />
        <div className='relative max-w-5xl mx-auto px-6 pt-28 md:pt-36 pb-24'>
          <div className='grid lg:grid-cols-[1fr_330px] items-center gap-10 lg:gap-16'>
            <div className='text-center lg:text-left'>
              <p className='inline-flex items-center gap-2 rounded-full border border-mint-400/30 bg-mint-400/10 px-4 py-1.5 text-sm text-mint-300 mb-8 animate-rise'>
                <span className='w-2 h-2 rounded-full bg-mint-400 animate-pulse' />{t.hero.availability}
              </p>
              <h1 className='text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight animate-rise' style={{ animationDelay: '100ms' }}>{profile.name}</h1>
              <p className='mt-4 text-xl md:text-2xl text-mint-400 font-semibold animate-rise' style={{ animationDelay: '200ms' }}>{t.hero.title}</p>
              <p className='mt-6 max-w-2xl text-slate-400 leading-relaxed animate-rise' style={{ animationDelay: '300ms' }}>{t.hero.tagline}</p>
              <div className='mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4 animate-rise' style={{ animationDelay: '400ms' }}>
                <a href='#contact' className='inline-flex items-center gap-2 rounded-full bg-mint-400 px-6 py-3 font-semibold text-night-950 hover:bg-mint-300 hover:scale-105 transition-all duration-200'>{t.hero.contact} <ArrowUpRight size={18} /></a>
                <a href={profile.github} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:border-mint-400/50 hover:text-mint-300 transition-colors duration-200'><Github size={18} /> {t.hero.github}</a>
              </div>
            </div>
            <div className='relative mx-auto w-64 h-64 md:w-80 md:h-80 animate-rise' style={{ animationDelay: '250ms' }}>
              <div className='absolute inset-5 rounded-full bg-mint-400/10 blur-2xl' />
              <div className='absolute inset-2 rounded-full border border-mint-400/30' />
              <div className='absolute inset-0 rounded-full border border-white/10 scale-[1.08]' />
              <div className='relative z-10 w-full h-full overflow-hidden rounded-full bg-night-900/70 border border-white/10 drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]'>
                <img src={profilePhoto} alt={`${profile.name} portrait`} className='w-full h-full object-cover object-center' />
              </div>
            </div>
          </div>
          <ChevronDown className='mx-auto mt-14 text-slate-500 animate-bounce' size={26} />
        </div>
      </section>

      <div className='max-w-5xl mx-auto px-6 -mt-6'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
          {[{ value: '4+' }, { value: '20' }, { value: '5×' }, { value: '16%' }].map((item, index) => <div key={item.value} className='rounded-2xl bg-night-900/70 border border-white/5 p-6 text-center hover:border-mint-400/30 transition-colors duration-300'><div className='text-3xl font-extrabold text-mint-400'>{item.value}</div><div className='mt-1 text-xs text-slate-400 uppercase tracking-wider'>{t.highlights[index]}</div></div>)}
        </div>
      </div>

      <Section id='about' icon={<User size={18} />} subtitle={t.about.kicker} title={t.about.title}>
        <div className='grid md:grid-cols-3 gap-6'>
          <div className='md:col-span-2 rounded-2xl bg-night-900/70 border border-white/5 p-8 leading-relaxed text-slate-300'><p>{t.about.paragraphs[0]}</p><p className='mt-4'>{t.about.paragraphs[1]}</p></div>
          <div className='rounded-2xl bg-night-900/70 border border-white/5 p-8 flex flex-col justify-center gap-4'>
            <div className='flex items-center gap-3 text-slate-300'><MapPin size={18} className='text-mint-400' /> {t.about.facts[0]}</div>
            <div className='flex items-center gap-3 text-slate-300'><Briefcase size={18} className='text-mint-400' /> {t.about.facts[1]}</div>
            <div className='flex items-center gap-3 text-slate-300'><Code2 size={18} className='text-mint-400' /> {t.about.facts[2]}</div>
          </div>
        </div>
      </Section>

      <Section id='experience' icon={<Briefcase size={18} />} subtitle={t.experience.kicker} title={t.experience.title}>
        <div className='relative space-y-10 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-white/10'>{t.experience.jobs.map((job, index) => <JobCard key={job.company} job={job} index={index} />)}</div>
      </Section>

      <Section id='skills' icon={<Code2 size={18} />} subtitle={t.skills.kicker} title={t.skills.title}>
        <div className='space-y-8'>{t.skills.groups.map((group) => <div key={group.label}><h3 className='text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4'>{group.label}</h3><div className='flex flex-wrap gap-2.5'>{group.skills.map((skill) => <span key={skill} className='rounded-full border border-white/10 bg-night-900/70 px-4 py-2 text-sm text-slate-300 hover:border-mint-400/40 hover:text-mint-300 hover:-translate-y-0.5 transition-all duration-200 cursor-default'>{skill}</span>)}</div></div>)}</div>
      </Section>

      <Section id='education' icon={<GraduationCap size={18} />} subtitle={t.education.kicker} title={t.education.title}>
        <div className='rounded-2xl bg-night-900/70 border border-white/5 p-8 flex flex-wrap items-center justify-between gap-6 hover:border-mint-400/30 transition-colors duration-300'>
          <div className='flex items-start gap-5'><div className='rounded-xl bg-mint-400/10 border border-mint-400/20 p-4 text-mint-400'><GraduationCap size={28} /></div><div><h3 className='text-xl font-semibold text-white'>{t.education.school}</h3><p className='text-slate-400 mt-1'>{t.education.degree}</p></div></div>
        </div>
      </Section>

      <Section id='contact' icon={<Mail size={18} />} subtitle={t.contact.kicker} title={t.contact.title}>
        <div className='rounded-2xl bg-gradient-to-br from-night-800 to-night-900 border border-white/5 p-8 md:p-12 text-center'><p className='text-slate-400 max-w-xl mx-auto mb-8'>{t.contact.text}</p><div className='flex flex-wrap items-center justify-center gap-4'>
          <a href={profile.github} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:border-mint-400/50 hover:text-mint-300 transition-colors duration-200'><Github size={18} /> GitHub</a>
          <a href={profile.linkedin} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:border-mint-400/50 hover:text-mint-300 transition-colors duration-200'><Linkedin size={18} /> {t.contact.linkedin}</a>
        </div></div>
      </Section>

      <footer className='border-t border-white/5 py-8 px-6 text-center text-sm text-slate-400'>
        <p>© {new Date().getFullYear()} {profile.name} · {t.footer}</p>
        <p className='mx-auto mt-2 max-w-xl text-xs text-slate-400'>{t.privacy}</p>
      </footer>
    </div>
  );
}
