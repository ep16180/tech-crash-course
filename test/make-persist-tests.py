#!/usr/bin/env python3
"""GATE 2 two-run persistence test generator (orchestrator).
Run 1 copy: plays minimally (mark day 3 read, quiz 0.8, dark theme), then rewrites
lastVisit to yesterday inside the saved JSON (simulates time passing).
Run 2 copy: same profile — asserts progress loaded, welcome-back banner + Resume
target day 3, theme dark persisted."""
import pathlib, re, sys

proj = pathlib.Path(__file__).resolve().parent.parent
html = (proj / "index.html").read_text()

RUN1 = """
<script>
(function(){
  var out=[];
  function log(n,ok,i){ out.push((ok?"PASS":"FAIL")+" | "+n+(i?(" — "+i):"")); }
  try{
    var C=window.CSCC;
    log("persist: CSCC API present", !!C && typeof C.markRead==="function");
    C.markRead(3);
    C.recordQuiz(3, 0.8);
    document.getElementById("themebtn").click();
    var raw=JSON.parse(localStorage.getItem("cscc_progress_v1"));
    raw.lastDay=3;
    var d=new Date(Date.now()-3*86400000); // 3 days ago
    raw.lastVisit=d.toISOString();
    localStorage.setItem("cscc_progress_v1", JSON.stringify(raw));
    log("persist: run1 wrote progress (lastVisit=3 days ago)", true, "lastDay="+raw.lastDay);
  }catch(e){ log("persist: run1 exception", false, String(e)); }
  var pre=document.createElement("pre"); pre.id="TESTRESULTS";
  pre.textContent=out.join("\\n"); document.body.appendChild(pre);
})();
</script>
"""

RUN2 = """
<script>
(function(){
  var out=[];
  function log(n,ok,i){ out.push((ok?"PASS":"FAIL")+" | "+n+(i?(" — "+i):"")); }
  setTimeout(function(){
    try{
      var C=window.CSCC;
      var d3=C.getDay(3);
      log("persist2: day3.read survived reload", d3.read===true);
      log("persist2: day3.quizBest survived reload", Math.abs(d3.quizBest-0.8)<1e-9, String(d3.quizBest));
      log("persist2: theme toggle survived reload (dark default → light after toggle)",
          document.documentElement.getAttribute("data-theme")==="light");
      var banner=document.querySelector(".welcomeback, #welcomeback, [data-welcomeback]");
      if(!banner){
        // fall back: search app DOM for banner text
        banner=Array.from(document.querySelectorAll("#app *")).find(function(el){
          return /welcome back/i.test(el.textContent||"") && el.children.length<12;
        });
      }
      log("persist2: welcome-back banner shown", !!banner, banner?banner.textContent.slice(0,80):"not found");
      var resume=Array.from(document.querySelectorAll("button")).find(function(b){
        return /resume/i.test(b.textContent||"");
      });
      log("persist2: Resume button present", !!resume);
      if(resume){
        resume.click();
        setTimeout(function(){
          var hub=document.getElementById("app").textContent||"";
          log("persist2: Resume opens Day 3 hub", /Day 3/i.test(hub), hub.slice(0,60));
          var pre=document.createElement("pre"); pre.id="TESTRESULTS";
          pre.textContent=out.join("\\n"); document.body.appendChild(pre);
        }, 300);
      } else {
        var pre=document.createElement("pre"); pre.id="TESTRESULTS";
        pre.textContent=out.join("\\n"); document.body.appendChild(pre);
      }
    }catch(e){
      var pre=document.createElement("pre"); pre.id="TESTRESULTS";
      pre.textContent=out.join("\\n")+"\\nFAIL | persist2 exception — "+String(e);
      document.body.appendChild(pre);
    }
  }, 500);
})();
</script>
"""

def emit(name, script):
    assert "</body>" in html
    p = proj / "test" / name
    p.write_text(html.replace("</body>", script + "</body>"))
    print("wrote", p)

emit("test-persist1.html", RUN1)
emit("test-persist2.html", RUN2)