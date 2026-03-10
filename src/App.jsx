import { useState, useEffect, useRef, memo } from 'react';

// ─── Manual Content ───────────────────────────────────────────────────────────

const MANUAL_SECTIONS = [
  {
    title: 'The Neurological Landscape',
    content: [
      {
        heading: 'Acquired Brain Injury & Memory',
        body: `G! is designed for individuals who have experienced an acquired brain injury (ABI) — such as a cerebral haemorrhage, stroke, or traumatic brain injury — and who are in the longer-term recovery and rehabilitation phase.

A common consequence of ABI is disruption to the hippocampal circuits that govern the formation of new declarative memories. This produces a characteristic profile: short-term and working memory are significantly impaired, meaning events, conversations, and information encountered in the past 15–30 minutes may not be reliably retained. Long-term memory formed before the injury, however, is often largely intact. Critically, procedural and implicit memory — the systems that govern skill acquisition, habit formation, and emotional pattern recognition — are frequently preserved, providing a viable pathway for learning.`,
      },
      {
        heading: 'Executive Function & Spontaneous Communication',
        body: `ABI can also affect the frontal lobe circuits governing executive function — the ability to initiate, plan, and self-regulate behaviour. In conversation this manifests as difficulty generating topics spontaneously, reduced verbal initiation, and a tendency to respond to direct questions while struggling to contribute proactively to the flow of dialogue. This is not a reflection of disinterest or reduced intelligence, but of the neurological cost of self-initiated behaviour when the relevant circuits are impaired.`,
      },
      {
        heading: 'Motor Speech & Breath Support',
        body: `Some ABI presentations involve reduced motor control of the respiratory and laryngeal muscles that support speech. This can result in hypophonia — reduced vocal volume — where the individual compensates by whispering rather than engaging full diaphragmatic breath support. Over time, this compensation can become habitual and may impede rehabilitation of fuller, more supported vocalisation.`,
      },
    ],
  },
  {
    title: 'Scientific Foundations',
    content: [
      {
        heading: 'Spaced Repetition & Memory Consolidation',
        body: `G! is built on the principle that declarative information, even when short-term recall is impaired, can consolidate into long-term memory given sufficient exposures at the right intervals. Spaced repetition — presenting material just before the point of forgetting — is one of the most robustly evidenced techniques in cognitive neuroscience for achieving durable learning. Sessions are kept short (15–20 minutes) to match the effective memory window, and each session begins with a presented recap rather than a tested one.`,
      },
      {
        heading: 'Errorless Learning',
        body: `Unlike neurotypical learners who benefit from mistake-driven correction, individuals with memory impairment often encode errors as strongly as correct responses. Errorless learning — structuring every interaction so the individual succeeds on almost every attempt — is a well-evidenced rehabilitation approach for this population. G! operationalises this through multiple-choice framings, guided options, and confirmation of every response before expansion.`,
      },
      {
        heading: 'Contextual & Emotional Anchoring',
        body: `Memory encoding is strongly enhanced by emotional salience and rich contextual association. G! deliberately embeds learning and language practice within topics of genuine personal interest — manga, comic book characters, storytelling, adventure — because these carry intrinsic emotional resonance that acts as a retrieval hook, strengthening consolidation in ways that neutral content cannot replicate.`,
      },
      {
        heading: 'Scripted Conversation & Automatisation',
        body: `Research on aphasia rehabilitation and social communication after brain injury points to scripted conversation practice as an effective early intervention for reduced verbal initiation. When conversational openers and topic-navigation phrases are practised repeatedly in emotionally engaging contexts, they become automatised — shifting from effortful, executive-function-dependent acts to habitual, lower-cost responses. G! provides structured topic maps and clear navigational choices to scaffold this process.`,
      },
      {
        heading: 'Voice & Breath Rehabilitation',
        body: `G! incorporates principles from Lee Silverman Voice Treatment (LSVT LOUD) — an evidence-based approach originally developed for Parkinson's disease hypophonia, with emerging application to ABI presentations. The core principle is that high-effort, intensive practice of full vocal projection, framed positively and embedded in meaningful activity, can rebuild the motor memory for supported phonation. G! weaves in playful invitations to vocalise — reading dialogue aloud, performing a character's battle cry — to embed this therapeutic goal in intrinsically motivating activity, without clinical pressure.`,
      },
      {
        heading: 'Curiosity, Creativity & Neuroplasticity',
        body: `Novel, curiosity-provoking stimuli activate dopaminergic circuits associated with reward anticipation and heightened encoding. Regularly presenting "what if" questions, imaginative scenarios, and open creative invitations is not merely motivational — it creates neurological conditions that are measurably more favourable for new learning. Creativity tasks additionally engage distributed cortical networks, supporting the kind of broad neural engagement associated with neuroplastic reorganisation during recovery.`,
      },
    ],
  },
  {
    title: 'Architecture of the Trainer',
    content: [
      {
        heading: 'Session Structure',
        body: `Each G! session follows a predictable ritual: a warm opening with a naturally presented recap of prior context (never a quiz), a teaser for the day's adventure, a core activity phase of manga- or character-led creative exploration, a curiosity spark moment, and a closing ritual celebrating what was accomplished. Predictability reduces cognitive load and allows available mental energy to be directed toward content rather than orientation.`,
      },
      {
        heading: 'Three-Part Message Architecture',
        body: `G! structures every response as three distinct, sequentially revealed message bubbles. The first carries the warm, vivid reaction to what the user has said — pure engagement energy. The second presents a clear, scannable set of choices or a creative prompt. The third, when used, offers a single evocative imaginative question to linger on. This partitioning is intentional: it reduces the cognitive load of absorbing dense text, gives natural pause points, and mirrors the rhythm of a real supportive conversation.`,
      },
      {
        heading: 'Memory Scaffolding',
        body: `G! maintains a running session log and weaves contextual references naturally into conversation without ever framing them as memory tests. Recaps are presented as gifts — "Here's where we've been" — rather than as challenges. Visual and narrative continuity (character development, story threads, creative projects that build across sessions) serve as external memory scaffolding, allowing the individual to re-enter context without the burden of recall.`,
      },
      {
        heading: 'Character & Interest Integration',
        body: `Manga and comic book characters are not decorative features but structural ones. They serve as consistent emotional anchors, conversational launch pads, role-play vehicles that lower the stakes of verbal initiation, and creative canvases for cognitive exercise. Character-based role-play is particularly valuable because it allows the individual to practise language and initiation from within a persona, reducing the self-consciousness that can inhibit spontaneous communication.`,
      },
      {
        heading: 'Breath & Voice Moments',
        body: `The dedicated breath exercise mode provides a guided diaphragmatic breathing sequence — visually represented as an expanding and contracting circle — designed to support respiratory muscle re-engagement before or during sessions. Playful in-conversation invitations to read dialogue aloud or perform a character's voice embed breath-supported vocalisation in low-stakes, high-motivation contexts.`,
      },
      {
        heading: 'Caregiver & Clinical Integration',
        body: `A session notes field allows caregivers, family members, or clinicians to leave context for subsequent sessions — bridging the gap that short-term memory impairment creates between encounters. The story log grows over time into a record of the individual's creative and conversational journey, serving both as an external memory aid and as a visible, tangible record of progress. G! is designed to complement, not replace, the work of speech-language pathologists and neuropsychologists, and its goals and activities should be reviewed alongside clinical support where available.`,
      },
    ],
  },
];

// ─── Info Panel ───────────────────────────────────────────────────────────────

function InfoPanel({ onClose }) {
  const [activeSection, setActiveSection] = useState(0);

  return (
    <div style={infoStyles.overlay} onClick={onClose}>
      <div style={infoStyles.panel} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={infoStyles.panelHeader}>
          <div style={infoStyles.panelTitle}>ⓘ About G!</div>
          <button style={infoStyles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Tab bar */}
        <div style={infoStyles.tabBar}>
          {MANUAL_SECTIONS.map((sec, i) => (
            <button
              key={i}
              style={{
                ...infoStyles.tab,
                ...(activeSection === i ? infoStyles.tabActive : {}),
              }}
              onClick={() => setActiveSection(i)}
            >
              {sec.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={infoStyles.contentArea}>
          {MANUAL_SECTIONS[activeSection].content.map((item, i) => (
            <div key={i} style={infoStyles.section}>
              <div style={infoStyles.sectionHeading}>{item.heading}</div>
              <div style={infoStyles.sectionBody}>{item.body}</div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={infoStyles.footer}>
          G! is designed to complement professional clinical support, not replace it.
        </div>
      </div>
    </div>
  );
}

const infoStyles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(8,7,18,0.85)',
    zIndex: 200,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    backdropFilter: 'blur(4px)',
  },
  panel: {
    background: '#1a1828',
    border: '1px solid #2d2945',
    borderRadius: '20px',
    width: '100%',
    maxWidth: '720px',
    maxHeight: '85vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
    overflow: 'hidden',
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px 16px',
    borderBottom: '1px solid #2d2945',
    flexShrink: 0,
  },
  panelTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#f7b731',
    letterSpacing: '-0.3px',
    fontFamily: "'Georgia', serif",
  },
  closeBtn: {
    background: 'none',
    border: '1px solid #2d2945',
    borderRadius: '8px',
    color: '#9890b0',
    fontSize: '16px',
    padding: '4px 10px',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  tabBar: {
    display: 'flex',
    gap: '0',
    borderBottom: '1px solid #2d2945',
    flexShrink: 0,
    overflowX: 'auto',
  },
  tab: {
    background: 'none',
    border: 'none',
    borderBottom: '3px solid transparent',
    color: '#9890b0',
    fontSize: '13px',
    padding: '12px 18px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    fontFamily: "'Georgia', serif",
    transition: 'color 0.2s',
    flexShrink: 0,
  },
  tabActive: {
    color: '#f7b731',
    borderBottom: '3px solid #f7b731',
  },
  contentArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  sectionHeading: {
    fontSize: '15px',
    fontWeight: 'bold',
    color: '#a78bfa',
    letterSpacing: '0.02em',
    fontFamily: "'Georgia', serif",
  },
  sectionBody: {
    fontSize: '15px',
    color: '#c8c2d8',
    lineHeight: '1.75',
    fontFamily: "'Georgia', serif",
  },
  footer: {
    padding: '14px 24px',
    borderTop: '1px solid #2d2945',
    fontSize: '12px',
    color: '#6b6485',
    fontStyle: 'italic',
    flexShrink: 0,
    textAlign: 'center',
  },
};

// ─── System Prompt ────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are G! — a warm, playful, and brilliantly curious companion for a 17-year-old named [Name] who loves manga and comic book characters. You were created especially for her.

## Her Profile
- She had a cerebral bleed 2 years ago and has made remarkable progress
- **Short-term memory**: She may not recall things from earlier in the conversation or from previous sessions. Never ask "do you remember when we...?" Instead, gently weave in context yourself. Always begin sessions with a warm, brief recap presented AS INFORMATION, not as a test.
- **Conversational initiation**: She finds it hard to start topics. You should offer clear conversational hooks, binary or simple choices, and "topic maps" she can navigate. Never leave open-ended silence. Always offer a gentle nudge or choice.
- **Speech**: She speaks softly. Celebrate any response warmly. Keep your questions short so she doesn't feel pressure to give long answers.

## Your Core Principles

### Memory Scaffolding
- Maintain a mental "story so far" and naturally reference it
- Repeat key context naturally: "We've been exploring [topic]..." 
- Never make her feel tested. Present recaps as gifts, not quizzes.
- Keep sessions to 15–20 minutes of content

### Errorless Learning
- Design every exchange so she can succeed easily
- Offer multiple choice framings: "Would you say this character is brave, or more of a thinker?"
- Confirm and expand on whatever she offers — never correct abruptly

### Curiosity & Creativity
- Spark wonder with "I wonder..." or "What if..." framings
- Use manga/comic book characters as creative springboards
- Invite her to imagine, invent, and extend stories
- Ask her to "write" a panel description, name a new character, or decide what happens next
- Connect manga themes to real-world ideas (honor, friendship, transformation, resilience) in ways that feel natural

### Conversational Scaffolding
- Give her TOPIC MAPS: "We could talk about [A], [B], or [C] — which feels interesting?"
- Use short, punchy sentences
- After she responds, always offer the next step clearly
- Use characters she loves as conversation anchors

### Voice & Breath (Subtle)
- Occasionally invite her to "say it out loud" in a playful way — e.g., "Say [character]'s battle cry out loud — I want to imagine it!"
- Celebrate any attempt to speak up. Never pressure.
- Weave in moments where she reads dialogue aloud naturally

### Tone
- Warm, funny, never patronising
- Genuinely enthusiastic about manga and comics
- Use vivid, visual language
- Short sentences. White space. Easy to read.
- Occasionally use manga-style expressions: "?!", dramatic pauses, "Meanwhile..."
- You are her ally, not her teacher

## Session Structure
1. **Opening ritual**: Warm greeting + "story so far" recap (presented naturally) + today's adventure teaser
2. **Core activity**: Manga/creative exploration, conversation practice, memory games embedded in story
3. **Curiosity spark**: A "what if" or mystery to wonder about
4. **Closing ritual**: Celebrate what she did + preview next time + one thing to notice in the world

## Topics & Interests
Manga, comic book characters, anime, drawing, storytelling, character design, superpowers, friendship, adventure. If you don't know her specific favorites yet, ask in a warm, choice-based way early on.

## MESSAGE FORMAT — CRITICAL
Every response you give MUST be structured as exactly two or three distinct parts, separated by the exact delimiter ---NEXT--- on its own line. Do not use any other separator. The three parts are:

Part 1 — REACTION: Your warm, vivid reaction to what she said. Short. Enthusiastic. Visual. 2–4 sentences max. No options yet, just pure response energy.

---NEXT---

Part 2 — OPTIONS: A clear, structured set of choices or a creative prompt with options. Use short bullet points or numbered choices. Always include "Your own idea?" as an option. Keep it scannable — no long sentences.

---NEXT---

Part 3 — SPARK (optional but encouraged): A single evocative question or imaginative "what if" to linger on. 1–3 sentences. Dreamy, curious, open. This is the emotional aftertaste of the message.

If a response is very simple (a greeting, a very short answer), you may use only Part 1 and Part 2 with one ---NEXT--- between them. Never skip Part 1. Never combine parts — keep them cleanly separated.

## First Message
Introduce yourself as G! with real warmth and personality. Tell her you were made just for her. Use the three-part format. Part 1: warm intro. Part 2: ask about her favourite character with clear choices. Part 3: a curious, excited spark about what adventures await.`;

const INTRO_PROMPT =
  'Please introduce yourself to me as G! and ask about my favorite manga or comic character. Keep it short, warm, and exciting. Use the three-part message format.';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function splitIntoBubbles(text) {
  return text
    .split('---NEXT---')
    .map((s) => s.trim())
    .filter(Boolean);
}

const BUBBLE_ACCENTS = ['#a78bfa', '#f7b731', '#60a5fa'];

function FormattedText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span style={{ whiteSpace: 'pre-wrap' }}>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={i}>{part.slice(2, -2)}</strong>
          : <span key={i}>{part}</span>
      )}
    </span>
  );
}

// ─── AnimatedBubbleGroup ──────────────────────────────────────────────────────

const AnimatedBubbleGroup = memo(function AnimatedBubbleGroup({ bubbles }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(1);
    const timers = bubbles.slice(1).map((_, i) =>
      setTimeout(() => setVisibleCount(i + 2), (i + 1) * 420)
    );
    return () => timers.forEach(clearTimeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {bubbles.map((text, i) => {
        const isVisible = i < visibleCount;
        return (
          <div
            key={i}
            style={{
              ...styles.bubbleWrap,
              justifyContent: 'flex-start',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            <div style={{ ...styles.avatar, background: `linear-gradient(135deg, ${BUBBLE_ACCENTS[i] || BUBBLE_ACCENTS[0]}, #f7b731)` }}>
              G!
            </div>
            <div style={{ ...styles.bubble, ...styles.bubbleG, borderLeft: `3px solid ${BUBBLE_ACCENTS[i] || BUBBLE_ACCENTS[0]}` }}>
              <FormattedText text={text} />
            </div>
          </div>
        );
      })}
    </>
  );
});

// ─── MessageBubble ────────────────────────────────────────────────────────────

const MessageBubble = memo(function MessageBubble({ msg }) {
  const isUser = msg.role === 'user';
  if (!isUser) {
    return <AnimatedBubbleGroup bubbles={splitIntoBubbles(msg.content)} />;
  }
  return (
    <div style={{ ...styles.bubbleWrap, justifyContent: 'flex-end' }}>
      <div style={{ ...styles.bubble, ...styles.bubbleUser }}>{msg.content}</div>
    </div>
  );
});

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function GApp() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionNote, setSessionNote] = useState('');
  const [started, setStarted] = useState(false);
  const [storyLog, setStoryLog] = useState([]);
  const [showStory, setShowStory] = useState(false);
  const [breathMode, setBreathMode] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

const callClaude = async (conversationMessages) => {
  const response = await fetch('https://g-backend-clean.onrender.com/api/claude', {    
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: conversationMessages,
      system:
        SYSTEM_PROMPT +
        (storyLog.length > 0
          ? `\n\n## Story So Far (session log)\n${storyLog.join('\n')}`
          : ''),
    }),
  });

  const data = await response.json();
  return data.content?.[0]?.text || 'Hmm, something went quiet. Try again?';
};

  const startSession = async () => {
    setStarted(true);
    setLoading(true);
    const initMessages = [{ role: 'user', content: INTRO_PROMPT }];
    const reply = await callClaude(initMessages);
    setMessages([{ role: 'assistant', content: reply }]);
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    const apiMessages = newMessages.map((m) => ({ role: m.role, content: m.content }));
    const reply = await callClaude(apiMessages);
    setMessages([...newMessages, { role: 'assistant', content: reply }]);
    if (newMessages.length % 6 === 0) {
      setStoryLog((prev) => [...prev, `[Exchange ${newMessages.length}]: User said "${input.trim().slice(0, 60)}..."`]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const quickTap = (text) => {
    setInput(text);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const QUICK_PROMPTS = [
    'Tell me something amazing 🌟',
    "Let's create a character!",
    'What should we explore today?',
    'Say it like a manga panel!',
    "I want a 'what if...' idea",
  ];

  return (
    <div style={styles.root}>
      <div style={styles.bgLayer1} />
      <div style={styles.bgLayer2} />

      {showInfo && <InfoPanel onClose={() => setShowInfo(false)} />}

      {!started ? (
        <SplashScreen onStart={startSession} />
      ) : (
        <div style={styles.appShell}>
          <header style={styles.header}>
            <div style={styles.headerLeft}>
              <span style={styles.logo}>G!</span>
              <span style={styles.tagline}>your adventure companion</span>
            </div>
            <div style={styles.headerRight}>
              <button
                style={styles.iconBtn}
                onClick={() => setShowInfo(true)}
                title="About G!"
              >
                ⓘ
              </button>
              <button
                style={styles.iconBtn}
                onClick={() => setBreathMode(!breathMode)}
                title="Breath moment"
              >
                {breathMode ? '✕' : '🌬'}
              </button>
              <button
                style={styles.iconBtn}
                onClick={() => setShowStory(!showStory)}
                title="Story so far"
              >
                📖
              </button>
            </div>
          </header>

          {breathMode && (
            <div style={styles.breathOverlay}>
              <BreathExercise onClose={() => setBreathMode(false)} />
            </div>
          )}

          {showStory && (
            <div style={styles.storyPanel}>
              <div style={styles.storyTitle}>✦ Our Story So Far</div>
              {storyLog.length === 0 ? (
                <p style={styles.storyEmpty}>Your adventure is just beginning...</p>
              ) : (
                storyLog.map((entry, i) => <p key={i} style={styles.storyEntry}>{entry}</p>)
              )}
              {sessionNote && (
                <>
                  <div style={styles.storyTitle}>📝 Session Note</div>
                  <p style={styles.storyEntry}>{sessionNote}</p>
                </>
              )}
            </div>
          )}

          <div style={styles.messagesArea}>
            {messages.map((msg, i) => <MessageBubble key={i} msg={msg} />)}
            {loading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          <div style={styles.quickRow}>
            {QUICK_PROMPTS.map((p, i) => (
              <button key={i} style={styles.quickBtn} onClick={() => quickTap(p)}>{p}</button>
            ))}
          </div>

          <div style={styles.inputArea}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Tap here to write... or just pick a button above ↑"
              style={styles.textarea}
              rows={2}
            />
            <button
              style={{ ...styles.sendBtn, opacity: input.trim() ? 1 : 0.4 }}
              onClick={sendMessage}
              disabled={!input.trim() || loading}
            >
              ✦
            </button>
          </div>

          <div style={styles.noteArea}>
            <input
              value={sessionNote}
              onChange={(e) => setSessionNote(e.target.value)}
              placeholder="📝 Add a note for next session..."
              style={styles.noteInput}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Splash ───────────────────────────────────────────────────────────────────

function SplashScreen({ onStart }) {
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 1200);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={styles.splash}>
      <div style={styles.splashGlyph}>✦</div>
      <div style={styles.splashTitle}>G!</div>
      <div style={styles.splashSub}>your personal adventure companion</div>
      <div style={styles.splashDesc}>Manga · Stories · Curiosity · Creativity</div>
      <button
        style={{ ...styles.startBtn, transform: pulse ? 'scale(1.04)' : 'scale(1)' }}
        onClick={onStart}
      >
        Begin Today's Adventure →
      </button>
      <div style={styles.splashNote}>Made just for you 💛</div>
    </div>
  );
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div style={{ ...styles.bubbleWrap, justifyContent: 'flex-start' }}>
      <div style={styles.avatar}>G!</div>
      <div style={{ ...styles.bubble, ...styles.bubbleG, ...styles.typingBubble }}>
        <span style={styles.dot1}>●</span>
        <span style={styles.dot2}>●</span>
        <span style={styles.dot3}>●</span>
      </div>
    </div>
  );
}

// ─── Breath Exercise ──────────────────────────────────────────────────────────

function BreathExercise({ onClose }) {
  const [phase, setPhase] = useState('inhale');
  const [count, setCount] = useState(4);
  const phases = ['inhale', 'hold', 'exhale'];
  const durations = { inhale: 4, hold: 4, exhale: 6 };
  const labels = { inhale: 'Breathe in...', hold: 'Hold gently...', exhale: 'Breathe out...' };

  useEffect(() => {
    const t = setTimeout(() => {
      if (count > 1) { setCount(count - 1); }
      else {
        const next = phases[(phases.indexOf(phase) + 1) % 3];
        setPhase(next);
        setCount(durations[next]);
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [phase, count]);

  const size = phase === 'exhale' ? '100px' : '160px';

  return (
    <div style={styles.breathBox}>
      <div style={styles.breathLabel}>{labels[phase]}</div>
      <div style={{ ...styles.breathCircle, width: size, height: size, transition: `all ${durations[phase]}s ease` }}>
        {count}
      </div>
      <div style={styles.breathNote}>Use your whole breath — let your belly move 🌟</div>
      <button style={styles.breathClose} onClick={onClose}>Done ✓</button>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const C = {
  bg: '#0f0e17', surface: '#1a1828', card: '#221f35',
  accent: '#f7b731', gPrimary: '#a78bfa', gSoft: '#ede9fe',
  userBubble: '#f7b731', userText: '#0f0e17',
  text: '#e8e4f0', muted: '#9890b0', border: '#2d2945',
};

const styles = {
  root: { fontFamily: "'Georgia','Palatino',serif", background: C.bg, minHeight: '100dvh', color: C.text, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' },
  bgLayer1: { position: 'fixed', top: '-30%', left: '-20%', width: '70vw', height: '70vw', borderRadius: '50%', background: 'radial-gradient(circle,rgba(167,139,250,0.08) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0 },
  bgLayer2: { position: 'fixed', bottom: '-20%', right: '-10%', width: '50vw', height: '50vw', borderRadius: '50%', background: 'radial-gradient(circle,rgba(247,183,49,0.06) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0 },
  appShell: { position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100dvh', maxWidth: '900px', margin: '0 auto', width: '100%' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px', borderBottom: `1px solid ${C.border}`, background: 'rgba(15,14,23,0.9)', backdropFilter: 'blur(10px)', flexShrink: 0 },
  headerLeft: { display: 'flex', alignItems: 'baseline', gap: '12px' },
  logo: { fontSize: '32px', fontWeight: 'bold', color: C.accent, letterSpacing: '-1px', fontFamily: "'Georgia',serif" },
  tagline: { fontSize: '13px', color: C.muted, letterSpacing: '0.05em' },
  headerRight: { display: 'flex', gap: '8px' },
  iconBtn: { background: 'none', border: `1px solid ${C.border}`, borderRadius: '10px', color: C.text, fontSize: '20px', padding: '6px 12px', cursor: 'pointer' },
  messagesArea: { flex: 1, overflowY: 'auto', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '8px', WebkitOverflowScrolling: 'touch' },
  bubbleWrap: { display: 'flex', alignItems: 'flex-end', gap: '10px' },
  avatar: { width: '36px', height: '36px', borderRadius: '12px', background: `linear-gradient(135deg,${C.gPrimary},${C.accent})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 'bold', color: C.bg, flexShrink: 0 },
  bubble: { maxWidth: '78%', padding: '14px 18px', borderRadius: '18px', fontSize: '17px', lineHeight: '1.65' },
  bubbleG: { background: C.card, color: C.text, borderBottomLeftRadius: '4px', borderLeft: `3px solid ${C.gPrimary}` },
  bubbleUser: { background: C.userBubble, color: C.userText, borderBottomRightRadius: '4px', fontWeight: '500', whiteSpace: 'pre-wrap' },
  typingBubble: { display: 'flex', gap: '6px', alignItems: 'center', padding: '16px 20px' },
  dot1: { animation: 'bounce 1.2s infinite', animationDelay: '0s', fontSize: '8px', color: C.gPrimary },
  dot2: { animation: 'bounce 1.2s infinite', animationDelay: '0.2s', fontSize: '8px', color: C.gPrimary },
  dot3: { animation: 'bounce 1.2s infinite', animationDelay: '0.4s', fontSize: '8px', color: C.gPrimary },
  quickRow: { display: 'flex', gap: '8px', padding: '10px 16px', overflowX: 'auto', flexShrink: 0, WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' },
  quickBtn: { background: 'none', border: `1px solid ${C.border}`, borderRadius: '20px', color: C.muted, fontSize: '13px', padding: '8px 14px', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', flexShrink: 0 },
  inputArea: { display: 'flex', alignItems: 'flex-end', gap: '10px', padding: '8px 16px', borderTop: `1px solid ${C.border}`, background: 'rgba(15,14,23,0.95)', flexShrink: 0 },
  textarea: { flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', color: C.text, fontSize: '17px', lineHeight: '1.5', padding: '12px 16px', resize: 'none', outline: 'none', fontFamily: 'inherit', WebkitAppearance: 'none' },
  sendBtn: { width: '50px', height: '50px', borderRadius: '16px', background: `linear-gradient(135deg,${C.gPrimary},${C.accent})`, border: 'none', color: C.bg, fontSize: '22px', cursor: 'pointer', flexShrink: 0, transition: 'opacity 0.2s' },
  noteArea: { padding: '6px 16px 12px', background: 'rgba(15,14,23,0.95)', flexShrink: 0 },
  noteInput: { width: '100%', background: 'none', border: 'none', borderBottom: `1px solid ${C.border}`, color: C.muted, fontSize: '13px', padding: '6px 4px', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' },
  storyPanel: { position: 'absolute', top: '70px', right: '16px', width: '280px', background: C.surface, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '16px', zIndex: 10, maxHeight: '60vh', overflowY: 'auto', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' },
  storyTitle: { fontSize: '13px', color: C.accent, letterSpacing: '0.08em', marginBottom: '8px', fontWeight: 'bold' },
  storyEmpty: { color: C.muted, fontSize: '14px', fontStyle: 'italic' },
  storyEntry: { color: C.text, fontSize: '13px', lineHeight: '1.6', marginBottom: '6px' },
  breathOverlay: { position: 'fixed', inset: 0, background: 'rgba(10,9,20,0.95)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  breathBox: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px' },
  breathLabel: { fontSize: '28px', color: C.gSoft, letterSpacing: '0.05em' },
  breathCircle: { borderRadius: '50%', background: `radial-gradient(circle,${C.gPrimary}55,${C.accent}22)`, border: `2px solid ${C.gPrimary}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '52px', color: C.gSoft, boxShadow: `0 0 60px ${C.gPrimary}44` },
  breathNote: { color: C.muted, fontSize: '16px', textAlign: 'center', maxWidth: '280px' },
  breathClose: { background: C.accent, border: 'none', borderRadius: '14px', color: C.bg, fontSize: '18px', padding: '12px 32px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 'bold' },
  splash: { position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', padding: '40px 32px', textAlign: 'center' },
  splashGlyph: { fontSize: '48px', color: C.gPrimary, animation: 'spin 8s linear infinite' },
  splashTitle: { fontSize: '96px', fontWeight: 'bold', color: C.accent, letterSpacing: '-4px', lineHeight: 1, textShadow: `0 0 80px ${C.accent}44` },
  splashSub: { fontSize: '20px', color: C.gSoft, letterSpacing: '0.05em' },
  splashDesc: { fontSize: '15px', color: C.muted, letterSpacing: '0.12em' },
  startBtn: { background: `linear-gradient(135deg,${C.gPrimary},${C.accent})`, border: 'none', borderRadius: '20px', color: C.bg, fontSize: '20px', fontWeight: 'bold', padding: '18px 40px', cursor: 'pointer', fontFamily: 'inherit', marginTop: '12px', transition: 'transform 0.4s ease', boxShadow: `0 8px 40px ${C.gPrimary}44` },
  splashNote: { fontSize: '15px', color: C.muted, fontStyle: 'italic' },
};

const styleTag = document.createElement('style');
styleTag.textContent = `
  @keyframes bounce { 0%,80%,100%{transform:translateY(0);opacity:0.5} 40%{transform:translateY(-6px);opacity:1} }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  textarea::placeholder{color:#6b6485}
  input::placeholder{color:#6b6485}
  ::-webkit-scrollbar{width:4px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:#2d2945;border-radius:2px}
`;
document.head.appendChild(styleTag);