import React, { useState, useEffect, useRef } from 'react';
import { projects } from '../data/config';
const samples = [
  [
    '/player',
    'JACK SPARROW',
    'Town Hall 18 · Titan League',
    'Trophies',
    '5,340',
    'Donated',
    '175',
    [31, 48, 39, 60, 57, 76, 85],
    'Trophies gained per day',
    '175 troops donated · 119 received · 42 attacks won',
  ],
  [
    '/clan',
    'Midnight Lotus',
    'Level 24 · International',
    'Members',
    '47 / 50',
    'War wins',
    '362',
    [42, 55, 68, 32, 47, 79, 91],
    'Attacks won per day',
    'War frequency • Always · 3 open spots · 8 consecutive wins',
  ],
  [
    '/profile',
    'Priyansh',
    'Linked account · JACK SPARROW',
    'Accounts',
    '2',
    'Stars',
    '34',
    [3, 6, 4, 5, 4, 6, 6],
    'War stars per day',
    'Main account • JACK SPARROW · Second account • Luna',
  ],
  [
    '/cwlaudit',
    'Champions III',
    'Midnight Lotus · League summary',
    'Rank',
    '2 / 8',
    'Stars',
    '274',
    [37, 40, 41, 38, 39, 36, 43],
    'Stars per round',
    '7 rounds · 5 wins · 2 losses · 92% average destruction',
  ],
  ['/help', 'Command directory', 'Select a command below'],
];
const stages = ['Discord', 'Python', 'Game API', 'SQLite', 'Process', 'Reply'];
function Flow({ run, busy }) {
  return (
    <div className="flow">
      <div className="cap">
        Request path <span>{busy ? 'Processing…' : 'Illustrative flow'}</span>
      </div>
      <svg
        viewBox="0 0 560 128"
        role="img"
        aria-label="Illustrative request from Discord through Python, game API and SQLite, then processing and reply"
      >
        {[
          'M54 64H154',
          'M154 64C210 64 211 26 278 26',
          'M154 64C210 64 211 102 278 102',
          'M278 26C344 26 344 64 398 64',
          'M278 102C344 102 344 64 398 64',
          'M398 64H508',
        ].map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke="#74536e" strokeWidth="2" />
            {busy && (
              <path
                key={run}
                d={d}
                className="packet"
                pathLength="100"
                style={{
                  animationDelay: [0, 0.32, 0.32, 0.71, 0.71, 1.06][i] + 's',
                }}
              />
            )}
          </g>
        ))}
        {[
          [54, 64],
          [154, 64],
          [278, 26],
          [278, 102],
          [398, 64],
          [508, 64],
        ].map(([x, y], i) => (
          <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
            <rect
              x="-42"
              y="-18"
              width="84"
              height="36"
              rx="12"
              fill="#251e32"
              stroke="#61455a"
            />
            <text textAnchor="middle" y="5" fontSize="15" fill="#ffdfeb">
              {stages[i]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
function Radar() {
  const axes = ['Attack', 'Defense', 'Stars', 'Win rate', 'Activity'];
  const values = [92, 68, 87, 71, 96];
  const pt = (i, r) => [
    160 + r * Math.sin(i * Math.PI * 0.4),
    111 - r * Math.cos(i * Math.PI * 0.4),
  ];
  return (
    <svg
      className="radar"
      viewBox="0 0 320 216"
      role="img"
      aria-label="Sample league ratings out of 100"
    >
      <g stroke="#ad86a788" fill="none">
        {[18, 36, 54, 72].map((r) => (
          <polygon
            key={r}
            points={axes.map((_, i) => pt(i, r).join(',')).join(' ')}
          />
        ))}
        {axes.map((_, i) => (
          <line key={i} x1="160" y1="111" x2={pt(i, 72)[0]} y2={pt(i, 72)[1]} />
        ))}
        <polygon
          fill="#ffabc840"
          stroke="#ffb9cd"
          strokeWidth="2"
          points={values.map((n, i) => pt(i, 0.72 * n).join(',')).join(' ')}
        />
      </g>
      {axes.map((name, i) => (
        <text
          key={name}
          x={pt(i, 102)[0]}
          y={pt(i, 102)[1] + 5}
          fill="#ffdee5"
          textAnchor="middle"
          fontSize="12"
        >
          {name} {values[i]}
        </text>
      ))}
    </svg>
  );
}
export function Demo() {
  const [cmd, type] = useState('/player'),
    [tag, change] = useState(''),
    [sent, save] = useState(''),
    [error, report] = useState(''),
    [chart, choose] = useState('Radar'),
    [live, enable] = useState(false),
    [result, show] = useState(null),
    [request, record] = useState(false);
  const endpoint = process.env.REACT_APP_PLAYER_API;

  const [index, pick] = useState(0),
    [run, play] = useState(0),
    [busy, wait] = useState(false);
  const row = [...samples[index]];
  if (index === 0 && sent && !request) {
    const seed = Array.from(sent).reduce(
      (n, c) => (n * 31 + c.charCodeAt(0)) % 10007,
      0,
    );
    row[1] = 'Demo player ' + sent;
    row[2] = 'Town Hall ' + (12 + (seed % 7)) + ' · Simulated profile';
    row[4] = (3200 + (seed % 2800)).toLocaleString('en-US');
    row[6] = String(10 + (seed % 390));
    row[7] = row[7].map((v, i) => 10 + ((seed * (i + 1) + v) % 90));
    row[9] =
      row[6] +
      ' troops donated · ' +
      (seed % 240) +
      ' received · ' +
      (seed % 65) +
      ' attacks won';
  }
  useEffect(() => {
    if (!run) return;
    const c = new AbortController();
    const id = setTimeout(
      () => (request ? c.abort() : wait(false)),
      request ? 8500 : 1500,
    );
    let active = true;
    if (request)
      fetch(endpoint + '?tag=' + encodeURIComponent(sent), { signal: c.signal })
        .then((r) => {
          if (!r.ok) throw Error();
          return r.json();
        })
        .then((data) => {
          if (active) show(data);
        })
        .catch(() => {
          if (active)
            report(
              'Player unavailable. Check the tag or switch to sample mode.',
            );
        })
        .finally(() => {
          if (active) wait(false);
        });
    return () => {
      active = false;
      c.abort();
      clearTimeout(id);
    };
  }, [run, request, sent, endpoint]);
  function send(i) {
    report('');
    if (i < 0) {
      report('Choose a command from the list.');
      return;
    }
    type(samples[i][0]);
    const code = tag.trim().toUpperCase().replace(/^#/, '');
    if (i === 0 && (live || code) && !/^[0289PYLQGRJCUV]{3,15}$/.test(code)) {
      report('Enter a valid player tag, for example #2PP.');
      return;
    }
    save(i === 0 && code ? '#' + code : '');
    record(i === 0 && live);
    show(null);
    pick(i);
    wait(true);
    play((n) => n + 1);
  }
  return (
    <div className="lab">
      <div className="terminal">
        <div className="cap">
          <b># &nbsp; clan-hq</b>
          <span>
            {request
              ? 'Player lookup · live mode'
              : 'Discord simulator · sample data'}
          </span>
        </div>
        <div className="commands">
          {samples.map(([name], i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => send(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <form
          className="commandform"
          onSubmit={(e) => {
            e.preventDefault();
            send(samples.findIndex(([n]) => n === cmd.trim().toLowerCase()));
          }}
        >
          <input
            aria-label="Slash command"
            list="slash-options"
            value={cmd}
            onChange={(e) => type(e.target.value)}
            onFocus={(e) => e.target.select()}
            placeholder="/command"
          />
          <datalist id="slash-options">
            {samples.map(([n]) => (
              <option value={n} key={n} />
            ))}
          </datalist>
          {cmd === '/player' && (
            <>
              <input
                aria-label="Player tag"
                value={tag}
                onChange={(e) => change(e.target.value)}
                maxLength="16"
                placeholder="#Player tag"
              />
              {endpoint && (
                <select
                  aria-label="Data source"
                  value={live ? 'Live' : 'Sample'}
                  onChange={(e) => enable(e.target.value === 'Live')}
                >
                  <option>Sample</option>
                  <option>Live</option>
                </select>
              )}
            </>
          )}
          <button type="submit">Run ↗</button>
        </form>
        {error && (
          <p role="alert" style={{ padding: '0 20px 10px', color: '#ffc1d0' }}>
            {error}
          </p>
        )}
        <div className="conversation" aria-live="polite">
          <div className="author">
            <b>PS</b>You{' '}
            <code>
              {row[0]} {sent}
            </code>
          </div>
          <div className="author bot">
            <b>O</b>Clash OTTO <small>APP</small>
          </div>
          {busy ? (
            <p className="typing">
              OTTO is typing <i>•••</i>
            </p>
          ) : request ? (
            result ? (
              <div className="embed">
                <strong>{result.name}</strong>Town Hall {result.townHallLevel} ·{' '}
                {result.trophies} trophies
                <details>
                  <summary>View player</summary>
                  {result.clan} · {result.donations} donations ·{' '}
                  {result.warStars} war stars
                </details>
              </div>
            ) : null
          ) : (
            <div key={run} className="embed">
              <strong>{row[1]}</strong>
              <div>{row[2]}</div>
              {index === 4 ? (
                samples.slice(0, 4).map(([name], i) => (
                  <button key={name} onClick={() => send(i)}>
                    {name} →{' '}
                    {
                      [
                        'Player stats',
                        'Clan overview',
                        'Linked accounts',
                        'League audit',
                      ][i]
                    }
                  </button>
                ))
              ) : (
                <>
                  <div className="stats">
                    {[3, 5].map((n) => (
                      <div key={n}>
                        {row[n]}
                        <strong>{row[n + 1]}</strong>
                      </div>
                    ))}
                  </div>
                  {index === 3 && (
                    <select
                      aria-label="Chart view"
                      value={chart}
                      onChange={(e) => choose(e.target.value)}
                    >
                      <option>Radar</option>
                      <option>Rounds</option>
                    </select>
                  )}
                  {index === 3 && chart === 'Radar' ? (
                    <>
                      <Radar />
                      Illustrative ratings out of 100
                    </>
                  ) : (
                    <>
                      <div className="bars">
                        {row[7].map((v, i) => (
                          <i
                            key={i}
                            style={{
                              height: (v / Math.max(...row[7])) * 100 + '%',
                              animationDelay: i * 55 + 'ms',
                            }}
                          >
                            <span>{v}</span>
                          </i>
                        ))}
                      </div>
                      {row[8]} · 1–7
                    </>
                  )}
                  <details>
                    <summary>View breakdown</summary>
                    {row[9]}
                  </details>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {request ? (
        <p>Player lookup via server proxy</p>
      ) : index !== 4 ? (
        <Flow run={run} busy={busy} />
      ) : (
        <p>Help is served locally from the command directory.</p>
      )}
    </div>
  );
}
const events = [
  'JACK SPARROW joined the clan',
  'Luna donated 25 troops',
  'War preparation started',
  'Ash gained 32 trophies',
  'Nova reached Town Hall 16',
  'Luna was promoted to elder',
];
function Stream() {
  const [count, tick] = useState(3),
    [on, toggle] = useState(
      !matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => {
      if (!document.hidden) tick((n) => n + 1);
    }, 3000);
    return () => clearInterval(id);
  }, [on]);
  return (
    <>
      <div className="cap">
        Event simulation
        <button onClick={() => toggle(!on)}>
          {on ? 'Ⅱ Pause' : '▷ Resume'}
        </button>
      </div>
      {[0, 1, 2].map((i) => (
        <div className="event" key={count - i}>
          <code>#{String(count - i).padStart(3, '0')}</code>{' '}
          {events[(count - i - 1) % events.length]}
        </div>
      ))}
    </>
  );
}
const films = [
  ['Arrival', 'Sci-fi · 2016'],
  ['Spirited Away', 'Animation · 2001'],
  ['Severance', 'Series · 2022'],
];
function Films() {
  const [i, set] = useState(0);
  return (
    <>
      <div className="cap">
        Daily picks · sample
        <span>
          <button aria-label="Previous pick" onClick={() => set((i + 2) % 3)}>
            ←
          </button>{' '}
          {i + 1}/3{' '}
          <button aria-label="Next pick" onClick={() => set((i + 1) % 3)}>
            →
          </button>
        </span>
      </div>
      <div key={i} className={'film f' + i}>
        <strong>{films[i][0]}</strong>
        {films[i][1]}
      </div>
    </>
  );
}
function Chat() {
  const [q, set] = useState(''),
    [reply, show] = useState(''),
    [turn, replay] = useState(0);
  useEffect(() => {
    if (!q) return;
    const id = setTimeout(
      () =>
        show(
          q === '/war'
            ? 'Midnight Lotus leads 38–34. Six attacks remain.'
            : 'Roster ready · 15 starters and 3 reserves.',
        ),
      680,
    );
    return () => clearTimeout(id);
  }, [q, turn]);
  return (
    <>
      <div className="cap">
        Telegram demo
        {['/war', '/roster'].map((c) => (
          <button
            key={c}
            disabled={!!q && !reply}
            onClick={() => {
              show('');
              set(c);
              replay((n) => n + 1);
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {q && <div className="bubble mine">{q}</div>}
        <div className="bubble" key={reply}>
          {q ? reply || 'Typing…' : 'Choose a command to see a sample reply.'}
        </div>
      </div>
    </>
  );
}
export function Shelf() {
  return (
    <div className="shelf">
      {[Stream, Films, Chat].map((Widget, i) => {
        const p = projects[i + 1];
        return (
          <article key={p.title}>
            <div className="mini">
              <Widget />
            </div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <a href={p.github}>Source on GitHub ↗</a>
          </article>
        );
      })}
    </div>
  );
}
const nodes = [
  'Python',
  'Asyncio',
  'SQLite',
  'discord.py',
  'httpx',
  'APScheduler',
  'Pillow',
  'REST APIs',
];
export function Orbit() {
  const angle = useRef(0),
    root = useRef(),
    [sel, set] = useState(0),
    [pause, stop] = useState(
      matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  useEffect(() => {
    const box = root.current,
      buttons = box.querySelectorAll('button'),
      lines = box.querySelectorAll('line');
    let frame,
      t = angle.current,
      last = 0,
      hover = false,
      x = 0,
      y = 0,
      visible = false;
    function draw(now) {
      if (!hover && !pause && !box.contains(document.activeElement))
        t += Math.min(40, now - last) * 0.00018;
      last = now;
      angle.current = t;
      const points = nodes.map((_, i) => {
        const a = (i * Math.PI) / 2 + t + (i >= 4 ? 0.78 : 0),
          u = Math.sin(a),
          v = i < 4 ? -0.48 : 0.48,
          z = Math.cos(a),
          b = 0.32 + y;
        const depth = z * Math.cos(b) - v * Math.sin(b),
          scale = 1 + 0.14 * depth;
        return [
          50 + (box.clientWidth < 480 ? 30 : 34) * u * scale + x,
          50 + 33 * (v * Math.cos(b) + z * Math.sin(b)) * scale,
          scale,
        ];
      });
      for (let pass = 0; pass < 5; pass++)
        points.forEach((pt, i) => {
          for (let j = 0; j < i; j++) {
            const other = points[j],
              dist = pt[1] - other[1],
              min = 4600 / box.clientHeight;
            if (
              Math.abs(pt[0] - other[0]) * box.clientWidth <
                (box.clientWidth < 480 ? 8700 : 13500) &&
              Math.abs(dist) < min
            ) {
              const delta = ((dist < 0 ? -1 : 1) * (min - Math.abs(dist))) / 2;
              pt[1] += delta;
              other[1] -= delta;
            }
          }
        });
      points.forEach(([u, v, s], i) => {
        const btn = buttons[i];
        btn.style.left = u + '%';
        btn.style.top = v + '%';
        btn.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
        btn.style.opacity = i===sel?1:Math.min(1,s*s); if(i===sel)btn.style.transform+=" scale(1.14)";
        btn.style.zIndex = Math.round(10 * s);
        const line = lines[i];
        line.setAttribute('x1', u);
        line.setAttribute('y1', v);
        line.setAttribute('x2', points[sel][0]);
        line.setAttribute('y2', points[sel][1]);
      });
      if (!pause && visible) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    });
    observer.observe(box);
    let start = null;
    function down(e) {
      if (!e.target.closest('button')) {
        start = e.clientX;
        box.setPointerCapture(e.pointerId);
      }
    }
    function up() {
      start = null;
      hover = false;
    }
    box.addEventListener('pointerdown', down);
    box.addEventListener('lostpointercapture', up);
    function move(e) {
      if (start !== null) {
        t += (e.clientX - start) * 0.012;
        start = e.clientX;
        if (pause) draw(performance.now());
      }
      hover = true;
      const r = box.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width - 0.5) * 4;
      y = ((e.clientY - r.top) / r.height - 0.5) * 0.2;
    }
    function leave() {
      hover = false;
      x = y = 0;
    }
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      box.removeEventListener('pointerdown', down);
      box.removeEventListener('lostpointercapture', up);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerleave', leave);
    };
  }, [sel, pause]);
  return (
    <section className="orbit wrap">
      <div>
        <p className="eyebrow">Tools in use</p>
        <h2>{nodes[sel]}</h2>
        <p>Choose a star to see where I used it.</p>
        <div aria-live="polite">
          {projects
            .filter(
              (p) =>
                p.tech.includes(nodes[sel]) ||
                (nodes[sel] === 'SQLite' && p.tech.includes('aiosqlite')),
            )
            .map((p) => (
              <a key={p.title} href={p.github}>
                {p.title} ↗
              </a>
            ))}
        </div>
        <button onClick={() => stop(!pause)}>
          {pause ? 'Resume rotation' : 'Pause rotation'}
        </button>
      </div>
      <div className="stars" ref={root}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {nodes.map((n) => (
            <line key={n} stroke="#ffc1d2" strokeWidth=".22" opacity=".6" />
          ))}
        </svg>
        {nodes.map((n, i) => (
          <button key={n} aria-pressed={sel === i} onClick={() => set(i)}>
            {n}
          </button>
        ))}
      </div>
    </section>
  );
}
