import {City} from './Depth'
import React, { useEffect, useState } from 'react';
import { profile } from '../data/config';

function grid(end, counts) {
  return Array.from({length:182}, (_,i)=>{
    const date = new Date(Date.parse(end)-(181-i)*86400000).toISOString().slice(0,10);
    return {date,contributionCount:counts[date]||0};
  });
}

// Public activity observed on 13 Dec 2026. Never count missing days as verified inactivity.
const snapshot = {
  total:8, stars:3, languages:'Python · JavaScript · HTML',
  days:grid('2026-12-13',{'2026-11-12':5,'2026-11-13':5,'2026-11-16':3,'2026-12-03':1}),
  recent:[
    ['ClashMinner-Discord','2026-12-03','Added new features','b1de5de1a5930faa023d2c984df25089b3bbb1fa'],
    ['Priyansh-Portfolio','2026-11-23','V2','7de451eaceeb3d6e856da4e1ee755466e0eb2b4d'],
    ['AI-Resume-Builder','2026-10-21','Resume Builder','66495e5bdfd9d66625239903f749803966a8a678']
  ].map(([name,pushed_at,title,sha])=>({name,pushed_at,title,html_url:profile.github+'/'+name+'/commit/'+sha}))
};

export default function Activity() {
  const [data,set]=useState(snapshot);
  const [attempt,retry]=useState(0);
  const [status,say]=useState('Checking GitHub…');
  useEffect(()=>{
    let active=true;
    const controller=new AbortController();
    async function get(url){
      const limit=new AbortController();
      const cancel=()=>limit.abort();
      const timer=setTimeout(cancel,5500);
      controller.signal.addEventListener('abort',cancel);
      try {
        const r=await fetch(url,{signal:limit.signal});
        if(!r.ok) throw Error(String(r.status));
        return await r.json();
      }finally{clearTimeout(timer);controller.signal.removeEventListener('abort',cancel)}
    }
    const base='https://api.github.com/users/Sudotron/';
    say('Checking GitHub…');
    get(base+'repos?per_page=100&sort=pushed').then(repos=>{
      if(!active)return;
      if(!Array.isArray(repos)||!repos.length)throw Error();
      const langs={};
      for(const r of repos)if(r.language)langs[r.language]=(langs[r.language]||0)+1;
      const recent=repos.filter(r=>!r.fork&&r.size).slice(0,3).map(r=>{
        const saved=snapshot.recent.find(x=>x.name===r.name&&x.pushed_at===r.pushed_at.slice(0,10));
        return saved||r;
      });
      set(d=>({...d,total:repos.length,stars:repos.reduce((n,r)=>n+r.stargazers_count,0),
        languages:Object.keys(langs).sort((a,b)=>langs[b]-langs[a]).slice(0,3).join(' · '),recent}));
      say('Repositories updated just now');
      recent.forEach(r=>{
        get('https://api.github.com/repos/Sudotron/'+encodeURIComponent(r.name)+'/commits?per_page=1')
        .then(([commit])=>{
          if(!active||!commit?.commit?.message)return;
          set(d=>({...d,recent:d.recent.map(x=>x.name===r.name?{...x,title:commit.commit.message.split('\n')[0],html_url:commit.html_url}:x)}));
        }).catch(()=>{});
      });
    }).catch(err=>{if(active)say(err.message==='403'||err.message==='429'?'GitHub limited requests · showing saved repositories':'Refresh unavailable · showing saved repositories')});
    get(base+'events/public?per_page=100').then(events=>{
      if(!active||!Array.isArray(events)||!events.length)return;
      const counts={};
      for(const event of events){const date=event.created_at.slice(0,10);counts[date]=(counts[date]||0)+1}
      const days=grid(new Date().toISOString().slice(0,10),counts);
      if(days.some(d=>d.contributionCount))set(d=>d.calendar?d:{...d,days,events:true});
    }).catch(()=>{});
    if(window.location.protocol!=='file:'&&!window.assets){
      get(process.env.PUBLIC_URL+'/activity.json').then(result=>{
        if(active&&Array.isArray(result?.days)&&result.days.length)set(d=>({...d,calendar:true,days:result.days.slice(-182)}));
      }).catch(()=>{});
    }
    return ()=>{active=false;controller.abort()};
  },[attempt]);
  return (
    <section className="activity wrap">
      <div className="cap">
        <h2>
          GitHub <em>activity.</em>
        </h2>
        <a href={profile.github}>@Sudotron ↗</a>
      </div>
      <p role="status">{data.recent===snapshot.recent?'Snapshot · 13 Dec 2026 · ':''}{status} <button disabled={status.startsWith('Checking')} onClick={()=>retry(n=>n+1)}>Refresh</button></p>
          <div className="numbers">
            <div>
              <b>{data.total}</b>
              {data.total === 100
                ? 'Recent repositories'
                : 'Public repositories'}
            </div>
            <div>
              <b>{data.stars}</b>
              Stars on these repos
            </div>
            <div>
              <b>
                {data.languages || '—'}
              </b>
              Top languages by repository
            </div>
          </div>
          
            <>
              <City days={data.days}/>
              <p>
                {data.calendar
                  ? 'Daily contributions through ' + data.days.at(-1).date
                  : 'Public events · '+(data.events?'latest available':'snapshot from 13 Dec 2026')+' · up to 100 events. Blank days may have no data.'}
              </p>
            </>
          {data.recent.map((r) => (
            <a
              className="commit"
              key={r.name}
              href={r.html_url}
            >
              <b>{r.name}</b>
              <span>{r.title || 'Open repository'} ↗</span>
              <time>{r.pushed_at.slice(0, 10)}</time>
            </a>
          ))}
    </section>
  );
}
