import {experience, education, highlights} from './resume';
import {BriefcaseBusiness,BookOpen,ShieldCheck,Sun,Moon,Box,FileSpreadsheet} from 'lucide-react';
import Portrait from './Portrait';
import React,{useState,useRef,useEffect} from 'react';
import {ArrowUpRight,ArrowRight,Download,Menu,X,Github,Linkedin,Mail,Code2,ChartNoAxesCombined,Layers,GraduationCap,Building2,Target,Database,Braces} from 'lucide-react';
import {profile,projects,asset} from './data';
const wrap='mx-auto w-full max-w-6xl px-5 sm:px-8';
const outline='inline-flex items-center justify-center gap-2 rounded border border-slate-500 px-4 py-2.5 text-sm transition hover:border-blue-400 hover:bg-blue-950';
const primary='inline-flex items-center justify-center gap-2 rounded border border-blue-500/60 bg-executive text-white px-5 py-2.5 text-sm transition hover:bg-blue-700';
const panel='rounded-md border border-slate-600/70 bg-gradient-to-br from-graphite to-obsidian p-4 transition hover:border-blue-400/80';
const links=[['Services','services'],['About','about'],['Skills','skills'],['Projects','projects'],['Resume','resume'],['Contact','contact']];
function Heading({label,children}){return <><div className="mb-2 flex items-center gap-3 text-xs tracking-widest text-blue-300">{label}<span className="h-px w-8 bg-blue-400"/></div><h2 className="mb-5 font-display text-2xl sm:text-3xl">{children}</h2></>}
function Section({id,children}){return <section id={id} className={`${wrap} border-t border-slate-700/60 py-8 sm:py-10`}>{children}</section>}
function Social(){return <div className="flex gap-2">{[[Github,'GitHub',profile.github],[Linkedin,'LinkedIn',profile.linkedin],[Mail,'Email',profile.email?`mailto:${profile.email}`:'']].filter(x=>x[2]).map(([Icon,label,url])=><a key={label} href={url} aria-label={label} className={outline} target={label==='Email'?undefined:'_blank'} rel="noreferrer"><Icon size={17}/></a>)}</div>}
function ThemeSwitch(){
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = dark ? '#171722' : '#ffffff'
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The switch still works when storage is disabled.
    }
  }, [dark])

  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return <button type="button" aria-label={label} title={label}
    className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-600 hover:text-blue-300"
    onClick={() => setDark(value => !value)}>
    {dark ? <Sun size={19}/> : <Moon size={19}/>}
  </button>
}

function Nav({motion,toggle}){const [open,setOpen]=useState(false);return <header className="sticky top-0 z-30 border-b border-slate-700/70 bg-obsidian/95 backdrop-blur"><nav className={`${wrap} relative flex min-h-16 items-center justify-between gap-2`}><a href="#home" className="brand">PSR <span>Portfolio</span></a><button className="md:hidden order-last" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="nav-links" aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><div id="nav-links" className={`${open?'flex':'hidden'} absolute inset-x-0 top-full flex-col gap-5 border-b border-slate-700 bg-obsidian p-5 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>{links.map(([name,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)} className="text-sm text-silver hover:text-blue-300">{name}</a>)}</div><ThemeSwitch/><button className="mode" aria-label="3D mode" aria-pressed={motion} onClick={toggle}><Box size={16}/>3D<span/></button><a href="#contact" className={`${primary} hidden lg:inline-flex`}>Let's Talk <ArrowUpRight size={14}/></a></nav></header>}
const roles = ['Data Analyst', 'Financial Analyst']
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
        <h1>Hi, I’m <em>Prashant</em> <span className="wave" aria-hidden="true">👋</span></h1>
        <TypedRole motion={motion}/>
        <p className="mt-3 max-w-md leading-relaxed text-silver">I use Python and financial statements to study stock price volatility, how companies fund growth, and what drives business performance.</p>
        <div className="my-6 flex flex-wrap gap-3">
          <a className={primary} href="#contact">Contact Me <ArrowRight size={16}/></a>
          {profile.resume&&<a className={outline} href={asset(profile.resume)} download><Download size={15}/> Download CV</a>}
        </div>
        <dl className="stats">
          {[[projects.length,'Projects'],[2,'Internships'],[1,'Publication']].map(([count,label]) =>
            <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}
        </dl>
      </div>
      <Portrait/>
    </div>
  </section>
}
const services = [
  [ChartNoAxesCombined, 'Financial Analysis', 'I compare financial statements to understand liquidity, working capital and how companies fund growth.'],
  [Braces, 'Python Analytics', 'I use Pandas and NumPy to measure returns and historical volatility from market data.'],
  [FileSpreadsheet, 'Dashboards & Reporting', 'I use Excel and Power BI to show how revenue, costs and profit relate to one another.'],
  [Database, 'Data Preparation', 'I organize records with SQL and check for duplicates, missing values and inconsistent formats.'],
  [Target, 'Market Research', 'I compare companies with their peers to understand differences in financing and strategy.'],
  [Layers, 'Data Visualization', 'I create charts with Matplotlib and Seaborn to explain price movements and changes over time.']
]

function Actions(){
  return <div className="flex flex-wrap gap-3">
    <a className={primary} href="#projects">View All Projects <ArrowRight size={16}/></a>
    <a className={outline} href="#contact">Get in Touch <Mail size={16}/></a>
  </div>
}

function Services(){
  return <Section id="services">
    <h2>My <em>Services</em></h2>
    <p className="subtitle">Data analytics and financial research for business decisions</p>
    <div className="service-grid">
      {services.map(([Icon,title,description]) => <article key={title}>
        <Icon size={23}/><h3>{title}</h3><p>{description}</p>
      </article>)}
    </div>
    <Actions/>
  </Section>
}

function About(){
  return <Section id="about">
    <div className="mosaic">
      <div><img alt="StockVision illustrative forecast" src={asset('assets/forecast.svg')}/><span>Markets</span></div>
      <div className="margin-tile"><strong>65.2%</strong><span>Zavé margin</span></div>
      <div><img alt="D-Lite project" src={asset('assets/d-lite.jpg')}/><span>Development</span></div>
      <div className="data-tile"><Database size={56}/><span>Data</span></div>
      <a href="#projects">{projects.length} Projects <ArrowUpRight size={17}/></a>
    </div>
    <div>
      <h2>About <em>Me</em></h2>
      <h3 className="my-4 text-blue-200">Prashant Singh Rana · Data & Finance</h3>
      <p className="text-silver leading-relaxed">I’m a computer science graduate pursuing an MBA in Data Science and Artificial Intelligence at Lovely Professional University. I’ve studied how Eternal financed its growth and helped launch Zavé, a student lifestyle brand.</p>
      <div className="my-7 grid grid-cols-2 gap-5">
        {[[GraduationCap,'Education','B.Tech (Hons.), MBA in progress'],[Building2,'Finance','Liquidity, capital allocation'],[Braces,'Analytics','Python, Pandas, SQL'],[FileSpreadsheet,'Reporting','Power BI, Excel']].map(([Icon,title,detail]) =>
          <div key={title}><h3 className="flex gap-2"><Icon size={19} className="text-blue-300"/>{title}</h3><p className="mt-2 text-sm text-silver">{detail}</p></div>)}
      </div>
      <Actions/>
    </div>
  </Section>
}

const skillGroups = [
  [ChartNoAxesCombined, 'Financial analysis', 'Financial statements, liquidity, working capital, capital allocation and peer comparisons'],
  [Braces, 'Python analytics', 'Pandas, NumPy, time series, returns and historical volatility'],
  [FileSpreadsheet, 'Reporting & visualization', 'Excel, Power BI, Matplotlib and Seaborn'],
  [Database, 'Data management', 'SQL, PostgreSQL, MongoDB and Supabase'],
  [Target, 'Data quality', 'Missing values, duplicates, outliers and inconsistent formats'],
  [Code2, 'Application development', 'React, JavaScript, Node.js and Express']
]

const coverage = [
  [Braces, 'Python', '#2465b2', ['market-lens','dlite','sales','stock','clean']],
  [ChartNoAxesCombined, 'Data visualization', '#8042ce', ['market-lens','stock','clean','portfolio']],
  [Database, 'Databases', '#007e89', ['dlite','sales','blog']],
  [FileSpreadsheet, 'Financial analysis', '#ae4c14', ['market-lens','stock','portfolio']]
]

function SkillMeters(){
  return <div className="skill-meters">
    {coverage.map(([Icon, name, color, ids]) => {
      const examples = projects.filter(p => ids.includes(p.id))
      const percent = Math.round(examples.length / projects.length * 100)
      return <details key={name}>
        <summary className="skill-meter cursor-pointer">
          <Icon size={44} style={{'--tile':color}} aria-hidden="true"/>
          <span>
            <strong>{name}</strong>
            <span className="skill-track" aria-hidden="true">
              <span style={{width:percent+'%'}}/>
            </span>
          </span>
          <b>{percent}%</b>
        </summary>
        <p className="px-3 py-3 text-sm leading-relaxed text-silver">
          {examples.length} of {projects.length} projects &mdash; {examples.map(p=>p.title).join(', ')}.
          {ids.includes('clean') && ' DataClean AI is a proposed workflow.'}
          {ids.includes('portfolio') && ' The portfolio includes the interactive profit margin chart for Zav?.'}
        </p>
      </details>
    })}
  </div>
}

function Skills(){
  return <Section id="skills">
    <p className="skill-kicker">MY SKILLS</p>
    <h2 className="skill-title">Technical Skills &amp; <span>Expertise</span></h2>
    <p className="max-w-2xl leading-relaxed text-silver">
      Each bar shows the share of my {projects.length} projects and concepts that feature the skill.
      Select a skill to see the projects.
    </p>
    <SkillMeters/>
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

const projectIcons = { sales: Mail, blog: Database }

function ProjectPreview({project}) {
  if (project.image) return <img src={asset(project.image)} alt={project.alt}
    className="aspect-video w-full bg-navy object-cover object-top" loading="lazy"/>
  if(project.id === 'clean') return <div className="quality-preview" aria-hidden="true">
    <strong>Data quality · Concept</strong>
    {['Missing values','Duplicates','Outliers','Formats'].map((label,i) =>
      <span key={label}>{label}<i style={{'--bar': [68,32,48,82][i]+'%'}}/></span>)}
  </div>
  const Icon = projectIcons[project.id]
  return <div aria-hidden="true" className={'project-art art-' + project.id}>
    <Icon size={52} strokeWidth={1.4}/>
  </div>
}

const featuredIds = ['market-lens','stock','clean','dlite']
const featured = featuredIds.map(id => projects.find(project => project.id === id))
const otherProjects = projects.filter(project => !featuredIds.includes(project.id))

const milestones = [
  [ShieldCheck, 'Jul 2025', 'First internship', 'Studied network security at Unforge Academy.'],
  [BriefcaseBusiness, 'May 2026', 'Full-stack internship', 'Completed my internship at GeeksforGeeks.'],
  [GraduationCap, 'Jul 2026', 'B.Tech (Hons.)', 'Graduated in Computer Science and Engineering.'],
  [BookOpen, 'Aug 2026', 'MBA at LPU', 'Started my MBA in Data Science and AI.'],
  [ChartNoAxesCombined, 'Oct 2026', 'Financial research', 'Co-authored a study of Eternal’s financing strategy.']
]

function Milestones(){
  return <div className="journey">
    <p className="showcase-label">Journey &amp; Achievements</p>
    <h2>Milestones That Matter</h2>
    <ol>{milestones.map(([Icon,date,title,detail]) =>
      <li key={date}>
        <Icon aria-hidden="true" size={54}/>
        <strong>{date}</strong>
        <h3>{title}</h3>
        <p>{detail}</p>
      </li>
    )}</ol>
  </div>
}

function Projects(){
  const [selected,setSelected] = useState(null)
  const dialog = useRef(null)
  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal()
  }, [selected])

  const [expanded,setExpanded] = useState(false)
  function cards(items) {
    return <div id="project-list" className="project-list">
      {items.map(p => <article key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-slate-700 bg-graphite transition hover:border-blue-400">
        <button onClick={()=>setSelected(p)} aria-label={'Open ' + p.title}>
          <ProjectPreview project={p}/>
        </button>
        <div className="project-copy">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3>{p.title}</h3><span className="tech-badge">{p.tags[0]}</span>
          </div>
          <p>{p.summary}</p>
          <div className="mt-auto flex items-center justify-between">
            <button className="flex items-center gap-2 text-blue-300" onClick={()=>setSelected(p)}
              aria-label={'View details for '+p.title}>View details <ArrowRight size={15}/></button>
            {p.repo && <a className="p-2 hover:text-blue-300" href={p.repo}
              aria-label={p.title+' on GitHub'} target="_blank" rel="noreferrer"><Github size={19}/></a>}
          </div>
        </div>
      </article>)}
    </div>
  }

  return <Section id="projects">
    <div className="showcase">
      <p className="showcase-label">Featured Projects</p>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2>Some Things I’ve Built</h2>
        <button className="flex items-center gap-3 text-sm underline underline-offset-4"
          aria-expanded={expanded} aria-controls="project-list" onClick={()=>setExpanded(!expanded)}>
          {expanded ? 'Show Featured Only' : 'View All Projects'} <ArrowRight size={18}/>
        </button>
      </div>
      {cards(expanded ? [...featured,...otherProjects] : featured)}
      <Milestones/>
    </div>
    <Heading label="CASE STUDIES">Financial analysis & business performance</Heading>
    <Research/>
    <dialog ref={dialog} aria-labelledby="project-title" onClose={()=>setSelected(null)}
      onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
      className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-xl overflow-auto rounded-xl border border-slate-600 bg-graphite p-6 text-platinum">
      {selected && <>
        <button autoFocus aria-label="Close project" className="float-right" onClick={()=>dialog.current.close()}><X/></button>
        <h2 id="project-title" className="mb-4 font-display text-2xl">{selected.title}</h2>
        {selected.image && <ProjectPreview project={selected}/>}
        <p className="mt-4 text-sm text-blue-300">{selected.category}</p>
        <p className="my-4 text-silver">{selected.description}</p>
        <p className="mb-4 text-sm">{selected.tags.join(' · ')}</p>
        <ul className="list-disc space-y-2 pl-5">{selected.features.map(f=><li key={f}>{f}</li>)}</ul>
        {selected.note && <p className="mt-4 text-sm text-silver">{selected.note}</p>}
        {selected.repo && <div className="mt-5"><a className={outline} href={selected.repo} target="_blank" rel="noreferrer"><Github size={16}/>View source</a></div>}
      </>}
    </dialog>
  </Section>
}
function Timeline({title, entries}) {
  return <div>
    <h3 className="mb-5 font-display text-2xl">{title}</h3>
    <ol className="ml-1 border-l border-blue-400/40">
      {entries.map(([date, role, organization, details]) =>
        <li key={role} className="relative pl-5 pb-6">
          <span className="absolute -left-1 top-1.5 size-2 rounded-full bg-blue-400"/>
          <p className="text-xs tracking-wide text-blue-300">{date}</p>
          <h4 className="my-1 font-display text-xl">{role}</h4>
          <p className="text-sm text-blue-100">{organization}</p>
          {details && <p className="mt-2 text-sm leading-relaxed text-silver">{details}</p>}
        </li>
      )}
    </ol>
  </div>
}

function Resume(){
  return <Section id="resume">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div><Heading label="RÉSUMÉ">Experience & Education</Heading></div>
      <div className="flex flex-wrap gap-3">
        <a className={outline} href={asset(profile.resume)} target="_blank" rel="noreferrer">View PDF <ArrowUpRight size={16}/></a>
        <a className={primary} href={asset(profile.resume)} download>Download résumé <Download size={16}/></a>
      </div>
    </div>
    <div className="grid gap-6 md:grid-cols-2">
      <Timeline title="Internships" entries={experience}/>
      <div id="education"><Timeline title="Education" entries={education}/></div>
      {highlights.map(([title,items]) => <article key={title} className={panel}>
        <h3 className="font-display text-xl">{title}</h3>
        <ul className="mt-3 space-y-3 text-sm leading-relaxed text-silver">
          {items.map(item => <li key={item}>{item}</li>)}
        </ul>
      </article>)}
    </div>
  </Section>
}

function SalesBreakdown(){
  const [percent, setPercent] = useState(false)
  const revenue = 28735
  const profit = 18735
  const margin = profit / revenue * 100
  const format = value => percent
    ? (value / revenue * 100).toFixed(1) + '%'
    : '₹' + value.toLocaleString('en-IN')

  return <figure className="mt-5 rounded-lg bg-navy p-4">
    <figcaption className="flex flex-wrap items-center justify-between gap-2">
      <span>Team revenue · ₹{revenue.toLocaleString('en-IN')}</span>
      <button className="rounded border border-slate-500 px-3 py-2 text-xs text-blue-200"
        onClick={()=>setPercent(!percent)}>{percent ? 'Show rupees' : 'Show % of revenue'}</button>
    </figcaption>
    <div className="my-3 h-3 overflow-hidden rounded-full bg-blue-400" aria-hidden="true">
      <div className="h-full bg-teal-300" style={{width:margin+'%'}}/>
    </div>
    <div aria-live="polite" className="flex flex-wrap justify-between gap-2 text-sm">
      <span className="text-teal-300">Profit {format(profit)}</span>
      <span className="text-blue-300">Costs {format(revenue-profit)}</span>
    </div>
    <p className="mt-3 text-xs text-silver">Profit margin was {margin.toFixed(1)}%. Costs are calculated as revenue minus reported profit.</p>
  </figure>
}

function Research(){
  return <div id="research" className="grid gap-5 md:grid-cols-2">
      <article className={panel}>
        <p className="text-xs text-blue-300">CO-AUTHOR · OCT 2026</p>
        <h3 className="my-3 font-display text-xl">How Eternal Limited financed its growth</h3>
        <p className="leading-relaxed text-silver">I examined Eternal’s financial statements from FY2021 to FY2026 to understand how equity and working capital supported expansion without bank borrowing. I compared liquidity and capital allocation with Swiggy and Zepto and evaluated the financing choices against pecking order theory.</p>
        <p className="mt-4 text-sm text-blue-200"><cite>Rethinking Management: New Paradigms and Strategic Directions</cite> · Iterative International Publishers</p>
      </article>
      <article className={panel}>
        <p className="text-xs text-blue-300">BRANDSELL · AUG – OCT 2026</p>
        <h3 className="my-3 font-display text-xl">Zavé, a student lifestyle brand</h3>
        <p className="leading-relaxed text-silver">Our four-person team launched Zavé at Lovely Professional University. I helped shape the brand, set prices and sell through hostel visits, campus stalls and retail outlets.</p>
        <SalesBreakdown/>
      </article>
    </div>
}
function Contact(){return <section id="contact" className={`${wrap} py-6`}><div className="grid items-center gap-5 border border-slate-700 bg-gradient-to-r from-navy to-graphite p-6 md:grid-cols-[1fr_1fr_auto]"><h2 className="font-display text-2xl">Let’s talk analytics</h2><p className="text-sm text-silver">I’m looking for internships and analyst roles in data analytics, financial research and business intelligence.</p>{profile.email||profile.linkedin?<a className={primary} href={profile.email?`mailto:${profile.email}`:profile.linkedin}>Get in Touch <ArrowRight size={15}/></a>:<span className="text-xs text-silver">Contact links coming soon.</span>}</div></section>}
export default function App(){
  const [motion,setMotion]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  return <div data-motion={motion}><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Nav motion={motion} toggle={()=>setMotion(value=>!value)}/><main id="main"><Hero motion={motion}/><Services/><About/><Skills/><Projects/><Resume/><Contact/></main><footer className={`${wrap} flex flex-wrap items-center justify-between gap-4 border-t border-slate-700 py-6 text-xs text-silver`}><a href="#home" className="font-display text-2xl text-platinum">PSR<span className="text-blue-400">.</span></a><span>Data Analytics · Financial Analysis</span><Social/><span>© {new Date().getFullYear()} Prashant Singh Rana</span></footer></div>}
