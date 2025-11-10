'use client'
import React from 'react';

export type Weights = { fin:number; life:number; attr:number; growth:number; quiet:number };

const PRESETS: Record<string, Weights> = {
  Investor: { fin:0.38, life:0.12, attr:0.12, growth:0.28, quiet:0.10 },
  Family:   { fin:0.22, life:0.30, attr:0.22, growth:0.14, quiet:0.12 },
  Downsizer:{ fin:0.24, life:0.26, attr:0.22, growth:0.14, quiet:0.14 },
  FirstHome:{ fin:0.34, life:0.22, attr:0.18, growth:0.16, quiet:0.10 },
};

export default function WeightsDesigner({
  value, onChange, previewTop3
}:{ value:Weights, onChange:(w:Weights)=>void, previewTop3?:React.ReactNode }) {

  const [w,setW] = React.useState<Weights>(value);
  React.useEffect(()=>onChange(norm(w)),[w]);

  return (
    <div className="card p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Scoring focus</h3>
        <div className="flex gap-2 flex-wrap">
          {Object.keys(PRESETS).map(p=>(
            <button key={p} className="btn btn-outline" onClick={()=>setW(PRESETS[p as keyof typeof PRESETS])}>{p}</button>
          ))}
        </div>
      </div>

      <Dial
        label="Optimise for"
        options={[
          ['💰 Value',     { fin:+0.06, life:-0.02, attr:-0.02, growth:+0.02, quiet:-0.02 }],
          ['🏖 Lifestyle', { fin:-0.04, life:+0.07, attr:+0.03, growth:-0.02, quiet:-0.04 }],
          ['📈 Long-term', { fin:-0.02, life:-0.01, attr:0,    growth:+0.08, quiet:-0.05 }],
        ]}
        onChoose={(delta)=>setW(norm(add(w, delta)))}
      />

      <Pair label="Budget vs Commute" a="fin" b="life" w={w} set={setW}/>
      <Pair label="Space vs Quiet"    a="attr" b="quiet" w={w} set={setW}/>
      <Pair label="Growth vs Yield"   a="growth" b="fin" w={w} set={setW}/>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {(['fin','life','attr','growth','quiet'] as const).map(k=>(
          <Num key={k} label={LABEL[k]} val={w[k]} onInput={(v)=>setW(norm({...w,[k]:v}))}/>
        ))}
      </div>

      {previewTop3 && <div className="pt-2">{previewTop3}</div>}
    </div>
  );
}

const LABEL = { fin:'💸 Financial', life:'🕒 Commute', attr:'📐 Space', growth:'📈 Growth', quiet:'🔇 Quiet' } as const;

function Num({ label, val, onInput }:{ label:string, val:number, onInput:(v:number)=>void }) {
  return (
    <div>
      <div className="text-xs text-slate-500 mb-1">{label} <b>{Math.round(val*100)}%</b></div>
      <input type="range" min={0} max={1} step={0.01} value={val} onChange={e=>onInput(Number(e.target.value))} className="w-full"/>
    </div>
  );
}

function Pair({ label, a, b, w, set }:{
  label:string, a:keyof Weights, b:keyof Weights,
  w:Weights, set:(w:Weights)=>void
}) {
  const [v,setV] = React.useState(0.5);
  React.useEffect(()=>{
    const total = w[a]+w[b];
    const aa = total * (1-v);
    const bb = total * v;
    set({ ...w, [a]:aa, [b]:bb });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[v]);
  return (
    <div>
      <div className="text-sm mb-1">{label}</div>
      <div className="flex items-center gap-2 text-xs text-slate-600">
        <span>{LABEL[a]}</span>
        <input type="range" min={0} max={1} step={0.01} value={v} onChange={e=>setV(Number(e.target.value))} className="flex-1"/>
        <span>{LABEL[b]}</span>
      </div>
    </div>
  );
}

function Dial({ label, options, onChoose }:{
  label:string, options:[string,Partial<Weights> ][], onChoose:(delta:Partial<Weights>)=>void
}) {
  return (
    <div>
      <div className="text-sm mb-2">{label}</div>
      <div className="grid grid-cols-3 gap-2">
        {options.map(([name,delta])=>(
          <button key={name} className="btn btn-outline" onClick={()=>onChoose(delta)}>{name}</button>
        ))}
      </div>
    </div>
  );
}

function norm(w:Weights):Weights {
  const sum = w.fin + w.life + w.attr + w.growth + w.quiet;
  if (sum === 0) return { fin:0.33, life:0.27, attr:0.22, growth:0.10, quiet:0.08 };
  return { fin: w.fin/sum, life: w.life/sum, attr: w.attr/sum, growth: w.growth/sum, quiet: w.quiet/sum };
}
function add(w:Weights, d:Partial<Weights>):Weights {
  return norm({
    fin: w.fin + (d.fin??0),
    life: w.life + (d.life??0),
    attr: w.attr + (d.attr??0),
    growth: w.growth + (d.growth??0),
    quiet: w.quiet + (d.quiet??0),
  });
}
