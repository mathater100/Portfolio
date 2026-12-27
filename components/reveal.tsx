"use client";
import { MotionConfig, motion } from "motion/react";
export default function Reveal({children,delay=0,className}:{children:React.ReactNode;delay?:number;className?:string}){
  return <MotionConfig reducedMotion="user"><motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"0px 0px -60px"}} transition={{duration:.7,delay,ease:[.22,1,.36,1]}}>{children}</motion.div></MotionConfig>;
}
