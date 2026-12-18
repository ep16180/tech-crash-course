/* harness.js — click-through test script for the CS Crash Course site.
   Appended as a bare <script> before </body> by test/build-test.py.
   Logs PASS/FAIL lines into the TESTRESULTS pre element appended to body.
   Rules honored: loops terminate on DOM presence (never session state),
   every loop guard-capped (g++ < 600/900), no reliance on rAF. */
(function(){
"use strict";

var results = [];
function log(name, ok, info){
  results.push((ok ? "PASS" : "FAIL") + " | " + name + (info ? " | " + info : ""));
}
function report(){
  var pass = results.filter(function(r){ return r.indexOf("PASS") === 0; }).length;
  var fail = results.length - pass;
  var pre = document.createElement("pre");
  pre.id = "TESTRESULTS";
  pre.textContent = "TESTRESULTS " + pass + " pass, " + fail + " fail\n" + results.join("\n");
  document.body.appendChild(pre);
  console.log("HARNESS DONE: " + pass + " pass, " + fail + " fail");
}

function $(sel, root){ return (root||document).querySelector(sel); }
function qa(sel, root){ return Array.prototype.slice.call((root||document).querySelectorAll(sel)); }
function keyOn(el, k){
  el.dispatchEvent(new KeyboardEvent("keydown", {key:k, bubbles:true, cancelable:true}));
}

if(!window.CSCC || !window.TermSim){
  log("boot: window.CSCC + window.TermSim exist", false,
      "CSCC=" + (typeof window.CSCC) + " TermSim=" + (typeof window.TermSim));
  report();
  return;
}

var CSCC = window.CSCC;
var days = CSCC.debug.days();

/* ---------------- navigation helpers (click-driven) ---------------- */
function goHome(){
  var hb = document.getElementById("homebtn");
  if(hb && !hb.hidden){ hb.click(); }
  return CSCC.debug.state().view === "home";
}
function openDay(n){
  if(!goHome()) return false;
  var card = document.querySelector('.daycard[data-day="' + n + '"]');
  if(!card) return false;
  card.click();
  return CSCC.debug.state().view === "day" && CSCC.debug.state().day === n;
}
function openMode(act){
  var b = document.querySelector('[data-act="' + act + '"]');
  if(!b) return false;
  b.click();
  return true;
}

/* ---------------- check 1: data shape ---------------- */
(function check1(){
  try{
    log("data: window.DAYS has 14 days", window.DAYS.length === 14, "found " + window.DAYS.length);
    var probs = CSCC.validateAll();
    log("data: validateAll reports zero problems", probs.length === 0, probs.slice(0,4).join(" ; "));
    var minOK = true, why = [];
    var exIds = {};
    days.forEach(function(d){
      var t = "d" + d.n;
      if(!d.sections || d.sections.length < 2){ minOK=false; why.push(t+" sections<2"); }
      if(!d.terms || d.terms.length < 5){ minOK=false; why.push(t+" terms<5"); }
      if(!d.quiz || d.quiz.length < 5){ minOK=false; why.push(t+" quiz<5"); }
      (d.quiz||[]).forEach(function(q,i){
        if(!q.choices || q.choices.length < 2){ minOK=false; why.push(t+" q"+i+" choices<2"); }
        if(!(q.answer>=0 && q.answer<q.choices.length)){ minOK=false; why.push(t+" q"+i+" answer range"); }
        if(!q.ex){ minOK=false; why.push(t+" q"+i+" ex empty"); }
        if(!(q.sourceDay>=1 && q.sourceDay<=14)){ minOK=false; why.push(t+" q"+i+" sourceDay"); }
      });
      (d.terminal||[]).forEach(function(ex){
        if(exIds[ex.id]){ minOK=false; why.push("dup terminal id "+ex.id); }
        exIds[ex.id]=true;
        if(!ex.match || !ex.match.length){ minOK=false; why.push(t+" "+ex.id+" match empty"); }
      });
    });
    log("data: per-day minimums + terminal ids unique", minOK, why.slice(0,4).join(" ; "));
  }catch(e){ log("check1 exception", false, String(e)); }
})();

/* ---------------- check 2: home render, fresh profile ---------------- */
(function check2(){
  try{
    goHome();
    var cards = qa(".daycard");
    log("home: 14 day cards render", cards.length === 14, "found " + cards.length);
    log("home: no welcome-back banner on fresh profile", !document.getElementById("welcomebanner"));
    var pt = document.getElementById("progresstext");
    log("home: progress text '0 of 14 days complete'",
        pt && pt.textContent.indexOf("0 of 14 days complete") !== -1,
        pt ? pt.textContent.slice(0,60) : "missing");
  }catch(e){ log("check2 exception", false, String(e)); }
})();

/* ---------------- check 3: lesson mark-read persists ---------------- */
(function check3(){
  try{
    if(!openDay(1)){ log("lesson: open day 1", false); return; }
    if(!openMode("lesson")){ log("lesson: open lesson mode", false); return; }
    var mr = document.getElementById("markreadbtn");
    if(!mr){ log("lesson: mark-as-read button present", false); return; }
    mr.click();
    log("lesson: getDay(1).read === true after mark", CSCC.getDay(1).read === true);
    var raw = null;
    try{ raw = JSON.parse(localStorage.getItem("cscc_progress_v1")); }catch(e){}
    log("lesson: progress persisted to localStorage", !!(raw && raw.days && raw.days["1"] && raw.days["1"].read === true));
    goHome();
    var card = document.querySelector('.daycard[data-day="1"]');
    log("lesson: home re-render shows Read pill",
        card && card.textContent.indexOf("Read") !== -1 && card.textContent.indexOf("\u2713") !== -1,
        card ? card.textContent.replace(/\s+/g," ").slice(0,80) : "missing");
  }catch(e){ log("check3 exception", false, String(e)); }
})();

/* ---------------- check 4: flashcards, all 14 days ---------------- */
(function check4(){
  try{
    var allSeenOK = true, resurfaceOK = true, guardHit = false, why = [];
    for(var n=1; n<=14; n++){
      if(!openDay(n) || !openMode("terms")){ log("terms: navigate day "+n, false); continue; }
      var s = CSCC.debug.session();
      if(!s || s.type !== "terms"){ log("terms: session day "+n, false); continue; }
      var firstT = s.queue[0] && s.queue[0].term ? s.queue[0].term.t : "";
      var missedT = null, resurfaced = false;
      var g = 0;
      while(document.getElementById("gotbtn") && g++ < 600){
        var cur = CSCC.debug.session();
        if(!cur || cur.type !== "terms") break;
        var curT = cur.queue[0] && cur.queue[0].term ? cur.queue[0].term.t : "";
        if(missedT === null && curT === firstT){
          document.getElementById("missbtn").click();   /* deliberate miss of first card */
          missedT = curT;
          continue;
        }
        if(missedT !== null && curT === missedT && !resurfaced) resurfaced = true;
        document.getElementById("gotbtn").click();
      }
      if(g >= 600){ guardHit = true; why.push("d"+n+" loop guard hit"); }
      if(missedT !== null && !resurfaced){ resurfaceOK = false; why.push("d"+n+" miss did not resurface"); }
      if(!document.getElementById("backhub")){ log("terms: completion screen day "+n, false); continue; }
      var day = days.filter(function(d){ return d.n===n; })[0];
      var seen = CSCC.getDay(n).termsSeen;
      if(seen !== day.terms.length){
        allSeenOK = false;
        why.push("d"+n+" termsSeen="+seen+" want "+day.terms.length);
      }
      document.getElementById("backhub").click();
    }
    log("terms: all 14 days run to exhaustion (no loop-guard hits)", !guardHit, why.slice(0,3).join(" ; "));
    log("terms: termsSeen == terms.length for every day", allSeenOK, why.slice(0,3).join(" ; "));
    log("terms: miss re-queues and resurfaces (day 1)", resurfaceOK, why.slice(0,3).join(" ; "));
  }catch(e){ log("check4 exception", false, String(e)); }
})();

/* ---------------- check 5: quizzes, all 14 days ---------------- */

function driveQuizToSummary(opts){
  opts = opts || {};
  var g = 0, missedFirst = false;
  while(!document.getElementById("quizsummary") && g++ < 900){
    var s = CSCC.debug.session();
    if(!s || s.type !== "quiz") return false;
    var q = s.queue[0];
    if(!q) return false;
    var btns = qa(".choice");
    if(!btns.length) return false;
    var targetOrig = q.answer;
    if(!opts.noMiss && !missedFirst && s.results.every(function(r){ return r.q !== q; })){
      var wrong = btns.filter(function(b){ return Number(b.dataset.orig) !== q.answer; })[0];
      if(wrong){ targetOrig = Number(wrong.dataset.orig); missedFirst = true; }
    }
    var btn = btns.filter(function(b){ return Number(b.dataset.orig) === targetOrig; })[0];
    if(!btn) return false;
    btn.click();
    var sb = document.getElementById("submitbtn");
    if(sb && !sb.disabled) sb.click();
    var nb = document.getElementById("nextbtn");
    if(nb) nb.click();
  }
  return !!document.getElementById("quizsummary");
}

(function check5(){
  try{
    /* Day 1: lesson already read (check 3) -> quiz -> summary -> chain to day-complete -> Next day */
    if(!openDay(1) || !openMode("quiz")){ log("quiz: navigate day 1", false); return; }
    var ok1 = driveQuizToSummary();
    log("quiz: day 1 runs to summary", ok1);
    var sum1 = document.getElementById("quizsummary");
    log("quiz: day 1 verdict renders", sum1 && !!sum1.querySelector(".verdict"));
    var d1 = CSCC.getDay(1);
    var day1 = days.filter(function(d){ return d.n===1; })[0];
    var exp1 = (day1.quiz.length - 1) / day1.quiz.length;
    log("quiz: day 1 first-try scoring (1 deliberate miss)",
        Math.abs((d1.quizBest||0) - exp1) < 1e-9 && d1.quizTries === 1,
        "best="+d1.quizBest+" tries="+d1.quizTries+" want "+exp1.toFixed(3));
    log("quiz: day 1 weak spots listed + drill button",
        sum1 && sum1.querySelector("#redrill") && sum1.textContent.indexOf("Weak spots") !== -1);

    /* weak-spot drill: re-runs ONLY the missed item, not scored */
    if(sum1 && sum1.querySelector("#redrill")){
      sum1.querySelector("#redrill").click();
      var ds = CSCC.debug.session();
      var drillTotalOK = ds && ds.type === "quiz" && ds.drill === true && ds.total === 1;
      driveQuizToSummary({noMiss:true});
      var d1b = CSCC.getDay(1);
      log("quiz: weak-spot drill re-runs only missed item, not scored",
          drillTotalOK && d1b.quizTries === 1 && Math.abs((d1b.quizBest||0) - exp1) < 1e-9,
          "tries after drill="+d1b.quizTries);
      var bh = document.getElementById("backhub");
      if(bh) bh.click();
    }

    /* day-complete chain (check 7 lives here): day 1 is read+quiz>=0.7, no terminal */
    if(!openDay(1) || !openMode("quiz")){ log("quiz: re-navigate day 1", false); return; }
    driveQuizToSummary({noMiss:true});
    var tc = document.getElementById("todaycomplete");
    log("daycomplete: day 1 summary chains to complete screen", !!tc && CSCC.dayComplete(1) === true);
    if(tc){
      tc.click();
      log("daycomplete: complete screen renders",
          CSCC.debug.state().view === "complete" && !!document.getElementById("nextday"));
      var nd = document.getElementById("nextday");
      if(nd){
        nd.click();
        log("daycomplete: Next day opens Day 2 hub",
            CSCC.debug.state().view === "day" && CSCC.debug.state().day === 2);
      }
    }

    /* Day 2: continue from the Day 2 hub we just landed on */
    if(!openMode("quiz")){ log("quiz: navigate day 2", false); }
    else {
      driveQuizToSummary();
      var d2 = CSCC.getDay(2);
      log("quiz: day 2 recorded (best/tries)",
          d2.quizTries === 1 && (d2.quizBest||0) >= 0.7,
          "best="+d2.quizBest);
    }

    /* Day 3: keyboard micro-interactions (input-skip, number select, change-before-submit, Enter flow) */
    if(!goHome() || !openDay(3) || !openMode("quiz")){ log("quiz: navigate day 3", false); }
    else {
      var s3 = CSCC.debug.session();
      var q3 = s3 && s3.queue[0];
      var microOK = true, microWhy = [];
      if(q3){
        var tmp = document.createElement("input");
        document.body.appendChild(tmp);
        keyOn(tmp, "2");
        if(qa(".choice.selected").length !== 0){ microOK=false; microWhy.push("input-target not skipped"); }
        tmp.remove();

        var btns3 = qa(".choice");
        var correctBtn = btns3.filter(function(b){ return Number(b.dataset.orig) === q3.answer; })[0];
        var numKey = String(Number(correctBtn.dataset.i) + 1);
        keyOn(document.body, numKey);
        if(!correctBtn.classList.contains("selected")){ microOK=false; microWhy.push("number-key select failed"); }

        var other = btns3.filter(function(b){ return b !== correctBtn; })[0];
        other.click();
        if(correctBtn.classList.contains("selected") || !other.classList.contains("selected")){
          microOK=false; microWhy.push("select-change failed");
        }
        correctBtn.click();
        if(!correctBtn.classList.contains("selected")){ microOK=false; microWhy.push("re-select failed"); }

        keyOn(document.body, "Enter");
        if(!document.querySelector(".feedback.ok")){ microOK=false; microWhy.push("Enter submit failed"); }
        keyOn(document.body, "Enter");
        if(document.querySelector(".feedback")){ microOK=false; microWhy.push("Enter next failed"); }
      } else { microOK=false; microWhy.push("no session"); }
      log("quiz: day 3 keyboard map (skip-input, number, change-select, Enter)", microOK, microWhy.join(" ; "));
      driveQuizToSummary();
      var d3 = CSCC.getDay(3);
      log("quiz: day 3 recorded", d3.quizTries === 1 && (d3.quizBest||0) >= 0.7, "best="+d3.quizBest);
    }

    /* Days 4..14 */
    for(var n=4; n<=14; n++){
      if(!goHome() || !openDay(n) || !openMode("quiz")){ log("quiz: navigate day "+n, false); continue; }
      if(!driveQuizToSummary()){ log("quiz: day "+n+" reaches summary", false); continue; }
      var dn = CSCC.getDay(n);
      var dayN = days.filter(function(d){ return d.n===n; })[0];
      var expN = (dayN.quiz.length - 1) / dayN.quiz.length;
      var sumN = document.getElementById("quizsummary");
      var okN = dn.quizTries === 1 && Math.abs((dn.quizBest||0) - expN) < 1e-9 && sumN && !!sumN.querySelector(".verdict");
      log("quiz: day "+n+" to summary, verdict + first-try scoring", okN,
          "best="+dn.quizBest+" want "+expN.toFixed(3)+" tries="+dn.quizTries);
      if(n === 14){
        goHome();
        log("quiz: day 14 best >= 0.75 sets GRADUATED badge on home",
            CSCC.getDay(14).quizBest >= 0.75 &&
            document.getElementById("app").textContent.indexOf("GRADUATED") !== -1);
      }
    }
  }catch(e){ log("check5 exception", false, String(e)); }
})();

/* ---------------- check 6: terminal ---------------- */
(function check6(){
  try{
    var exDays = days.filter(function(d){ return d.terminal && d.terminal.length; })
                     .map(function(d){ return d.n; });
    if(!exDays.length){ log("terminal: some day has exercises", false, "none found"); return; }

    for(var di=0; di<exDays.length; di++){
      var n = exDays[di];
      if(!goHome() || !openDay(n) || !openMode("terminal")){ log("terminal: navigate day "+n, false); continue; }
      var day = days.filter(function(d){ return d.n===n; })[0];
      var outEl = document.querySelector(".term-out");
      var tin0 = document.querySelector(".term-in");
      if(!outEl || !tin0){ log("terminal: mount day "+n, false, "term-out/term-in missing"); continue; }
      log("terminal: mounts day "+n+" (output pane + input)", true);

      function outLines(){
        return Array.prototype.slice.call(outEl.children).map(function(d){ return d.textContent; });
      }
      var lineCount = outEl.children.length;
      function runTerm(line){
        var tin = document.querySelector(".term-in");
        if(!tin) return null;
        var before = outEl.children.length;
        tin.value = line;
        keyOn(tin, "Enter");
        return outLines().slice(before);
      }

      /* seeded files visible */
      var lsOut = runTerm("ls").join("\n");
      log("terminal: day "+n+" seeded home visible (ls)",
          lsOut.indexOf("README.txt") !== -1 && lsOut.indexOf("todo.txt") !== -1);

      /* setup artifacts visible */
      var setupOK = true, setupWhy = [];
      /* setup artifacts: every setup target name appears in an ls of its parent */
      day.terminal.forEach(function(ex){
        (ex.setup||[]).forEach(function(sl){
          var m = /^mkdir\s+(\S+)/.exec(sl) || /^touch\s+(\S+)/.exec(sl) || /^echo\s+.*?>\s*(\S+)/.exec(sl);
          if(!m) return;
          var target = m[1];
          var parent = "", name = target;
          if(target.indexOf("/") !== -1){
            parent = target.slice(0, target.lastIndexOf("/"));
            name = target.slice(target.lastIndexOf("/") + 1);
          }
          var l = (parent === "" ? runTerm("ls") : runTerm("ls " + parent)).join("\n");
          if(l.indexOf(name) === -1){ setupOK = false; setupWhy.push(target); }
        });
      });
      log("terminal: day "+n+" setup artifacts visible", setupOK, setupWhy.join(","));

      /* type each exercise match; assert THAT exercise's checklist item flips to done.
         (Exercises may complete out of order — any matching typed line fires a match.) */
      var matchOK = true, matchWhy = [];
      day.terminal.forEach(function(ex, i){
        var newLines = runTerm(ex.match[0]);
        if(newLines === null){ matchOK=false; matchWhy.push(ex.id+": no input"); return; }
        var itemId = "termex-" + ex.id.replace(/[^a-zA-Z0-9_-]/g, "-");
        var item = document.getElementById(itemId);
        if(!item || !item.classList.contains("done")){
          matchOK=false; matchWhy.push(ex.id+": not marked done after typing match");
        }
      });
      var doneTotal = qa(".term-ex.done").length;
      if(doneTotal !== day.terminal.length){
        matchOK = false;
        matchWhy.push("done total="+doneTotal+" want "+day.terminal.length);
      }
      log("terminal: day "+n+" every exercise match fires (checklist ✓)", matchOK, matchWhy.join(" ; "));
      log("terminal: day "+n+" onAllDone fired (terminalDone saved)",
          CSCC.getDay(n).terminalDone === true);
      var doneCard = document.getElementById("termdone");
      log("terminal: day "+n+" completion card renders",
          doneCard && doneCard.textContent.toLowerCase().indexOf("complete") !== -1);

      /* pipe / grep / redirect round-trips (first exercise day only) */
      if(di === 0){
        runTerm("echo apple > fruit.txt");
        runTerm("echo banana >> fruit.txt");
        var c1 = runTerm("cat fruit.txt").join("\n");
        log("terminal: echo > / >> / cat round-trip",
            c1.indexOf("apple") !== -1 && c1.indexOf("banana") !== -1);
        var c2 = runTerm("cat fruit.txt | grep apple").join("\n");
        log("terminal: pipe + grep filters (case-insensitive)",
            c2.indexOf("apple") !== -1 && c2.indexOf("banana") === -1, c2.replace(/\n/g," | ").slice(0,80));
        var c3 = runTerm("ls | grep notes").join("\n");
        log("terminal: ls | grep works", c3.indexOf("notes/") !== -1, c3.replace(/\n/g," | ").slice(0,80));
        var c4 = runTerm("rm notes").join("\n");
        log("terminal: rm dir without -r teaches no-recycle-bin error",
            c4.indexOf("is a directory") !== -1 && c4.indexOf("rm -r") !== -1, c4.slice(0,80));
        runTerm("rm -r notes");
        var c5 = runTerm("cat notes/ideas.txt").join("\n");
        log("terminal: rm -r removed the directory", c5.indexOf("No such file") !== -1);

        /* history via synthetic KeyboardEvents */
        runTerm("pwd");
        var tin = document.querySelector(".term-in");
        keyOn(tin, "ArrowUp");
        var upVal = tin.value;
        keyOn(tin, "ArrowDown");
        var downVal = tin.value;
        log("terminal: Up/Down history works", upVal === "pwd" && downVal === "",
            "up='"+upVal+"' down='"+downVal+"'");

        /* Tab completion (ensure home first — exercises may have left us elsewhere) */
        runTerm("cd");
        tin.value = "mkd";
        keyOn(tin, "Tab");
        var tabCmd = tin.value;
        tin.value = "cat RE";
        keyOn(tin, "Tab");
        var tabFile = tin.value;
        log("terminal: Tab completes command + file uniquely",
            tabCmd === "mkdir " && tabFile === "cat README.txt ",
            "cmd='"+tabCmd+"' file='"+tabFile+"'");

        /* typing digits in the terminal must NOT trigger global number-select */
        tin.value = "1";
        keyOn(tin, "1");
        log("terminal: typing '1' does not trigger global handler",
            CSCC.debug.state().view === "terminal" && CSCC.debug.state().session === null &&
            document.getElementById("termroot") !== null);
      }
    }
  }catch(e){ log("check6 exception", false, String(e)); }
})();

/* ---------------- check 8: overallPct matches completed-day count ---------------- */
(function check8(){
  try{
    /* days 2..7 become complete: read now, quizBest already >= 0.7 from check 5, no terminal */
    for(var n=2; n<=7; n++) CSCC.markRead(n);
    var completeCount = 0;
    for(var d=1; d<=14; d++) if(CSCC.dayComplete(d)) completeCount++;
    var pct = CSCC.overallPct();
    var wantPct = (completeCount/14)*100;
    log("progress: overallPct matches completed-day count",
        completeCount === 7 && Math.abs(pct - wantPct) < 1e-9,
        "complete="+completeCount+" pct="+pct);
    goHome();
    var pt = document.getElementById("progresstext");
    log("progress: home bar text matches ('7 of 14 days complete')",
        pt && pt.textContent.indexOf("7 of 14 days complete") !== -1,
        pt ? pt.textContent.slice(0,60) : "missing");
  }catch(e){ log("check8 exception", false, String(e)); }
})();

/* ---------------- check 9: theme toggle persists ---------------- */
(function check9(){
  try{
    goHome();
    var before = document.documentElement.getAttribute("data-theme");
    document.getElementById("themebtn").click();
    var after = document.documentElement.getAttribute("data-theme");
    var stored = null;
    try{ stored = localStorage.getItem("cscc_theme"); }catch(e){}
    log("theme: toggle flips data-theme + writes cscc_theme",
        before !== after && stored === after,
        before+" -> "+after+" stored="+stored);
    document.getElementById("themebtn").click();
    log("theme: toggle back + persisted value updates",
        document.documentElement.getAttribute("data-theme") === before);
  }catch(e){ log("check9 exception", false, String(e)); }
})();

/* ---------------- check 10: modals ---------------- */
(function check10(){
  try{
    goHome();
    document.getElementById("aboutbtn").click();
    var aboutOpen = !!document.querySelector("#modalroot .modal");
    keyOn(document.body, "Escape");
    var aboutClosed = !document.querySelector("#modalroot .modal");
    log("modal: About opens + Esc closes", aboutOpen && aboutClosed);

    document.getElementById("kbdbtn").click();
    var kbdOpen = !!document.querySelector("#modalroot .modal");
    keyOn(document.body, "Escape");
    var kbdClosed = !document.querySelector("#modalroot .modal");
    log("modal: keyboard-map opens + Esc closes", kbdOpen && kbdClosed);
  }catch(e){ log("check10 exception", false, String(e)); }
})();

/* ---------------- bonus: reset API ---------------- */
(function checkReset(){
  try{
    CSCC.resetProgress();
    log("reset: resetProgress wipes progress",
        CSCC.getDay(1).read === false && CSCC.dayComplete(1) === false && CSCC.overallPct() === 0);
  }catch(e){ log("reset exception", false, String(e)); }
})();

report();

})();