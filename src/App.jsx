import {Box} from 'lucide-react';
import Portrait from './Portrait';
import React,{useState,useRef,useEffect} from 'react';
import {ArrowUpRight,ArrowRight,Download,Menu,X,Github,Linkedin,Mail,Code2,ChartNoAxesCombined,Layers,Cpu,GraduationCap,Building2,Target,Database,Braces} from 'lucide-react';
import {profile,projects,asset} from './data';
const wrap='mx-auto w-full max-w-6xl px-5 sm:px-8';
const outline='inline-flex items-center justify-center gap-2 rounded border border-slate-500 px-4 py-2.5 text-sm transition hover:border-blue-400 hover:bg-blue-950';
const primary='inline-flex items-center justify-center gap-2 rounded border border-blue-500/60 bg-executive px-5 py-2.5 text-sm transition hover:bg-blue-700';
const panel='rounded-md border border-slate-600/70 bg-gradient-to-br from-graphite to-obsidian p-4 transition hover:border-blue-400/80';
const links=[['Home','home'],['About','about'],['Projects','projects'],['Skills','skills'],['Education','education'],['Contact','contact']];
function Heading({label,children}){return <><div className="mb-2 flex items-center gap-3 text-xs tracking-widest text-blue-300">{label}<span className="h-px w-8 bg-blue-400"/></div><h2 className="mb-5 font-display text-2xl sm:text-3xl">{children}</h2></>}
function Section({id,children}){return <section id={id} className={`${wrap} border-t border-slate-700/60 py-8 sm:py-10`}>{children}</section>}
function Social(){return <div className="flex gap-2">{[[Github,'GitHub',profile.github],[Linkedin,'LinkedIn',profile.linkedin],[Mail,'Email',profile.email?`mailto:${profile.email}`:'']].filter(x=>x[2]).map(([Icon,label,url])=><a key={label} href={url} aria-label={label} className={outline} target={label==='Email'?undefined:'_blank'} rel="noreferrer"><Icon size={17}/></a>)}</div>}
function Nav({motion,toggle}){const [open,setOpen]=useState(false);return <header className="sticky top-0 z-30 border-b border-slate-700/70 bg-obsidian/95 backdrop-blur"><nav className={`${wrap} relative flex min-h-16 items-center justify-between gap-4`}><a href="#home" className="font-display text-3xl">PSR<span className="text-blue-400">.</span></a><button className="md:hidden order-last" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="nav-links" aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><div id="nav-links" className={`${open?'flex':'hidden'} absolute inset-x-0 top-full flex-col gap-5 border-b border-slate-700 bg-obsidian p-5 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>{links.map(([name,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)} className="text-sm text-silver hover:text-blue-300">{name}</a>)}</div><button className="mode" aria-pressed={motion} onClick={toggle}><Box size={16}/>3D mode<span/></button><a href="#contact" className={`${outline} hidden sm:inline-flex`}>Let's Talk <ArrowUpRight size={14}/></a></nav></header>}
const roles = ['Full-Stack Developer', 'Data Analyst', 'Financial Researcher']
function TypedRole({motion}) {
  const [step, setStep] = useState({role:0, length:0})
  const title = roles[step.role]
  useEffect(() => {
    if (!motion) return
    const complete = step.length === title.length
    const timer = setTimeout(() => {
      setStep(complete
        ? {role:(step.role + 1) % roles.length, length:0}
        : {...step, length:step.length + 1})
    }, complete ? 2100 : 85)
    return () => clearTimeout(timer)
  }, [motion, step, title])

  return <p className="mt-6 min-h-7 text-lg tracking-wide text-blue-200">
    <span className="sr-only">{roles.join(', ')}</span>
    <span aria-hidden="true">{motion
      ? <span className="border-r-2 border-blue-400 pr-1">{title.slice(0,step.length)}</span>
      : roles.join(' \u00b7 ')}</span>
  </p>
}

function Hero({motion}){
  return <section id="home" className="hero-bg overflow-hidden">
    <div className={wrap+' grid items-center gap-4 md:min-h-[38rem] md:grid-cols-[1.12fr_1fr]'}>
      <div className="pt-12 md:py-16">
        <p className="mb-5 flex items-center gap-3 text-xs tracking-[.25em] text-blue-300"><span className="h-px w-9 bg-blue-400"/>HELLO, I'M</p>
        <h1 className="font-display text-[clamp(3rem,7vw,5.7rem)] leading-[.98] tracking-tight">Prashant<br/>Singh Rana<span className="text-blue-400">.</span></h1>
        <TypedRole motion={motion}/>
        <p className="mt-3 max-w-md leading-relaxed text-silver">I build web applications and explore financial data with machine learning. My projects range from real-time chat to stock forecasting.</p>
        <div className="my-6 flex flex-wrap gap-3">
          <a className={primary} href="#projects">View My Work <ArrowUpRight size={16}/></a>
          {profile.resume&&<a className={outline} href={asset(profile.resume)} download>Download Resume <Download size={15}/></a>}
        </div>
        <Social/>
      </div>
      <Portrait/>
    </div>
  </section>
}
function About(){return <Section id="about"><div className="grid gap-7 md:grid-cols-2"><div><Heading label="ABOUT ME">Building Digital Solutions<br/>That Create Business Impact.</Heading><p className="leading-relaxed text-silver">I am a Computer Science graduate pursuing an MBA in Data Science & Artificial Intelligence, with interests in software development, data analytics and financial research.</p></div><div className="grid content-center gap-4 md:border-l md:border-slate-600 md:pl-10">{[[GraduationCap,'B.Tech — Computer Science'],[Layers,'MBA — Data Science & Artificial Intelligence'],[Building2,'Lovely Professional University'],[Target,'Development, Analytics & Finance']].map(([Icon,t])=><div key={t} className="flex items-center gap-4 text-sm"><Icon className="shrink-0 text-blue-300" size={22}/>{t}</div>)}</div></div></Section>}
function Expertise(){return <Section><Heading label="WHAT I DO">My Areas of Expertise</Heading><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[[Code2,'Web Development','Building modern digital applications.'],[ChartNoAxesCombined,'Data Analytics','Exploring data and communicating insights.'],[Layers,'Financial Analysis','Researching markets and business trends.'],[Cpu,'AI & ML','Exploring predictive models and intelligent tools.']].map(([Icon,t,d])=><article key={t} className={panel}><Icon size={30} className="mb-3 text-blue-400"/><h3 className="font-display text-lg">{t}</h3><p className="mt-1 text-sm leading-relaxed text-silver">{d}</p></article>)}</div></Section>}
const skillGroups = [
  [Braces, 'Programming', 'Python, SQL, C++, JavaScript, Shell'],
  [Code2, 'Web development', 'HTML, CSS, React, Tailwind CSS, Node.js, Express'],
  [ChartNoAxesCombined, 'Data analysis', 'Excel, Power BI, Pandas, NumPy, Matplotlib, Seaborn'],
  [Database, 'Databases', 'PostgreSQL, MongoDB, RDS, Supabase'],
  [Target, 'Professional skills', 'Analytical thinking, creativity, time management, public speaking']
]

function Skills(){
  return <Section id="skills">
    <Heading label="SKILLS">Skills & Technologies</Heading>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map(([Icon, title, skills]) =>
        <article key={title} className={panel}>
          <h3 className="flex items-center gap-3 font-display text-lg">
            <Icon size={22} className="text-blue-300"/>{title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-silver">{skills}</p>
        </article>
      )}
    </div>
  </Section>
}
function Projects(){const [selected,setSelected]=useState(null);const dialog=useRef(null);useEffect(()=>{if(selected&&!dialog.current.open)dialog.current.showModal();},[selected]);return <Section id="projects"><Heading label="FEATURED PROJECTS">Selected Case Studies</Heading><div className="grid gap-5 md:grid-cols-2">{projects.map(p=><article key={p.id} className="overflow-hidden rounded-md border border-slate-600 bg-graphite transition hover:border-blue-400"><button className="block w-full" onClick={()=>setSelected(p)} aria-label={`Open ${p.title} case study`}><img src={asset(p.image)} alt={p.alt} className="aspect-[16/9] w-full bg-navy object-cover object-top" loading="lazy"/></button><div className="p-5"><p className="text-xs uppercase tracking-wider text-blue-300">{p.category}</p><h3 className="mt-2 font-display text-xl">{p.title}</h3><p className="my-3 text-sm leading-relaxed text-silver">{p.description}</p><div className="flex flex-wrap gap-2">{p.tags.map(t=><span key={t} className="rounded bg-slate-800 px-2 py-1 text-xs">{t}</span>)}</div><button className="mt-4 flex items-center gap-2 text-sm text-blue-300 hover:text-white" onClick={()=>setSelected(p)}>View case study <ArrowUpRight size={15}/></button></div></article>)}</div><dialog ref={dialog} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-2xl overflow-auto rounded-xl border border-slate-600 bg-graphite p-6 text-platinum">{selected&&<><button autoFocus aria-label="Close case study" className="float-right" onClick={()=>dialog.current.close()}><X/></button><h2 className="mb-4 font-display text-2xl">{selected.title}</h2><img className="w-full rounded" src={asset(selected.image)} alt={selected.alt}/><p className="my-4 text-silver">{selected.description}</p><ul className="list-disc space-y-2 pl-5">{selected.features.map(f=><li key={f}>{f}</li>)}</ul><p className="my-4 text-sm text-silver">{selected.note}</p><div className="flex gap-3">{[['Source code',selected.repo],['Live demo',selected.demo]].filter(x=>x[1]).map(([t,u])=><a key={t} className={outline} href={u} target="_blank" rel="noreferrer">{t}<ArrowUpRight size={14}/></a>)}</div></>}</dialog></Section>}
function Education(){return <Section id="education"><Heading label="MY JOURNEY">Education & Achievements</Heading><div className="grid gap-4 md:grid-cols-2"><div className="grid gap-3">{[['B.Tech — Computer Science','Foundation in software development and problem-solving.'],['MBA — Data Science & AI','Connecting technology, analytics and business strategy.']].map(([t,d])=><article key={t} className={`${panel} flex gap-4`}><GraduationCap className="shrink-0 text-blue-300"/><div><h3 className="font-display text-lg">{t}</h3><p className="text-sm text-silver">{d}</p></div></article>)}</div><article className={panel}><h3 className="font-display text-lg">Professional Development</h3><p className="mt-2 text-sm leading-relaxed text-silver">Hands-on learning in software development, financial analytics and machine learning.</p></article></div></Section>}
function Contact(){return <section id="contact" className={`${wrap} py-6`}><div className="grid items-center gap-5 border border-slate-700 bg-gradient-to-r from-navy to-graphite p-6 md:grid-cols-[1fr_1fr_auto]"><h2 className="font-display text-2xl">Let's Build Something<br/>Meaningful Together.</h2><p className="text-sm text-silver">Open to internships, professional opportunities and collaborative projects.</p>{profile.email||profile.linkedin?<a className={primary} href={profile.email?`mailto:${profile.email}`:profile.linkedin}>Get in Touch <ArrowRight size={15}/></a>:<span className="text-xs text-silver">Contact links coming soon.</span>}</div></section>}
export default function App(){
  const [motion,setMotion]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  return <div data-motion={motion}><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Nav motion={motion} toggle={()=>setMotion(value=>!value)}/><main id="main"><Hero motion={motion}/><About/><Projects/><Expertise/><Skills/><Education/><Contact/></main><footer className={`${wrap} flex flex-wrap items-center justify-between gap-4 border-t border-slate-700 py-6 text-xs text-silver`}><a href="#home" className="font-display text-2xl text-platinum">PSR<span className="text-blue-400">.</span></a><span>Technology · Data · Business</span><Social/><span>© {new Date().getFullYear()} Prashant Singh Rana</span></footer></div>}
