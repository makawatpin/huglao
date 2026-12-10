import {channels,lineProfile} from "@/data/channels";
export default function Channels(){
 return <div className="hlChannels">
 <a href={lineProfile} className="inline-flex items-center rounded-xl border px-4 min-h-11"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path fill="#008746" d="M12 2C6 2 1 6 1 11s4 8 10 9l-1 3c7-3 13-7 13-12s-5-9-11-9Z"/><text x="4" y="14" fill="white" fontSize="7" fontWeight="bold">LINE</text></svg> @Huglao</a>
 {channels.map(c=><a key={c.name} href={c.url} className="inline-flex items-center gap-2 rounded-xl border px-4 min-h-11"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd"><path d={c.path}/></svg>{c.name} ↗</a>)}
 </div>
}

