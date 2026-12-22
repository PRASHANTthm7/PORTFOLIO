import {experience, education, highlights} from './resume';
import {MessageCircle,User,Send,Search,BriefcaseBusiness,BookOpen,ShieldCheck,Sun,Moon,Box,FileSpreadsheet} from 'lucide-react';
import Portrait from './Portrait';
import React,{useState,useRef,useEffect} from 'react';
import {ArrowUpRight,ArrowRight,Download,Menu,X,Github,Linkedin,Mail,Code2,ChartNoAxesCombined,Layers,GraduationCap,Building2,Target,Database,Braces} from 'lucide-react';
import {profile,projects,asset} from './data';
const primary='btn primary'
const outline='btn'
const panel='glass'
const links=['Home','About','Skills','Projects','Process','Resume','Contact']
function Section({id,children}){return <section className="glass" id={id}>{children}</section>}
function Heading({children}){return <h2><GraduationCap/>{children}</h2>}
function Social(){return <div className="flex gap-2">{[[Github,'GitHub',profile.github],[Linkedin,'LinkedIn',profile.linkedin],[Mail,'Email',profile.email?`mailto:${profile.email}`:'']].filter(x=>x[2]).map(([Icon,label,url])=><a key={label} href={url} aria-label={label} className={outline} target={label==='Email'?undefined:'_blank'} rel="noreferrer"><Icon size={17}/></a>)}</div>}
function ThemeSwitch(){
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = dark ? '#030b1c' : '#ffffff'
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

function Brand(){
  return <a className="brand" href="#home"><strong>PSR</strong> Prashant Singh Rana</a>
}

function Nav({motion,toggle}){
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState('home')
  useEffect(()=>{
    function track(){
      const visible=links.map(name=>document.getElementById(name.toLowerCase()))
        .filter(el=>el.getBoundingClientRect().top<=110)
      const current=visible.at(-1)?.id
      const name=current==='skills' && location.hash==='#about' && window.innerWidth>800 ? 'about' : current
      setActive(window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?'contact':name || 'home')
    }
    function reveal(){
      if(location.hash==='#resume') document.querySelector('.resume-wrap').open=true
      track()
    }
    reveal()
    window.addEventListener('hashchange',reveal)
    window.addEventListener('scroll',track)
    return ()=>{window.removeEventListener('scroll',track);window.removeEventListener('hashchange',reveal)}
  },[])
  return <header><nav>
    <Brand/>
    <div id="nav-links" className={open?'open':''}>{links.map(name=>
      <a key={name} href={'#'+name.toLowerCase()} aria-current={active===name.toLowerCase()?'location':undefined}
        onClick={()=>setOpen(false)}>{name}</a>)}</div>
    <a className="btn cv" href={asset(profile.resume)} download><Download size={16}/><span>Download CV</span><span className="sr-only">Résumé</span></a>
    <button className="mode" onClick={toggle} title="3D mode" aria-label="3D mode" aria-pressed={motion}><Box size={18}/></button>
    <ThemeSwitch/>
    <button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="nav-links">{open?<X/>:<Menu/>}</button>
  </nav></header>
}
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
  return <section id="home">
    <div className="intro">
      <div className="role"><i/><TypedRole motion={motion}/></div>
      <h1>I turn data into<br/><em>financial</em><br/>insights.</h1>
      <p>I’m Prashant Singh Rana. I built Market Lens to compare stock prices across sources, and I co-authored a study of how Eternal grew without bank borrowing.</p>
      <div className="actions"><a className={primary} href="#projects">View My Work <ArrowRight size={18}/></a>
        <a className={outline} href="#contact">Let’s Talk <MessageCircle size={17}/></a></div>
      <Social/>
    </div>
    <div className="hero-art">
      <Portrait/>
      <div className="metrics">{[[Layers,projects.length,'Projects'],[BriefcaseBusiness,experience.length,'Internships'],[BookOpen,1,'Publication']].map(([Icon,n,label])=>
        <a key={label} href={label==='Projects'?'#projects':label==='Publication'?'#research':'#resume'}><Icon size={20}/><b>{n}</b>{label}</a>)}</div>
      <div className="signature"><ChartNoAxesCombined size={32}/><span>Python · SQL · Power BI<br/>Financial analysis</span><i/></div>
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

function About(){
  return <Section id="about">
    <h2><User/>About Me</h2>
    <p>I earned a B.Tech (Hons.) in Computer Science and Engineering in July 2026. I’m now pursuing an MBA in Data Science and Artificial Intelligence at Lovely Professional University. I’m looking for analyst roles in equity research and business intelligence.</p>
    <dl>{[[User,'Name','Prashant Singh Rana'],[Building2,'University','LPU, Phagwara'],[Mail,'Email',profile.email],[Target,'Availability','Open to work']].map(([Icon,label,value])=>
      <div key={label}><Icon size={16}/><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <a className="btn" href="#resume">Education & internships <ArrowRight size={15}/></a>
  </Section>
}
const coverage = [
  [Braces, 'Python', '#2465b2', ['market-lens','dlite','sales','stock','clean']],
  [ChartNoAxesCombined, 'Data visualization', '#8042ce', ['market-lens','stock','clean','portfolio']],
  [Database, 'Databases', '#007e89', ['dlite','sales','blog']],
  [Layers, 'React', '#446', ['market-lens','dlite','portfolio']],
  [Code2, 'FastAPI', '#446', ['market-lens','dlite']],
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
          {ids.includes('portfolio') && ' The portfolio includes the interactive profit margin chart for Zavé.'}
        </p>
      </details>
    })}
  </div>
}

function Skills(){
  return <Section id="skills">
    <h2><Code2/>My Expertise</h2>
    <p>Share of my {projects.length} projects and concepts using each skill. Select a row for examples.</p>
    <SkillMeters/>
    <details className="services"><summary>All skills &amp; services</summary>
      {services.map(([,title,desc])=><p key={title}><strong>{title}</strong> · {desc}</p>)}
    </details>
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

const featuredIds = ['market-lens','stock','dlite']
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

function MarketExample(){
  const [split,setSplit]=useState(false)
  const prices=split ? [100,104,110] : [100,100.5,110]
  return <details className="market-example">
    <summary>Inside Market Lens · What happens when price feeds disagree?</summary>
    <p>For Indian daily prices, I compare available quotes before forecasting. If all three agree within 1%, the dashboard uses their median. Otherwise, it looks for a single matching pair.</p>
    <div className="flex flex-wrap gap-2 my-3">
      {['Matching pair','No agreement'].map((label,i)=>
        <button key={label} className="btn" aria-pressed={split===Boolean(i)}
          onClick={()=>setSplit(Boolean(i))}>{label}</button>)}
    </div>
    <div aria-live="polite">
      <dl>{prices.map((price,i)=><div key={i}><dt>Feed {i+1}</dt><dd>₹{price.toFixed(2)}</dd></div>)}</dl>
      <p>{split ? 'No two prices agree within 1%. If this is the latest day, Market Lens pauses the forecast.' : 'The first two prices agree within 1%. Market Lens uses their midpoint of ₹100.25 and excludes ₹110.'}</p>
    </div>
    <small>Illustrative prices for one trading day. These are sample inputs, not live quotes.</small>
  </details>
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
            <h3>{p.title}</h3>
          </div>
          <p className="project-type">{p.category}</p>
          <p>{p.summary}</p>
          <div className="tools">{p.tags.slice(0,3).map(tag=><small key={tag}>{tag}</small>)}</div>
          <div className="mt-auto flex items-center justify-between">
            <button className="flex items-center gap-2 text-blue-300" onClick={()=>setSelected(p)}
              aria-label={'View details for '+p.title}>Explore project <ArrowUpRight size={17}/></button>
            {p.repo && <a className="p-2 hover:text-blue-300" href={p.repo}
              aria-label={p.title+' on GitHub'} target="_blank" rel="noreferrer"><Github size={19}/></a>}
          </div>
        </div>
      </article>)}
    </div>
  }

  return <Section id="projects">
    <div className="showcase">

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2><Layers/>Selected Work</h2>
        <button className="flex items-center gap-3 text-sm underline underline-offset-4"
          aria-expanded={expanded} aria-controls="project-list" onClick={()=>setExpanded(!expanded)}>
          {expanded ? 'Show Featured Only' : 'View All Projects'} <ArrowRight size={18}/>
        </button>
      </div>
      <MarketExample/>
      {cards(expanded ? [...featured,...otherProjects] : featured)}

    </div>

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
        <h3 className="mb-2">How it works</h3>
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
  return <Section id="resume-content">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div><Heading label="RÉSUMÉ">Experience & Education</Heading></div>
      <div className="flex flex-wrap gap-3">
        <a className={outline} href={asset(profile.resume)} target="_blank" rel="noreferrer">View PDF <ArrowUpRight size={16}/></a>
        <a className={primary} href={asset(profile.resume)} download>Download résumé <Download size={16}/></a>
      </div>
    </div>
    <Milestones/>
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
      <strong>By the Numbers</strong>
      <button className="text-xs text-blue-300" onClick={()=>setPercent(!percent)}>
        {percent ? 'Show rupees' : 'Show % of revenue'}
      </button>
    </figcaption>
    <dl className="numbers" aria-live="polite">
      {[[format(revenue),'Revenue'],[format(profit),'Profit'],[format(revenue-profit),'Costs'],[margin.toFixed(1)+'%','Margin']].map(([value,label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <p className="text-xs text-silver">For every ₹100 in sales, our team earned about ₹65 in profit. Costs equal revenue minus reported profit.</p>
  </figure>
}

function Research(){
  return <div id="research" className="grid gap-5 md:grid-cols-2">
      <article className={panel}>
        <p className="text-xs text-blue-300">CO-AUTHOR · OCT 2026</p>
        <h3 className="my-3 font-display text-xl">How Eternal Limited financed its growth</h3>
        <p className="leading-relaxed text-silver">How did Eternal expand without bank borrowing? I reviewed six years of financial statements (FY2021–FY2026) and compared its liquidity and capital allocation with Swiggy and Zepto.</p>
        <p><strong>What we found</strong> · Equity was the main source of capital. Working capital also helped fund expansion. We examined how that mix compared with the usual preference for internal funds, then debt, then equity.</p>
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

const steps=[
  [Search,'Discover','Define the business question.'],
  [FileSpreadsheet,'Plan','Choose metrics and sources.'],
  [Database,'Prepare','Clean and reconcile data.'],
  [Braces,'Analyze','Explore patterns in Python.'],
  [ShieldCheck,'Validate','Check assumptions and results.'],
  [ChartNoAxesCombined,'Present','Explain findings visually.']
]
function Process(){
  return <Section id="process"><h2><Target/>My Work Process</h2>
    <ol>{steps.map(([Icon,title,desc],i)=><li key={title}>
      <Icon/><strong>0{i+1}</strong><h3>{title}</h3><p>{desc}</p>
    </li>)}</ol>
  </Section>
}
function Contact(){
  function compose(e){
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const body=data.get('message')+'\n\n'+data.get('name')+' · '+data.get('email')
    window.location.href='mailto:'+profile.email+'?subject='+encodeURIComponent(data.get('subject'))+'&body='+encodeURIComponent(body)
  }
  return <Section id="contact">
    <div><h2><Send/>Let’s Talk</h2><p>I’m open to internships and analyst roles in finance, analytics and business intelligence.</p>
    <a className="btn primary" href={'mailto:'+profile.email}>Email Me <ArrowRight size={17}/></a></div>
    <div className="contact-links"><a href={'mailto:'+profile.email}><Mail/>{profile.email}</a>
      <a href={profile.linkedin}><Linkedin/>LinkedIn</a><a href={profile.github}><Github/>GitHub</a></div>
    <form onSubmit={compose}>
      <input required name="name" aria-label="Your name" placeholder="Your name"/>
      <input required name="email" type="email" aria-label="Your email" placeholder="Your email"/>
      <input required name="subject" aria-label="Subject" placeholder="Subject"/>
      <textarea required name="message" aria-label="Your message" placeholder="Your message"/>
      <button className="btn primary">Open Email Draft <Send size={16}/></button>
    </form>
  </Section>
}

export default function App(){
  const [motion,setMotion]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return <div data-motion={motion}>
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
    <Nav motion={motion} toggle={()=>setMotion(v=>!v)}/>
    <main id="main">
      <Hero motion={motion}/>
      <div className="overview"><About/><Skills/></div>
      <Projects/><Research/><Process/>
      <details className="resume-wrap">
        <summary id="resume"><GraduationCap/>Experience, Education &amp; Milestones</summary><Resume/>
      </details>
      <Contact/>
    </main>
    <footer><Brand/><span>© {new Date().getFullYear()} Prashant Singh Rana</span><a href="#home">Back to top ↑</a></footer>
  </div>
}
