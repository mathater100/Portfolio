"use client";
import { base } from "../content/base";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { me } from "../content/site";

const ids = ["home","about","projects","achievements","experience","interests","contact"];
export default function Nav(){
  const [open,setOpen]=useState(false), [active,setActive]=useState("home");
  const {scrollYProgress}=useScroll();
  useEffect(()=>{ const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:"-45% 0px -50%"});
    ids.forEach(i=>{const el=document.getElementById(i); if(el)o.observe(el)}); return()=>o.disconnect(); },[]);
  const links = ids.map(i=><a key={i} href={`${base}/#${i}`} onClick={()=>setOpen(false)} aria-current={active===i?"true":undefined}
    className={`navlink py-2 capitalize ${active===i?"text-navy font-semibold":"text-muted hover:text-navy"}`}>{i}</a>);
  return <MotionConfig reducedMotion="user"><header className="sticky top-0 z-20 border-b border-line bg-white">
    <nav className="wrap flex h-16 items-center justify-between">
      <a href={`${base}/#home`} className="font-bold text-navy">{me.name}</a>
      <div className="hidden gap-6 text-sm lg:flex">{links}</div>
      <div className="flex items-center gap-2"><a href={`${base}/#contact`} className="btn !py-2 text-sm">Let’s Connect</a>
        <button className="p-2 lg:hidden" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Menu">{open?<X/>:<Menu/>}</button></div>
    </nav>
    <motion.div aria-hidden style={{scaleX:scrollYProgress}} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"/>
    <AnimatePresence>{open&&<motion.div initial={{height:0}} animate={{height:"auto"}} exit={{height:0}} className="overflow-hidden lg:hidden"><div className="wrap flex flex-col pb-4">{links}</div></motion.div>}</AnimatePresence>
  </header></MotionConfig>;
}
