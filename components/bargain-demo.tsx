"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_OFFERS, PRODUCT, reply, type Reply } from "@/lib/bargain";

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const LANGUAGES = {
  en: { label: "English", hello: () => `The price is ${rs(PRODUCT.price)}. What will you give?`, counter: (o: number, p: number) => `${rs(o)} is too low for me. I can do ${rs(p)}.`, deal: (p: number) => `Deal. ${rs(p)} is your price for 24 hours.`, final: (p: number) => `That was your last offer. ${rs(p)} is my final price, for 24 hours.` },
  hi: { label: "हिन्दी", hello: () => `कीमत ${rs(PRODUCT.price)} है। आप कितना देंगे?`, counter: (o: number, p: number) => `${rs(o)} बहुत कम है। मैं ${rs(p)} तक कर सकता हूँ।`, deal: (p: number) => `डील पक्की! ${rs(p)} अगले 24 घंटे तक आपकी कीमत है।`, final: (p: number) => `यह आपका आखिरी ऑफर था। ${rs(p)} मेरी आखिरी कीमत है, 24 घंटे के लिए।` },
  gu: { label: "ગુજરાતી", hello: () => `ભાવ ${rs(PRODUCT.price)} છે. તમે કેટલા આપશો?`, counter: (o: number, p: number) => `${rs(o)} બહુ ઓછા છે. હું ${rs(p)} સુધી કરી શકું.`, deal: (p: number) => `ડીલ પાક્કી! ${rs(p)} આગામી 24 કલાક માટે તમારો ભાવ છે.`, final: (p: number) => `આ તમારી છેલ્લી ઓફર હતી. ${rs(p)} મારો છેલ્લો ભાવ છે, 24 કલાક માટે.` },
  hing: { label: "Hinglish", hello: () => `Price ${rs(PRODUCT.price)} hai. Aap kitna doge?`, counter: (o: number, p: number) => `${rs(o)} bahut kam hai. Main ${rs(p)} tak kar sakta hu.`, deal: (p: number) => `Deal pakki! ${rs(p)} agle 24 ghante aapka price hai.`, final: (p: number) => `Yeh aapka last offer tha. ${rs(p)} mera final price hai, 24 ghante ke liye.` },
} as const;

type Lang = keyof typeof LANGUAGES;

// Opens with one offer already made, so the conversation is visible straight away.
const FIRST = 1100;
const opening = [{ offer: FIRST, reply: reply(FIRST, 1) }];

export function BargainDemo() {
  const log = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<Lang>("en");
  const [offer, setOffer] = useState(1150);
  const [turns, setTurns] = useState<{ offer: number; reply: Reply }[]>(opening);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [turns]);
  const words = LANGUAGES[lang];
  const last = turns.at(-1)?.reply;
  const done = last !== undefined && last.kind !== "counter";
  const say = (t: { offer: number; reply: Reply }) =>
    t.reply.kind === "counter" ? words.counter(t.offer, t.reply.price) : words[t.reply.kind](t.reply.price);

  return (
    <div className="demo">
      <div className="demo-side">
        <h3>Try to get a better price</h3>
        <p>A small version of the bargaining rules, with a sample product. The live shop uses Google Gemini for the conversation.</p>
        <fieldset className="chips">
          <legend>Language</legend>
          {(Object.keys(LANGUAGES) as Lang[]).map((k) => (
            <label key={k}><input type="radio" name="language" value={k} checked={lang === k} onChange={() => setLang(k)} /><span>{LANGUAGES[k].label}</span></label>
          ))}
        </fieldset>
        <label className="range" htmlFor="offer">Your offer: <b>{rs(offer)}</b></label>
        <input id="offer" type="range" min={800} max={PRODUCT.price} step={10} value={offer} disabled={done} onChange={(e) => setOffer(Number(e.target.value))} />
        <div className="demo-actions">
          {done
            ? <button type="button" className="button" onClick={() => { setTurns([]); setOffer(FIRST); }}>Start again</button>
            : <button type="button" className="button" onClick={() => setTurns([...turns, { offer, reply: reply(offer, turns.length + 1) }])}>Make this offer</button>}
          <span>{done ? `Agreed at ${rs(last.price)}` : `${MAX_OFFERS - turns.length} ${turns.length === MAX_OFFERS - 1 ? "offer" : "offers"} left`}</span>
        </div>
      </div>
      <div className="chat" ref={log} role="log" aria-label="Bargaining conversation" tabIndex={0}>
        <p className="chat-item"><b>{PRODUCT.name}</b><span>{done ? <><s>{rs(PRODUCT.price)}</s> {rs(last.price)}</> : rs(PRODUCT.price)}</span></p>
        <p className="them">{words.hello()}</p>
        {turns.map((t, i) => (
          <div key={i} className="turn"><p className="you">{rs(t.offer)}</p><p className={t.reply.kind === "counter" ? "them" : "them agreed"}>{say(t)}</p></div>
        ))}
      </div>
    </div>
  );
}
