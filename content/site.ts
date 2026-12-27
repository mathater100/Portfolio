// Edit this file to change text, links and media. Empty strings show as "to be added".
export const me = { name: "Parikshit Kumawat", email: "parikshitkumawat2010@gmail.com", github: "https://github.com/mathater100", linkedin: "", photo: "/media/me.jpg" };

export type Project = { slug:string; name:string; category:string; summary:string; video?:string; images:string[];
  features:string[]; planned?:string[]; tech:string[]; role?:string; progress?:string; repo:string; demo:string };

export const projects: Project[] = [
 {slug:"neon-maze",name:"Neon Maze",category:"Game development",
  summary:"A timed maze game, titled Neon Escape on screen, that won first place at Hack Club Haven Jaipur, held at JECRC University. Collect three energy cubes, dodge the bouncing orbs and escape in 90 seconds.",
  video:"neon",images:["neon-1","neon-2","neon-3"],
  features:["Move with WASD or the arrow keys","Collecting all three cubes unlocks the exit","Hitting a bouncing orb costs 5 seconds","Global top 10 leaderboard"],
  tech:[],role:"",repo:"",demo:""},
 {slug:"aura-ai",name:"AURA AI",category:"Artificial intelligence, smart shopping",
  summary:"A working shopping assistant that uses AI and web scraping to help people compare products and decide what to buy. Platforms explored include Amazon, Myntra, Best Buy, Walmart and Meesho.",
  video:"aura",images:["aura-1","aura-2","aura-3"],
  features:["Product search","Scored product cards with advantages and drawbacks","Side-by-side comparison","Purchase recommendation and price trend view"],
  planned:["Reliable price-change tracking","Deeper review analysis","Warranty comparisons"],
  tech:["AI","Web scraping","Google AI Studio"],repo:"",demo:""},
 {slug:"dakshu",name:"DAKSHU",category:"Local AI voice assistant for macOS",
  summary:"An ongoing project to build a voice-controlled assistant that runs locally, understands commands and performs desktop tasks.",
  video:"dakshu",images:["dakshu-1","dakshu-2"],
  features:["Holographic orb interface","Listening, thinking and speaking states","Menu controls to interrupt, pause listening and choose a voice"],
  planned:["Wider desktop automation","Faster responses","Smoother voice interaction"],
  tech:["Local language models","Voice recognition","Wake-word detection","Text-to-speech","macOS development"],
  progress:"In development. The architecture, as planned: wake word, speech to text, local model, desktop action, spoken reply.",repo:"",demo:""},
 {slug:"mun-os",name:"MUN OS",category:"Committee management system",
  summary:"A tool for chairing Indian parliamentary debates and UN-style committees. Chairs create or join a lobby, manage members, time speakers, award points and follow performance.",
  video:"mun",images:["mun-1","mun-2","mun-3"],
  features:["Create or join a committee lobby with a code","Import members from CSV or Excel, and export CSV","Attendance and roll call","Speaking timer with preset durations","Configurable marks and scoring categories","Performance graphs"],
  tech:[],repo:"",demo:""},
];

export const achievements = [
 {title:"National-level basketball player",by:"ISSO (International Schools Sports Organisation)",text:"Competing at national level is an important part of my sporting journey.",photos:[] as string[]},
 {title:"First place, district level",by:"Texas soccer",text:"District champion.",photos:[] as string[]},
 {title:"Shortlisted for interview",by:"IIM Ranchi Young Changemakers Program",text:"Reached the interview stage of YCP.",photos:[] as string[]},
];

export const skills = {
 "Artificial intelligence (exploring and learning)":["Machine learning","Local LLMs","Computer vision","Natural language processing"],
 "Software development":["Python","Swift","Web development","Backend programming","Application development"],
 "Tools":["GitHub","Visual Studio Code","Ollama","AI development tools"],
};
export const drives = ["Learning through building","Understanding the systems behind technology","Solving practical problems","Exploring new ideas","Improving through consistency and experimentation"];
export const interests = ["Basketball","Soccer","Chess","Gym and fitness","Entrepreneurship","Technology and innovation"];
