/* terminal.js — fake terminal for the Tech Crash Course.
   PURE MODULE: IIFE, no top-level const/let outside the IIFE.
   Exposes exactly one global: window.TermSim = { mount(containerEl, day, hooks), reset() }
   hooks = { onExerciseDone(exerciseId), onAllDone() }
   In-memory filesystem; command set per CONTRACT.md (no more, no fewer asserted). */
(function(){
"use strict";

var CMDS = ["pwd","ls","cd","mkdir","touch","cat","echo","cp","mv","rm","grep","clear","help","whoami","date"];

/* ---------------- filesystem ---------------- */
function mkdir(children){ return {type:"dir", children:children||{}, content:""}; }
function mkfile(text){ return {type:"file", children:{}, content:String(text==null?"":text)}; }

function seedFS(){
  var student = mkdir({
    "README.txt": mkfile("Welcome to your practice computer!\nThis is a safe sandbox: every command runs only in this page.\nNothing you type here can harm a real computer.\nType help to see the commands you know.\n"),
    "todo.txt": mkfile("1. Learn what the prompt means\n2. Make a directory with mkdir\n3. Type help and read the list\n"),
    "notes": mkdir({
      "ideas.txt": mkfile("App ideas:\n- an app that waters plants when you forget\n- a two-player quiz game\n- a terminal typing trainer\n")
    }),
    "projects": mkdir({
      "website": mkdir({
        "index.html": mkfile("<h1>My first web page</h1>\n<p>Made in the terminal lab.</p>\n")
      })
    })
  });
  var home = mkdir();
  home.children["student"] = student;
  var root = mkdir();
  root.children["home"] = home;
  return {root:root, home:student};
}

/* ---------------- module state (one mounted instance at a time) ---------------- */
var S = null; /* {root, home, cwd, cwdPath, hist, histIdx, done, exList, container, day, hooks, out, prompt, input, mounted} */

function lookup(root, path){
  var node = root;
  for(var i=0;i<path.length;i++){
    if(node.type!=="dir" || !(path[i] in node.children)) return null;
    node = node.children[path[i]];
  }
  return node;
}

function prettyPath(){
  var p = S.cwdPath;
  if(p.length===2 && p[0]==="home" && p[1]==="student") return "~";
  if(p.length>2 && p[0]==="home" && p[1]==="student") return "~/" + p.slice(2).join("/");
  if(p.length===0) return "/";
  return "/" + p.join("/");
}

function ps1(){ return "student@cscc:" + prettyPath() + "$"; }

/* Resolve a path string to {node, path} or null. ~ / ~/x / absolute / relative / .. supported. */
function resolvePath(pathStr){
  if(typeof pathStr!=="string") return null;
  var s = pathStr.trim();
  if(s==="") return {node:S.cwd, path:S.cwdPath.slice()};
  var base, basePath, rest;
  if(s==="~"){ base=S.home; basePath=["home","student"]; rest=""; }
  else if(s.charAt(0)==="~" && s.charAt(1)==="/"){ base=S.home; basePath=["home","student"]; rest=s.slice(2); }
  else if(s.charAt(0)==="/"){ base=S.root; basePath=[]; rest=s.slice(1); }
  else { base=S.cwd; basePath=S.cwdPath.slice(); rest=s; }
  var node = base, path = basePath.slice();
  var parts = rest.split("/");
  for(var i=0;i<parts.length;i++){
    var seg = parts[i];
    if(seg==="" || seg===".") continue;
    if(seg===".."){
      if(path.length>0){ path.pop(); node = lookup(S.root, path) || S.root; }
      continue;
    }
    if(node.type!=="dir") return null;
    if(!(seg in node.children)) return null;
    node = node.children[seg];
    path.push(seg);
  }
  return {node:node, path:path};
}

/* Split "a/b/c" into {parent resolution, name} for create commands. */
function resolveParentName(pathStr){
  var s = String(pathStr);
  var i = s.lastIndexOf("/");
  var dirPart = i===-1 ? "" : s.slice(0,i);
  var name = s.slice(i+1);
  if(name==="" || name==="." || name==="..") return null;
  var pr;
  if(dirPart===""){ pr = {node:S.cwd, path:S.cwdPath}; }
  else { pr = resolvePath(dirPart); }
  if(!pr) return {err:"No such file or directory"};
  if(pr.node.type!=="dir") return {err:"Not a directory"};
  return {parent:pr.node, name:name};
}

function stripQuotes(t){
  t = String(t);
  if(t.length>=2 && ((t.charAt(0)==="'" && t.charAt(t.length-1)==="'") || (t.charAt(0)==='"' && t.charAt(t.length-1)==='"')))
    return t.slice(1, -1);
  return t;
}

/* Naive whitespace tokenizer (pipes kept as tokens; caller splits stages). */
function tokenize(line){ return String(line).split(/\s+/).filter(function(t){ return t.length>0; }); }

/* ---------------- commands ----------------
   Each returns an array of output lines (or null for the special "clear"). */

function cmdPwd(){ return [prettyPath()]; }

function cmdLs(args){
  var flags=[], names=[];
  for(var i=0;i<args.length;i++){
    var a=args[i];
    if(a.charAt(0)==="-" && a.length>1) flags.push(a); else names.push(a);
  }
  for(var f=0;f<flags.length;f++){
    if(flags[f]!=="-l") return ["ls: unknown option '" + flags[f] + "'"];
  }
  var target = S.cwd;
  if(names.length>1) return ["ls: too many arguments"];
  if(names.length===1){
    var r = resolvePath(names[0]);
    if(!r || r.node.type!=="dir") return ["ls: cannot access '" + names[0] + "': No such file or directory"];
    target = r.node;
  }
  var kids = Object.keys(target.children).sort();
  return kids.map(function(k){ return target.children[k].type==="dir" ? k+"/" : k; });
}

function cmdCd(args){
  if(!args.length){ S.cwd = S.home; S.cwdPath = ["home","student"]; return []; }
  var r = resolvePath(args[0]);
  if(!r || r.node.type!=="dir") return ["cd: no such directory: " + args[0]];
  S.cwd = r.node; S.cwdPath = r.path;
  return [];
}

function cmdMkdir(args){
  if(!args.length) return ["mkdir: missing operand"];
  var out=[];
  for(var i=0;i<args.length;i++){
    var rp = resolveParentName(args[i]);
    if(!rp) { out.push("mkdir: invalid directory name '" + args[i] + "'"); continue; }
    if(rp.err){ out.push("mkdir: cannot create directory '" + args[i] + "': " + rp.err); continue; }
    if(rp.name in rp.parent.children){ out.push("mkdir: cannot create directory '" + args[i] + "': File exists"); continue; }
    rp.parent.children[rp.name] = mkdir();
  }
  return out;
}

function cmdTouch(args){
  if(!args.length) return ["touch: missing file operand"];
  var out=[];
  for(var i=0;i<args.length;i++){
    var rp = resolveParentName(args[i]);
    if(!rp) { out.push("touch: cannot touch '" + args[i] + "': Invalid argument"); continue; }
    if(rp.err){ out.push("touch: cannot touch '" + args[i] + "': " + rp.err); continue; }
    if(!(rp.name in rp.parent.children)){
      rp.parent.children[rp.name] = mkfile("");
    }
    /* existing: silent no-op (real touch behavior) */
  }
  return out;
}

function catLinesOf(node){
  var c = String(node.content||"");
  if(c.endsWith("\n")) c = c.slice(0, -1);
  return c.length ? c.split("\n") : [];
}

function cmdCat(args){
  if(!args.length) return ["cat: missing file operand"];
  var out=[];
  for(var i=0;i<args.length;i++){
    var r = resolvePath(args[i]);
    if(!r){ out.push("cat: " + args[i] + ": No such file or directory"); continue; }
    if(r.node.type!=="file"){ out.push("cat: " + args[i] + ": Is a directory"); continue; }
    out = out.concat(catLinesOf(r.node));
  }
  return out;
}

function cmdEcho(args){
  /* echo <text> [> file] [>> file] — find redirect operator token */
  var opIdx=-1, op=null;
  for(var i=0;i<args.length;i++){
    if(args[i]===">" || args[i]===">>"){ opIdx=i; op=args[i]; break; }
  }
  var payloadArgs = opIdx===-1 ? args : args.slice(0, opIdx);
  var payload = payloadArgs.join(" ");
  if(opIdx===-1) return [payload];
  var target = opIdx+1 < args.length ? stripQuotes(args[opIdx+1]) : "";
  if(!target) return ["bash: syntax error near unexpected token `" + op + "'"];
  var rp = resolveParentName(target);
  if(!rp){ return ["bash: " + target + ": Invalid argument"]; }
  if(rp.err){ return ["bash: " + target + ": " + rp.err]; }
  var node;
  if(rp.name in rp.parent.children){
    node = rp.parent.children[rp.name];
    if(node.type!=="file") return ["bash: " + target + ": Is a directory"];
  } else {
    node = mkfile("");
    rp.parent.children[rp.name] = node;
  }
  var line = payload + "\n";
  if(op===">>" && String(node.content||"").length>0 && !String(node.content).endsWith("\n"))
    node.content += "\n";
  if(op===">>") node.content += line;
  else node.content = line;   /* ">" truncates */
  return [];
}

function cmdCp(args){
  if(args.length<2) return ["cp: missing file operand — usage: cp <srcFile> <dst>"];
  var src = resolvePath(args[0]);
  if(!src){ return ["cp: cannot stat '" + args[0] + "': No such file or directory"]; }
  if(src.node.type!=="file"){ return ["cp: " + args[0] + ": is a directory (this sim copies files only)"]; }
  var dstName = args[1];
  var dst = resolvePath(dstName);
  var targetPath;
  if(dst && dst.node.type==="dir"){
    targetPath = {parent:dst.node, name:args[0].split("/").pop()};
  } else {
    targetPath = resolveParentName(dstName);
    if(!targetPath || targetPath.err){
      return ["cp: cannot create '" + dstName + "': " + (targetPath && targetPath.err ? targetPath.err : "Invalid argument")];
    }
  }
  if(targetPath.name in targetPath.parent.children && targetPath.parent.children[targetPath.name].type!=="file")
    return ["cp: " + dstName + ": Is a directory"];
  targetPath.parent.children[targetPath.name] = mkfile(src.node.content);
  return [];
}

function cmdMv(args){
  if(args.length<2) return ["mv: missing operand — usage: mv <src> <dst>"];
  var src = resolvePath(args[0]);
  if(!src){ return ["mv: cannot stat '" + args[0] + "': No such file or directory"]; }
  var dstName = args[1];
  var dst = resolvePath(dstName);
  var targetPath;
  if(dst && dst.node.type==="dir"){
    targetPath = {parent:dst.node, name:args[0].split("/").pop()};
  } else {
    targetPath = resolveParentName(dstName);
    if(!targetPath || targetPath.err){
      return ["mv: cannot move to '" + dstName + "': " + (targetPath && targetPath.err ? targetPath.err : "Invalid argument")];
    }
  }
  if(targetPath.parent === src.node) return [];  /* no-op same place */
  if(targetPath.name in targetPath.parent.children)
    delete targetPath.parent.children[targetPath.name];
  /* remove from source */
  var srcParent = lookup(S.root, src.path.slice(0, -1)) || S.root;
  delete srcParent.children[src.path[src.path.length-1]];
  targetPath.parent.children[targetPath.name] = src.node;
  return [];
}

function cmdRm(args){
  var recursive=false, targets=[];
  for(var i=0;i<args.length;i++){
    var a=args[i];
    if(a==="-r" || a==="-rf" || a==="-fr"){ recursive=true; continue; }
    if(a.charAt(0)==="-" && a.length>1) return ["rm: unknown option '" + a + "'"];
    targets.push(a);
  }
  if(!targets.length) return ["rm: missing operand"];
  var out=[];
  for(var t=0;t<targets.length;t++){
    var name=targets[t];
    var r = resolvePath(name);
    if(!r){ out.push("rm: cannot remove '" + name + "': No such file or directory"); continue; }
    if(r.node.type==="dir" && !recursive){
      out.push("rm: cannot remove '" + name + "': is a directory — use rm -r (careful!)");
      continue;
    }
    var parent = lookup(S.root, r.path.slice(0, -1)) || S.root;
    delete parent.children[r.path[r.path.length-1]];
    out.push("Removed " + name + (r.node.type==="dir" ? "/" : "") + " — gone for good. The terminal has no recycle bin.");
  }
  return out;
}

function cmdGrep(args, stdinLines){
  if(!args.length) return ["grep: missing pattern"];
  var pattern = args[0].toLowerCase();
  var lines;
  if(args.length>1){
    var r = resolvePath(args[1]);
    if(!r || r.node.type!=="file") return ["grep: " + args[1] + ": No such file or directory"];
    lines = catLinesOf(r.node);
  } else if(stdinLines){
    lines = stdinLines;
  } else {
    return ["grep: nothing to search — pipe something in (e.g. ls | grep notes) or name a file (grep hi notes.txt)"];
  }
  return lines.filter(function(l){ return String(l).toLowerCase().indexOf(pattern)!==-1; });
}

function cmdHelp(){
  return [
    "Commands you can type (this is a safe practice sandbox):",
    "  pwd                 show where you are",
    "  ls [-l] [dir]       list what's in the current folder (folders get /)",
    "  cd <path>           change folder (cd ~ or bare cd goes home)",
    "  mkdir <name>        make a new folder",
    "  touch <name>        make a new empty file",
    "  cat <file>          show a file's contents",
    "  echo <text>         print text (echo hi > file.txt writes it to a file; >> appends)",
    "  cp <src> <dst>      copy a FILE (not folders) to a new name/place",
    "  mv <src> <dst>      move or rename a file or folder",
    "  rm <target>         delete a file (folders need rm -r; NO recycle bin — gone for good)",
    "  grep <text> [file]  find lines containing text (case-insensitive; works with | )",
    "  clear               wipe the screen",
    "  help                this list",
    "  whoami              who are you?   date  what time is it?",
    "Keys: Enter runs · Up/Down = history · Tab completes names"
  ];
}

function runCommand(tokens, stdinLines){
  /* returns {lines:[...], clear:false} */
  if(!tokens.length) return {lines:[], clear:false};
  var cmd = tokens[0];
  var args = tokens.slice(1);
  switch(cmd){
    case "pwd": return {lines:cmdPwd(), clear:false};
    case "ls": return {lines:cmdLs(args), clear:false};
    case "cd": return {lines:cmdCd(args), clear:false};
    case "mkdir": return {lines:cmdMkdir(args), clear:false};
    case "touch": return {lines:cmdTouch(args), clear:false};
    case "cat": return {lines:cmdCat(args), clear:false};
    case "echo": return {lines:cmdEcho(args), clear:false};
    case "cp": return {lines:cmdCp(args), clear:false};
    case "mv": return {lines:cmdMv(args), clear:false};
    case "rm": return {lines:cmdRm(args), clear:false};
    case "grep": return {lines:cmdGrep(args, stdinLines), clear:false};
    case "clear": return {lines:[], clear:true};
    case "help": return {lines:cmdHelp(), clear:false};
    case "whoami": return {lines:["student"], clear:false};
    case "date": return {lines:[new Date().toString()], clear:false};
    default: return {lines:["bash: " + cmd + ": command not found"], clear:false};
  }
}

/* Run one pipeline line. Splits on "|" tokens; output of stage N feeds stage N+1
   (only grep consumes stdin in this sim, but every stage may receive it). */
function runLine(line, silent){
  var tokens = tokenize(line);
  if(!tokens.length) return [];
  var stages = [[]], cur = 0;
  for(var i=0;i<tokens.length;i++){
    if(tokens[i]==="|"){ stages.push([]); cur++; }
    else stages[cur].push(tokens[i]);
  }
  var stdin = null, lastLines = [];
  for(var s=0;s<stages.length;s++){
    var res = runCommand(stages[s], stdin);
    if(res.clear){
      if(!silent && S.out){ while(S.out.firstChild) S.out.removeChild(S.out.firstChild); }
      stdin = null;
      lastLines = [];
      continue;
    }
    lastLines = res.lines;   /* only the FINAL stage's output is printed */
    stdin = res.lines;
  }
  return lastLines;
}

/* ---------------- exercise matching ---------------- */
function lineMatchesExercise(line, ex){
  var normalized = String(line).trim().toLowerCase();
  if(!normalized) return false;
  var matches = (ex && ex.match) || [];
  for(var i=0;i<matches.length;i++){
    var m = String(matches[i]).trim().toLowerCase();
    if(!m) continue;
    if(normalized===m) return true;
    if(normalized.length>m.length && normalized.charAt(m.length)===" " && normalized.slice(0,m.length)===m) return true;
  }
  return false;
}

function checkExercises(line){
  if(!S || !S.exList) return;
  var changed=false, allDone=true;
  for(var i=0;i<S.exList.length;i++){
    var ex=S.exList[i];
    if(S.done[ex.id]) continue;
    if(lineMatchesExercise(line, ex)){
      S.done[ex.id]=true;
      changed=true;
      var item=document.getElementById("termex-"+cssId(ex.id));
      if(item){ item.classList.add("done"); var mk=item.querySelector(".exmark"); if(mk) mk.textContent="✓ matched"; }
      if(S.hooks && S.hooks.onExerciseDone) S.hooks.onExerciseDone(ex.id);
    }
    if(!S.done[ex.id]) allDone=false;
  }
  if(changed && allDone && S.exList.length && S.hooks && S.hooks.onAllDone){
    S.allDoneFired = true;
    S.hooks.onAllDone();
  }
}

function cssId(s){ return String(s).replace(/[^a-zA-Z0-9_-]/g, "-"); }

/* ---------------- UI ---------------- */
function el(tag, cls, text){
  var e=document.createElement(tag);
  if(cls) e.className=cls;
  if(text!=null) e.textContent=text;
  return e;
}

function printLines(lines){
  if(!S.out) return;
  for(var i=0;i<lines.length;i++){
    var d=el("div", null, lines[i]);
    S.out.appendChild(d);
  }
  S.out.scrollTop = S.out.scrollHeight;
}

function newPrompt(){
  if(!S.container) return;
  var old=S.prompt;
  if(old && old.parentNode) old.parentNode.removeChild(old);
  var p=el("div","term-prompt");
  var ps=el("span","term-ps1", ps1()+" ");
  var inp=el("input","term-in");
  inp.type="text";
  inp.setAttribute("autocomplete","off");
  inp.setAttribute("autocapitalize","off");
  inp.setAttribute("autocorrect","off");
  inp.setAttribute("spellcheck","false");
  inp.setAttribute("aria-label","Terminal command input");
  p.appendChild(ps); p.appendChild(inp);
  S.container.appendChild(p);
  S.prompt=p; S.input=inp;
  inp.focus();
  wireInput(inp);
}

function submitLine(){
  var line = S.input.value;
  S.input.value="";
  /* echo the typed line into the output */
  printLines([ps1()+" "+line]);
  if(line.trim()){
    S.hist.push(line);
    if(S.hist.length>50) S.hist.shift();
    S.histIdx = S.hist.length;
  }
  var out = runLine(line, false);
  if(out.length) printLines(out);
  checkExercises(line);
  newPrompt();
}

function wireInput(inp){
  inp.addEventListener("keydown", function(e){
    if(e.key==="Enter"){
      e.preventDefault(); e.stopPropagation();
      submitLine();
      return;
    }
    if(e.key==="ArrowUp"){
      e.preventDefault(); e.stopPropagation();
      if(!S.hist.length) return;
      if(S.histIdx>0) S.histIdx--;
      inp.value = S.hist[S.histIdx] || "";
      return;
    }
    if(e.key==="ArrowDown"){
      e.preventDefault(); e.stopPropagation();
      if(!S.hist.length) return;
      if(S.histIdx < S.hist.length) S.histIdx++;
      inp.value = S.histIdx>=S.hist.length ? "" : (S.hist[S.histIdx]||"");
      return;
    }
    if(e.key==="Tab"){
      e.preventDefault(); e.stopPropagation();
      tabComplete(inp);
      return;
    }
  });
}

function tabComplete(inp){
  var value = inp.value;
  var tokens = tokenize(value);
  var trailingSpace = /\s$/.test(value);
  var prefix = trailingSpace ? "" : (tokens.length ? tokens[tokens.length-1] : "");
  var isFirst = tokens.length<=1 && !trailingSpace;
  var candidates;
  if(isFirst){
    candidates = CMDS.filter(function(c){ return c.indexOf(prefix)===0; });
  } else {
    var names = Object.keys(S.cwd.children);
    candidates = names.filter(function(n){ return n.indexOf(prefix)===0; })
                      .map(function(n){ return S.cwd.children[n].type==="dir" ? n+"/" : n; });
  }
  if(candidates.length===1){
    var completion = candidates[0];
    if(isFirst) inp.value = completion + " ";
    else {
      var stripped = value.slice(0, value.length - prefix.length);
      inp.value = stripped + completion + " ";
    }
  }
  /* ambiguous / no match: leave the line as typed (contract: unique match completes + space) */
}

function buildChecklist(){
  var box = el("div","termcheck");
  var h = el("h3", null, "Exercises");
  box.appendChild(h);
  var intro = el("p","muted small","Match each goal by typing the command in the terminal. Hints if you need them.");
  box.appendChild(intro);
  for(var i=0;i<S.exList.length;i++){
    var ex=S.exList[i];
    var item=el("div","term-ex");
    item.id="termex-"+cssId(ex.id);
    var goal=el("b","exgoal", (i+1)+". "+(ex.goal||""));
    item.appendChild(goal);
    var mark=el("span","exmark", S.done[ex.id] ? "✓ matched" : "not yet");
    item.appendChild(mark);
    if(ex.hint){
      var hb=el("button","small","Hint");
      hb.type="button";
      hb.style.marginLeft="8px";
      (function(exRef, itemRef){
        hb.addEventListener("click", function(){
          var existing=itemRef.querySelector(".exhint");
          if(existing){ existing.remove(); return; }
          var d=el("div","exhint","💡 "+(exRef.hint||""));
          itemRef.appendChild(d);
        });
      })(ex, item);
      item.appendChild(hb);
    }
    box.appendChild(item);
  }
  return box;
}

function mountUI(){
  var c=S.container;
  c.innerHTML="";
  var wrap=el("div","termwrap");
  wrap.appendChild(buildChecklist());
  var main=el("div","termmain");
  main.style.minWidth="0";
  var box=el("div","termbox");
  var out=el("div","term-out");
  out.setAttribute("aria-live","polite");
  box.appendChild(out);
  main.appendChild(box);
  wrap.appendChild(main);
  c.appendChild(wrap);
  S.out=out;
  box.addEventListener("click", function(e){
    if(e.target && (e.target.tagName==="INPUT")) return;
    if(S.input) S.input.focus();
  });
  printLines([
    "Practice terminal — a safe sandbox that lives entirely in this page.",
    "You start in your home folder (~). Type help for the command list.",
    "Setup for today's exercises already ran. Check the checklist on the" + (S.exList.length>1?"s":"") + " side."
  ]);
  newPrompt();
}

/* ---------------- public API ---------------- */
function mount(containerEl, day, hooks){
  if(!containerEl) return;
  var seeded = seedFS();
  S = {
    root: seeded.root,
    home: seeded.home,
    cwd: seeded.home,
    cwdPath: ["home","student"],
    hist: [],
    histIdx: 0,
    done: {},
    allDoneFired: false,
    exList: (day && day.terminal) ? day.terminal.slice() : [],
    container: containerEl,
    day: day || null,
    hooks: hooks || {},
    out: null, prompt: null, input: null
  };
  mountUI();
  /* setup lines run silently BEFORE the first prompt */
  for(var i=0;i<S.exList.length;i++){
    var setupLines = S.exList[i] && S.exList[i].setup;
    if(setupLines && setupLines.length){
      for(var j=0;j<setupLines.length;j++){
        if(typeof setupLines[j]==="string" && setupLines[j].trim()) runLine(setupLines[j], true);
      }
    }
  }
  newPrompt(); /* re-focus after silent setup (prompt already exists; harmless) */
}

function reset(){
  if(!S) return;
  var seeded = seedFS();
  S.root = seeded.root; S.home = seeded.home;
  S.cwd = seeded.home; S.cwdPath = ["home","student"];
  S.hist = []; S.histIdx = 0; S.done = {}; S.allDoneFired=false;
  mountUI();
  for(var i=0;i<S.exList.length;i++){
    var setupLines = S.exList[i] && S.exList[i].setup;
    if(setupLines && setupLines.length){
      for(var j=0;j<setupLines.length;j++){
        if(typeof setupLines[j]==="string" && setupLines[j].trim()) runLine(setupLines[j], true);
      }
    }
  }
  newPrompt();
}

window.TermSim = { mount: mount, reset: reset };

})();