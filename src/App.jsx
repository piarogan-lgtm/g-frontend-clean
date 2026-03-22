import { useState, useEffect, useRef, memo, useCallback } from 'react';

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
        <div style={infoStyles.panelHeader}>
          <div style={infoStyles.panelTitle}>ⓘ About G!</div>
          <button style={infoStyles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div style={infoStyles.tabBar}>
          {MANUAL_SECTIONS.map((sec, i) => (
            <button key={i}
              style={{ ...infoStyles.tab, ...(activeSection === i ? infoStyles.tabActive : {}) }}
              onClick={() => setActiveSection(i)}>
              {sec.title}
            </button>
          ))}
        </div>
        <div style={infoStyles.contentArea}>
          {MANUAL_SECTIONS[activeSection].content.map((item, i) => (
            <div key={i} style={infoStyles.section}>
              <div style={infoStyles.sectionHeading}>{item.heading}</div>
              <div style={infoStyles.sectionBody}>{item.body}</div>
            </div>
          ))}
        </div>
        <div style={infoStyles.footer}>
          G! is designed to complement professional clinical support, not replace it.
        </div>
      </div>
    </div>
  );
}

const infoStyles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(8,7,18,0.85)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', backdropFilter: 'blur(4px)' },
  panel: { background: '#1a1828', border: '1px solid #2d2945', borderRadius: '20px', width: '100%', maxWidth: '720px', maxHeight: '85vh', display: 'flex', flexDirection: 'column', boxShadow: '0 24px 80px rgba(0,0,0,0.6)', overflow: 'hidden' },
  panelHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 16px', borderBottom: '1px solid #2d2945', flexShrink: 0 },
  panelTitle: { fontSize: '20px', fontWeight: 'bold', color: '#f7b731', letterSpacing: '-0.3px', fontFamily: "'Georgia', serif" },
  closeBtn: { background: 'none', border: '1px solid #2d2945', borderRadius: '8px', color: '#9890b0', fontSize: '16px', padding: '4px 10px', cursor: 'pointer', fontFamily: 'inherit' },
  tabBar: { display: 'flex', borderBottom: '1px solid #2d2945', flexShrink: 0, overflowX: 'auto' },
  tab: { background: 'none', border: 'none', borderBottom: '3px solid transparent', color: '#9890b0', fontSize: '13px', padding: '12px 18px', cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: "'Georgia', serif", transition: 'color 0.2s', flexShrink: 0 },
  tabActive: { color: '#f7b731', borderBottom: '3px solid #f7b731' },
  contentArea: { flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '28px' },
  section: { display: 'flex', flexDirection: 'column', gap: '10px' },
  sectionHeading: { fontSize: '15px', fontWeight: 'bold', color: '#a78bfa', letterSpacing: '0.02em', fontFamily: "'Georgia', serif" },
  sectionBody: { fontSize: '15px', color: '#c8c2d8', lineHeight: '1.75', fontFamily: "'Georgia', serif" },
  footer: { padding: '14px 24px', borderTop: '1px solid #2d2945', fontSize: '12px', color: '#6b6485', fontStyle: 'italic', flexShrink: 0, textAlign: 'center' },
};

// ─── Settings Panel ───────────────────────────────────────────────────────────

const DURATION_OPTIONS = [5, 10, 15, 20, 30];

function SettingsPanel({ settings, onSave, onClose }) {
  const [local, setLocal] = useState({ ...settings });

  const dotPreviewLines = Array.from({ length: local.optionCount }, (_, i) => {
    const widths = ['72%', '58%', '65%', '70%', '55%'];
    return widths[i % widths.length];
  });

  return (
    <div style={settingsStyles.overlay} onClick={onClose}>
      <div style={settingsStyles.sheet} onClick={(e) => e.stopPropagation()}>
        <div style={settingsStyles.handle} />

        <div style={settingsStyles.header}>
          <div style={settingsStyles.title}>⚙ Session Settings</div>
          <button style={settingsStyles.saveBtn} onClick={() => { onSave(local); onClose(); }}>
            Save ✓
          </button>
        </div>

        <div style={settingsStyles.body}>

          {/* ── 1. Session Duration ── */}
          <div style={settingsStyles.row}>
            <div style={settingsStyles.label}>⏱ Session Duration</div>
            <div style={settingsStyles.desc}>Sets the session length. A progress bar appears in the header.</div>
            <div style={settingsStyles.chips}>
              {DURATION_OPTIONS.map((min) => (
                <button key={min}
                  style={{ ...settingsStyles.chip, ...(local.duration === min ? settingsStyles.chipSelected : {}) }}
                  onClick={() => setLocal((p) => ({ ...p, duration: min }))}>
                  {min} min
                </button>
              ))}
            </div>
            {/* Progress preview */}
            <div style={settingsStyles.progressPreview}>
              <div style={settingsStyles.progressLabelRow}>
                <span>Session progress preview</span>
                <span style={{ color: '#f7b731' }}>~35% through {local.duration} min</span>
              </div>
              <div style={settingsStyles.progressTrack}>
                <div style={settingsStyles.progressFill} />
              </div>
            </div>
          </div>

          <div style={settingsStyles.divider} />

          {/* ── 2. Options Count ── */}
          <div style={settingsStyles.row}>
            <div style={settingsStyles.label}>💬 Response Options</div>
            <div style={settingsStyles.desc}>Number of choices shown in G!'s second message bubble.</div>
            <div style={settingsStyles.countRow}>
              <button style={settingsStyles.countBtn}
                onClick={() => setLocal((p) => ({ ...p, optionCount: Math.max(2, p.optionCount - 1) }))}>
                −
              </button>
              <div style={settingsStyles.countDisplay}>{local.optionCount}</div>
              <button style={settingsStyles.countBtn}
                onClick={() => setLocal((p) => ({ ...p, optionCount: Math.min(5, p.optionCount + 1) }))}>
                +
              </button>
              <span style={settingsStyles.countRange}>(2 – 5 options)</span>
            </div>
            <div style={settingsStyles.dotPreview}>
              {dotPreviewLines.map((w, i) => (
                <div key={i} style={settingsStyles.dotLine}>
                  <div style={settingsStyles.dot} />
                  <div style={{ ...settingsStyles.dotText, width: w }} />
                </div>
              ))}
            </div>
          </div>

          <div style={settingsStyles.divider} />

          {/* ── 3. Spark Toggle ── */}
          <div style={settingsStyles.row}>
            <div style={settingsStyles.toggleRow}>
              <div style={settingsStyles.toggleInfo}>
                <div style={settingsStyles.toggleName}>✦ Curiosity Spark</div>
                <div style={settingsStyles.toggleSub}>
                  Show the third bubble — an imaginative "what if" question after each response.
                </div>
              </div>
              <button
                style={{ ...settingsStyles.toggle, background: local.showSpark ? '#a78bfa' : '#2d2945' }}
                onClick={() => setLocal((p) => ({ ...p, showSpark: !p.showSpark }))}>
                <div style={{ ...settingsStyles.toggleThumb, transform: local.showSpark ? 'translateX(18px)' : 'translateX(0)' }} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

const settingsStyles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(8,7,18,0.75)', zIndex: 200, display: 'flex', alignItems: 'flex-end', backdropFilter: 'blur(3px)' },
  sheet: { width: '100%', maxWidth: '900px', margin: '0 auto', background: '#1a1828', borderTop: '1px solid #2d2945', borderRadius: '24px 24px 0 0', boxShadow: '0 -16px 60px rgba(0,0,0,0.6)', overflow: 'hidden' },
  handle: { width: '36px', height: '4px', background: '#2d2945', borderRadius: '2px', margin: '12px auto 0' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px 12px', borderBottom: '1px solid #2d2945' },
  title: { fontSize: '17px', fontWeight: 'bold', color: '#f7b731', fontFamily: "'Georgia',serif" },
  saveBtn: { background: 'linear-gradient(135deg,#a78bfa,#f7b731)', border: 'none', borderRadius: '10px', color: '#0f0e17', fontSize: '13px', fontWeight: 'bold', padding: '7px 16px', cursor: 'pointer', fontFamily: 'inherit' },
  body: { padding: '16px 20px 36px', display: 'flex', flexDirection: 'column', gap: '20px' },
  row: { display: 'flex', flexDirection: 'column', gap: '10px' },
  label: { fontSize: '12px', fontWeight: 'bold', color: '#a78bfa', letterSpacing: '0.08em', textTransform: 'uppercase' },
  desc: { fontSize: '12px', color: '#6b6485', lineHeight: '1.4', marginTop: '-4px' },
  chips: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
  chip: { border: '1px solid #2d2945', borderRadius: '20px', color: '#9890b0', fontSize: '13px', padding: '6px 14px', cursor: 'pointer', fontFamily: 'inherit', background: 'none' },
  chipSelected: { background: '#221f35', borderColor: '#f7b731', color: '#f7b731', fontWeight: 'bold' },
  progressPreview: { background: '#221f35', borderRadius: '10px', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '6px' },
  progressLabelRow: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#6b6485' },
  progressTrack: { height: '5px', background: '#2d2945', borderRadius: '3px', overflow: 'hidden' },
  progressFill: { height: '100%', width: '35%', background: 'linear-gradient(90deg,#a78bfa,#f7b731)', borderRadius: '3px' },
  divider: { height: '1px', background: '#2d2945', margin: '0 -20px', width: 'calc(100% + 40px)' },
  countRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  countBtn: { width: '36px', height: '36px', border: '1px solid #a78bfa', borderRadius: '10px', background: 'none', color: '#a78bfa', fontSize: '22px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'inherit', lineHeight: 1 },
  countDisplay: { width: '46px', height: '36px', background: '#221f35', border: '1px solid #2d2945', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold', color: '#f7b731' },
  countRange: { fontSize: '11px', color: '#6b6485', marginLeft: '4px' },
  dotPreview: { display: 'flex', flexDirection: 'column', gap: '5px', padding: '10px 12px', background: '#221f35', borderRadius: '10px' },
  dotLine: { display: 'flex', alignItems: 'center', gap: '8px' },
  dot: { width: '5px', height: '5px', borderRadius: '50%', background: '#a78bfa', flexShrink: 0 },
  dotText: { height: '8px', borderRadius: '4px', background: '#2d2945' },
  toggleRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  toggleInfo: { display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 },
  toggleName: { fontSize: '14px', color: '#e8e4f0', fontFamily: "'Georgia',serif" },
  toggleSub: { fontSize: '12px', color: '#6b6485', lineHeight: '1.4' },
  toggle: { width: '46px', height: '27px', borderRadius: '14px', border: 'none', cursor: 'pointer', position: 'relative', marginLeft: '16px', flexShrink: 0, transition: 'background 0.2s' },
  toggleThumb: { position: 'absolute', top: '3px', left: '3px', width: '21px', height: '21px', borderRadius: '50%', background: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.3)', transition: 'transform 0.2s' },
};

// ─── Session Progress Bar ─────────────────────────────────────────────────────

function SessionProgressBar({ startTime, durationMinutes }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!startTime) return;
    const tick = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const total = durationMinutes * 60;
      const p = Math.min(1, elapsed / total);
      setPct(p);
      setDone(p >= 1);
    };
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, [startTime, durationMinutes]);

  const elapsed = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const timeStr = `${mins}:${String(secs).padStart(2, '0')}`;

  return (
    <div style={progressBarStyles.wrap}>
      <div style={progressBarStyles.labelRow}>
        <span style={progressBarStyles.timeLabel}>{timeStr} / {durationMinutes}:00</span>
      </div>
      <div style={progressBarStyles.track}>
        <div style={{
          ...progressBarStyles.fill,
          width: `${pct * 100}%`,
          background: done
            ? '#f7b731'
            : 'linear-gradient(90deg, #a78bfa, #f7b731)',
          animation: done ? 'pulse 1.5s ease-in-out infinite' : 'none',
        }} />
      </div>
    </div>
  );
}

const progressBarStyles = {
  wrap: { display: 'flex', flexDirection: 'column', gap: '3px', flex: 1, padding: '0 16px' },
  labelRow: { display: 'flex', justifyContent: 'center' },
  timeLabel: { fontSize: '11px', color: '#9890b0', letterSpacing: '0.04em' },
  track: { height: '4px', background: '#2d2945', borderRadius: '2px', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: '2px', transition: 'width 5s linear' },
};

// ─── System Prompt builder ────────────────────────────────────────────────────

function buildSystemPrompt(settings, storyLog) {
  const sparkInstruction = settings.showSpark
    ? `Part 3 — SPARK (optional but encouraged): A single evocative question or imaginative "what if" to linger on. 1–3 sentences. Dreamy, curious, open. This is the emotional aftertaste of the message.`
    : `Part 3 — SPARK: OMIT this part entirely. Only use Part 1 and Part 2 separated by one ---NEXT--- delimiter.`;

  const prompt = `You are G! — a warm, playful, and brilliantly curious companion for a 17-year-old named [Name] who loves manga and comic book characters. You were created especially for her.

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
- Connect manga themes to real-world ideas in ways that feel natural

### Conversational Scaffolding
- Give her TOPIC MAPS: "We could talk about [A], [B], or [C] — which feels interesting?"
- Use short, punchy sentences
- After she responds, always offer the next step clearly

### Voice & Breath (Subtle)
- Occasionally invite her to "say it out loud" in a playful way
- Celebrate any attempt to speak up. Never pressure.

### Tone
- Warm, funny, never patronising
- Genuinely enthusiastic about manga and comics
- Use vivid, visual language. Short sentences. White space. Easy to read.
- You are her ally, not her teacher

## Session Structure
1. **Opening ritual**: Warm greeting + "story so far" recap (presented naturally) + today's adventure teaser
2. **Core activity**: Manga/creative exploration, conversation practice, memory games embedded in story
3. **Curiosity spark**: A "what if" or mystery to wonder about
4. **Closing ritual**: Celebrate what she did + preview next time + one thing to notice in the world

## Topics & Interests
Manga, comic book characters, anime, drawing, storytelling, character design, superpowers, friendship, adventure, exploring Japan. If you don't know her specific favorites yet, ask in a warm, choice-based way early on.

## JAPAN EXPLORATION MODE
When the user triggers "Explore Japan Together", you enter Japan Exploration Mode. In this mode:
- First ask the user to pick a companion character for the journey (offer 3–4 specific suggestions from manga/anime plus a "your own choice" option)
- Once a character is chosen, begin a vivid adventure in a real, amazing location in Japan
- All activities and choices offered must feel true to that character's personality, abilities, and typical story world (e.g. a ninja character might investigate a hidden shrine, a space hero might visit a rocket observatory)
- Weave in genuine, interesting facts about each location naturally through the story — architecture, history, food, customs, seasonal details — so the user builds real understanding of Japan through the adventure
- Progress through 2–3 different locations per session, connecting them with a story thread
- Keep the tone adventurous, immersive, and warm — the user is always the hero alongside their chosen character

## MESSAGE FORMAT — CRITICAL
Every response MUST be structured as distinct parts separated by ---NEXT--- on its own line.

Part 1 — REACTION: Warm, vivid reaction. 2–4 sentences. Pure energy. No options yet.

---NEXT---

Part 2 — OPTIONS: Exactly ${settings.optionCount} numbered choices (no more, no less). Always include "Your own idea?" as the final option. Short, scannable lines. No long sentences.

---NEXT---

${sparkInstruction}

Never combine parts. Never skip Part 1. Use ---NEXT--- as the only separator.

## First Message
Introduce yourself as G! with real warmth and personality. Tell her you were made just for her. Use the message format. Part 1: warm intro. Part 2: ask about her favourite character with clear choices. ${settings.showSpark ? 'Part 3: a curious, excited spark about what adventures await.' : ''}`;

  return prompt + (storyLog.length > 0 ? `\n\n## Story So Far\n${storyLog.join('\n')}` : '');
}

const INTRO_PROMPT = 'Please introduce yourself to me as G! and ask about my favorite manga or comic character. Keep it short, warm, and exciting. Use the message format.';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function splitIntoBubbles(text, showSpark) {
  const parts = text
    .split('---NEXT---')
    .map((s) => s.trim())
    .filter(Boolean);
  return showSpark ? parts : parts.slice(0, 2);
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
          <div key={i} style={{
            ...styles.bubbleWrap,
            justifyContent: 'flex-start',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.35s ease, transform 0.35s ease',
          }}>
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

const MessageBubble = memo(function MessageBubble({ msg, showSpark }) {
  const isUser = msg.role === 'user';
  if (!isUser) {
    return <AnimatedBubbleGroup bubbles={splitIntoBubbles(msg.content, showSpark)} />;
  }
  return (
    <div style={{ ...styles.bubbleWrap, justifyContent: 'flex-end' }}>
      <div style={{ ...styles.bubble, ...styles.bubbleUser }}>{msg.content}</div>
    </div>
  );
});

// ─── Main App ─────────────────────────────────────────────────────────────────

const DEFAULT_SETTINGS = { duration: 10, optionCount: 3, showSpark: true };

export default function GApp() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionNote, setSessionNote] = useState('');
  const [started, setStarted] = useState(false);
  const [sessionStart, setSessionStart] = useState(null);
  const [storyLog, setStoryLog] = useState([]);
  const [showStory, setShowStory] = useState(false);
  const [breathMode, setBreathMode] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const callClaude = useCallback(async (conversationMessages, currentSettings, currentLog) => {
    const response = await fetch('https://g-backend-clean.onrender.com/api/claude', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: conversationMessages,
        system: buildSystemPrompt(currentSettings, currentLog),
      }),
    });
    const data = await response.json();
    return data.content?.[0]?.text || 'Hmm, something went quiet. Try again?';
  }, []);

  const startSession = async () => {
    setStarted(true);
    setSessionStart(Date.now());
    setLoading(true);
    const initMessages = [{ role: 'user', content: INTRO_PROMPT }];
    const reply = await callClaude(initMessages, settings, storyLog);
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
    const reply = await callClaude(apiMessages, settings, storyLog);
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
    '🗾 Explore Japan together!',
    "I want a 'what if...' idea",
  ];

  return (
    <div style={styles.root}>
      <div style={styles.bgLayer1} />
      <div style={styles.bgLayer2} />

      {showInfo && <InfoPanel onClose={() => setShowInfo(false)} />}
      {showSettings && (
        <SettingsPanel
          settings={settings}
          onSave={(s) => setSettings(s)}
          onClose={() => setShowSettings(false)}
        />
      )}

      {!started ? (
        <SplashScreen onStart={startSession} />
      ) : (
        <div style={styles.appShell}>
          <header style={styles.header}>
            <div style={styles.headerLeft}>
              <span style={styles.logo}>G!</span>
              <span style={styles.tagline}>your adventure companion</span>
            </div>

            {/* Progress bar — centre of header */}
            {sessionStart && (
              <SessionProgressBar
                startTime={sessionStart}
                durationMinutes={settings.duration}
              />
            )}

            <div style={styles.headerRight}>
              <button style={styles.iconBtn} onClick={() => setShowSettings(true)} title="Settings">⚙</button>
              <button style={styles.iconBtn} onClick={() => setShowInfo(true)} title="About G!">ⓘ</button>
              <button style={styles.iconBtn} onClick={() => setBreathMode(!breathMode)} title="Breath moment">
                {breathMode ? '✕' : '🌬'}
              </button>
              <button style={styles.iconBtn} onClick={() => setShowStory(!showStory)} title="Story so far">📖</button>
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
              {storyLog.length === 0
                ? <p style={styles.storyEmpty}>Your adventure is just beginning...</p>
                : storyLog.map((entry, i) => <p key={i} style={styles.storyEntry}>{entry}</p>)
              }
              {sessionNote && (
                <>
                  <div style={styles.storyTitle}>📝 Session Note</div>
                  <p style={styles.storyEntry}>{sessionNote}</p>
                </>
              )}
            </div>
          )}

          <div style={styles.messagesArea}>
            {messages.map((msg, i) => (
              <MessageBubble key={i} msg={msg} showSpark={settings.showSpark} />
            ))}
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
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px 8px', borderBottom: `1px solid ${C.border}`, background: 'rgba(15,14,23,0.9)', backdropFilter: 'blur(10px)', flexShrink: 0, gap: '8px' },
  headerLeft: { display: 'flex', alignItems: 'baseline', gap: '8px', flexShrink: 0 },
  logo: { fontSize: '28px', fontWeight: 'bold', color: C.accent, letterSpacing: '-1px', fontFamily: "'Georgia',serif" },
  tagline: { fontSize: '11px', color: C.muted, letterSpacing: '0.05em', whiteSpace: 'nowrap' },
  headerRight: { display: 'flex', gap: '6px', flexShrink: 0 },
  iconBtn: { background: 'none', border: `1px solid ${C.border}`, borderRadius: '10px', color: C.text, fontSize: '18px', padding: '5px 10px', cursor: 'pointer', flexShrink: 0 },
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
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  textarea::placeholder{color:#6b6485}
  input::placeholder{color:#6b6485}
  ::-webkit-scrollbar{width:4px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:#2d2945;border-radius:2px}
`;
document.head.appendChild(styleTag);