import { base } from "../content/base";
import "@fontsource-variable/schibsted-grotesk"; import "@fontsource-variable/source-serif-4"; import "./globals.css";
import Nav from "../components/nav"; import { Socials } from "../components/ui"; import { me } from "../content/site";
export const metadata={title:{default:`${me.name} | AI and software projects`,template:`%s | ${me.name}`},description:"Projects in AI, software and games, plus achievements in technology and sport."};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en"><body><Nav/><main>{children}</main>
    <footer className="border-t border-line"><div className="wrap grid gap-5 py-10 text-sm text-muted">
      <strong className="text-navy">{me.name}</strong>
      <div className="flex flex-wrap gap-4 capitalize">{["about","projects","achievements","experience","interests","contact"].map(i=><a key={i} href={`${base}/#${i}`}>{i}</a>)}</div>
      <Socials/><p>© {new Date().getFullYear()} {me.name}</p></div></footer></body></html>;
}
