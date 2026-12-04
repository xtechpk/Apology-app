import { useState } from 'react';
import './App.css';

const content = {
  header: 'His efforts !! 🥺❤️',
  bearDescription: 'A white bear and a brown bear hugging',
  stepLabel: (currentStep) => `Step ${currentStep} of 6`,
  footer: 'made with a little extra love',
  steps: [
    {
      title: 'I Know I Hurt You',
      message: 'I messed up... aur mujhe bahut afsos hai. Tumhari feelings mere liye bohat important hain. 🥺',
      whisper: "I never want you to feel like your feelings don't matter.",
    },
    {
      title: 'You Mean Everything',
      message: "You are my favourite person. I promise I'll listen better, be more thoughtful, and keep showing you how much you matter to me. ❤️",
      whisper: "I'm ready to show you with my actions, not just my words.",
    },
  ],
  promises: {
    label: 'My little promises to you',
    items: ['I will listen with care', 'I will make time for us', 'I will keep learning'],
  },
  envelope: {
    kicker: 'A NOTE FOR YOU',
    heading: 'A little something...',
    label: 'CLICK TO OPEN ❤️',
    loading: 'READING IT TO YOU...',
    ready: 'A little letter, from my heart',
  },
  letter: {
    eyebrow: 'A VIRTUAL PEACE OFFERING ❤️',
    greeting: 'My Dearest Bubu,',
    previewLines: 'A tiny letter, just for you',
    paragraphs: [
      "I'm really sorry, my love. I accidentally upset the most precious and adorable person in my life — you. 🥺",
      'Please forgive me, I hurt you and wasted even a little of your time.',
      'I love your smile, your silly little moments, and the way you make ordinary days feel special.',
      "I'll try to be more thoughtful and give you the care you deserve. I know an apology matters most when I follow it with actions.",
    ],
    note: 'Itna gussa sap par acha nahi lagta 💔',
    closing: 'Always yours,\nYour person',
  },
  forgiveness: {
    title: 'FORGIVENESS METER ❤️',
    progressLabel: 'Forgiveness',
    progress: (percent) => `${percent}% FORGIVEN`,
    prompt: 'TAP THE HEART TO HEAL MY HEART!',
    reassurance: 'Each tap is one little step toward making things right.',
    complete: "100% FORGIVEN — You're forgiven! 💕",
    tapLabel: 'Tap to forgive',
  },
  final: {
    title: 'Thank you, my love!',
    message: 'Your forgiveness means the whole world to me. Thank you for hearing me out and giving us a chance to smile together again. I promise to keep choosing us. ❤️',
    memories: ['More honest talks', 'More time together', 'More little laughs'],
    replay: 'Replay',
  },
  back: '← Back',
  next: 'Next →',
};

const floatingHearts = [
  { left: '7%', top: '13%', delay: '-2s', size: '16px' },
  { left: '87%', top: '10%', delay: '-5s', size: '12px' },
  { left: '15%', top: '38%', delay: '-1s', size: '11px' },
  { left: '91%', top: '43%', delay: '-4s', size: '18px' },
  { left: '4%', top: '67%', delay: '-6s', size: '13px' },
  { left: '83%', top: '77%', delay: '-3s', size: '14px' },
  { left: '24%', top: '90%', delay: '-7s', size: '10px' },
  { left: '73%', top: '25%', delay: '-5.5s', size: '10px' },
];

function Bears() {
  return (
    <svg
      className="bear-illustration"
      viewBox="0 0 300 230"
      role="img"
      aria-label={content.bearDescription}
    >
      <ellipse cx="149" cy="210" rx="100" ry="10" fill="#d9789a" opacity=".16" />

      <g stroke="#493137" strokeWidth="5" strokeLinejoin="round">
        <circle cx="92" cy="68" r="31" fill="#fffdfb" />
        <circle cx="55" cy="43" r="19" fill="#fffdfb" />
        <circle cx="128" cy="43" r="19" fill="#fffdfb" />
        <circle cx="55" cy="43" r="8" fill="#f3c1cf" stroke="none" />
        <circle cx="128" cy="43" r="8" fill="#f3c1cf" stroke="none" />
        <ellipse cx="88" cy="147" rx="43" ry="49" fill="#fffdfb" />

        <circle cx="207" cy="68" r="31" fill="#b8794f" />
        <circle cx="170" cy="43" r="19" fill="#b8794f" />
        <circle cx="243" cy="43" r="19" fill="#b8794f" />
        <circle cx="170" cy="43" r="8" fill="#dba47e" stroke="none" />
        <circle cx="243" cy="43" r="8" fill="#dba47e" stroke="none" />
        <ellipse cx="211" cy="147" rx="43" ry="49" fill="#b8794f" />

        <path d="M124 124c17-17 32-19 45-4 9 10 5 21-4 25-13 6-26-8-42-21Z" fill="#fffdfb" />
        <path d="M177 122c-12-15-26-16-37-4-7 8-4 18 5 22 12 5 22-7 32-18Z" fill="#b8794f" />
        <path d="M79 69q7 8 14 0M99 69q7 8 14 0" fill="none" strokeLinecap="round" />
        <path d="M194 69q7 8 14 0M214 69q7 8 14 0" fill="none" strokeLinecap="round" />
        <path d="M88 81q4 5 8 0l-4-4Z" fill="#d65b7e" />
        <path d="M203 81q4 5 8 0l-4-4Z" fill="#754630" />
        <path d="M92 87q-5 8-11 0m11 0q5 8 11 0M207 87q-5 8-11 0m11 0q5 8 11 0" fill="none" strokeLinecap="round" />
      </g>

      <circle cx="69" cy="84" r="7" fill="#f2a4b8" opacity=".72" />
      <circle cx="115" cy="84" r="7" fill="#f2a4b8" opacity=".72" />
      <circle cx="184" cy="84" r="7" fill="#e99a91" opacity=".68" />
      <circle cx="230" cy="84" r="7" fill="#e99a91" opacity=".68" />
      <path d="m150 15 5 8 9 1-7 6 2 9-9-5-8 5 2-9-7-6 9-1Z" fill="#e85c83" opacity=".85" />
    </svg>
  );
}

function Envelope({ isOpen, onOpen }) {
  return (
    <div className="envelope-scene">
      <button
        className={`envelope-button${isOpen ? ' is-open' : ''}`}
        type="button"
        onClick={onOpen}
        aria-label={isOpen ? content.envelope.loading : content.envelope.label}
        aria-pressed={isOpen}
        disabled={isOpen}
      >
        <span className="letter-peek" aria-hidden="true">
          <span className="letter-peek-heart">♥</span>
          <span className="letter-peek-greeting">{content.letter.greeting}</span>
          <span className="letter-peek-lines">{content.letter.previewLines}</span>
        </span>
        <span className="envelope-body" aria-hidden="true" />
        <span className="envelope-flap" aria-hidden="true" />
        <span className="envelope-seal" aria-hidden="true">♥</span>
      </button>
      <p className="envelope-caption">
        {isOpen ? content.envelope.loading : content.envelope.label}
      </p>
      {isOpen && <p className="envelope-ready">{content.envelope.ready}</p>}
    </div>
  );
}

function App() {
  const [step, setStep] = useState(0);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [forgiveness, setForgiveness] = useState(0);

  const canContinue =
    (step !== 2 || envelopeOpen) &&
    (step !== 4 || forgiveness === 100);

  function goNext() {
    if (canContinue && step < 5) setStep((current) => current + 1);
  }

  function goBack() {
    if (step > 0) setStep((current) => current - 1);
  }

  function replay() {
    setStep(0);
    setEnvelopeOpen(false);
    setForgiveness(0);
  }

  function forgive() {
    setForgiveness((current) => Math.min(current + 10, 100));
  }

  return (
    <main className="app-shell">
      <div className="ambient-hearts" aria-hidden="true">
        {floatingHearts.map((heart, index) => (
          <span
            className="ambient-heart"
            key={index}
            style={{
              left: heart.left,
              top: heart.top,
              animationDelay: heart.delay,
              fontSize: heart.size,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div className="app-content">
        <header className="app-header">
          <p className="header-text">{content.header}</p>
          <div className="progress-dots" aria-label={content.stepLabel(step + 1)}>
            {content.steps.concat([null, null, null, null]).map((_, index) => (
              <span
                className={`progress-dot${index === step ? ' is-current' : ''}${index < step ? ' is-complete' : ''}`}
                key={index}
                aria-hidden="true"
              />
            ))}
          </div>
        </header>

        <section className="step-screen" key={step} aria-live="polite">
          {step < 2 && (
            <div className="story-screen">
              <Bears />
              <h1 className="story-title">{content.steps[step].title}</h1>
              <p className="message-card">{content.steps[step].message}</p>
              <p className="story-whisper">{content.steps[step].whisper}</p>
              {step === 1 && (
                <div className="promise-panel">
                  <p className="promise-heading">{content.promises.label}</p>
                  <ul className="promise-list">
                    {content.promises.items.map((promise) => (
                      <li key={promise}><span aria-hidden="true">♥</span>{promise}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="envelope-screen">
              <div className="section-kicker">{content.envelope.kicker}</div>
              <h1 className="screen-title">{content.envelope.heading}</h1>
              <Envelope isOpen={envelopeOpen} onOpen={() => setEnvelopeOpen(true)} />
            </div>
          )}

          {step === 3 && (
            <div className="letter-screen">
              <article className="letter-card">
                <p className="letter-eyebrow">{content.letter.eyebrow}</p>
                <div className="letter-divider"><span>♥</span></div>
                <p className="letter-greeting">{content.letter.greeting}</p>
                {content.letter.paragraphs.map((paragraph) => (
                  <p className="letter-paragraph" key={paragraph}>{paragraph}</p>
                ))}
                <p className="letter-closing">{content.letter.closing}</p>
                <div className="letter-signoff" aria-hidden="true">🐻‍❄️</div>
              </article>
              <button className="note-button" type="button">
                {content.letter.note}
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="forgiveness-screen">
              <h1 className="screen-title">{content.forgiveness.title}</h1>
              <Bears />
              <div
                className="meter-track"
                role="progressbar"
                aria-label={content.forgiveness.progressLabel}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={forgiveness}
              >
                <span className="meter-fill" style={{ width: `${forgiveness}%` }} />
              </div>
              <p className="meter-value">{content.forgiveness.progress(forgiveness)}</p>
              <p className="meter-reassurance">{content.forgiveness.reassurance}</p>
              {forgiveness < 100 ? (
                <>
                  <p className="meter-prompt">{content.forgiveness.prompt}</p>
                  <button
                    className="heart-button"
                    type="button"
                    onClick={forgive}
                    aria-label={content.forgiveness.tapLabel}
                  >
                    <span className="heart-glyph">♥</span>
                    <span className="heart-burst" key={forgiveness} aria-hidden="true">
                      <i>♥</i><i>♥</i><i>♥</i><i>♥</i><i>♥</i><i>♥</i>
                    </span>
                  </button>
                </>
              ) : (
                <p className="forgiven-message">{content.forgiveness.complete}</p>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="final-screen">
              <div className="final-heart" aria-hidden="true">♥</div>
              <p className="final-sparkle" aria-hidden="true">✦ &nbsp; ✧ &nbsp; ✦</p>
              <h1 className="screen-title">{content.final.title}</h1>
              <p className="final-message">{content.final.message}</p>
              <ul className="final-memories">
                {content.final.memories.map((memory) => (
                  <li key={memory}><span aria-hidden="true">✦</span>{memory}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <nav className="step-navigation" aria-label="Step navigation">
          {step === 5 ? (
            <button className="nav-button nav-primary replay-button" type="button" onClick={replay}>
              {content.final.replay}
            </button>
          ) : (
            <>
              <button
                className="nav-button nav-secondary"
                type="button"
                onClick={goBack}
                disabled={step === 0}
              >
                {content.back}
              </button>
              <button
                className="nav-button nav-primary"
                type="button"
                onClick={goNext}
                disabled={!canContinue}
              >
                {content.next}
              </button>
            </>
          )}
        </nav>
        <p className="tiny-footer" aria-hidden="true">{content.footer}</p>
      </div>
    </main>
  );
}

export default App;
