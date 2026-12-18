/* engine.js — Tech Crash Course engine (14-day course).
   IIFE. Communicates ONLY via window.* globals:
     reads  window.DAYS (content files) and window.TermSim (terminal.js)
     exposes window.CSCC (progress API + validation + debug, for the test harness)
   Harness-critical rules honored here: no logic on requestAnimationFrame;
   every localStorage access try/catch; global keyboard handler skips
   input/textarea targets. */
(function(){
"use strict";

/* ============================================================
   DATA merge + validation
   ============================================================ */

window.DAYS = window.DAYS || [];
var DAYS_ALL = window.DAYS.slice();
DAYS_ALL.sort(function(a,b){ return (a&&a.n||0)-(b&&b.n||0); });

function findDay(n){
  for(var i=0;i<DAYS_ALL.length;i++) if(DAYS_ALL[i] && DAYS_ALL[i].n===n) return DAYS_ALL[i];
  return null;
}

function validateAll(){
  var probs=[];
  function push(m){ probs.push(m); }
  var seen={}, exIds={};
  if(DAYS_ALL.length!==14) push("expected 14 days, found "+DAYS_ALL.length);
  for(var i=0;i<DAYS_ALL.length;i++){
    var day=DAYS_ALL[i];
    var n=day&&day.n;
    if(typeof n!=="number"||n<1||n>14){ push("day object with invalid n: "+JSON.stringify(n)); continue; }
    if(seen[n]) push("duplicate day n="+n);
    seen[n]=true;
    var tag="day "+n;
    if(!day.title||!String(day.title).trim()) push(tag+": title empty");
    if(!day.subtitle||!String(day.subtitle).trim()) push(tag+": subtitle empty");
    if(!day.hook||!String(day.hook).trim()) push(tag+": hook empty");
    if(!Array.isArray(day.sections)||day.sections.length<2) push(tag+": sections < 2");
    else day.sections.forEach(function(s,si){
      if(!s||!s.h||!String(s.h).trim()) push(tag+": section "+(si+1)+" missing heading");
    });
    if(!Array.isArray(day.terms)||day.terms.length<5) push(tag+": terms < 5");
    if(!Array.isArray(day.quiz)||day.quiz.length<5) push(tag+": quiz < 5");
    (day.quiz||[]).forEach(function(q,qi){
      var qt=tag+": quiz "+(qi+1);
      if(!q||!Array.isArray(q.choices)||q.choices.length<2) push(qt+": choices < 2");
      if(!q||typeof q.answer!=="number"||!Array.isArray(q.choices)||q.answer<0||q.answer>=q.choices.length)
        push(qt+": answer out of range");
      if(!q||!q.ex||!String(q.ex).trim()) push(qt+": explanation (ex) empty");
      var sd=q&&q.sourceDay;
      if(typeof sd!=="number"||sd<1||sd>14) push(qt+": sourceDay out of 1-14");
    });
    (day.terminal||[]).forEach(function(ex,xi){
      var xt=tag+": terminal "+(ex&&ex.id?ex.id:"#"+(xi+1));
      if(!ex||!ex.id) push(xt+": missing id");
      else {
        if(exIds[ex.id]) push("terminal id '"+ex.id+"' used more than once site-wide");
        exIds[ex.id]=true;
      }
      if(!ex||!ex.goal||!String(ex.goal).trim()) push(xt+": goal empty");
      if(!ex||!Array.isArray(ex.match)||!ex.match.length) push(xt+": match array empty");
    });
  }
  for(var d=1;d<=14;d++) if(!seen[d]) push("missing day n="+d);
  return probs;
}

/* ============================================================
   STORAGE + PROGRESS MODEL  (every access try/catch)
   ============================================================ */

var LS_THEME = "cscc_theme";
var LS_PROGRESS = "cscc_progress_v1";
var storageOk = true;

function lsGet(k){
  try{ return localStorage.getItem(k); }
  catch(e){ storageOk=false; return null; }
}
function lsSet(k,v){
  try{ localStorage.setItem(k,v); return true; }
  catch(e){ storageOk=false; return false; }
}

function defaultDayRecord(){
  return {read:false, termsSeen:0, quizBest:0, quizTries:0, terminalDone:null};
}

function defaultProgress(){
  return { v:1, lastVisit:new Date().toISOString(), lastDay:null, graduated:false, days:{}, termMiss:{} };
}

function loadProgress(){
  var raw = lsGet(LS_PROGRESS);
  var p = null;
  if(raw){
    try{
      var o = JSON.parse(raw);
      if(o && typeof o==="object" && !Array.isArray(o)) p = o;
    }catch(e){}
  }
  if(!p) p = defaultProgress();
  if(!p.days || typeof p.days!=="object" || Array.isArray(p.days)) p.days = {};
  if(!p.termMiss || typeof p.termMiss!=="object" || Array.isArray(p.termMiss)) p.termMiss = {};
  if(typeof p.graduated!=="boolean") p.graduated = false;
  if(typeof p.lastVisit!=="string") p.lastVisit = new Date().toISOString();
  if(!("lastDay" in p)) p.lastDay = null;
  return p;
}

var P = loadProgress();

function saveProgress(){
  lsSet(LS_PROGRESS, JSON.stringify(P));
}

function peekDay(n){
  var d = P.days[String(n)];
  if(!d) return defaultDayRecord();
  return d;
}

function getDay(n){
  var k = String(n);
  if(!P.days[k]) P.days[k] = defaultDayRecord();
  return P.days[k];
}

function markRead(n){ getDay(n).read = true; saveProgress(); }

/* distinct-terms-seen bookkeeping: remember WHICH indices were seen so
   cross-session unions stay correct; persisted count is clamped to terms length */
var seenIdxMap = {};
function markTermsSeen(n, seenIdxArray){
  var d = getDay(n);
  var day = findDay(n);
  var tcount = (day && day.terms) ? day.terms.length : 0;
  var set = seenIdxMap[n];
  if(!set){
    set = new Set();
    var seedCount = Math.min(d.termsSeen||0, tcount);
    for(var i=0;i<seedCount;i++) set.add(i);
    seenIdxMap[n] = set;
  }
  (seenIdxArray||[]).forEach(function(ix){ set.add(ix); });
  d.termsSeen = Math.min(set.size, tcount || set.size);
  saveProgress();
}

function recordQuiz(n, score){
  var d = getDay(n);
  d.quizBest = Math.max(d.quizBest||0, score);
  d.quizTries = (d.quizTries||0) + 1;
  if(n===14 && d.quizBest>=0.75) P.graduated = true;
  saveProgress();
}

function markTerminalDone(n){ getDay(n).terminalDone = true; saveProgress(); }

function recordTermMiss(dayN, termIdx, ref){
  var key = ref ? String(ref) : ("d"+dayN+":"+termIdx);
  P.termMiss[key] = (P.termMiss[key]||0) + 1;
  saveProgress();
}

function dayComplete(n){
  var d = peekDay(n);
  var day = findDay(n);
  var hasTerm = !!(day && day.terminal && day.terminal.length);
  return !!(d.read && (d.quizBest||0) >= 0.7 && (!hasTerm || d.terminalDone===true));
}

function overallPct(){
  var c = 0;
  for(var i=0;i<DAYS_ALL.length;i++){
    if(DAYS_ALL[i] && dayComplete(DAYS_ALL[i].n)) c++;
  }
  return (c/14)*100;
}

function completedDayCount(){
  var c=0;
  for(var i=0;i<DAYS_ALL.length;i++){
    if(DAYS_ALL[i] && dayComplete(DAYS_ALL[i].n)) c++;
  }
  return c;
}

function resetProgress(){
  P = defaultProgress();
  seenIdxMap = {};
  saveProgress();
}

/* ---- welcome-back banner (computed once at boot) ---- */
function savedDate(iso){
  try{ return new Date(iso).toDateString(); }
  catch(e){ return String(iso||"").slice(0,10); }
}

var banner = null;
(function initBoot(){
  var hadSaved = lsGet(LS_PROGRESS) !== null;
  if(hadSaved){
    var touched = Object.keys(P.days).length > 0;
    var sameDay = savedDate(P.lastVisit) === savedDate(new Date().toISOString());
    if(touched && !sameDay && P.lastDay){
      banner = { lastVisit: P.lastVisit, lastDay: P.lastDay };
    }
  }
  P.lastVisit = new Date().toISOString();
  saveProgress();
})();

/* ============================================================
   DOM refs + helpers
   ============================================================ */

var app = document.getElementById("app");
var homebtn = document.getElementById("homebtn");
var modalroot = document.getElementById("modalroot");

var state = { view:"home", day:null, session:null, banner:banner };

function $(sel, root){ return (root||document).querySelector(sel); }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
});}
function shuffle(a){
  a = a.slice();
  for(var i=a.length-1;i>0;i--){
    var j = Math.floor(Math.random()*(i+1));
    var t=a[i]; a[i]=a[j]; a[j]=t;
  }
  return a;
}

function choiceHTML(q){
  var order = shuffle(q.choices.map(function(_,i){ return i; }));
  return order.map(function(orig,pos){
    return '<button class="choice" data-i="'+pos+'" data-orig="'+orig+'"><b>'+(pos+1)+'.</b> '+esc(q.choices[orig])+'</button>';
  }).join("");
}

/* Select-then-submit interaction (adapted from the review-site reference):
   choices selectable/changeable until submitted (Enter or Submit button);
   after submit, Enter advances. Stamps data-i (visual) + data-orig (authored). */
function interactChoices(q, s, renderNext, hooks){
  var choiceBtns = Array.prototype.slice.call(app.querySelectorAll(".choice"));
  var locked = false, selected = -1;
  function select(i){
    if(locked) return;
    selected = i;
    choiceBtns.forEach(function(b,bi){ b.classList.toggle("selected", bi===i); });
    var sb = $("#submitbtn"); if(sb){ sb.disabled = false; sb.focus(); }
  }
  function submit(){
    if(locked || selected<0) return;
    locked = true;
    var clickedOrig = Number(choiceBtns[selected].dataset.orig);
    var correct = clickedOrig === q.answer;
    choiceBtns.forEach(function(b){
      b.disabled = true;
      b.classList.remove("selected");
      var orig = Number(b.dataset.orig);
      if(orig===q.answer) b.classList.add("correct");
      else if(orig===clickedOrig) b.classList.add("incorrect");
    });
    var sb = $("#submitbtn"); if(sb) sb.remove();
    if(hooks.grade) hooks.grade(correct);
    $("#fb").innerHTML =
      '<div class="feedback '+(correct?"ok":"no")+'" role="status">' +
      '<b>'+(correct?"Correct.":"Not quite.")+'</b> '+esc(q.ex) +
      '</div>' +
      '<div class="row" style="margin-top:12px">' +
      '<button class="primary" id="nextbtn">'+esc(hooks.nextLabel||"Next")+' &#8594;</button>' +
      '</div>';
    s.queue.shift();
    if(!correct){
      var pos = Math.min(s.queue.length, 3 + Math.floor(Math.random()*3));
      s.queue.splice(pos, 0, q);
    }
    $("#nextbtn").focus();
    $("#nextbtn").addEventListener("click", renderNext);
  }
  choiceBtns.forEach(function(b){
    b.addEventListener("click", function(){ select(Number(b.dataset.i)); });
  });
  var sb0 = $("#submitbtn"); if(sb0) sb0.addEventListener("click", submit);
  s._keyHandler = function(e){
    if(locked){ if(e.key==="Enter"){ e.preventDefault(); renderNext(); } return; }
    if(e.key==="Enter"){
      if(e.target && e.target.classList && e.target.classList.contains("choice")) return; /* native click selects */
      e.preventDefault(); submit(); return;
    }
    var n = parseInt(e.key,10);
    if(n>=1 && n<=choiceBtns.length){ e.preventDefault(); select(n-1); }
  };
  choiceBtns[0].focus();
}

/* ============================================================
   THEME
   ============================================================ */

function applyTheme(t){
  document.documentElement.setAttribute("data-theme", t);
  var b = document.getElementById("themebtn");
  if(b) b.innerHTML = t==="dark" ? "&#9788; Light" : "&#9790; Dark";
  lsSet(LS_THEME, t);
}
document.getElementById("themebtn").addEventListener("click", function(){
  applyTheme(document.documentElement.getAttribute("data-theme")==="dark" ? "light" : "dark");
});
(function initTheme(){
  var t = lsGet(LS_THEME);
  applyTheme(t==="light"||t==="dark" ? t : "dark");
})();

/* ============================================================
   MODALS (About + keyboard map)
   ============================================================ */

function openModal(inner, label){
  modalroot.innerHTML =
    '<div class="modal-backdrop" id="backdrop">' +
    '<div class="modal" role="dialog" aria-modal="true" aria-label="'+esc(label)+'">' +
    inner +
    '<div class="row" style="margin-top:14px"><button class="primary" id="closemodal">Close</button></div>' +
    '</div></div>';
  function close(){ modalroot.innerHTML = ""; }
  $("#closemodal", modalroot).addEventListener("click", close);
  $("#backdrop", modalroot).addEventListener("click", function(e){
    if(e.target && e.target.id==="backdrop") close();
  });
  document.addEventListener("keydown", function h(e){
    if(e.key==="Escape"){ close(); document.removeEventListener("keydown", h); }
  });
  $("#closemodal", modalroot).focus();
  return close;
}

function showAbout(){
  var storageNote = storageOk ? "" :
    '<p class="muted small">Note: this browser blocked local storage, so progress will not be ' +
    'saved between visits. Everything else works normally.</p>';
  var close = openModal(
    '<h2>About this site</h2>' +
    '<p>A <b>14-day crash course</b> for complete beginners entering CS/tech: computer basics, ' +
    'how computers and operating systems work, how software works, web development basics, ' +
    'GUI vs terminal, essential terminal commands, and using AI as a client.</p>' +
    '<p><b>Your progress</b> is stored only in this browser (localStorage) on this device. ' +
    'It survives you leaving for days — just open this file again. Clearing browser data, ' +
    'switching browsers, or switching devices starts fresh. This file makes no network requests.</p>' +
    '<p><b>Topics:</b></p><ul>' +
    '<li>What a computer actually is (hardware, software, the brain analogy)</li>' +
    '<li>How computers and the OS work (RAM vs storage, files, processes)</li>' +
    '<li>How software works and gets made</li>' +
    '<li>Web development basics (client, server, HTML/CSS/JS)</li>' +
    '<li>GUI vs terminal — same computer, two control panels</li>' +
    '<li>Essential terminal commands (Days 8&ndash;9 lab)</li>' +
    '<li>AI as a client-level tool (pattern engine, fluent &#8800; true)</li>' +
    '</ul>' +
    '<p class="muted small">Provenance: course content authored for this project; engine pattern ' +
    'adapted from the review-site reference implementation.</p>' +
    storageNote +
    '<div class="row" style="margin-top:10px"><button class="bad" id="resetprogress">Reset my progress</button></div>',
    "About this site"
  );
  var rb = $("#resetprogress", modalroot);
  if(rb) rb.addEventListener("click", function(){
    var ok = true;
    try{ ok = window.confirm("Reset ALL progress? Every day\'s read/terms/quiz/terminal status will be wiped. This cannot be undone."); }
    catch(e){}
    if(!ok) return;
    resetProgress();
    state.banner = null;
    close();
    renderHome();
  });
}

function showKeyMap(){
  openModal(
    '<h2>Keyboard shortcuts</h2>' +
    '<table class="stats"><tbody>' +
    '<tr><td><b>Home</b></td><td><kbd>1</kbd>&#8211;<kbd>9</kbd> open that day</td></tr>' +
    '<tr><td><b>Lesson</b></td><td><kbd>Enter</kbd> mark as read / go back</td></tr>' +
    '<tr><td><b>Terms</b></td><td><kbd>Space</kbd> reveal &#183; <kbd>&#8592;</kbd> missed &#183; <kbd>&#8594;</kbd> got it</td></tr>' +
    '<tr><td><b>Quiz</b></td><td><kbd>1</kbd>&#8211;<kbd>9</kbd> select &#183; <kbd>Enter</kbd> submit &#183; <kbd>Enter</kbd> next</td></tr>' +
    '<tr><td><b>Terminal</b></td><td>typing only &#183; <kbd>&#8593;</kbd>/<kbd>&#8595;</kbd> history &#183; <kbd>Tab</kbd> complete</td></tr>' +
    '<tr><td><b>Any modal</b></td><td><kbd>Esc</kbd> close</td></tr>' +
    '</tbody></table>' +
    '<p class="muted small">Shortcut keys never fire while you are typing in the terminal.</p>',
    "Keyboard shortcuts"
  );
}

document.getElementById("aboutbtn").addEventListener("click", showAbout);
document.getElementById("kbdbtn").addEventListener("click", showKeyMap);
homebtn.addEventListener("click", renderHome);

/* ============================================================
   VIEW: HOME
   ============================================================ */

function dayCardHTML(day){
  var n = day.n, d = peekDay(n);
  var tcount = (day.terms||[]).length;
  var hasTerm = (day.terminal||[]).length > 0;
  var complete = dayComplete(n);
  var pills = [];
  pills.push('<span class="pill '+(d.read?"":"off")+'">Read'+(d.read?" &#10003;":"")+'</span>');
  pills.push('<span class="pill '+((d.termsSeen||0)>0?"":"off")+'">Terms '+(d.termsSeen||0)+'/'+tcount+'</span>');
  pills.push('<span class="pill '+((d.quizTries||0)>0?"":"off")+'">Quiz '+((d.quizTries||0)>0?Math.round((d.quizBest||0)*100)+"%":"&#8212;")+'</span>');
  if(hasTerm) pills.push('<span class="pill '+(d.terminalDone===true?"":"off")+'">Terminal'+(d.terminalDone===true?" &#10003;":"")+'</span>');
  return '<button class="daycard" data-day="'+n+'">' +
    '<b>Day '+n+' &mdash; '+esc(day.title||"")+'</b>' +
    '<span class="sub">'+esc(day.subtitle||"")+'</span>' +
    '<span class="pills">'+pills.join("")+'</span>' +
    (complete?'<span><span class="completebadge">&#10003; COMPLETE</span></span>':"") +
    '</button>';
}

function renderHome(){
  state.view = "home"; state.day = null; state.session = null;
  homebtn.hidden = true;

  var problems = validateAll();
  var completeN = completedDayCount();
  var pct = overallPct();

  var html = "";

  if(problems.length){
    html += '<div class="contentproblem" id="contentproblem">' +
      '<b>&#9888; Content problem:</b> '+problems.length+' issue'+(problems.length===1?"":"s")+
      ' found in the course data. The site still works, but some days may be incomplete or missing. ' +
      'Details are in the browser console (first few below).' +
      '<ul class="muted small" style="margin:6px 0 0">' +
      problems.slice(0,5).map(function(p){ return "<li>"+esc(p)+"</li>"; }).join("") +
      (problems.length>5? "<li>&hellip;and "+(problems.length-5)+" more</li>" : "") +
      '</ul></div>';
  }

  if(state.banner){
    var when = "";
    try{ when = new Date(state.banner.lastVisit).toLocaleString(); }catch(e){ when = state.banner.lastVisit; }
    html += '<div class="banner" id="welcomebanner">' +
      '<div class="btxt"><b>Welcome back!</b> Last visit: '+esc(when)+'. You were on Day '+esc(state.banner.lastDay)+'.</div>' +
      '<button class="primary small" id="resumebtn">Resume &#8594;</button>' +
      '<button class="bdismiss" id="bandismiss" aria-label="Dismiss welcome-back banner">&#215;</button>' +
      '</div>';
  }

  html += '<div class="card">' +
    '<h2>Your 14-day path' + (P.graduated?' <span class="badge" title="You scored 75%+ on the Day 14 review quiz">&#127891; GRADUATED</span>':'') + '</h2>' +
    '<div class="progressbar" role="img" aria-label="'+completeN+' of 14 days complete"><div style="width:'+pct+'%"></div></div>' +
    '<p class="muted small" id="progresstext"><b>'+completeN+' of 14 days complete</b> &mdash; a day counts when you have read the lesson, passed its quiz (70%+ on the first try), and finished its terminal exercises (if it has any).</p>' +
    '</div>';

  var w1 = DAYS_ALL.filter(function(d){ return d && d.n<=7; });
  var w2 = DAYS_ALL.filter(function(d){ return d && d.n>7; });

  if(w1.length){
    html += '<div class="weekhead">Week 1 &mdash; foundations</div><div class="daygrid">' +
      w1.map(dayCardHTML).join("") + '</div>';
  }
  if(w2.length){
    html += '<div class="weekhead">Week 2 &mdash; hands-on</div><div class="daygrid">' +
      w2.map(dayCardHTML).join("") + '</div>';
  }
  if(!DAYS_ALL.length){
    html += '<div class="card"><p class="muted">No day content found yet. Check the content-problem note above.</p></div>';
  }

  html += '<div class="card"><p class="muted small">Short daily sessions beat marathon cramming. ' +
    'Progress saves automatically in this browser &mdash; leave for days, come back, pick up where you left off.</p></div>';

  app.innerHTML = html;

  /* welcome-back wiring */
  var rb2 = $("#resumebtn");
  if(rb2) rb2.addEventListener("click", function(){
    var n = state.banner && state.banner.lastDay;
    if(n && findDay(n)) renderDayHub(n); else renderHome();
  });
  var bd = $("#bandismiss");
  if(bd) bd.addEventListener("click", function(){
    state.banner = null;
    var elb = $("#welcomebanner"); if(elb) elb.remove();
  });

  /* day cards */
  app.querySelectorAll(".daycard").forEach(function(b){
    b.addEventListener("click", function(){ renderDayHub(Number(b.dataset.day)); });
  });

  /* keyboard: 1-9 open days 1-9 */
  state.session = {
    type:"home",
    _keyHandler: function(e){
      var n = parseInt(e.key,10);
      if(n>=1 && n<=9){
        e.preventDefault();
        if(findDay(n)) renderDayHub(n);
      }
    }
  };
}

/* ============================================================
   VIEW: DAY HUB
   ============================================================ */

function renderDayHub(n){
  var day = findDay(n);
  state.view = "day"; state.day = n; state.session = null;
  homebtn.hidden = false;

  if(!day){
    app.innerHTML =
      '<div class="card"><h2>Day '+esc(n)+'</h2>' +
      '<p class="muted">This day has no content (see the content-problem note on the home screen).</p>' +
      '<button class="primary" id="backhome">&#8592; All days</button></div>';
    $("#backhome").addEventListener("click", renderHome);
    return;
  }

  P.lastDay = n;
  saveProgress();

  var d = peekDay(n);
  var tcount = (day.terms||[]).length;
  var hasTerm = (day.terminal||[]).length > 0;

  var lessonStatus = d.read ? "Read &#10003;" : "Not read yet";
  var termsStatus = "Seen "+(d.termsSeen||0)+"/"+tcount;
  var quizStatus = (d.quizTries||0)>0
    ? "Best "+Math.round((d.quizBest||0)*100)+"% after "+d.quizTries+" "+(d.quizTries===1?"try":"tries")
    : "Not tried";
  var termStatus = d.terminalDone===true ? "Done &#10003;" : "Not done yet";

  var html =
    '<div class="card">' +
    '<span class="tag">Day '+n+(n<=7?" &middot; Week 1":" &middot; Week 2")+'</span>' +
    (dayComplete(n)?'<span class="completebadge">&#10003; COMPLETE</span>':"") +
    '<h2>Day '+n+' &mdash; '+esc(day.title)+'</h2>' +
    '<p class="muted">'+esc(day.subtitle)+'</p>' +
    '<p>'+esc(day.hook)+'</p>' +
    '</div>' +
    '<div class="card"><div class="modegrid">' +
    '<button class="modebtn" data-act="lesson"><b>&#128214; Lesson</b><span>'+lessonStatus+'</span></button>' +
    '<button class="modebtn" data-act="terms"><b>&#127183; Terms</b><span>'+termsStatus+'</span></button>' +
    '<button class="modebtn" data-act="quiz"><b>&#10067; Quiz</b><span>'+quizStatus+'</span></button>' +
    (hasTerm?'<button class="modebtn" data-act="terminal"><b>&#9000; Terminal lab</b><span>'+termStatus+'</span></button>':"") +
    '</div></div>' +
    '<div class="card"><div class="row">' +
    '<button class="primary" id="backhome">&#8592; All days</button>' +
    '</div></div>';

  app.innerHTML = html;

  $("#backhome").addEventListener("click", renderHome);
  app.querySelectorAll("[data-act]").forEach(function(b){
    b.addEventListener("click", function(){
      var act = b.dataset.act;
      if(act==="lesson") renderLesson(n);
      else if(act==="terms") startTerms(n);
      else if(act==="quiz") startQuiz(n);
      else if(act==="terminal") renderTerminalDay(n);
    });
  });
}

/* ============================================================
   VIEW: LESSON READER
   ============================================================ */

function renderLesson(n){
  var day = findDay(n);
  if(!day){ renderDayHub(n); return; }
  state.view = "lesson"; state.day = n;
  homebtn.hidden = false;

  var d = peekDay(n);
  var html =
    '<div class="card">' +
    '<div class="row">' +
    '<span class="tag">Day '+n+' &middot; Lesson</span>' +
    '<span class="grow"></span>' +
    '<button class="small" id="backhubtop">&#8592; Day '+n+' hub</button>' +
    '</div>' +
    '<h2>'+esc(day.title)+'</h2>' +
    '</div>';

  (day.sections||[]).forEach(function(s, i){
    html += '<div class="card">' +
      '<span class="tag">Section '+(i+1)+' of '+(day.sections||[]).length+'</span>' +
      '<h3>'+esc(s.h||"")+'</h3>' +
      ((s.body||[]).map(function(p){ return "<p>"+esc(p)+"</p>"; }).join("")) +
      (s.analogy && s.analogy.text
        ? '<div class="analogy">&#127859; <b>'+esc(s.analogy.title||"Analogy")+'.</b> '+esc(s.analogy.text)+'</div>'
        : "") +
      (s.tryit
        ? '<div class="tryit">&#128736; <b>Try it.</b> '+esc(s.tryit)+'</div>'
        : "") +
      '</div>';
  });

  if(day.tryit){
    html += '<div class="card"><div class="tryit" style="margin:0">&#128736; <b>Try it.</b> '+esc(day.tryit)+'</div></div>';
  }

  html += '<div class="card" id="lessonactions">' + lessonActionsHTML(n, d) + '</div>';

  app.innerHTML = html;

  $("#backhubtop").addEventListener("click", function(){ renderDayHub(n); });
  wireLessonActions(n);

  state.session = {
    type:"lesson",
    _keyHandler: function(e){
      if(e.key!=="Enter") return;
      var mr = document.getElementById("markreadbtn");
      if(mr){ e.preventDefault(); mr.click(); return; }
      var bh = document.getElementById("backhub");
      if(bh){ e.preventDefault(); bh.click(); }
    }
  };
}

function lessonActionsHTML(n, d){
  if(d.read){
    return '<p><b>Marked as read &#10003;</b></p>' +
      '<div class="row"><button class="primary" id="backhub">Back to Day '+n+' &#8594;</button></div>';
  }
  return '<p class="muted small">Finished reading? Mark it down &mdash; reading is the first step to completing the day.</p>' +
    '<div class="row"><button class="primary" id="markreadbtn">Mark as read</button>' +
    '<button id="backhublesson">Back to Day '+n+'</button></div>';
}

function wireLessonActions(n){
  var mr = $("#markreadbtn");
  if(mr) mr.addEventListener("click", function(){
    markRead(n);
    var box = $("#lessonactions");
    if(box){
      box.innerHTML = lessonActionsHTML(n, peekDay(n));
      wireLessonActions(n);
      var bh = $("#backhub"); if(bh) bh.focus();
    }
  });
  var bh = $("#backhub");
  if(bh) bh.addEventListener("click", function(){ renderDayHub(n); });
  var bhl = $("#backhublesson");
  if(bhl) bhl.addEventListener("click", function(){ renderDayHub(n); });
}

/* ============================================================
   VIEW: TERMS (flashcards)
   ============================================================ */

function startTerms(n){
  var day = findDay(n);
  if(!day || !(day.terms||[]).length){
    app.innerHTML = '<div class="card"><h2>Terms</h2><p class="muted">No terms for this day.</p>' +
      '<button class="primary" id="backhub">&#8592; Day hub</button></div>';
    $("#backhub").addEventListener("click", function(){ renderDayHub(n); });
    return;
  }
  var items = day.terms.map(function(t, i){ return {term:t, idx:i}; });
  state.view = "terms"; state.day = n;
  homebtn.hidden = false;
  var q = shuffle(items);
  if(n===14){
    /* D14 review deck: shuffle FIRST, then stable-sort so cards whose ref has
       miss history come first within the shuffled deck (graceful if refs absent).
       Sort must run AFTER shuffle or the permutation erases it. */
    q.sort(function(a,b){
      var am = (a.term.ref && P.termMiss[a.term.ref]) || 0;
      var bm = (b.term.ref && P.termMiss[b.term.ref]) || 0;
      return bm - am;
    });
  }
  state.session = {
    type:"terms", dayN:n, title:"Day "+n+" Terms",
    queue: q, total: items.length,
    gradedFirst: new Set(), firstMissed: new Set(),
    missed: [], seenSet: new Set(), revealDefault:false
  };
  renderTermsStep();
}

function renderTermsStep(){
  var s = state.session;
  if(!s.queue.length){ finishTerms(s); return; }
  var card = s.queue[0];
  var v = card.term;
  var idx = card.idx;
  var isNew = !s.gradedFirst.has(idx);
  var shown = s.revealDefault;
  s.seenSet.add(idx);
  markTermsSeen(s.dayN, Array.from(s.seenSet));

  var k = Math.min(s.gradedFirst.size + 1, s.total);

  app.innerHTML =
    '<div class="card">' +
    '<div class="row">' +
    '<span class="tag">'+esc(s.title)+'</span>' +
    '<span class="grow muted small">Card '+k+' of '+s.total+' &middot; '+s.queue.length+' in queue &middot; '+s.firstMissed.size+' missed so far</span>' +
    '<label class="row small" style="gap:6px"><input type="checkbox" id="revealchk" '+(shown?"checked":"")+'> reveal definitions</label>' +
    '</div>' +
    '<div class="flashcard">' +
    '<div class="term">'+esc(v.t)+'</div>' +
    '<div class="def" id="defbox" '+(shown?"":'hidden')+'>'+esc(v.d)+'</div>' +
    '<button id="revealbtn" class="small">'+(shown?"Hide":"Reveal")+' definition <kbd>Space</kbd></button>' +
    '</div>' +
    '<div class="row" style="justify-content:center; margin-top:14px">' +
    '<button class="bad" id="missbtn">Missed it <kbd>&#8592;</kbd></button>' +
    '<button class="good" id="gotbtn">Got it <kbd>&#8594;</kbd></button>' +
    '</div>' +
    '<p class="muted small" style="text-align:center">Missed cards resurface 3&#8211;5 cards later in this session.</p>' +
    '</div>';

  function toggleReveal(){
    var dEl = $("#defbox"); if(!dEl) return;
    dEl.hidden = !dEl.hidden;
    var b = $("#revealbtn");
    if(b) b.innerHTML = (dEl.hidden?"Reveal":"Hide")+' definition <kbd>Space</kbd>';
  }
  var rc = $("#revealchk");
  if(rc) rc.addEventListener("change", function(){ s.revealDefault = rc.checked; renderTermsStep(); });
  var rb = $("#revealbtn"); if(rb) rb.addEventListener("click", toggleReveal);

  function grade(gotIt){
    if(isNew){
      s.gradedFirst.add(idx);
      if(!gotIt){
        s.firstMissed.add(idx);
        recordTermMiss(s.dayN, idx, v.ref);
        if(!s.missed.some(function(m){ return m.idx===idx; })) s.missed.push(card);
      }
    }
    s.queue.shift();
    if(!gotIt){
      var pos = Math.min(s.queue.length, 3 + Math.floor(Math.random()*3));
      s.queue.splice(pos, 0, card);
    }
    renderTermsStep();
  }
  $("#gotbtn").addEventListener("click", function(){ grade(true); });
  $("#missbtn").addEventListener("click", function(){ grade(false); });
  s._keyHandler = function(e){
    if(e.code==="Space"||e.key===" "){ e.preventDefault(); toggleReveal(); }
    else if(e.key==="ArrowRight"){ e.preventDefault(); grade(true); }
    else if(e.key==="ArrowLeft"){ e.preventDefault(); grade(false); }
  };
  $("#gotbtn").focus();
}

function finishTerms(s){
  delete s._keyHandler;
  var n = s.dayN;
  var missedCount = s.firstMissed.size;
  app.innerHTML =
    '<div class="card">' +
    '<span class="tag">'+esc(s.title)+'</span>' +
    '<h2>Terms session complete</h2>' +
    '<p>You saw all '+s.total+' term'+(s.total===1?"":"s")+' for this day.' +
    (missedCount? ' You missed '+missedCount+' on the first pass &mdash; they resurfaced, which is the point.' : ' Clean sweep on the first pass.') + '</p>' +
    '<p class="muted small">Seen count is saved: check the Day '+n+' hub and the home screen.</p>' +
    '<div class="row">' +
    '<button class="primary" id="backhub">Back to Day '+n+' hub</button>' +
    '<button id="backhome">Back to home</button>' +
    '</div></div>';
  $("#backhub").addEventListener("click", function(){ renderDayHub(n); });
  $("#backhome").addEventListener("click", renderHome);
  $("#backhub").focus();
}

/* ============================================================
   VIEW: QUIZ
   ============================================================ */

function startQuiz(n){
  var day = findDay(n);
  if(!day || !(day.quiz||[]).length){
    app.innerHTML = '<div class="card"><h2>Quiz</h2><p class="muted">No quiz for this day.</p>' +
      '<button class="primary" id="backhub">&#8592; Day hub</button></div>';
    $("#backhub").addEventListener("click", function(){ renderDayHub(n); });
    return;
  }
  state.view = "quiz"; state.day = n;
  homebtn.hidden = false;
  state.session = {
    type:"quiz", drill:false, dayN:n, title:"Day "+n+" Quiz",
    queue: shuffle(day.quiz), total: day.quiz.length,
    firstSeen: new Set(), firstTryCorrect: 0,
    missed: [], results: []
  };
  renderQuizStep();
}

function startQuizDrill(n, items){
  if(!items || !items.length) return;
  state.view = "quiz"; state.day = n;
  homebtn.hidden = false;
  state.session = {
    type:"quiz", drill:true, dayN:n, title:"Day "+n+" weak-spot drill",
    queue: shuffle(items), total: items.length,
    firstSeen: new Set(), firstTryCorrect: 0,
    missed: [], results: []
  };
  renderQuizStep();
}

function renderQuizStep(){
  var s = state.session;
  if(!s.queue.length){ finishQuiz(s); return; }
  var q = s.queue[0];
  var isNew = !s.firstSeen.has(q);
  if(isNew) s.firstSeen.add(q);
  var attemptNo = s.results.filter(function(r){ return r.q===q; }).length + 1;

  app.innerHTML =
    '<div class="card">' +
    '<div class="row">' +
    '<span class="tag">'+esc(s.title)+'</span>' +
    (s.drill?'<span class="tag">drill</span>':'') +
    '<span class="grow muted small">First-try correct: '+s.firstTryCorrect+'/'+s.firstSeen.size+
    ' &middot; '+s.queue.length+' card'+(s.queue.length===1?"":"s")+' left in queue</span>' +
    '</div>' +
    '<div class="progressbar"><div style="width:'+Math.round(100*s.firstSeen.size/s.total)+'%"></div></div>' +
    (attemptNo>1?'<p class="muted small requeue">Re-surfacing a missed question (attempt '+attemptNo+').</p>':"") +
    '<h2>'+esc(q.q)+'</h2>' +
    '<div id="choices" role="group" aria-label="Answer choices">'+choiceHTML(q)+'</div>' +
    '<div class="row" style="margin-top:12px">' +
    '<button class="primary" id="submitbtn" disabled>Submit answer <kbd>Enter</kbd></button>' +
    '</div>' +
    '<div id="fb" aria-live="polite"></div>' +
    '<p class="muted small" style="margin-top:10px">Keys: <kbd>1</kbd>&#8211;<kbd>'+q.choices.length+
    '</kbd> select &middot; <kbd>Enter</kbd> submit &middot; <kbd>Enter</kbd> next. You can change your selection before submitting.</p>' +
    '</div>';

  interactChoices(q, s, renderQuizStep, {
    nextLabel:"Next",
    grade: function(correct){
      if(isNew && correct) s.firstTryCorrect++;
      s.results.push({q:q, correct:correct});
      if(!correct && s.missed.indexOf(q)===-1) s.missed.push(q);
    }
  });
}

function quizVerdict(pct){
  if(pct>=90) return {cls:"ready", text:"Mastered",
    sub:"First-try score "+pct+"%. Strong — keep the streak going."};
  if(pct>=75) return {cls:"close", text:"Almost — review the explanations",
    sub:"First-try score "+pct+"%. Read every explanation below again, then drill your weak spots."};
  return {cls:"restudy", text:"Re-study and retake",
    sub:"First-try score "+pct+"%. Re-read the lesson and terms for this day, then retake."};
}

function finishQuiz(s){
  delete s._keyHandler;
  var total = s.total;
  var pct = total ? Math.round(100*s.firstTryCorrect/total) : 0;
  var score = total ? s.firstTryCorrect/total : 0;
  if(!s.drill) recordQuiz(s.dayN, score);
  var verdict = quizVerdict(pct);
  var n = s.dayN;

  /* weak spots grouped by sourceDay */
  var byDay = {};
  s.missed.forEach(function(q){
    var d = (typeof q.sourceDay==="number" && q.sourceDay>=1 && q.sourceDay<=14) ? q.sourceDay : n;
    if(!byDay[d]) byDay[d] = [];
    byDay[d].push(q);
  });
  var weakHTML = "";
  if(s.missed.length){
    weakHTML = '<div class="card"><h2>Weak spots — these again</h2>' +
      '<p class="muted small">Questions you missed on their first appearance, with explanations:</p>' +
      Object.keys(byDay).sort(function(a,b){ return Number(a)-Number(b); }).map(function(d){
        return '<h3>From Day '+esc(d)+'</h3>' +
          byDay[d].map(function(q){
            return '<div class="weakitem"><div><div><b>'+esc(q.q)+'</b></div>' +
              '<div class="muted small">'+esc(q.ex)+'</div></div></div>';
          }).join("");
      }).join("") +
      '<div class="row" style="margin-top:12px"><button class="primary" id="redrill">&#128257; Drill these again</button></div>' +
      '</div>';
  } else {
    weakHTML = '<div class="card"><h2>Weak spots</h2><p>Nothing missed on first try — clean sweep.</p></div>';
  }

  var complete = dayComplete(n);
  var chainHTML = complete
    ? '<div class="row" style="margin-top:12px"><button class="good" id="todaycomplete">&#127881; Day '+n+' complete — continue &#8594;</button></div>'
    : "";

  app.innerHTML =
    '<div id="quizsummary">' +
    '<div class="card">' +
    '<span class="tag">'+esc(s.title)+'</span>' +
    (s.drill?'<span class="tag">drill — not scored</span>':'') +
    '<div class="verdict '+verdict.cls+'">'+esc(verdict.text)+'</div>' +
    '<p class="muted">'+esc(verdict.sub)+'</p>' +
    (s.drill?"":'<p class="muted small">Saved as your best for this day (best '+
      Math.round((peekDay(n).quizBest||0)*100)+'% after '+peekDay(n).quizTries+' ' +
      (peekDay(n).quizTries===1?"try":"tries")+').</p>') +
    chainHTML +
    '</div>' +
    weakHTML +
    '<div class="card"><div class="row">' +
    '<button class="primary" id="backhub">Back to Day '+n+' hub</button>' +
    '<button id="retakequiz">'+(s.drill?"Retake full quiz":"Retake quiz")+'</button>' +
    '<button id="aboutq">About</button>' +
    '</div></div>' +
    '</div>';

  $("#backhub").addEventListener("click", function(){ renderDayHub(n); });
  $("#retakequiz").addEventListener("click", function(){ startQuiz(n); });
  $("#aboutq").addEventListener("click", showAbout);
  var tc = $("#todaycomplete");
  if(tc) tc.addEventListener("click", function(){ renderDayComplete(n); });
  var rd = $("#redrill");
  if(rd) rd.addEventListener("click", function(){ startQuizDrill(n, s.missed); });
  $("#backhub").focus();
}

/* ============================================================
   VIEW: TERMINAL LAB
   ============================================================ */

function renderTerminalDay(n){
  var day = findDay(n);
  if(!day || !(day.terminal||[]).length){ renderDayHub(n); return; }
  state.view = "terminal"; state.day = n; state.session = null;
  homebtn.hidden = false;

  var exCount = day.terminal.length;
  app.innerHTML =
    '<div class="card">' +
    '<span class="tag">Day '+n+' &middot; Terminal lab</span>' +
    '<h2>Practice terminal</h2>' +
    '<p class="muted small">A fake terminal that lives entirely in this page — type commands, ' +
    'make folders, delete things: it is a sandbox and nothing can be harmed. '+exCount+' exercise'+
    (exCount===1?"":"s")+' on the checklist; match each one by typing the command.</p>' +
    '<div class="row">' +
    '<button id="backhub">&#8592; Day '+n+' hub</button>' +
    '<button id="termrestart">&#8635; Restart terminal</button>' +
    '</div>' +
    '</div>' +
    '<div class="card"><div id="termroot"></div></div>' +
    '<div id="termdone" aria-live="polite"></div>';

  $("#backhub").addEventListener("click", function(){ renderDayHub(n); });
  $("#termrestart").addEventListener("click", function(){ mountTerminal(n); });
  mountTerminal(n);
  if(peekDay(n).terminalDone===true) renderTerminalDone(n, true);
}

function mountTerminal(n){
  var root = document.getElementById("termroot");
  var doneBox = document.getElementById("termdone");
  if(doneBox) doneBox.innerHTML = "";
  if(!root) return;
  root.innerHTML = "";
  var day = findDay(n);
  if(!window.TermSim){
    root.innerHTML = '<p class="muted">The terminal module failed to load. You can skip back to the day hub.</p>';
    return;
  }
  window.TermSim.mount(root, day, {
    onExerciseDone: function(exerciseId){
      /* checklist UI is owned by TermSim; nothing else to do engine-side */
    },
    onAllDone: function(){
      markTerminalDone(n);
      renderTerminalDone(n, false);
    }
  });
}

function renderTerminalDone(n, already){
  var box = document.getElementById("termdone");
  if(!box) return;
  box.innerHTML =
    '<div class="card">' +
    '<h2>&#9000; Terminal lab '+(already?"already completed":"complete")+'!</h2>' +
    '<p>'+(already
      ? "You have matched every exercise for this day before. You can restart the terminal any time — it resets to a fresh sandbox."
      : "All exercises matched. Terminal confidence unlocked — this is the skill that scales from one command to a whole career.")+'</p>' +
    '<div class="row">' +
    '<button class="primary" id="backhub2">Back to Day '+n+' hub</button>' +
    (dayComplete(n)?'<button class="good" id="todaycomplete2">&#127881; Day '+n+' complete &#8594;</button>':"") +
    '</div></div>';
  $("#backhub2").addEventListener("click", function(){ renderDayHub(n); });
  var tc2 = $("#todaycomplete2");
  if(tc2) tc2.addEventListener("click", function(){ renderDayComplete(n); });
}

/* ============================================================
   VIEW: DAY COMPLETE
   ============================================================ */

function renderDayComplete(n){
  var day = findDay(n);
  state.view = "complete"; state.day = n; state.session = null;
  homebtn.hidden = false;
  var d = peekDay(n);
  var tcount = day ? (day.terms||[]).length : 0;
  var hasTerm = !!(day && (day.terminal||[]).length);

  var stats = [];
  stats.push("Read the lesson &#10003;");
  stats.push("Terms seen: "+(d.termsSeen||0)+"/"+tcount);
  stats.push("Quiz best: "+Math.round((d.quizBest||0)*100)+"% ("+((d.quizTries||0)===1?"1 try":(d.quizTries||0)+" tries")+")");
  if(hasTerm) stats.push("Terminal lab &#10003;");

  app.innerHTML =
    '<div class="card">' +
    '<h2>&#127881; Day '+n+' complete!</h2>' +
    '<p class="muted">'+(day?esc(day.title):"")+'</p>' +
    '<ul>'+stats.map(function(s){ return "<li>"+s+"</li>"; }).join("")+'</ul>' +
    '<p>'+(n<14
      ? "One day down. Short daily sessions beat marathon cramming — see you tomorrow."
      : "That is all 14 days. You went from zero to fluent-in-the-basics — keep building.")+'</p>' +
    '<div class="row">' +
    (n<14?'<button class="primary" id="nextday">Next day &#8594;</button>':"") +
    '<button id="backhome">Back to home</button>' +
    '</div></div>';

  var nd = $("#nextday");
  if(nd) nd.addEventListener("click", function(){ renderDayHub(n+1); });
  $("#backhome").addEventListener("click", renderHome);
  (nd || $("#backhome")).focus();
}

/* ============================================================
   GLOBAL KEYBOARD  (skips input/textarea targets — protects terminal typing)
   ============================================================ */

document.addEventListener("keydown", function(e){
  var s = state.session;
  if(!s || !s._keyHandler) return;
  var tag = (e.target && e.target.tagName || "").toLowerCase();
  if(tag==="input" || tag==="textarea") return;
  s._keyHandler(e);
});

/* ============================================================
   BOOT
   ============================================================ */

var bootProblems = validateAll();
if(bootProblems.length){
  bootProblems.forEach(function(p){ console.error("Tech Crash Course content problem: "+p); });
}

renderHome();

/* ============================================================
   EXPOSED API (for the test harness + About-modal reset)
   ============================================================ */

window.CSCC = {
  loadProgress: loadProgress,
  saveProgress: saveProgress,
  getDay: getDay,
  markRead: markRead,
  markTermsSeen: markTermsSeen,
  recordQuiz: recordQuiz,
  markTerminalDone: markTerminalDone,
  recordTermMiss: recordTermMiss,
  dayComplete: dayComplete,
  overallPct: overallPct,
  resetProgress: resetProgress,
  validateAll: validateAll,
  version: 1,
  debug: {
    state: function(){ return state; },
    session: function(){ return state.session; },
    days: function(){ return DAYS_ALL; },
    problems: function(){ return bootProblems; }
  }
};

})();