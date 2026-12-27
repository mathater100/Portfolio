import { base } from "../content/base";
import { Github, Linkedin, Mail } from "lucide-react";
import Reveal from "./reveal";
import { me } from "../content/site";

export const Out = ({href,label,icon:I}:{href:string;label:string;icon?:typeof Mail}) => href
  ? <a className="btn-line" href={href} target="_blank" rel="noreferrer">{I&&<I size={16}/>}{label}</a>
  : null;

export const Socials = () => <div className="flex flex-wrap gap-3">
  <Out href={me.github} label="GitHub" icon={Github}/><Out href={me.linkedin} label="LinkedIn" icon={Linkedin}/>
  <Out href={me.email&&`mailto:${me.email}`} label="Email" icon={Mail}/></div>;

export const Section = ({id,title,tint,children}:{id:string;title:string;tint?:boolean;children:React.ReactNode}) =>
  <section id={id} className={tint?"bg-mist":""}><div className="wrap py-20 md:py-28"><Reveal><h2 className="h2">{title}</h2>{children}</Reveal></div></section>;

export const Shot = ({src,alt}:{src:string;alt:string}) =>
  <img src={`${base}/media/${src}.jpg`} alt={alt} loading="lazy" className="aspect-[16/10] w-full rounded-2xl border border-line bg-deep object-contain"/>;
