import Activity from './Activity';
import { Cursor, Sound, Journey } from './Extras';
import { Demo, Shelf, Orbit } from './Lab';

import Scene from './Scene';
import RotatingText from './RotatingText';
import React, { useEffect, useRef, useState } from 'react';
import { profile, projects, skillGroups, education } from '../data/config';

const clashWords = ['OTTO.', '/player', '/clan', '/progress', '/activity', '/audit', '/todo', '/help'];
const contactWords = ['Email.', 'LinkedIn.', 'WhatsApp.', 'GitHub.'];
const learningWords = [
  'machine learning.',
  'neural networks.',
  'data pipelines.',
  'model training.',
  'embeddings.',
  'model evaluation.',
  'inference.',
  'AI tools.',
];

const commandReplies = [
  {
    command: '/player',
    file: 'player',
    caption: 'Player profile, season donations, and war history.',
    alt: 'Clash OTTO’s Discord reply for JACK SPARROW, showing Town Hall 18, 175 troops donated and 119 received.',
  },
  {
    command: '/help',
    file: 'help',
    caption: 'An excerpt from OTTO’s command directory.',
    alt: 'Clash OTTO help reply listing player, clan, war, upgrade, and tracking commands.',
  },
];

function FeaturedWork({ project }) {
  const [replyIndex, setReplyIndex] = useState(0);
  const reply = commandReplies[replyIndex];
  return (
    <article className="case-study">
      <div className="case-copy">
        <p className="case-status">
          <i /> Clash OTTO · Live on Discord
        </p>
        <h3 aria-label="Clash OTTO">
          Clash <RotatingText phrases={clashWords} />
        </h3>
        <p className="case-lead">A clan’s stats, one command away.</p>
        <p>
          I built OTTO on Telegram, then moved it to Discord so players could
          look up profiles, track wars, and check donations in the same place
          they plan attacks.
        </p>
        <p>
          The bot runs around the clock on a VPS. Python handles game API
          requests asynchronously, and SQLite keeps track of linked accounts.
        </p>
        <details>
          <summary>How a /player request works</summary>
          <p>
            Discord sends the command to the Python bot. It resolves a linked
            player tag from SQLite or uses the supplied tag, requests the
            profile from the game API, then formats the reply.
          </p>
        </details>
        <div className="actions">
          <a className="button primary" href={project.invite}>
            Try OTTO on Discord
          </a>
          <a className="text-link" href={project.github}>
            Source on GitHub
          </a>
        </div>
      </div>
      <div className="playground">
        <Demo />
        <details>
          <summary>Original Discord screenshots</summary>
          <figure className="command-example">
            <div className="command-bar">
              <span>Captured replies</span>
              <div role="group" aria-label="Choose a captured command">
                {commandReplies.map((item, index) => (
                  <button
                    key={item.command}
                    type="button"
                    aria-pressed={replyIndex === index}
                    onClick={() => setReplyIndex(index)}
                  >
                    {item.command}
                  </button>
                ))}
              </div>
            </div>
            <div
              key={reply.file}
              className="reply-scroll"
              tabIndex="0"
              aria-label="Captured Discord reply"
            >
              <img
                key={reply.file}
                src={`${process.env.PUBLIC_URL}/img/otto/${reply.file}.png`}
                alt={reply.alt}
              />
            </div>
            <figcaption aria-live="polite">
              Captured reply · {reply.caption}
            </figcaption>
          </figure>
        </details>
      </div>
    </article>
  );
}

export default function App() {
  const [night, setNight] = useState(false);
  const about = useRef(null);
  const aboutVideo = useRef(null);
  const [showNetworkStill, setShowNetworkStill] = useState(false);
  useEffect(() => {
    const section = about.current;
    const video = aboutVideo.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!video || !('IntersectionObserver' in window)) {
      setShowNetworkStill(true);
      return;
    }
    let visible = false;
    let active = true;
    function updatePlayback() {
      if (visible && !document.hidden && !motion.matches) {
        section.classList.add('video-in-view');
        video.play().catch((error) => {
          if (active && error.name !== 'AbortError') setShowNetworkStill(true);
        });
      } else {
        video.pause();
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        updatePlayback();
      },
      { threshold: 0.12 },
    );
    observer.observe(video);
    motion.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      active = false;
      observer.disconnect();
      motion.removeEventListener('change', updatePlayback);
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = Array.from(document.querySelectorAll('.reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove('waiting');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 },
    );
    targets.forEach((target) => {
      if (
        target.getBoundingClientRect().top >= window.innerHeight &&
        !window.location.hash
      )
        target.classList.add('waiting');
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove('waiting'));
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Cursor />
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#home">
            <span aria-hidden="true">PS</span>
            <strong>{profile.name}</strong>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <Sound night={night} />
          <a
            download="Priyansh_Saini_Resume.pdf"
            className="resume"
            href={profile.cv}
          >
            Résumé <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="landscape-frame">
            <img
              className="hero-landscape"
              src={`${process.env.PUBLIC_URL}/img/landscape.webp`}
              alt=""
              fetchpriority="high"
              width="1920"
              height="1200"
            />
            <img
              className="hero-landscape mountain-night"
              src={`${process.env.PUBLIC_URL}/img/crimson-night.webp`}
              alt=""
              decoding="async"
              width="2048"
              height="1152"
            />
            <img
              className="nearby hero-landscape"
              src={`${process.env.PUBLIC_URL}/img/landscape.webp`}
              alt=""
              decoding="async"
              width="1920"
              height="1200"
            />
            <img
              className="nearby hero-landscape mountain-night"
              src={`${process.env.PUBLIC_URL}/img/crimson-night.webp`}
              alt=""
              decoding="async"
              width="2048"
              height="1152"
            />
          </div>
          <Scene onTheme={setNight} />
          <div className="hero-inner wrap">
            <div className="hero-copy">
              <p className="availability">
                <i /> Open to backend & software roles
              </p>
              <p className="eyebrow">Python & backend developer</p>
              <h1 id="hero-title">
                <span className="hero-first-name">Priyansh</span>{' '}
                <em>Saini.</em>
              </h1>
              <p className="intro">
                <span>I turn game data into tools people can use</span>{' '}
                <span>right where they play.</span>
              </p>
              <div className="actions">
                <a className="button primary" href="#projects">
                  Explore my work <span aria-hidden="true">↓</span>
                </a>
                <a className="button secondary" href={profile.github}>
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="work wrap"
          id="projects"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="work-title">
                Selected work<span>.</span>
              </h2>
            </div>
          </div>
          <FeaturedWork project={projects[0]} />
          <Shelf />
          <Activity />
        </section>

        <section
          ref={about}
          className="about wrap"
          id="about"
          aria-labelledby="about-title"
        >
          <figure className="about-video">
            {showNetworkStill ? (
              <img
                src={`${process.env.PUBLIC_URL}/media/brain-still.jpg`}
                loading="lazy"
                alt="Two brain hemispheres traced in light"
                width="600"
                height="780"
              />
            ) : (
              <video
                ref={aboutVideo}
                src={`${process.env.PUBLIC_URL}/media/brain-signals.mp4`}
                poster={`${process.env.PUBLIC_URL}/media/brain-poster.jpg`}
                width="600"
                height="780"
                muted
                playsInline
                preload="none"
                aria-label="Light signals traveling through the folds of a brain"
                loop
                onError={() => setShowNetworkStill(true)}
              />
            )}
          </figure>
          <div className="about-intro">
            <p className="eyebrow">About</p>
            <h2
              id="about-title"
              aria-label="From backend systems to machine learning"
            >
              From backend systems
              <br />
              to <RotatingText phrases={learningWords} />
            </h2>
            <p>
              Running a bot taught me that the interesting work starts after the
              first command succeeds. What happens when the API slows down? What
              should survive a restart? Those questions are why I enjoy backend
              engineering.
            </p>
            <p>
              I’m studying computer science and building my foundations in
              algorithms, databases, and machine learning. My goal is to bring
              the same care to the software around an AI model as to the model
              itself.
            </p>
          </div>
          <div className="details">
            <div>
              <h3>Toolkit</h3>
              {skillGroups.map((group) => (
                <div className="skill" key={group.title}>
                  <strong>{group.title}</strong>
                  <p>{group.items.join(' · ')}</p>
                </div>
              ))}
            </div>
            <div className="education">
              <h3>Education</h3>
              <strong>{education[0].title}</strong>
              <p>
                {education[0].org} · {education[0].date}
              </p>
            </div>
          </div>
        </section>

        <Journey />
        <Orbit />
        <section
          className="wrap contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div
            className="contact-panel reveal"
            style={{
              '--contact-image': `url(${process.env.PUBLIC_URL}/img/${night ? 'crimson-night' : 'landscape'}.webp)`,
            }}
          >
            <div className="embers" aria-hidden="true">
              {Array.from({ length: 26 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: ((i * 37) % 100) + '%',
                    animationDelay: -i * 0.77 + 's',
                    animationDuration: 6 + (i % 7) + 's',
                  }}
                />
              ))}
            </div>
            <p className="eyebrow">Contact</p>
            <h2
              id="contact-title"
              aria-label="Contact me by email, LinkedIn, WhatsApp, or GitHub"
            >
              Connect via <RotatingText phrases={contactWords} />
            </h2>
            <p>
              I’m open to backend internships and software projects. Email is
              the easiest way to reach me.
            </p>
            <div className="actions">
              <a className="button secondary" href={`mailto:${profile.email}`}>
                Email me <span aria-hidden="true">↗</span>
              </a>
              <a className="button secondary" href={profile.linkedin}>
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a className="button secondary" href={profile.whatsapp}>
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a className="button secondary" href={profile.github}>
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <span>{profile.name} · Meerut, India</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
