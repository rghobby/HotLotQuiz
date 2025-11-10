'use client'
import React from 'react';

export type QuizState = {
  persona?: 'investor'|'family'|'downsizer'|'firsthome',
  commute?: 'fast'|'flexible'|'n/a',
  quiet?: 'must'|'nice'|'dontcare',
  growth?: 'high'|'steady',
  maintenance?: 'low'|'ok',
  beds?: 2|3|4|5,
};

export default function OnboardingQuiz({ onFinish }:{ onFinish:(seed:QuizState)=>void }) {
  const [i,setI] = React.useState(0);
  const [ans,setAns] = React.useState<QuizState>({});
  const steps = [
    <Q key="p" title="Who are you buying for?" opts={[
      ['📈 Investor','investor'],['👨‍👩‍👧 Family','family'],['🌿 Downsizer','downsizer'],['🔑 First-home','firsthome']
    ]} onPick={(v)=>{setAns(a=>({...a,persona:v as any})); setI(i+1)}}/>,
    <Q key="c" title="Commute priority?" opts={[
      ['⚡ Fast','fast'],['🙂 Flexible','flexible'],['🚫 Not important','n/a']
    ]} onPick={(v)=>{setAns(a=>({...a,commute:v as any})); setI(i+1)}}/>,
    <Q key="q" title="How important is a quiet street?" opts={[
      ['🔇 Must have','must'],['🙂 Nice to have','nice'],['🤷‍♂️ Don’t mind','dontcare']
    ]} onPick={(v)=>{setAns(a=>({...a,quiet:v as any})); setI(i+1)}}/>,
    <Q key="g" title="Capital growth outlook?" opts={[
      ['🚀 Push for high growth','high'],['📈 Steady & sensible','steady']
    ]} onPick={(v)=>{setAns(a=>({...a,growth:v as any})); setI(i+1)}}/>,
    <Q key="m" title="Maintenance level?" opts={[
      ['🧺 Low maintenance','low'],['🔧 I can handle some','ok']
    ]} onPick={(v)=>{setAns(a=>({...a,maintenance:v as any})); setI(i+1)}}/>,
    <Q key="b" title="Minimum bedrooms?" opts={[
      ['🛏️2','2'],['🛏️3','3'],['🛏️4','4'],['🛏️5+','5']
    ]} onPick={(v)=>{const out={...ans,beds:Number(v) as any}; setAns(out); onFinish(out);}}/>,
  ];
  return (
    <div className="card p-5">
      <div className="text-sm text-slate-600 mb-2">Step {i+1} of {steps.length}</div>
      {steps[i]}
      <Dots total={steps.length} idx={i}/>
    </div>
  );
}

function Q({ title, opts, onPick }:{ title:string, opts:[string,string][], onPick:(v:string)=>void }) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {opts.map(([label,val])=>(
          <button key={val} className="btn btn-outline" onClick={()=>onPick(val)}>{label}</button>
        ))}
      </div>
    </div>
  );
}
function Dots({ total, idx }:{ total:number, idx:number }) {
  return (
    <div className="mt-4 flex gap-1">
      {Array.from({length:total}).map((_,k)=>(
        <div key={k} className={`h-1 flex-1 rounded-full ${k<=idx?'bg-slate-900':'bg-slate-200'}`}/>
      ))}
    </div>
  );
}
