import { useState } from 'react';
import { quizQuestions } from './quiz.js';
import './App.css';

const content = {
  header: 'His efforts !! 🥺❤️',
  bearDescription: 'A white bear and a brown bear hugging',
  gate: {
    code: '3661',
    kicker: 'A LITTLE SURPRISE FOR YOU',
    title: 'Just for you',
    message: 'Enter our secret code to open this little apology, made with love. 💗',
    instruction: 'Your secret code',
    placeholder: '••••••••••••',
    submit: 'Unlock my surprise →',
    error: 'That code is not quite right. Try again, my love 💕',
    checking: 'Checking code...',
    adminError: 'Could not open the responses. Please try again.',
    hint: 'A tiny secret, just between us',
  },
  screenCount: 19,
  stepLabel: (currentStep, totalSteps) => `Step ${currentStep} of ${totalSteps}`,
  footer: 'made with a little extra love',
  proposal: {
    kicker: 'A LITTLE QUESTION FOR YOU',
    stages: [
      { title: 'Golu, will you be mine? 🥺', message: 'I made this little surprise just to ask you something special. ❤️' },
      { title: 'Are you sure? 😳', message: 'I would still love to make you smile, whenever you feel ready.' },
      { title: 'Think again? 🥺', message: 'One more tiny question, with lots of love.' },
      { title: 'See this 🥺', message: 'No pressure at all. Your answer matters, and I will always respect it.' },
    ],
    yes: 'Yes, of course! ❤️',
    no: 'No',
    later: 'Maybe later',
    declined: 'That is completely okay. Let me continue with my apology. ❤️',
    continue: 'Continue to my apology →',
  },
  love: {
    kicker: 'A LITTLE NOTE FROM MY HEART',
    title: 'I Love You! 🧸',
    message: 'Every moment with you is a celebration. You are the person who makes my world so much brighter. ❤️',
    continue: 'See my little surprise →',
  },
  quiz: {
    kicker: 'QUIZ FOR YOU 😘',
    title: 'A tiny quiz about us',
    questions: quizQuestions,
    wrong: 'Not quite! Try another answer, or keep this choice. 😅',
    right: 'That is right! You know us so well. ❤️',
    complete: 'Yay! You passed the test! You really love me! 🥰💗',
    progress: (current, total) => `Question ${current} of ${total}`,
    reviewTitle: 'Your answers',
    reviewMessage: 'Here are the answers you chose.',
    privacyNotice: 'By continuing, you agree to share these answers with the app administrator. They are stored for up to 48 hours, then automatically deleted. No name or email is collected.',
    save: 'Agree, save answers & continue →',
    skipSave: 'Continue without saving',
    saving: 'Saving your answers...',
    saveError: 'Your answers could not be saved. Please try again.',
  },
  admin: {
    title: 'Quiz responses',
    description: 'Responses are automatically deleted after 48 hours.',
    empty: 'No responses have been submitted in the last 48 hours.',
    loadMore: 'Load more responses',
    loading: 'Loading...',
    close: 'Exit administrator view',
    error: 'Could not load more responses. Please try again.',
  },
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
  loveNotes: {
    kicker: 'A FEW THINGS I ADORE',
    title: 'You make life sweeter',
    message: 'Just a few little reminders of why you are so special to me.',
    cards: [
      { icon: '☀', title: 'Your smile', message: 'It makes even an ordinary day feel brighter.' },
      { icon: '♡', title: 'Your kind heart', message: 'The care you give deserves to be returned.' },
      { icon: '✦', title: 'Your little ways', message: 'You make the simplest moments feel like ours.' },
    ],
    closing: 'You are loved for all the little things that make you, you.',
  },
  better: {
    kicker: 'A PROMISE I WANT TO KEEP',
    title: 'I want to do better',
    message: 'Not just say sorry — make small changes you can actually feel.',
    actions: [
      { number: '01', title: 'Listen first', message: 'Make space for your feelings without rushing past them.' },
      { number: '02', title: 'Be more thoughtful', message: 'Pause, consider you, and choose my words with care.' },
      { number: '03', title: 'Show up consistently', message: 'Make time for us and let my actions back up my words.' },
    ],
  },
  worth: {
    kicker: 'A LITTLE REMINDER',
    title: 'You deserve gentleness',
    message: 'Your feelings are valid. You deserve patience, honesty, and the space to say how you feel.',
    promise: 'I will listen without making you feel rushed. ❤️',
  },
  memory: {
    kicker: 'A MOMENT I KEEP CLOSE',
    title: 'One of my favourite memories',
    message: 'A little note about the kind of moments I hope we keep making together.',
    suggested: 'Mujhe tumhare saath guzare hue chhote chhote pal bohat pyare lagte hain — tumhari hansi, hamari baatein, aur woh sukoon jo tumhare saath mehsoos hota hai. I hope we make many more gentle, happy memories together. ❤️',
    placeholder: 'You can edit this note if you like...',
    preview: 'A little moment worth keeping',
  },
  beforeMeter: {
    kicker: 'WHENEVER YOU FEEL READY',
    title: 'There is no rush',
    message: 'You do not owe me forgiveness before you are ready. Take your time; I am here to listen and make things right.',
    note: 'Your feelings matter more than finishing these screens.',
  },
  care: {
    kicker: 'WHAT WOULD FEEL GOOD?',
    title: 'I want to meet you where you are',
    message: 'Choose what would feel most helpful right now — or skip this and take all the time you need.',
    choices: [
      { id: 'space', icon: '☁', title: 'A little space', detail: 'I can give you room and check in when you are ready.' },
      { id: 'talk', icon: '♡', title: 'A calm talk', detail: 'I will listen first, without trying to rush or fix things.' },
      { id: 'time', icon: '✦', title: 'Time together', detail: 'We can share a gentle moment when it feels right.' },
    ],
    selected: 'Thank you for telling me. I will respect what feels right for you. ❤️',
  },
  plans: {
    kicker: 'A LITTLE IDEA FOR LATER',
    title: 'Whenever you feel ready',
    message: 'No big plans needed. Pick a gentle little idea for some time together — or just keep it as a wish for now.',
    choices: [
      { id: 'tea', icon: '☕', title: 'Chai & a slow chat', detail: 'A warm drink, phones away, and time to really listen to each other.' },
      { id: 'walk', icon: '☀', title: 'A little walk', detail: 'Fresh air, an easy pace, and no pressure to talk until it feels right.' },
      { id: 'movie', icon: '☾', title: 'A cozy movie night', detail: 'A favourite film, something tasty, and a quiet evening together.' },
    ],
    closing: 'Only when it feels right for both of us. ❤️',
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
    greeting: 'My Dearest Golu,',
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
    extras: 'See your little extras →',
    replay: 'Replay',
  },
  extras: {
    title: 'Something for you, my dear love',
    message: 'Pick a little surprise to revisit, or see one last note from my heart.',
    cards: [
      { id: 'quiz', icon: '♡', title: 'Love quiz', detail: `${quizQuestions.length} tiny questions about us.` },
      { id: 'letter', icon: '✉', title: 'Letter', detail: 'A little letter, just for you.' },
      { id: 'special', icon: '✦', title: 'Something special', detail: 'One last reminder that you are loved.' },
      { id: 'video', icon: '▶', title: 'Our video', detail: 'Play your little surprise.' },
    ],
  },
  special: {
    kicker: 'YOU ARE MY FOREVER LOVE 💛',
    title: 'Our little moments',
    message: 'The best memories are the little things we share — and all the lovely moments still to come.',
    memories: ['Your smile makes my day', 'Our little laughs', 'More memories together'],
  },
  video: {
    kicker: 'A LITTLE SURPRISE FOR YOU',
    title: 'A little video, just for you',
    message: 'Let this little moment play and bring a smile to your face. ❤️',
    cardCaption: 'A little memory, just for you ❤️',
    soundHint: 'The video starts muted. Turn on sound using the player controls.',
    description: 'A personal video surprise',
  },
  back: '← Back',
  next: 'Next →',
};

const screen = {
  proposal: 0,
  love: 1,
  quiz: 2,
  apology: 3,
  everything: 4,
  loveNotes: 5,
  better: 6,
  worth: 7,
  memory: 8,
  envelope: 9,
  letter: 10,
  beforeMeter: 11,
  care: 12,
  plans: 13,
  forgiveness: 14,
  final: 15,
  extras: 16,
  special: 17,
  video: 18,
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

const ambientSparkles = [
  { left: '19%', top: '20%', delay: '-1.5s', symbol: '✧' },
  { left: '78%', top: '28%', delay: '-3s', symbol: '✿' },
  { left: '8%', top: '53%', delay: '-4s', symbol: '♡' },
  { left: '88%', top: '63%', delay: '-2s', symbol: '✦' },
  { left: '36%', top: '84%', delay: '-5s', symbol: '✧' },
  { left: '66%', top: '8%', delay: '-2.5s', symbol: '✿' },
  { left: '11%', top: '79%', delay: '-3.5s', symbol: '❀' },
  { left: '92%', top: '34%', delay: '-1s', symbol: '୨୧' },
  { left: '53%', top: '16%', delay: '-4.5s', symbol: '✧' },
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

function PinGate({ pin, onPinChange, onSubmit, hasError, isLoading }) {
  return (
    <section className="pin-screen" aria-labelledby="pin-title">
      <div className="pin-card">
        <div className="pin-heart" aria-hidden="true">♥</div>
        <div className="section-kicker">{content.gate.kicker}</div>
        <h1 className="screen-title" id="pin-title">{content.gate.title}</h1>
        <p className="pin-message">{content.gate.message}</p>
        <form className="pin-form" onSubmit={onSubmit}>
          <label className="pin-label" htmlFor="surprise-pin">{content.gate.instruction}</label>
          <input
            className="pin-input"
            id="surprise-pin"
            type="password"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={12}
            placeholder={content.gate.placeholder}
            value={pin}
            disabled={isLoading}
            onChange={(event) => onPinChange(event.target.value.replace(/\D/g, '').slice(0, 12))}
            aria-invalid={Boolean(hasError)}
            aria-describedby={hasError ? 'pin-error' : undefined}
          />
          {hasError && <p className="pin-error" id="pin-error" role="alert">{hasError}</p>}
          <button className="nav-button nav-primary pin-submit" type="submit" disabled={pin.length < 4 || isLoading}>
            {isLoading ? content.gate.checking : content.gate.submit}
          </button>
        </form>
        <p className="pin-hint"><span aria-hidden="true">♡</span>{content.gate.hint}<span aria-hidden="true">♡</span></p>
      </div>
    </section>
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

function QuizAnswerSummary({ answers }) {
  return (
    <ol className="quiz-review-list">
      {content.quiz.questions.map((question, index) => (
        <li key={question.prompt}>
          <span>{question.prompt}</span>
          <strong>{answers[index] === null ? 'No answer selected' : question.options[answers[index]]}</strong>
        </li>
      ))}
    </ol>
  );
}

function AdminResponses({ responses, hasMore, isLoading, error, onLoadMore, onClose }) {
  return (
    <section className="admin-screen" aria-labelledby="admin-title">
      <div className="section-kicker">ADMINISTRATOR</div>
      <h1 className="screen-title" id="admin-title">{content.admin.title}</h1>
      <p className="expansion-lead">{content.admin.description}</p>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {responses.length === 0 ? (
        <p className="admin-empty">{content.admin.empty}</p>
      ) : (
        <div className="admin-response-list">
          {responses.map((response) => (
            <article className="admin-response" key={response.id}>
              <time dateTime={response.createdAt}>{new Date(response.createdAt).toLocaleString()}</time>
              <ol className="quiz-review-list">
                {response.answers.map((answer) => (
                  <li key={answer.question}>
                    <span>{answer.question}</span>
                    <strong>{answer.answer}</strong>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      )}
      {hasMore && (
        <button className="nav-button nav-secondary" type="button" onClick={onLoadMore} disabled={isLoading}>
          {isLoading ? content.admin.loading : content.admin.loadMore}
        </button>
      )}
      <button className="nav-button nav-primary" type="button" onClick={onClose}>
        {content.admin.close}
      </button>
    </section>
  );
}

function App() {
  const [step, setStep] = useState(screen.proposal);
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [adminMode, setAdminMode] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [adminResponses, setAdminResponses] = useState([]);
  const [adminOffset, setAdminOffset] = useState(0);
  const [adminHasMore, setAdminHasMore] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [proposalStage, setProposalStage] = useState(0);
  const [proposalDeclined, setProposalDeclined] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState(() => Array(content.quiz.questions.length).fill(null));
  const [quizPhase, setQuizPhase] = useState('questions');
  const [isSavingQuiz, setIsSavingQuiz] = useState(false);
  const [quizSaveError, setQuizSaveError] = useState('');
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [forgiveness, setForgiveness] = useState(0);
  const [memory, setMemory] = useState(content.memory.suggested);
  const [careChoice, setCareChoice] = useState('');
  const [planChoice, setPlanChoice] = useState('tea');
  const quizAnswer = quizAnswers[quizQuestion];
  const currentQuestion = content.quiz.questions[quizQuestion];

  const canContinue =
    step !== screen.proposal &&
    (step !== screen.envelope || envelopeOpen) &&
    (step !== screen.forgiveness || forgiveness === 100) &&
    (step !== screen.quiz || (quizPhase === 'questions' && quizAnswer !== null));

  function goNext() {
    if (!canContinue) return;

    if (step === screen.quiz) {
      if (quizQuestion < content.quiz.questions.length - 1) {
        setQuizQuestion((current) => current + 1);
      } else {
        setQuizPhase('review');
      }
      return;
    }

    if (step < screen.special) setStep((current) => current + 1);
  }

  function goBack() {
    if (step === screen.quiz && quizPhase === 'review') {
      setQuizPhase('questions');
      setQuizQuestion(content.quiz.questions.length - 1);
      return;
    }

    if (step === screen.quiz && quizQuestion > 0) {
      setQuizQuestion((current) => current - 1);
      return;
    }

    if (step > screen.proposal) setStep((current) => current - 1);
  }

  function answerNoToProposal() {
    if (proposalStage < content.proposal.stages.length - 1) {
      setProposalStage((current) => current + 1);
      return;
    }

    setProposalDeclined(true);
  }

  function chooseQuizAnswer(answer) {
    setQuizAnswers((current) => current.map((selected, index) => (
      index === quizQuestion ? answer : selected
    )));
  }

  async function saveQuizAnswers() {
    if (isSavingQuiz || quizAnswers.some((answer) => answer === null)) return;

    setIsSavingQuiz(true);
    setQuizSaveError('');

    try {
      const response = await fetch('/api/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: quizAnswers }),
      });
      const result = await response.json();

      if (!response.ok) {
        setQuizSaveError(result.error || content.quiz.saveError);
        return;
      }

      setStep(screen.apology);
    } catch (error) {
      console.error('Unable to save quiz responses', error);
      setQuizSaveError(content.quiz.saveError);
    } finally {
      setIsSavingQuiz(false);
    }
  }

  async function loadMoreAdminResponses() {
    if (!adminCode || adminLoading) return;

    setAdminLoading(true);
    setAdminError('');
    try {
      const response = await fetch(`/api/responses?offset=${adminOffset}`, {
        headers: { Authorization: `Bearer ${adminCode}` },
      });
      const result = await response.json();

      if (!response.ok) {
        setAdminError(result.error || content.admin.error);
        return;
      }

      setAdminResponses((current) => [...current, ...result.responses]);
      setAdminOffset(result.nextOffset);
      setAdminHasMore(result.hasMore);
    } catch (error) {
      console.error('Unable to load quiz responses', error);
      setAdminError(content.admin.error);
    } finally {
      setAdminLoading(false);
    }
  }

  function startQuiz() {
    setQuizQuestion(0);
    setQuizAnswers(Array(content.quiz.questions.length).fill(null));
    setQuizPhase('questions');
    setQuizSaveError('');
    setStep(screen.quiz);
  }

  function replay() {
    setUnlocked(false);
    setAdminMode(false);
    setAdminCode('');
    setAdminResponses([]);
    setPin('');
    setPinError('');
    setStep(screen.proposal);
    setProposalStage(0);
    setProposalDeclined(false);
    setQuizQuestion(0);
    setQuizAnswers(Array(content.quiz.questions.length).fill(null));
    setQuizPhase('questions');
    setEnvelopeOpen(false);
    setForgiveness(0);
    setMemory(content.memory.suggested);
    setCareChoice('');
    setPlanChoice('tea');
  }

  async function unlock(event) {
    event.preventDefault();
    if (pin === content.gate.code) {
      setUnlocked(true);
      setPinError('');
      setStep(screen.proposal);
      return;
    }

    setIsAuthenticating(true);
    setPinError('');
    try {
      const response = await fetch('/api/responses?offset=0', {
        headers: { Authorization: `Bearer ${pin}` },
      });
      const result = await response.json();

      if (!response.ok) {
        setPinError(result.error || content.gate.error);
        return;
      }

      setAdminCode(pin);
      setAdminResponses(result.responses);
      setAdminOffset(result.nextOffset);
      setAdminHasMore(result.hasMore);
      setAdminMode(true);
      setPin('');
    } catch (error) {
      console.error('Unable to open administrator responses', error);
      setPinError(content.gate.adminError);
    } finally {
      setIsAuthenticating(false);
    }
  }

  function closeAdmin() {
    setAdminMode(false);
    setAdminCode('');
    setAdminResponses([]);
    setAdminOffset(0);
    setAdminHasMore(false);
    setAdminError('');
    setPin('');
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
        {ambientSparkles.map((sparkle, index) => (
          <span
            className="ambient-sparkle"
            key={index}
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
            }}
          >
            {sparkle.symbol}
          </span>
        ))}
      </div>

      <div className="app-content">
        <header className="app-header">
          <p className="header-text">{content.header}</p>
          {unlocked && !adminMode && (
            <div className="progress-dots" aria-label={content.stepLabel(step + 1, content.screenCount)}>
              {Array.from({ length: content.screenCount }, (_, index) => (
                <span
                  className={`progress-dot${index === step ? ' is-current' : ''}${index < step ? ' is-complete' : ''}`}
                  key={index}
                  aria-hidden="true"
                />
              ))}
            </div>
          )}
        </header>

        {adminMode ? (
          <AdminResponses
            responses={adminResponses}
            hasMore={adminHasMore}
            isLoading={adminLoading}
            error={adminError}
            onLoadMore={loadMoreAdminResponses}
            onClose={closeAdmin}
          />
        ) : !unlocked ? (
          <PinGate
            pin={pin}
            onPinChange={(value) => {
              setPin(value);
              setPinError('');
            }}
            onSubmit={unlock}
            hasError={pinError}
            isLoading={isAuthenticating}
          />
        ) : (
          <>
            <section className="step-screen" data-step={step} key={step} aria-live="polite">
          {step === screen.proposal && (
            <div className="proposal-screen">
              <div className="section-kicker">{content.proposal.kicker}</div>
              <Bears />
              <h1 className="screen-title">{content.proposal.stages[proposalStage].title}</h1>
              <p className="expansion-lead">{content.proposal.stages[proposalStage].message}</p>
              {proposalDeclined ? (
                <>
                  <p className="proposal-declined" role="status">{content.proposal.declined}</p>
                  <button
                    className="nav-button nav-primary"
                    type="button"
                    onClick={() => setStep(screen.apology)}
                  >
                    {content.proposal.continue}
                  </button>
                </>
              ) : (
                <>
                  <div className="proposal-actions">
                    <button className="nav-button nav-primary" type="button" onClick={() => setStep(screen.love)}>
                      {content.proposal.yes}
                    </button>
                    <button className="nav-button nav-secondary" type="button" onClick={answerNoToProposal}>
                      {content.proposal.no}
                    </button>
                  </div>
                  <button
                    className="proposal-later"
                    type="button"
                    onClick={() => setStep(screen.apology)}
                  >
                    {content.proposal.later}
                  </button>
                </>
              )}
            </div>
          )}

          {step === screen.love && (
            <div className="expansion-screen love-screen">
              <Bears />
              <div className="section-kicker">{content.love.kicker}</div>
              <h1 className="screen-title">{content.love.title}</h1>
              <p className="expansion-lead">{content.love.message}</p>
            </div>
          )}

          {step === screen.quiz && (
            <div className="expansion-screen quiz-screen">
              <div className="section-kicker">{content.quiz.kicker}</div>
              <h1 className="screen-title">
                {quizPhase === 'questions' ? content.quiz.title : content.quiz.reviewTitle}
              </h1>
              {quizPhase === 'questions' && (
                <>
                  <p className="quiz-progress">{content.quiz.progress(quizQuestion + 1, content.quiz.questions.length)}</p>
                  <div className="quiz-card">
                    <h2>{currentQuestion.prompt}</h2>
                    <div className="quiz-options" role="group" aria-label={currentQuestion.prompt}>
                      {currentQuestion.options.map((option, index) => (
                        <button
                          className={`quiz-option${quizAnswer === index ? ' is-selected' : ''}`}
                          key={option}
                          type="button"
                          onClick={() => chooseQuizAnswer(index)}
                          aria-pressed={quizAnswer === index}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  {quizAnswer !== null && (
                    <p className={`quiz-feedback${quizAnswer === currentQuestion.answer ? ' is-correct' : ''}`} role="status">
                      {quizAnswer === currentQuestion.answer
                        ? quizQuestion === content.quiz.questions.length - 1
                          ? content.quiz.complete
                          : content.quiz.right
                        : content.quiz.wrong}
                    </p>
                  )}
                </>
              )}
              {quizPhase === 'review' && (
                <>
                  <p className="expansion-lead">{content.quiz.reviewMessage}</p>
                  <QuizAnswerSummary answers={quizAnswers} />
                  <p className="quiz-privacy-notice">{content.quiz.privacyNotice}</p>
                  {quizSaveError && <p className="quiz-save-error" role="alert">{quizSaveError}</p>}
                  <div className="quiz-save-actions">
                    <button
                      className="nav-button nav-primary"
                      type="button"
                      onClick={saveQuizAnswers}
                      disabled={isSavingQuiz}
                    >
                      {isSavingQuiz ? content.quiz.saving : content.quiz.save}
                    </button>
                    <button
                      className="nav-button nav-secondary"
                      type="button"
                      onClick={() => setStep(screen.apology)}
                      disabled={isSavingQuiz}
                    >
                      {content.quiz.skipSave}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {(step === screen.apology || step === screen.everything) && (
            <div className="story-screen">
              <Bears />
              <h1 className="story-title">{content.steps[step - screen.apology].title}</h1>
              <p className="message-card">{content.steps[step - screen.apology].message}</p>
              <p className="story-whisper">{content.steps[step - screen.apology].whisper}</p>
            </div>
          )}

          {step === screen.loveNotes && (
            <div className="expansion-screen">
              <div className="section-kicker">{content.loveNotes.kicker}</div>
              <h1 className="screen-title">{content.loveNotes.title}</h1>
              <p className="expansion-lead">{content.loveNotes.message}</p>
              <div className="love-note-grid">
                {content.loveNotes.cards.map((card) => (
                  <article className="love-note-card" key={card.title}>
                    <span className="love-note-icon" aria-hidden="true">{card.icon}</span>
                    <h2>{card.title}</h2>
                    <p>{card.message}</p>
                  </article>
                ))}
              </div>
              <p className="expansion-closing">{content.loveNotes.closing}</p>
            </div>
          )}

          {step === screen.better && (
            <div className="expansion-screen">
              <div className="section-kicker">{content.better.kicker}</div>
              <h1 className="screen-title">{content.better.title}</h1>
              <p className="expansion-lead">{content.better.message}</p>
              <div className="action-list">
                {content.better.actions.map((action) => (
                  <article className="action-card" key={action.number}>
                    <span className="action-number">{action.number}</span>
                    <div>
                      <h2>{action.title}</h2>
                      <p>{action.message}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {step === screen.worth && (
            <div className="expansion-screen worth-screen">
              <div className="worth-heart" aria-hidden="true">♡</div>
              <div className="section-kicker">{content.worth.kicker}</div>
              <h1 className="screen-title">{content.worth.title}</h1>
              <p className="worth-message">{content.worth.message}</p>
              <p className="worth-promise">{content.worth.promise}</p>
              <div className="worth-flourish" aria-hidden="true">✦ &nbsp; ♥ &nbsp; ✦</div>
            </div>
          )}

          {step === screen.memory && (
            <div className="expansion-screen memory-screen">
              <div className="memory-heart" aria-hidden="true">✿</div>
              <div className="section-kicker">{content.memory.kicker}</div>
              <h1 className="screen-title">{content.memory.title}</h1>
              <p className="expansion-lead">{content.memory.message}</p>
              <label className="memory-label" htmlFor="shared-memory">Your little memory</label>
              <textarea
                className="memory-input"
                id="shared-memory"
                value={memory}
                onChange={(event) => setMemory(event.target.value)}
                placeholder={content.memory.placeholder}
                rows={3}
                maxLength={180}
              />
              <article className="memory-preview" aria-live="polite">
                <span aria-hidden="true">♡</span>
                <p>{memory.trim() || content.memory.preview}</p>
              </article>
            </div>
          )}

          {step === screen.envelope && (
            <div className="envelope-screen">
              <div className="section-kicker">{content.envelope.kicker}</div>
              <h1 className="screen-title">{content.envelope.heading}</h1>
              <Envelope isOpen={envelopeOpen} onOpen={() => setEnvelopeOpen(true)} />
            </div>
          )}

          {step === screen.letter && (
            <div className="letter-screen">
              <article className="letter-card">
                <h1 className="letter-eyebrow">{content.letter.eyebrow}</h1>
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

          {step === screen.beforeMeter && (
            <div className="expansion-screen before-meter-screen">
              <div className="before-meter-heart" aria-hidden="true">♥</div>
              <div className="section-kicker">{content.beforeMeter.kicker}</div>
              <h1 className="screen-title">{content.beforeMeter.title}</h1>
              <p className="worth-message">{content.beforeMeter.message}</p>
              <div className="soft-note">{content.beforeMeter.note}</div>
            </div>
          )}

          {step === screen.care && (
            <div className="expansion-screen care-screen">
              <div className="section-kicker">{content.care.kicker}</div>
              <h1 className="screen-title">{content.care.title}</h1>
              <p className="expansion-lead">{content.care.message}</p>
              <div className="care-choices" role="group" aria-label="Choose what would feel helpful">
                {content.care.choices.map((choice) => (
                  <button
                    className={`care-choice${careChoice === choice.id ? ' is-selected' : ''}`}
                    key={choice.id}
                    type="button"
                    onClick={() => setCareChoice(choice.id)}
                    aria-pressed={careChoice === choice.id}
                  >
                    <span className="care-choice-icon" aria-hidden="true">{choice.icon}</span>
                    <span className="care-choice-copy">
                      <strong>{choice.title}</strong>
                      <span>{choice.detail}</span>
                    </span>
                    <span className="care-choice-check" aria-hidden="true">♥</span>
                  </button>
                ))}
              </div>
              {careChoice && <p className="care-thanks" role="status">{content.care.selected}</p>}
            </div>
          )}

          {step === screen.plans && (
            <div className="expansion-screen plans-screen">
              <div className="section-kicker">{content.plans.kicker}</div>
              <h1 className="screen-title">{content.plans.title}</h1>
              <p className="expansion-lead">{content.plans.message}</p>
              <div className="plan-choices" role="group" aria-label="Choose a gentle idea for later">
                {content.plans.choices.map((plan) => (
                  <button
                    className={`care-choice plan-choice${planChoice === plan.id ? ' is-selected' : ''}`}
                    key={plan.id}
                    type="button"
                    onClick={() => setPlanChoice(plan.id)}
                    aria-pressed={planChoice === plan.id}
                  >
                    <span className="care-choice-icon" aria-hidden="true">{plan.icon}</span>
                    <span className="care-choice-copy"><strong>{plan.title}</strong></span>
                    <span className="care-choice-check" aria-hidden="true">♥</span>
                  </button>
                ))}
              </div>
              <article className="plan-preview" aria-live="polite">
                <p>{content.plans.choices.find((plan) => plan.id === planChoice)?.detail}</p>
              </article>
              <p className="plan-closing">{content.plans.closing}</p>
            </div>
          )}

          {step === screen.forgiveness && (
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

          {step === screen.final && (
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
              <button className="nav-button nav-primary final-extras-button" type="button" onClick={goNext}>
                {content.final.extras}
              </button>
            </div>
          )}

          {step === screen.extras && (
            <div className="expansion-screen extras-screen">
              <div className="section-kicker">A LITTLE SOMETHING JUST FOR YOU</div>
              <h1 className="screen-title">{content.extras.title}</h1>
              <p className="expansion-lead">{content.extras.message}</p>
              <div className="extras-grid">
                {content.extras.cards.map((card) => (
                  <button
                    className="extra-card"
                    key={card.id}
                    type="button"
                    onClick={() => {
                      if (card.id === 'quiz') {
                        startQuiz();
                      } else {
                        setStep(
                          card.id === 'letter'
                            ? screen.letter
                            : card.id === 'video'
                              ? screen.video
                              : screen.special,
                        );
                      }
                    }}
                  >
                    <span className="extra-card-icon" aria-hidden="true">{card.icon}</span>
                    <strong>{card.title}</strong>
                    <span>{card.detail}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === screen.special && (
            <div className="expansion-screen special-screen">
              <div className="section-kicker">{content.special.kicker}</div>
              <h1 className="screen-title">{content.special.title}</h1>
              <Bears />
              <p className="expansion-lead">{content.special.message}</p>
              <ul className="special-memories">
                {content.special.memories.map((item) => (
                  <li key={item}><span aria-hidden="true">♡</span>{item}</li>
                ))}
              </ul>
              <article className="memory-preview" aria-live="polite">
                <span aria-hidden="true">✦</span>
                <p>{memory.trim() || content.memory.preview}</p>
              </article>
            </div>
          )}

          {step === screen.video && (
            <div className="expansion-screen video-screen">
              <div className="section-kicker">{content.video.kicker}</div>
              <h1 className="screen-title">{content.video.title}</h1>
              <p className="expansion-lead">{content.video.message}</p>
              <div className="video-player-card">
                <video
                  className="surprise-video"
                  src="/video-surprise.mp4"
                  poster="/video-surprise-poster.jpg"
                  aria-label={content.video.description}
                  controls
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                >
                  Your browser does not support video playback.
                </video>
                <p className="video-player-caption">{content.video.cardCaption}</p>
              </div>
              <p className="video-sound-hint">{content.video.soundHint}</p>
            </div>
          )}
            </section>

            <nav className="step-navigation" aria-label="Step navigation">
              {step === screen.proposal ? null : step === screen.quiz && quizPhase === 'review' ? (
                <button className="nav-button nav-secondary" type="button" onClick={goBack}>
                  {content.back}
                </button>
              ) : step === screen.final ? (
                <button className="nav-button nav-primary replay-button" type="button" onClick={replay}>
                  {content.final.replay}
                </button>
              ) : step === screen.special ? (
                <>
                  <button className="nav-button nav-secondary" type="button" onClick={goBack}>
                    {content.back}
                  </button>
                  <button className="nav-button nav-primary" type="button" onClick={goNext}>
                    {content.next}
                  </button>
                </>
              ) : step === screen.video ? (
                <>
                  <button className="nav-button nav-secondary" type="button" onClick={goBack}>
                    {content.back}
                  </button>
                  <button className="nav-button nav-primary" type="button" onClick={replay}>
                    {content.final.replay}
                  </button>
                </>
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
                    {step === screen.love ? content.love.continue : content.next}
                  </button>
                </>
              )}
            </nav>
            <p className="tiny-footer" aria-hidden="true">{content.footer}</p>
          </>
        )}
      </div>
    </main>
  );
}

export default App;
