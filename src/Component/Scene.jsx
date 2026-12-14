import { createPortal } from 'react-dom';
import React, { useEffect, useRef, useState } from 'react';
import { Shell } from './Extras';
function openShell(el) {
  el.showModal();
  el.querySelector('input').focus({ preventScroll: true });
}
export default function Scene({ onTheme }) {
  const [mode, theme] = useState(() => {
      try {
        return localStorage.getItem('ps-theme') || 'night';
      } catch {
        return 'auto';
      }
    }),
    [hour, clock] = useState(new Date().getHours()),
    [matrix, hack] = useState(false),
    [message, announce] = useState(''),
    timeouts = useRef({}),
    night = mode === 'night' || (mode === 'auto' && (hour < 6 || hour >= 19)),
    menu = useRef(),
    sky = useRef();
  useEffect(() => {
    const id = setInterval(() => clock(new Date().getHours()), 60000);
    const timers = timeouts.current;
    return () => {
      clearInterval(id);
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.night = night;
    onTheme(night);
    try {
      localStorage.setItem('ps-theme', mode);
    } catch {}
  }, [mode, night, onTheme]);
  function secret(key) {
    const timers = timeouts.current;
    if (key === 'matrix') {
      hack(true);
      clearTimeout(timers.matrix);
      timers.matrix = setTimeout(() => hack(false), 6500);
    }
    announce('Matrix unlocked');
    clearTimeout(timers.toast);
    timers.toast = setTimeout(() => announce(''), 3000);
  }
  useEffect(() => {
    const el = sky.current,
      hero = el.parentElement,
      ctx = el.getContext('2d'),
      motion = matchMedia('(prefers-reduced-motion: reduce)');
    const lite = navigator.hardwareConcurrency <= 4 || window.innerWidth < 760;
    let last = 0;
    let w,
      h,
      frame,
      px = 0,
      py = 0,
      visible = true;
    const points = Array.from({ length: lite ? 68 : 140 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
      Math.random() * 6,
    ]);
    function size() {
      w = el.width = hero.clientWidth;
      h = el.height = hero.clientHeight;
    }
    function move(e) {
      px = e.clientX / w - 0.5;
      py = Math.min(1, (e.clientY + window.scrollY) / h) - 0.5;
    }
    function draw(ms) {
      if (!motion.matches && ms - last < (lite ? 31 : 15)) {
        frame = requestAnimationFrame(draw);
        return;
      }
      last = ms;
      const t = ms / 1000,
        s = Math.min(1, window.scrollY / h);
      hero.style.setProperty(
        '--pan',
        motion.matches
          ? 'none'
          : 'translate(' +
              px * Math.min(16, w * 0.012) +
              'px,' +
              (py * Math.min(10, h * 0.015) + s * h * 0.05) +
              'px) scale(' +
              (1.035 + s * 0.36) +
              ')',
      );
      ctx.clearRect(0, 0, w, h);
      hero.style.setProperty('--near',motion.matches?'none':'translate('+px*7+'px,'+(py*5+s*18)+'px)');
      hero.style.setProperty('--drift', motion.matches ? 0 : s);
      if (!motion.matches) {
        if (night) {
          const f = t % 13;
          if (f > 0 && f < 1.3) {
            const x = w * (0.48 - f * 0.26),
              y = h * (0.07 + f * 0.2);
            const g = ctx.createLinearGradient(x, y, x + 108, y - 54);
            g.addColorStop(0, 'white');
            g.addColorStop(1, 'transparent');
            ctx.strokeStyle = g;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 108, y - 54);
            ctx.stroke();
          }
        }
      }
      points.forEach(([a, b, c, d], i) => {
        ctx.save();
        if (i < (w < 620 ? 17 : 36)) {
          ctx.translate(
            ((a * w - t * (14 + c * 24) + 19 * Math.sin(t + d) + w * 5000) %
              (w + 50)) -
              25,
            ((b * h + t * (17 + 28 * c)) % (h + 30)) - 15,
          );
          const pos = ctx.getTransform(),
            dx = pos.e - (px + 0.5) * w,
            dy = pos.f - (py + 0.5) * h;
          const push = Math.max(0, 1 - Math.hypot(dx, dy) / 130);
          ctx.translate(dx * push, dy * push);
          ctx.rotate(d + Math.sin(t + d) * 2);
          ctx.scale(0.35 + c, Math.cos(t * 1.7 + d));
          ctx.fillStyle = night
            ? 'rgba(225,57,76,' + (0.32 + c * 0.46) + ')'
            : 'rgba(255,187,207,' + (0.45 + c * 0.5) + ')';
          ctx.beginPath();
          ctx.moveTo(-6, 0);
          ctx.bezierCurveTo(-2, -5, 5, -4, 7, 0);
          ctx.bezierCurveTo(3, 3, 0, 4, -6, 0);
          ctx.fill();
        } else {
          ctx.globalAlpha =
            (0.5 + 0.45 * Math.sin(t * 1.5 + d)) * (night ? 0.48 : 0.6);
          ctx.fillStyle = night ? '#eef4ff' : '#ffe1a8';
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(a * w, b * h + 9 * Math.sin(t + d), 0.4 + c * 1.4, 0, 7);
          ctx.fill();
        }
        ctx.restore();
      });
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
    }
    function run() {
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    }
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    obs.observe(hero);
    function key(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        menu.current.open ? menu.current.close() : openShell(menu.current);
      }
    }
    const resize = new ResizeObserver(() => {
      size();
      run();
    });
    resize.observe(hero);
    window.addEventListener('pointermove', move);
    window.addEventListener('keydown', key);
    motion.addEventListener('change', run);
    return () => {
      resize.disconnect();
      obs.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('keydown', key);
      motion.removeEventListener('change', run);
    };
  }, [night]);
  return (
    <>
      <div
        className={'dusk ' + (night ? 'night' : '')}
        aria-hidden="true"
      ></div>
      <div className="haze" aria-hidden="true" />
      <div className="clouds" aria-hidden="true" />
      {createPortal(
        <>
          {matrix && (
            <div className="matrix" aria-hidden="true">
              {Array.from({ length: 42 }, (_, i) => (
                <span key={i} style={{ animationDelay: -i * 0.3 + 's' }}>
                  {(i * 163273 + 12421).toString(2).repeat(4)}
                </span>
              ))}
            </div>
          )}
          <output className="toast">{message}</output>
        </>,
        document.body,
      )}
      <canvas ref={sky} className="sky" aria-hidden="true" />
      <div className="controls">
        <button
          aria-label="Switch to sunset"
          aria-pressed={mode === 'sunset'}
          onClick={() => theme('sunset')}
        >
          ☀ Sunset
        </button>
        <button
          aria-label="Switch to night"
          aria-pressed={mode === 'night'}
          onClick={() => theme('night')}
        >
          ☾ Night
        </button>
        <button
          aria-pressed={mode === 'auto'}
          onClick={() => theme('auto')}
          title="Use local time"
        >
          Auto
        </button>
      </div>
      <button className="keys" onClick={() => openShell(menu.current)}>
        &gt;_ &nbsp; Terminal <kbd>Ctrl K</kbd>
      </button>
      <Shell menu={menu} theme={theme} secret={secret} />
    </>
  );
}
