import React, { useEffect, useRef, useState } from 'react';
import { profile, projects, skillGroups, education } from '../data/config';
const tracks = ['sunset-35', 'frost-age'];

export function Sound({ night }) {
  const engine = useRef(null);
  const [state, setState] = useState('off');
  const on = state === 'playing';

  useEffect(() => {
    if (!on) return;
    const players = engine.current;
    const selected = players[Number(night)];
    const previous = players[Number(!night)];
    let frame;
    let active = true;
    function play() {
      if (document.hidden) return;
      selected.play().then(() => {
        if (!active || document.hidden) return;
        let start;
        const from = selected.volume;
        const other = previous.volume;
        function fade(now) {
          if (start === undefined) start = now;
          const fraction = Math.min(1, Math.max(0, (now - start) / 750));
          selected.volume = from + (0.53 - from) * fraction;
          previous.volume = other * (1 - fraction);
          if (fraction < 1) frame = requestAnimationFrame(fade);
          else previous.pause();
        }
        frame = requestAnimationFrame(fade);
      }).catch(() => {
        if (active && !document.hidden) {
          players.forEach(player => player.pause());
          setState('error');
        }
      });
    }
    function visibility() {
      cancelAnimationFrame(frame);
      if (document.hidden) players.forEach(player => player.pause());
      else play();
    }
    play();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [night, on]);

  useEffect(() => () => {
    engine.current?.forEach(player => player.pause());
  }, []);

  function toggle() {
    if (on) {
      engine.current.forEach(player => { player.pause(); player.volume = 0; });
      setState('off');
      return;
    }
    if (!engine.current) {
      engine.current = tracks.map(name => {
        const player = new Audio();
        player.preload = 'none';
        player.loop = true;
        player.volume = 0;
        player.src = `${process.env.PUBLIC_URL}/media/${name}.mp3`;
        return player;
      });
    }
    setState('playing');
  }

  const label = night ? 'Night · Frost Age Scenery Music' : 'Sunset · piano and birds';
  return (
    <button className="sound" onClick={toggle} aria-pressed={on}
      aria-label="Ambient sound"
      title={state === 'error' ? 'Audio unavailable. Click to retry.' :
        (on ? 'Mute · ' : 'Play · ') + label}>
      {[6, 13, 19, 10, 15].map((n, i) => (
        <i key={i} style={{ height: n, animationDelay: -i * 0.15 + 's' }} />
      ))}
    </button>
  );
}
export function Shell({ menu, theme, secret }) {
  const [logs, log] = useState([]),
    [input, type] = useState(''),
    box = useRef();
  const links = {
    home: '#home',
    projects: '#projects',
    about: '#about',
    contact: '#contact',
    github: profile.github,
    resume: profile.cv,
  };
  const answers = {
    help: 'whoami · ls projects · skills · education · resume · contact · github · theme night / sunset / auto · clear',
    whoami: 'Priyansh Saini · Python & backend developer · Meerut, India',
    skills: skillGroups.flatMap((g) => g.items).join(' · '),
    education: education[0].title + ' · ' + education[0].org,
    contact: profile.email,
    'ls projects': projects.map((p) => p.title).join('\n'),
  };
  useEffect(() => {
    box.current.scrollTop = box.current.scrollHeight;
  }, [logs]);
  function run(e) {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    type('');
    if (!cmd) return;
    if (cmd === 'clear') {
      log([]);
      return;
    }
    let msg = Object.hasOwn(answers, cmd)
      ? answers[cmd]
      : 'Unknown command. Try help.';
    if (Object.hasOwn(links, cmd) && cmd !== 'contact') {
      menu.current.querySelector('[data-command="' + cmd + '"]').click();
      return;
    }
    if (/^theme (auto|night|sunset)$/.test(cmd)) {
      theme(cmd.split(' ')[1]);
      msg = 'Theme updated.';
    }
    if (cmd === 'matrix') {
      secret('matrix');
      menu.current.close();
      msg = 'Matrix unlocked.';
    }
    log((l) => [...l.slice(-24), '> ' + cmd + '\n' + msg]);
  }
  return (
    <dialog
      ref={menu}
      className="shell"
      aria-label="Developer terminal"
      onClick={(e) => {
        if (e.target === menu.current) menu.current.close();
      }}
    >
      <div>
        <button onClick={() => menu.current.close()} aria-label="Close">
          ×
        </button>
        <strong>priyansh@portfolio ~</strong>
        <div ref={box} role="log">
          Type help for commands. Try whoami or ls projects.
          {logs.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
        <form onSubmit={run}>
          ${' '}
          <input
            aria-label="Terminal command"
            autoComplete="off"
            value={input}
            onChange={(e) => type(e.target.value)}
            placeholder="Enter a command"
          />
          <button>↵</button>
        </form>
        <nav>
          {Object.entries(links).map(([name, url]) => (
            <a
              key={name}
              data-command={name}
              href={url}
              download={
                name === 'resume' ? 'Priyansh_Saini_Resume.pdf' : undefined
              }
              target={name === 'github' ? '_blank' : undefined}
              rel="noreferrer"
              onClick={() => menu.current.close()}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </dialog>
  );
}
export function Cursor() {
  const ref = useRef();
  useEffect(() => {
    const ring = ref.current;
    function move(e) {
      if (e.pointerType !== 'mouse') return;
      const a = e.target.closest('a,button,summary,.stars,.lab,.mini');
      const label = a?.matches('.stars')
        ? 'Drag'
        : a?.closest('.lab,.mini') || a?.href?.includes('github.com')
          ? ''
          : a?.closest('#projects') ? 'Explore' : '';
      ring.textContent = label;
      ring.style.opacity = 1;
      ring.style.transform =
        'translate3d(' +
        e.clientX +
        'px,' +
        e.clientY +
        'px,0) translate(-50%,-50%)';
    }
    const hide = () => (ring.style.opacity = 0);
    document.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
    };
  }, []);
  return <span ref={ref} className="trail" aria-hidden="true" />;
}
const milestones = [
  [
    'First programs',
    'I started with programming fundamentals and small scripts.',
  ],
  [
    'Telegram',
    'Clash OTTO turned clan records into reports players could read in chat.',
  ],
  ['Discord', 'I moved the bot to slash commands and linked player accounts.'],
  [
    'Deployment',
    'Running OTTO on a VPS brought retries, persistence and uptime into focus.',
  ],
  ['Now', 'I’m studying algorithms, databases and machine learning.'],
  [
    'Next',
    'My goal is to build reliable software around large language models.',
  ],
];
export function Journey() {
  const list=useRef(null);
  useEffect(()=>{
    const el=list.current, steps=Array.from(el.children);
    let frame=0;
    function paint(){
      frame=0;
      const rect=el.getBoundingClientRect();
      const centers=steps.map(item=>item.getBoundingClientRect().top+14-rect.top);
      const bottom=centers[centers.length-1];
      const cursor=window.innerHeight*.54-rect.top;
      const head=Math.max(14, Math.min(bottom,cursor));
      el.style.setProperty('--length',(bottom-14)+'px');
      el.style.setProperty('--progress',(head-14)+'px');
      el.classList.toggle('tracking',cursor>=14 && cursor<bottom);
      steps.forEach((item,i)=>{
        item.classList.toggle('passed',cursor>=centers[i]);
        item.classList.toggle('current',cursor>=centers[i] && cursor<(centers[i+1]??bottom+100));
      });
    }
    function update(){if(!frame)frame=requestAnimationFrame(paint)}
    const observer=new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    paint();
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
  },[]);
  return (
    <section className="journey wrap">
      <div>
        <p className="eyebrow">My journey</p>
        <h2>
          From scripts
          <br />
          to <em>systems.</em>
        </h2>
      </div>
      <ol ref={list}>
        {milestones.map(([t, d]) => (
          <li key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
