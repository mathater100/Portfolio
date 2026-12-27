import Link from "next/link";
import { base } from "../content/base";
import { me, projects, achievements, skills, drives, interests } from "../content/site";
import { Section, Shot, Socials } from "../components/ui";
import Contact from "../components/contact";
import Reveal from "../components/reveal";

const facts=[["First place","Hack Club Haven Jaipur"],["National-level basketball","Through ISSO"],["Interview shortlist","IIM Ranchi Young Changemakers Program"]];
const rise=(d:number)=>({animationDelay:`${d}s`});

export default function Home(){
 const [lead,...rest]=projects.filter(p=>p.images.length), soon=projects.filter(p=>!p.images.length);
 return <>
  <section id="home"><div className="wrap grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
    <div><p className="rise mb-6 flex items-center gap-3 text-sm text-accent"><span className="h-px w-10 bg-accent"/>Currently building, exploring and learning</p>
      <h1 className="rise serif text-5xl leading-[1.05] tracking-tight text-navy md:text-7xl" style={rise(.1)}>Building ideas into meaningful technology.</h1>
      <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted" style={rise(.2)}>I’m {me.name}. I am interested in artificial intelligence, software development and understanding how technology can be used to solve practical problems. I enjoy exploring new ideas, developing projects and learning through hands-on experience.</p>
      <div className="rise my-8 flex flex-wrap gap-3" style={rise(.3)}><a href="#projects" className="btn">Explore My Work</a><a href="#contact" className="btn-line">Get In Touch</a></div>
      <div className="rise" style={rise(.4)}><Socials/></div></div>
    <div className="rise relative mx-auto w-full max-w-md" style={rise(.25)}><div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl bg-navy"/>
      <img src={base+me.photo} alt={me.name} width={1068} height={1080} className="relative h-auto w-full rounded-2xl"/></div>
  </div>
  <dl className="wrap rise grid border-t border-line md:grid-cols-3" style={rise(.5)}>{facts.map(([a,b])=><div key={a} className="py-6 md:pr-6"><dt className="serif text-2xl text-navy">{a}</dt><dd className="text-sm text-muted">{b}</dd></div>)}</dl></section>

  <Section id="about" title="About me" tint><div className="mt-8 grid gap-12 md:grid-cols-2">
    <p className="serif text-2xl leading-relaxed">I like understanding how things work, trying out ideas and building projects that have a practical use. Most of my time in tech goes into AI and software, and I’m interested in entrepreneurship too. Away from the screen, sport matters a lot to me, especially basketball.</p>
    <div><h3 className="font-semibold text-navy">What drives me</h3><ul className="mt-3 divide-y divide-line border-y border-line">{drives.map(d=><li key={d} className="py-3.5">{d}</li>)}</ul></div></div></Section>

  <Section id="projects" title="Selected projects">
    <Link href={`/projects/${lead.slug}`} className="card mt-10 grid items-center gap-8 p-5 lg:grid-cols-[1.4fr_1fr]"><Shot src={lead.images[0]} alt={`${lead.name} screenshot`}/>
      <div><p className="text-sm text-accent">First place, Haven Jaipur</p><h3 className="serif mt-1 text-4xl text-navy">{lead.name}</h3><p className="mt-3 text-muted">{lead.summary}</p><p className="mt-5 font-medium text-navy">View project →</p></div></Link>
    <div className="mt-8 grid gap-8 lg:grid-cols-3">{rest.map((p,i)=><Reveal key={p.slug} delay={i*.12}><Link href={`/projects/${p.slug}`} className="card block h-full p-5"><Shot src={p.images[0]} alt={`${p.name} screenshot`}/>
      <h3 className="serif mt-5 text-3xl text-navy">{p.name}</h3><p className="text-sm text-accent">{p.category}</p><p className="mt-3 text-muted">{p.summary}</p></Link></Reveal>)}</div>
    {soon.map(p=><Link key={p.slug} href={`/projects/${p.slug}`} className="card mt-8 flex justify-between p-6"><span className="serif text-2xl text-navy">{p.name}</span><span className="text-muted">Write-up coming soon →</span></Link>)}</Section>

  <section id="achievements" className="bg-deep text-white"><div className="wrap py-20 md:py-28">
    <Reveal><h2 className="serif text-4xl md:text-5xl">Achievements</h2>
    <div className="mt-12 grid items-center gap-12 lg:grid-cols-2"><div><p className="serif text-6xl md:text-8xl">1st place</p><h3 className="mt-4 text-xl">Hack Club Haven Jaipur at JECRC University, with Neon Maze</h3><p className="mt-2 text-slate-300">15 November 2026. Haven is a game design competition by Hack Club.</p>
      <Link href="/projects/neon-maze" className="mt-6 inline-block underline underline-offset-4">See the project</Link></div>
      <a href={`${base}/media/haven.pdf`} className="lift"><img src={`${base}/media/haven.png`} alt="First place certificate, Haven Jaipur" className="w-full rounded-2xl"/></a></div></Reveal>
    <div className="mt-16 grid gap-8 md:grid-cols-3">{achievements.map((a,i)=><Reveal key={a.by} delay={i*.12} className="border-t border-white/30 pt-6"><h3 className="serif text-2xl">{a.title}</h3><p className="mt-1 text-sm text-slate-300">{a.by}</p><p className="mt-3">{a.text}</p>{a.photos.map(s=><img key={s} src={base+s} alt={a.title} className="mt-3 rounded-2xl"/>)}</Reveal>)}</div>
    <Reveal className="mt-16 max-w-sm"><a href={`${base}/media/certificate.pdf`} className="lift block"><img src={`${base}/media/certificate.png`} alt="Certificate of participation, The Sim Racers Team" loading="lazy" className="rounded-2xl"/></a><p className="mt-3 text-sm text-slate-300">Participation certificate: Arduino Physical AI Challenge India 2026, The Sim Racers Team</p></Reveal>
  </div></section>

  <Section id="skills" title="Skills and technical interests"><div className="mt-10 grid gap-6 md:grid-cols-3">{Object.entries(skills).map(([k,v])=><div key={k} className="card p-6"><h3 className="font-semibold text-navy">{k}</h3><ul className="mt-4 flex flex-wrap gap-2 text-sm">{v.map(s=><li key={s} className="rounded-2xl bg-mist px-3 py-1.5">{s}</li>)}</ul></div>)}</div></Section>

  <Section id="experience" title="Experience and initiatives" tint><div className="mt-8 border-l-2 border-navy pl-6"><h3 className="serif text-2xl text-navy">Weekly digital-skills volunteering</h3><p className="mt-2 max-w-2xl">Every week I volunteer to help others get more comfortable with technology and digital tools.</p></div></Section>

  <Section id="interests" title="Sports and interests"><p className="mt-5 max-w-2xl text-muted">Basketball is my main competitive sport, including national-level participation through ISSO.</p>
    <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">{interests.map(i=><li key={i} className="serif bg-white p-7 text-xl text-navy transition-colors duration-300 hover:bg-navy hover:text-white">{i}</li>)}</ul></Section>

  <section className="bg-mist"><Reveal className="wrap py-28 text-center"><h2 className="serif text-4xl text-navy md:text-6xl">Stay curious. Keep building.</h2><p className="mx-auto mt-6 max-w-xl text-muted">I believe the best way to understand something is to work on it. Exploring ideas, experimenting with technology and learning through practical experience are what keep me interested.</p></Reveal></section>

  <Section id="contact" title="Get in touch"><div className="grid gap-12 md:grid-cols-[1fr_1.3fr]"><div className="mt-8"><p className="mb-5 text-muted">Reach me by email or find my work on GitHub.</p><Socials/></div><Contact/></div></Section>
 </>;
}
