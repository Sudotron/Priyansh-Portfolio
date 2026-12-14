import React,{useState} from 'react'
export function City({days}){
 const [info,set]=useState('')
 return <div className="city"><div className="cap">Activity skyline <span>{info||'Each block represents one day'}</span></div>
 <svg viewBox="0 0 855 260" aria-label="Daily GitHub activity" onPointerLeave={()=>set('')}>
 {days.map(({date,contributionCount:n},i)=>{
 const a=Math.floor(i/7),b=i%7,h=n?10+Math.min(90,Math.sqrt(n)*24):3
 const label=date+' · '+n+' recorded'
 return <g key={date} transform={'translate('+(171+25*a-22*b)+' '+(106+a*3+b*10)+')'} onPointerEnter={()=>set(label)} onClick={()=>set(label)} onFocus={()=>set(label)} tabIndex={n?0:undefined} aria-label={label} fill={n?'var(--accent)':'currentColor'}>
 <title>{label}</title><path opacity=".42" d={'M-22 -3l23 3v-'+h+'l-23 -3Z'}/><path opacity=".72" d={'M1 0l20 -9v-'+h+'l-20 9Z'}/>
 <path transform={'translate(0 '+(-h)+')'} d="M-22 -3l23 3 20 -9 -23 -3Z"/>
 </g>
 })}
 </svg></div>
}
