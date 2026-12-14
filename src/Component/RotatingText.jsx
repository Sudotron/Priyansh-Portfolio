import React, { useEffect, useRef } from 'react';

export default function RotatingText({ phrases }) {
  const word = useRef(null);
  useEffect(() => {
    const node = word.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = !('IntersectionObserver' in window);
    let timer;
    let index = 0;

    function reset() {
      clearTimeout(timer);
      node.textContent = phrases[index];
      node.classList.remove('flip-out');
      if (!visible || motion.matches || document.hidden) return;
      timer = setTimeout(flip, 1900);
    }
    function flip() {
      node.classList.add('flip-out');
      timer = setTimeout(() => {
        index = (index + 1) % phrases.length;
        node.textContent = '';
        node.classList.remove('flip-out');
        type(1);
      }, 320);
    }
    function type(length) {
      node.textContent = phrases[index].slice(0, length);
      timer = length < phrases[index].length
        ? setTimeout(() => type(length + 1), 78)
        : setTimeout(flip, 1900);
    }
    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      reset();
    });
    observer?.observe(node.parentElement);
    motion.addEventListener('change', reset);
    document.addEventListener('visibilitychange', reset);
    reset();
    return () => {
      clearTimeout(timer);
      observer?.disconnect();
      motion.removeEventListener('change', reset);
      document.removeEventListener('visibilitychange', reset);
    };
  }, [phrases]);
  return <em className="rotating-word" aria-hidden="true"><span ref={word}>{phrases[0]}</span></em>;
}
