"use client";
import { useState } from "react";
import { me } from "../content/site";
const url = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
export default function Contact(){
  const [msg,setMsg]=useState(""), [busy,setBusy]=useState(false);
  async function send(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); const form=e.currentTarget, data=new FormData(form);
    if([...data.values()].some(v=>!String(v).trim())) return setMsg("Fill in every field before sending.");
    if(!url) { location.href=`mailto:${me.email}?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`)}`; return setMsg("Your email app should open with the message ready. Press send there."); }
    setBusy(true);
    try{ const r=await fetch(url,{method:"POST",body:data,headers:{Accept:"application/json"}}); if(!r.ok) throw 0; form.reset(); setMsg("Message sent."); }
    catch{ setMsg("Not sent. Check your connection and try again."); }
    setBusy(false);
  }
  return <form onSubmit={send} className="mt-8 grid max-w-xl gap-4">
    {["name","email","subject","message"].map(f=><label key={f} className="grid gap-1 text-sm font-medium capitalize">{f}
      {f==="message"?<textarea name={f} rows={5} required className="field"/>:<input name={f} type={f==="email"?"email":"text"} required className="field"/>}</label>)}
    <button className="btn justify-self-start" disabled={busy}>{busy?"Sending…":url?"Send message":"Write in email app"}</button>
    <p role="status" className="text-sm text-accent">{msg}</p>
  </form>;
}
