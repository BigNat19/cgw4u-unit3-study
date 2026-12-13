(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const COLORS = ["var(--t1)", "var(--t2)", "var(--t3)", "var(--t4)", "var(--t5)"];
const topicName = id => (TOPICS.find(t => t.id === id) || {}).title || "All topics";
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("cgw4u3:" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("cgw4u3:" + k, JSON.stringify(v)); } catch {} }
};

/* ---------- Tabs ---------- */
function showView(v) {
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === v));
  $$(".view").forEach(s => s.classList.toggle("active", s.id === "view-" + v));
  history.replaceState(null, "", "#" + v);
  window.scrollTo(0, 0);
}
$$(".tab").forEach(t => t.addEventListener("click", () => showView(t.dataset.view)));

/* ---------- Study guide ---------- */
const known = new Set(store.get("known", []));
const total = TOPICS.reduce((n, t) => n + t.concepts.length, 0);
function renderStudy() {
  const notes = $("#notes"), toc = $("#toc");
  notes.innerHTML = ""; toc.innerHTML = "";
  TOPICS.forEach((t, i) => {
    const sec = document.createElement("section");
    sec.className = "topic"; sec.id = t.id; sec.style.setProperty("--tc", COLORS[i]);
    sec.innerHTML = `<div class="topic-head"><div class="num">Part ${t.num}</div><h2>${t.title}</h2><p class="big">${t.big}</p></div>`;
    const g = document.createElement("div"); g.className = "tgroup";
    g.innerHTML = `<a href="#${t.id}">${t.num}. ${t.title}</a><ul></ul>`;
    t.concepts.forEach(c => {
      const id = t.id + "-" + slug(c.name);
      const d = document.createElement("details");
      d.className = "concept"; d.id = id; d.dataset.text = (c.name + " " + c.html.replace(/<[^>]+>/g, " ")).toLowerCase();
      d.innerHTML = `<summary><span>${c.name}</span><span class="k">Known</span></summary>
        <div class="cbody">${c.html}<button class="btn ghost know-btn"></button></div>`;
      const btn = $(".know-btn", d);
      const sync = () => {
        const k = known.has(id);
        d.classList.toggle("is-known", k);
        btn.textContent = k ? "✓ Marked as known (undo)" : "I know this";
        const link = toc.querySelector(`a[href="#${id}"]`); if (link) link.classList.toggle("known", k);
        $("#known-count").textContent = known.size; $("#known-total").textContent = total;
        $("#known-bar").style.width = (known.size / total * 100) + "%";
      };
      btn.addEventListener("click", () => { known.has(id) ? known.delete(id) : known.add(id); store.set("known", [...known]); sync(); });
      sec.appendChild(d);
      const li = document.createElement("li");
      li.innerHTML = `<a href="#${id}">${c.name}</a>`;
      li.firstChild.addEventListener("click", () => { d.open = true; });
      $("ul", g).appendChild(li);
      d._sync = sync;
    });
    notes.appendChild(sec); toc.appendChild(g);
  });
  $$(".concept").forEach(d => d._sync());
}
renderStudy();

$("#search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  $$(".concept").forEach(d => {
    const hit = !q || d.dataset.text.includes(q);
    d.style.display = hit ? "" : "none";
    if (q && hit) d.open = true;
  });
  $$(".topic").forEach(s => {
    const any = $$(".concept", s).some(d => d.style.display !== "none");
    s.style.display = any ? "" : "none";
  });
  let nr = $(".no-results");
  if (!$$(".topic").some(s => s.style.display !== "none")) {
    if (!nr) { nr = document.createElement("p"); nr.className = "no-results"; $("#notes").appendChild(nr); }
    nr.textContent = `Nothing matches "${e.target.value}".`;
  } else if (nr) nr.remove();
});

/* ---------- Flashcards ---------- */
const cardSel = $("#card-topic");
cardSel.innerHTML = `<option value="all">All topics (${GLOSSARY.length})</option>` +
  TOPICS.map(t => `<option value="${t.id}">${t.title} (${GLOSSARY.filter(g => g[2] === t.id).length})</option>`).join("");
let deck = [], ci = 0;
function buildDeck(shuf) {
  const v = cardSel.value;
  deck = GLOSSARY.filter(g => v === "all" || g[2] === v);
  if (shuf) deck = shuffle(deck);
  ci = 0; showCard();
}
function showCard() {
  const f = $("#flash"); const was = f.classList.contains("flipped"); f.classList.remove("flipped");
  const [term, def] = deck[ci]; const rev = $("#card-reverse").checked;
  setTimeout(() => {
    $(".front", f).textContent = rev ? def : term;
    $(".back", f).textContent = rev ? term : def;
    $(".front", f).style.fontSize = rev ? "1.1rem" : "";
    $(".back", f).style.fontSize = rev ? "1.6rem" : "";
  }, was ? 250 : 0);
  $("#card-pos").textContent = `${ci + 1} / ${deck.length}`;
}
const flip = () => $("#flash").classList.toggle("flipped");
const move = d => { ci = (ci + d + deck.length) % deck.length; showCard(); };
$("#flash").addEventListener("click", flip);
$("#card-prev").addEventListener("click", () => move(-1));
$("#card-next").addEventListener("click", () => move(1));
$("#card-shuffle").addEventListener("click", () => buildDeck(true));
cardSel.addEventListener("change", () => buildDeck(false));
$("#card-reverse").addEventListener("change", showCard);
document.addEventListener("keydown", e => {
  if (!$("#view-cards").classList.contains("active") || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === " ") { e.preventDefault(); flip(); }
  if (e.key === "ArrowRight") move(1);
  if (e.key === "ArrowLeft") move(-1);
});
buildDeck(false);

/* ---------- Quiz ---------- */
const home = $("#quiz-home"), body = $("#quiz-body");
function openQuiz(html) { home.hidden = true; body.hidden = false; body.innerHTML = html; window.scrollTo(0, 0); }
function backHome() { body.hidden = true; home.hidden = false; renderHistory(); window.scrollTo(0, 0); }
const backBtn = `<button class="btn ghost" data-back>← All quiz modes</button>`;
body.addEventListener("click", e => { if (e.target.closest("[data-back]")) backHome(); });
$$(".mode").forEach(m => m.addEventListener("click", () => MODES[m.dataset.mode]()));

function topicSelect(id, val) {
  return `<label>Topic <select id="${id}"><option value="all">All topics</option>${TOPICS.map(t => `<option value="${t.id}" ${val === t.id ? "selected" : ""}>${t.title}</option>`).join("")}</select></label>`;
}
function saveHistory(mode, score, out) {
  const h = store.get("history", []);
  h.unshift({ mode, score, out, when: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) });
  store.set("history", h.slice(0, 10));
}
function renderHistory() {
  const h = store.get("history", []);
  $("#history").innerHTML = h.length ? `<h3>Recent scores</h3><table>${h.map(r => `<tr><td>${esc(r.when)}</td><td>${esc(r.mode)}</td><td><b>${r.score} / ${r.out}</b> (${Math.round(r.score / r.out * 100)}%)</td></tr>`).join("")}</table>` : "";
}
renderHistory();

/* MC question renderer. onAnswer(correct) fires once; instant=true shows feedback right away. */
function mcCard(q, n, opts = {}) {
  const order = shuffle(q.o.map((_, i) => i));
  const div = document.createElement("div"); div.className = "card";
  div.innerHTML = `<div class="qnum">${opts.label || "Question " + n} · ${topicName(q.t)}</div><div class="qtext">${esc(q.q)}</div>
    <div class="opts">${order.map((oi, k) => `<button class="opt" data-i="${oi}"><span class="letter">${"ABCD"[k]}</span><span>${esc(q.o[oi])}</span></button>`).join("")}</div>`;
  div._answer = null;
  div._reveal = () => {
    $$(".opt", div).forEach(b => {
      b.disabled = true; const i = +b.dataset.i;
      if (i === q.a) b.classList.add("right"); else if (i === div._answer) b.classList.add("wrong");
    });
    const ok = div._answer === q.a;
    div.insertAdjacentHTML("beforeend", `<div class="explain ${ok ? "ok" : "no"}"><b>${ok ? "Correct." : div._answer == null ? "Not answered." : "Not quite."}</b> ${esc(q.e)}</div>`);
    return ok;
  };
  $$(".opt", div).forEach(b => b.addEventListener("click", () => {
    if (b.disabled) return;
    div._answer = +b.dataset.i;
    $$(".opt", div).forEach(x => x.classList.toggle("sel", x === b));
    if (opts.instant) { const ok = div._reveal(); opts.onAnswer && opts.onAnswer(ok); }
  }));
  return div;
}

/* Matching renderer */
function matchCard(set) {
  const defs = shuffle(set.pairs.map(p => p[1]));
  const L = "ABCDE";
  const div = document.createElement("div"); div.className = "card";
  div.innerHTML = `<div class="qnum">Matching · ${esc(set.title)}</div><div class="qtext">Write the letter of the matching description beside each term.</div>
  <div class="match-grid"><div class="match-terms">${set.pairs.map((p, i) => `<div class="row"><select data-i="${i}" aria-label="Letter for ${esc(p[0])}"><option value="">–</option>${defs.map((_, k) => `<option>${L[k]}</option>`).join("")}</select><span class="term">${esc(p[0])}</span></div>`).join("")}</div>
  <div class="match-defs"><ol>${defs.map(d => `<li>${esc(d)}</li>`).join("")}</ol></div></div>`;
  div._grade = () => {
    let s = 0;
    $$("select", div).forEach(sel => {
      const p = set.pairs[+sel.dataset.i]; const correct = L[defs.indexOf(p[1])];
      sel.disabled = true;
      const ok = sel.value === correct; if (ok) s++;
      sel.classList.add(ok ? "right" : "wrong");
      if (!ok) sel.parentElement.insertAdjacentHTML("beforeend", `<span class="fix">→ ${correct}</span>`);
    });
    return s;
  };
  return div;
}

/* Flowchart renderer */
function flowCard(f) {
  const bank = shuffle(f.blanks.map(i => f.steps[i]).concat(f.decoys || []));
  const div = document.createElement("div"); div.className = "card";
  const boxes = f.steps.map((s, i) => {
    const box = f.blanks.includes(i)
      ? `<div class="fbox blank" data-i="${i}"><select aria-label="Box ${i + 1}"><option value="">Choose…</option>${bank.map(b => `<option>${esc(b)}</option>`).join("")}</select></div>`
      : `<div class="fbox">${esc(s)}</div>`;
    return box + (i < f.steps.length - 1 ? `<div class="farrow" aria-hidden="true">→</div>` : (f.cycle ? `<div class="farrow" aria-hidden="true">↺</div>` : ""));
  }).join("");
  div.innerHTML = `<div class="qnum">Flowchart · ${esc(f.note)}</div><div class="qtext">Label the flowchart: ${esc(f.title)}</div>
    ${f.cycle ? `<p class="cycle-note">This is a cycle: the last box leads back to the first.</p>` : ""}
    <p class="cycle-note">Word bank includes ${(f.decoys || []).length} extra options that don't belong.</p>
    <div class="flow">${boxes}</div>`;
  div._grade = () => {
    let s = 0;
    $$(".fbox.blank", div).forEach(b => {
      const sel = $("select", b); const want = f.steps[+b.dataset.i];
      sel.disabled = true;
      const ok = sel.value === want; if (ok) s++;
      b.classList.add(ok ? "right" : "wrong");
      if (!ok) b.insertAdjacentHTML("beforeend", `<span class="ans">✓ ${esc(want)}</span>`);
    });
    return s;
  };
  div._max = f.blanks.length;
  return div;
}

/* Cartoon renderer. Self-marked out of 3. */
function cartoonCard(c, n) {
  const div = document.createElement("div"); div.className = "card";
  div.innerHTML = `<div class="qnum">Political cartoon ${n ? n + " · " : ""}${esc(c.title)} · 3 marks</div>
    <div class="cartoon-desc">${c.desc}</div>
    <div class="qtext" style="margin-top:12px">${esc(c.q)}</div>
    <textarea placeholder="Write your explanation here: what is the message, and which examples from class support it?"></textarea>
    <button class="btn ghost reveal">Show model answer</button>
    <div class="model" hidden>
      <h4>A strong answer would…</h4>
      <div class="points">${c.points.map(p => `<label><input type="checkbox"> <span>${esc(p)}</span></label>`).join("")}</div>
      <h4 style="margin-top:12px">Model answer</h4><p>${esc(c.model)}</p>
      <div class="self">Mark yourself: ${[0, 1, 2, 3].map(v => `<button class="btn ghost" data-v="${v}">${v}</button>`).join("")} / 3</div>
    </div>`;
  div._self = null;
  $(".reveal", div).addEventListener("click", e => { $(".model", div).hidden = false; e.target.remove(); });
  $$(".self button", div).forEach(b => b.addEventListener("click", () => {
    div._self = +b.dataset.v;
    $$(".self button", div).forEach(x => x.classList.toggle("on", x === b));
    div.dispatchEvent(new Event("selfmark"));
  }));
  return div;
}

const MODES = {
  /* Full practice test */
  test() {
    const mcs = shuffle(MC).slice(0, 25);
    const set = pick(MATCH_SETS), flow = pick(FLOWS), carts = shuffle(CARTOONS).slice(0, 3);
    openQuiz(`<div class="qbar">${backBtn}<span class="score-pill">Practice test · 44 marks</span></div>
      <p class="lede">Answer everything, then press <b>Submit test</b> at the bottom. Cartoons are marked by you against the model answer after you submit.</p>
      <h3 class="sec-title">Part A: Multiple choice (25 marks)</h3><div id="pa"></div>
      <h3 class="sec-title">Part B: Matching (5 marks)</h3><div id="pb"></div>
      <h3 class="sec-title">Part C: Label the flowchart (5 marks)</h3><div id="pc"></div>
      <h3 class="sec-title">Part D: Political cartoons (9 marks)</h3><div id="pd"></div>
      <div class="card" style="text-align:center"><button class="btn" id="submit">Submit test</button></div>
      <div id="result"></div>`);
    const mcCards = mcs.map((q, i) => mcCard(q, i + 1)); mcCards.forEach(c => $("#pa").appendChild(c));
    const mCard = matchCard(set); $("#pb").appendChild(mCard);
    const fCard = flowCard(flow); $("#pc").appendChild(fCard);
    const cCards = carts.map((c, i) => cartoonCard(c, i + 1)); cCards.forEach(c => $("#pd").appendChild(c));
    $$(".reveal", $("#pd")).forEach(b => b.hidden = true);
    $("#submit").addEventListener("click", function () {
      const unanswered = mcCards.filter(c => c._answer == null).length;
      if (unanswered && !confirm(`You left ${unanswered} multiple choice question(s) blank. Submit anyway?`)) return;
      this.disabled = true; this.textContent = "Submitted";
      const a = mcCards.filter(c => c._reveal()).length;
      const b = mCard._grade();
      const cRaw = fCard._grade(); const c = Math.round(cRaw / fCard._max * 5);
      cCards.forEach(cc => { const m = $(".model", cc); m.hidden = false; });
      const wrongTopics = {};
      mcs.forEach((q, i) => { if (mcCards[i]._answer !== q.a) wrongTopics[q.t] = (wrongTopics[q.t] || 0) + 1; });
      const weak = Object.entries(wrongTopics).sort((x, y) => y[1] - x[1]).slice(0, 2).map(([t, n]) => `${topicName(t)} (${n} missed)`);
      const render = () => {
        const marked = cCards.filter(x => x._self != null);
        const d = marked.reduce((s, x) => s + x._self, 0);
        const done = marked.length === cCards.length;
        const tot = a + b + c + d;
        $("#result").innerHTML = `<div class="card result-card">
          <div class="qnum">Your score</div><div class="big-score">${tot} / ${done ? 44 : 35 + marked.length * 3}</div>
          <div class="breakdown"><span>Multiple choice</span><b>${a} / 25</b><span>Matching</span><b>${b} / 5</b><span>Flowchart</span><b>${c} / 5 (${cRaw}/${fCard._max} boxes)</b><span>Cartoons</span><b>${done ? d + " / 9" : "mark yourself above (" + marked.length + "/3 done)"}</b></div>
          ${weak.length ? `<p>Review next: <b>${weak.join(", ")}</b></p>` : `<p>Perfect multiple choice. Nice.</p>`}
          <button class="btn" id="again">New practice test</button> ${backBtn}</div>`;
        $("#again").addEventListener("click", MODES.test);
        if (done && !render.saved) { render.saved = true; saveHistory("Practice test", tot, 44); }
      };
      cCards.forEach(cc => cc.addEventListener("selfmark", render));
      render();
      $("#result").scrollIntoView({ behavior: "smooth" });
    });
  },

  /* MC drill with instant feedback */
  mc(topic = "all") {
    const pool = shuffle(MC.filter(q => topic === "all" || q.t === topic));
    const n = Math.min(15, pool.length); let i = 0, score = 0;
    openQuiz(`<div class="qbar">${backBtn}${topicSelect("mc-topic", topic)}<span class="score-pill" id="mc-score">0 / 0</span></div>
      <div class="progress-line"><div id="mc-prog" style="width:0"></div></div><div id="mc-area"></div>`);
    $("#mc-topic").addEventListener("change", e => MODES.mc(e.target.value));
    const next = () => {
      const area = $("#mc-area");
      if (i >= n) {
        saveHistory("MC drill: " + topicName(topic), score, n);
        area.innerHTML = `<div class="card result-card"><div class="qnum">Done</div><div class="big-score">${score} / ${n}</div>
          <p>${score / n >= .8 ? "Strong work." : "Review the notes for the ones you missed, then try again."}</p>
          <button class="btn" id="again">Another round</button> ${backBtn}</div>`;
        $("#again").addEventListener("click", () => MODES.mc(topic)); return;
      }
      const card = mcCard(pool[i], i + 1, { instant: true, label: `Question ${i + 1} of ${n}`, onAnswer: ok => {
        if (ok) score++; i++;
        $("#mc-score").textContent = `${score} / ${i}`; $("#mc-prog").style.width = (i / n * 100) + "%";
        card.insertAdjacentHTML("beforeend", `<div style="margin-top:12px"><button class="btn" id="mc-next">${i >= n ? "See results" : "Next question →"}</button></div>`);
        $("#mc-next").addEventListener("click", next); $("#mc-next").focus();
      } });
      area.innerHTML = ""; area.appendChild(card);
    };
    next();
  },

  match() {
    const sets = shuffle(MATCH_SETS); let i = 0;
    const show = () => {
      const set = sets[i % sets.length];
      openQuiz(`<div class="qbar">${backBtn}<span class="score-pill">Set ${i % sets.length + 1} of ${sets.length}</span></div><div id="m-area"></div>
        <button class="btn" id="m-check">Check answers</button> <button class="btn ghost" id="m-next" hidden>Next set →</button>`);
      const card = matchCard(set); $("#m-area").appendChild(card);
      $("#m-check").addEventListener("click", e => {
        const s = card._grade(); e.target.hidden = true; $("#m-next").hidden = false;
        card.insertAdjacentHTML("beforeend", `<div class="explain ${s === 5 ? "ok" : "no"}"><b>${s} / 5</b></div>`);
        saveHistory("Matching", s, 5);
      });
      $("#m-next").addEventListener("click", () => { i++; show(); });
    };
    show();
  },

  flow() {
    let i = 0;
    const show = () => {
      const f = FLOWS[i % FLOWS.length];
      openQuiz(`<div class="qbar">${backBtn}<label>Flowchart <select id="f-pick">${FLOWS.map((x, k) => `<option value="${k}" ${k === i % FLOWS.length ? "selected" : ""}>${esc(x.title)}</option>`).join("")}</select></label></div><div id="f-area"></div>
        <button class="btn" id="f-check">Check answers</button> <button class="btn ghost" id="f-next" hidden>Next flowchart →</button>`);
      const card = flowCard(f); $("#f-area").appendChild(card);
      $("#f-pick").addEventListener("change", e => { i = +e.target.value; show(); });
      $("#f-check").addEventListener("click", e => {
        const s = card._grade(); e.target.hidden = true; $("#f-next").hidden = false;
        card.insertAdjacentHTML("beforeend", `<div class="explain ${s === card._max ? "ok" : "no"}"><b>${s} / ${card._max}</b></div>`);
        saveHistory("Flowchart", s, card._max);
      });
      $("#f-next").addEventListener("click", () => { i++; show(); });
    };
    show();
  },

  cartoon() {
    let i = 0;
    const show = () => {
      openQuiz(`<div class="qbar">${backBtn}<label>Cartoon <select id="c-pick">${CARTOONS.map((x, k) => `<option value="${k}" ${k === i ? "selected" : ""}>${esc(x.title)}</option>`).join("")}</select></label></div>
        <p class="lede">On the test you'll get real cartoons. Practise the skill: name the message, then back it up with specific examples and numbers from class.</p><div id="c-area"></div>
        <button class="btn ghost" id="c-next">Next cartoon →</button>`);
      $("#c-area").appendChild(cartoonCard(CARTOONS[i]));
      $("#c-pick").addEventListener("change", e => { i = +e.target.value; show(); });
      $("#c-next").addEventListener("click", () => { i = (i + 1) % CARTOONS.length; show(); });
    };
    show();
  }
};

/* Deep link */
const h = location.hash.slice(1);
if (["study", "cards", "quiz"].includes(h)) showView(h);
})();
