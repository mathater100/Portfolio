import { base } from "../../../content/base";
import { notFound } from "next/navigation";
import { projects } from "../../../content/site";
import { Out, Shot } from "../../../components/ui";
type P={params:Promise<{slug:string}>};
const find=async(p:P["params"])=>{const {slug}=await p; return projects.find(x=>x.slug===slug)};
export const generateStaticParams=()=>projects.map(p=>({slug:p.slug}));
export async function generateMetadata({params}:P){const p=await find(params); return {title:p?.name,description:p?.summary}}
const List=({title,items}:{title:string;items:string[]})=><div><h2 className="font-bold text-navy">{title}</h2><ul className="mt-2 space-y-2 text-muted">{(items.length?items:["To be added"]).map(i=><li key={i}>{i}</li>)}</ul></div>;
export default async function Page({params}:P){
  const p=await find(params); if(!p) notFound();
  return <article className="wrap py-12 md:py-20"><a href={`${base}/#projects`} className="text-sm underline">All projects</a>
    <h1 className="mt-6 text-4xl font-bold text-navy md:text-6xl">{p.name}</h1><p className="text-accent">{p.category}</p><p className="mt-4 max-w-2xl text-lg">{p.summary}</p>
    {p.video&&<video controls preload="none" playsInline poster={`${base}/media/${p.images[0]}.jpg`} src={`${base}/media/${p.video}.mp4`} className="mt-8 aspect-video w-full rounded-lg bg-deep"/>}
    <div className="mt-10 grid gap-8 md:grid-cols-3"><List title={p.planned?"Working in the demo":"Features"} items={p.features}/>{p.planned&&<List title="In progress or planned" items={p.planned}/>}<List title="Technologies" items={p.tech}/>
      {p.role!==undefined&&<List title="My role" items={p.role?[p.role]:[]}/>}<List title="Development progress" items={p.progress?[p.progress]:[]}/></div>
    <div className="mt-10 grid gap-4 md:grid-cols-2">{p.images.map((s,i)=><Shot key={s} src={s} alt={`${p.name} screenshot ${i+1}`}/>)}</div>
    <div className="mt-8 flex flex-wrap gap-3"><Out href={p.repo} label="GitHub"/><Out href={p.demo} label="Demo link"/></div></article>;
}
