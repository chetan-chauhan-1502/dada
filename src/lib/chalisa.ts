import data from "@/data/chalisa.json";

export type Verse = { t: string; l: string[]; m: string };
export type ScriptDef = { id: string; n: string; lang: string };

export const verses: Verse[] = data.verses;
export const SCRIPTS: ScriptDef[] = data.scripts;
const ROMAN: string[][] = data.roman;
const HINDI: string[] = data.hindi;

const OFF: Record<string, number> = {guj:0x180,beng:0x80,guru:0x100,odia:0x200,telu:0x300,knda:0x380,mlym:0x400};
const TC: Record<string, string> = {क:"க",ख:"க²",ग:"க³",घ:"க⁴",च:"ச",छ:"ச²",ज:"ஜ",झ:"ஜ²",ञ:"ஞ",ट:"ட",ठ:"ட²",ड:"ட³",ढ:"ட⁴",ण:"ண",त:"த",थ:"த²",द:"த³",ध:"த⁴",न:"ந",प:"ப",फ:"ப²",ब:"ப³",भ:"ப⁴",म:"ம",य:"ய",र:"ர",ल:"ல",व:"வ",श:"ஶ",ष:"ஷ",स:"ஸ",ह:"ஹ"};
const TV: Record<string, string> = {अ:"அ",आ:"ஆ",इ:"இ",ई:"ஈ",उ:"உ",ऊ:"ஊ",ए:"ஏ",ऐ:"ஐ",ओ:"ஓ",औ:"ஔ"};
const TM: Record<string, string> = {"\u0943":"\u0BBF\u0BB0\u0BC1","ा":"ா","ि":"ி","ी":"ீ","ु":"ு","ू":"ூ","े":"ே","ै":"ை","ो":"ோ","ौ":"ௌ"};
function tamil(s: string): string{const c=[...s];let o="";for(let k=0;k<c.length;k++){const ch=c[k],t=TC[ch];
 if(t){const n=c[k+1];o+=t[0];if(n&&TM[n]){o+=TM[n];k++}else if(n==="्"){o+="்";k++}o+=t.slice(1)}
 else o+=TV[ch]||TM[ch]||(ch==="ं"||ch==="ँ"?"ம்":ch==="ः"?"ஃ":ch==="्"?"்":ch)}return o}
export function conv(s: string, t: string): string {
  if (t === "deva") return s;
  if (t === "telu" || t === "mlym" || t === "tmil") s = s.replace(/\u093C/g, ""); // no nukta in these scripts
  if (t === "guru") s = s.replace(/\u0943/g, "\u094D\u0930\u093F"); // Gurmukhi has no vowel sign ri
  if (t === "tmil") return tamil(s);
  return [...s]
    .map((ch) => {
      const c = ch.codePointAt(0)!;
      if (c < 0x901 || c > 0x94d) return ch;
      if (t === "beng" && c === 0x935) return "\u09AC";
      if (t === "guru" && c === 0x937) return "\u0A36";
      return String.fromCodePoint(c + OFF[t]);
    })
    .join("");
}

export function verseLines(i: number, script: string): string[] {
  return script === "roman" ? ROMAN[i] : verses[i].l.map((x) => conv(x, script));
}
export const hasHindi = (i: number) => !!HINDI[i];
export function meaningOf(i: number, lang: "en" | "hi"): string {
  return lang === "hi" && HINDI[i] ? HINDI[i] : verses[i].m;
}
