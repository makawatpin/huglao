export type Visit = {
  reviewer: string;
  visited: string;
  experience: string;
  pricePaid: string;
  disclosure: string;
  scores: {label:string; stars:number; reason:string}[];
};
// Only publish firsthand visits approved by the reviewer. Keys are article slugs.
export const visits: Record<string, Visit> = {};

export function publishedVisit(slug:string){
  const v=visits[slug];
  if (!v || ![v.reviewer,v.experience,v.pricePaid,v.disclosure].every(x=>x.trim()) ||
      !/^\d{4}-\d\d-\d\d$/.test(v.visited) || !Number.isFinite(Date.parse(v.visited)) ||
      new Date(v.visited).toISOString().slice(0,10)!==v.visited || Date.parse(v.visited)>Date.now() ||
      !v.scores.length || !v.scores.every(s=>s.label.trim() && s.reason.trim() &&
        s.stars>=1 && s.stars<=5 && Number.isInteger(s.stars*2))) return null;
  return v;
}
