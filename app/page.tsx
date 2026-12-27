import { base } from "../content/base";
import Link from "next/link";
import { me, projects, achievements, skills, drives, interests } from "../content/site";
import { Section, Shot, Socials } from "../components/ui";
import Contact from "../components/contact";

export default function Home(){
 return <>
  <section id="home"><div className="wrap grid items-center gap-12 py-16 md:py-28 lg:grid-cols-[1.15fr_1fr]">
    <div><p className="mb-5 text-sm text-accent">● Currently building, exploring and learning</p>
      <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-navy md:text-7xl">Building ideas into meaningful technology.</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">I’m {me.name}. I am interested in artificial intelligence, software development and understanding how technology can be used to solve practical problems. I enjoy exploring new ideas, developing projects and learning through hands-on experience.</p>
      <div className="my-8 flex flex-wrap gap-3"><a href="#projects" className="btn">Explore My Work</a><a href="#contact" className="btn-line">Get In Touch</a></div><Socials/></div>
    <figure>{me.photo?<img src={me.photo} alt={me.name} className="rounded-xl"/>:<Link href="/projects/neon-maze"><Shot src="neon-2" alt="Neon Maze gameplay"/></Link>}
      <figcaption className="mt-3 text-sm text-muted">Neon Maze, first place at Haven Jaipur</figcaption></figure>
  </div></section>

  <Section id="about" title="About me" tint><div className="mt-6 grid gap-10 md:grid-cols-2">
    <p className="text-lg">I like understanding how things work, trying out ideas and building projects that have a practical use. Most of my time in tech goes into AI and software, and I’m interested in entrepreneurship too. Away from the screen, sport matters a lot to me, especially basketball.</p>
    <div><h3 className="font-bold text-navy">What drives me</h3><ul className="mt-3 divide-y divide-line">{drives.map(d=><li key={d} className="py-3">{d}</li>)}</ul></div></div></Section>

  <Section id="projects" title="Projects"><div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
    {projects.map((p,i)=><Link key={p.slug} href={`/projects/${p.slug}`} className={`group ${i===0?"md:col-span-2":""}`}>
      {p.images[0]?<Shot src={p.images[0]} alt={`${p.name} screenshot`}/>:<div className="grid aspect-[16/10] place-items-center rounded-lg border border-dashed border-line bg-mist text-muted">Screenshots to be added</div>}
      <h3 className="mt-4 text-2xl font-bold text-navy group-hover:underline">{p.name}</h3><p className="text-sm text-accent">{p.category}</p><p className="mt-2 max-w-2xl text-muted">{p.summary}</p></Link>)}</div></Section>

  <section id="achievements" className="bg-deep text-white"><div className="wrap py-20 md:py-28">
    <h2 className="text-3xl font-bold md:text-4xl">Achievements</h2>
    <div className="mt-10 grid items-center gap-8 lg:grid-cols-2"><div><p className="text-6xl font-bold md:text-8xl">1st place</p><h3 className="mt-3 text-xl">Hack Club Haven Jaipur at JECRC University, with Neon Maze</h3><p className="mt-2 text-slate-300">15 November 2026. Haven is a game design competition by Hack Club.</p>
      <Link href="/projects/neon-maze" className="mt-5 inline-block underline">See the project</Link><p className="mt-6 text-sm text-slate-300">Event and award photographs to be added.</p></div><a href={`${base}/media/haven.pdf`}><img src={`${base}/media/haven.png`} alt="First place certificate awarded to Parikshit Kumawat, Haven Jaipur, 15 November 2026" className="w-full rounded-lg"/></a></div>
    <div className="mt-14 grid gap-8 md:grid-cols-3">{achievements.map(a=><article key={a.by} className="border-t border-white/30 pt-5"><h3 className="text-xl font-bold">{a.title}</h3><p className="text-slate-300">{a.by}</p><p className="mt-3">{a.text}</p>
      {a.photos.length?a.photos.map(s=><img key={s} src={s} alt={a.title} className="mt-3 rounded-lg"/>):<p className="mt-3 text-sm text-slate-400">Photos and certificate to be added</p>}</article>)}</div>
    <a href={`${base}/media/certificate.pdf`} className="mt-14 block max-w-sm"><img src={`${base}/media/certificate.png`} alt="Certificate of participation, The Sim Racers Team" loading="lazy" className="rounded-lg"/><p className="mt-3 text-sm text-slate-300">Participation certificate: Arduino Physical AI Challenge India 2026, The Sim Racers Team</p></a>
  </div></section>

  <Section id="skills" title="Skills and technical interests"><div className="mt-8 grid gap-8 md:grid-cols-3">{Object.entries(skills).map(([k,v])=><div key={k}><h3 className="font-bold text-navy">{k}</h3><ul className="mt-3 space-y-2 text-muted">{v.map(s=><li key={s}>{s}</li>)}</ul></div>)}</div></Section>

  <Section id="experience" title="Experience and initiatives" tint><h3 className="mt-6 text-xl font-bold">Weekly digital-skills volunteering</h3><p className="mt-2 max-w-2xl">Every week I volunteer to help others get more comfortable with technology and digital tools.</p><p className="todo mt-4">Organisation and dates to be added</p></Section>

  <Section id="interests" title="Sports and interests"><p className="mt-5 max-w-2xl text-muted">Basketball is my main competitive sport, including national-level participation through ISSO.</p>
    <ul className="mt-8 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3">{interests.map(i=><li key={i} className="bg-white p-6 text-lg font-medium text-navy">{i}</li>)}</ul></Section>

  <section className="bg-mist"><div className="wrap py-24 text-center"><h2 className="text-4xl font-bold text-navy md:text-6xl">Stay curious. Keep building.</h2><p className="mx-auto mt-5 max-w-xl text-muted">I believe the best way to understand something is to work on it. Exploring ideas, experimenting with technology and learning through practical experience are what keep me interested.</p></div></section>

  <Section id="contact" title="Get in touch"><Contact/><div className="mt-6"><Socials/></div></Section>
 </>;
}
