/* ==========================================================================
   TWIN DEMO CONSOLE — scripted homepage demo engine
   Edit SCENARIOS to change the content; the engine adapts automatically.

   Scenario fields:
     tab       Pill label. One or two words.
     headline  Heading above the exchange. One line.
     question  Clinician's question. One sentence — typed out character
               by character at human pace.
     thinking  3–4 terse system-action lines shown with working dots
               before the answer. [] to skip.
     answer    Array of paragraphs; each paragraph = array of tokens:
                 "plain text" | {term:"word"} | {cite:1}
     sources   [{n, label}] chips shown after the answer completes.

   NOTE: scenarios below are illustrative and deliberately unattributed.
   Replace institution/source labels only with partnerships that are
   public. No real patient data is depicted.
   ========================================================================== */
(function () {
  'use strict';

  var SCENARIOS = {

    vascular: {
      tab: 'Vascular',
      headline: 'Pre-operative risk assessment',
      question: 'What are the first steps in assessing this patient\u2019s aneurysm risk?',
      thinking: [
        'Loading twin state \u00b7 last imaging sync 14 days ago',
        'Running haemodynamic flow simulation',
        'Cross-checking against validation cohort'
      ],
      answer: [
        ['Start with the twin\u2019s current ', { term: 'aneurysm' }, ' diameter and growth rate against the last three scans.', { cite: 1 }],
        ['If growth exceeds threshold, the twin runs a full flow simulation to check ', { term: 'wall shear stress' }, ' across the affected segment.', { cite: 2 }],
        ['Anything outside cohort norms is flagged automatically, with the full audit trail attached for the surgical team.']
      ],
      sources: [
        { n: 1, label: 'Validation cohort \u00b7 vascular surgery' },
        { n: 2, label: 'Simulation Lab \u00b7 flow solver' }
      ]
    },

    cardiac: {
      tab: 'Cardiac',
      headline: 'Post-ablation follow-up',
      question: 'Has the twin flagged any arrhythmia recurrence this week?',
      thinking: [
        'Ingesting 7-day wearable ECG stream',
        'Running recurrence detection against twin baseline',
        'Checking result against escalation protocol'
      ],
      answer: [
        ['No ', { term: 'atrial fibrillation' }, ' recurrence markers in the past seven days of ECG data.', { cite: 1 }],
        ['One short run of ', { term: 'PVCs' }, ' was logged \u2014 single morphology, below the escalation threshold.', { cite: 2 }],
        ['Routine review at the scheduled two-week check is sufficient; the decision and its basis are logged to the governance trail.']
      ],
      sources: [
        { n: 1, label: 'Data Harbor \u00b7 wearable ingestion' },
        { n: 2, label: 'Clinic escalation protocol' }
      ]
    },

    neuro: {
      tab: 'Neurology',
      headline: 'Progression monitoring',
      question: 'How is this patient tracking against their predicted progression curve?',
      thinking: [
        'Loading longitudinal twin state',
        'Comparing motor-assessment series against model prediction',
        'Computing deviation and confidence interval'
      ],
      answer: [
        ['The patient is tracking within the twin\u2019s predicted ', { term: 'progression corridor' }, ' \u2014 no significant deviation this quarter.', { cite: 1 }],
        ['The next scheduled assessment will tighten the ', { term: 'confidence interval' }, ' further as new data syncs into the model.', { cite: 2 }],
        ['If deviation emerges, the twin flags it for clinical review before the next routine visit.']
      ],
      sources: [
        { n: 1, label: 'Twin Builder \u00b7 progression model' },
        { n: 2, label: 'Governance & Audit \u00b7 review log' }
      ]
    }
  };

  /* Timing — calm, deliberate pace. The slow thinking phase is intentional:
     it communicates that real computation is happening. */
  var TIMING = {
    typeChar: 46,
    typeJitter: 42,
    punctPause: 280,
    afterQuestion: 900,
    thinkingLine: 1150,
    afterThinking: 850,
    wordStream: 60,
    paraPause: 380,
    beforeSources: 450
  };

  /* ---------------- engine ---------------- */
  var root = document.getElementById('twinDemo');
  if (!root) return;

  var tabsEl = root.querySelector('.twin-tabs');
  var headlineEl = root.querySelector('.twin-headline');
  var qBubble = root.querySelector('.twin-qbubble');
  var thinkingEl = root.querySelector('.twin-thinking');
  var thinkingLines = root.querySelector('.twin-tlines');
  var aPanel = root.querySelector('.twin-apanel');
  var aParas = root.querySelector('.twin-aparas');
  var sourcesEl = root.querySelector('.twin-sources');

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var runToken = 0;
  var started = false;

  Object.keys(SCENARIOS).forEach(function (key) {
    var btn = document.createElement('button');
    btn.className = 'twin-tab';
    btn.type = 'button';
    btn.textContent = SCENARIOS[key].tab;
    btn.dataset.key = key;
    btn.addEventListener('click', function () { playScenario(key); });
    tabsEl.appendChild(btn);
  });

  function setActiveTab(key) {
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      b.classList.toggle('active', b.dataset.key === key);
    });
  }

  function wait(ms) {
    return new Promise(function (r) { setTimeout(r, reducedMotion ? 0 : ms); });
  }

  function typeQuestion(text, token) {
    if (reducedMotion) { qBubble.textContent = text; return Promise.resolve(); }
    var cursor = document.createElement('span');
    cursor.className = 'twin-cursor';
    var textNode = document.createTextNode('');
    qBubble.textContent = '';
    qBubble.appendChild(textNode);
    qBubble.appendChild(cursor);
    var chars = Array.from(text);
    var i = 0;
    return new Promise(function (resolve) {
      function step() {
        if (token !== runToken) { resolve(); return; }
        if (i >= chars.length) {
          setTimeout(function () {
            if (token === runToken) cursor.remove();
            resolve();
          }, 400);
          return;
        }
        var ch = chars[i++];
        textNode.textContent += ch;
        var delay = TIMING.typeChar + Math.random() * TIMING.typeJitter;
        if (',.?!'.indexOf(ch) !== -1) delay += TIMING.punctPause;
        setTimeout(step, delay);
      }
      step();
    });
  }

  async function playThinking(lines, token) {
    if (!lines || !lines.length) return;
    thinkingLines.textContent = '';
    thinkingEl.classList.remove('done');
    thinkingEl.classList.add('show');
    for (var i = 0; i < lines.length; i++) {
      if (token !== runToken) return;
      var d = document.createElement('div');
      d.className = 'twin-tline';
      d.textContent = lines[i];
      var dots = document.createElement('span');
      dots.className = 'twin-tdots';
      d.appendChild(dots);
      thinkingLines.appendChild(d);
      await wait(TIMING.thinkingLine);
      if (token !== runToken) return;
      dots.remove();
    }
    await wait(TIMING.afterThinking);
    if (token !== runToken) return;
    thinkingEl.classList.add('done');
  }

  async function streamAnswer(answer, token) {
    for (var i = 0; i < answer.length; i++) {
      if (token !== runToken) return;
      var p = document.createElement('p');
      p.className = 'twin-para';
      aParas.appendChild(p);
      var tokens = answer[i];
      for (var t = 0; t < tokens.length; t++) {
        if (token !== runToken) return;
        var tok = tokens[t];
        if (typeof tok === 'string') {
          var pieces = tok.split(/(\s+)/);
          for (var w = 0; w < pieces.length; w++) {
            if (token !== runToken) return;
            if (!pieces[w]) continue;
            p.appendChild(document.createTextNode(pieces[w]));
            if (pieces[w].trim()) await wait(TIMING.wordStream);
          }
        } else {
          var s = document.createElement('span');
          if (tok.term) { s.className = 'twin-term'; s.textContent = tok.term; }
          else if (tok.cite) { s.className = 'twin-cite'; s.textContent = tok.cite; }
          p.appendChild(s);
          await wait(TIMING.wordStream);
        }
      }
      if (i < answer.length - 1) await wait(TIMING.paraPause);
    }
  }

  async function playScenario(key) {
    runToken++;
    var token = runToken;
    var s = SCENARIOS[key];

    setActiveTab(key);
    headlineEl.textContent = s.headline;
    qBubble.innerHTML = '&nbsp;';
    thinkingEl.classList.remove('show', 'done');
    thinkingLines.textContent = '';
    aParas.textContent = '';
    sourcesEl.textContent = '';
    aPanel.classList.remove('show');
    sourcesEl.classList.remove('show');

    await typeQuestion(s.question, token);
    if (token !== runToken) return;
    await wait(TIMING.afterQuestion);
    if (token !== runToken) return;

    await playThinking(s.thinking, token);
    if (token !== runToken) return;

    aPanel.classList.add('show');
    await wait(350);
    if (token !== runToken) return;

    await streamAnswer(s.answer, token);
    if (token !== runToken) return;

    (s.sources || []).forEach(function (src) {
      var chip = document.createElement('div');
      chip.className = 'twin-chip';
      var b = document.createElement('b');
      b.textContent = src.n;
      chip.appendChild(b);
      chip.appendChild(document.createTextNode(src.label));
      sourcesEl.appendChild(chip);
    });

    await wait(TIMING.beforeSources);
    if (token !== runToken) return;
    sourcesEl.classList.add('show');
  }

  /* Start only when the console scrolls into view, so every visitor
     sees the question begin typing. Plays once; tabs replay on demand. */
  var firstKey = Object.keys(SCENARIOS)[0];
  setActiveTab(firstKey);
  headlineEl.textContent = SCENARIOS[firstKey].headline;

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !started) {
          started = true;
          playScenario(firstKey);
          io.disconnect();
        }
      });
    }, { threshold: 0.35 });
    io.observe(root);
  } else {
    playScenario(firstKey);
  }
})();
