/* content-week2.js — DAYS 8–14. PURE DATA. IIFE. No top-level const/let. */
(function () {
  window.DAYS = window.DAYS || [];
  window.DAYS.push(

    /* ============================ DAY 8 ============================ */
    {
      n: 8,
      week: 2,
      title: "Terminal I: Your First Words in the Kitchen's Language",
      subtitle: "About ten words, two days — and the machine talks back.",
      hook: "About ten words, learned in two days, let you talk to any computer directly — including ones with no screen at all.",
      sections: [
        {
          h: "Why a screen full of text?",
          body: [
            "Day 7 left you standing at the kitchen pass: a text-only window where you type commands and the computer obeys exactly as written. Today you learn the first words — and nothing about yesterday changes. The GUI is still there, still wonderful for most things. The terminal is not a replacement; it is a second, more exact dialect of the same operating system.",
            "Three characters to meet. The terminal app is the window itself. The shell is the program inside it that listens for your commands and carries them out — the listener at the pass. And the command prompt is the symbol — often $ or > — where the shell waits for you. Type a command, press Enter, the shell executes, and the result prints.",
            "One warning, because everyone gets it: typing commands will feel weird at first. You will type something, get an error, and think 'I am bad at this.' You are not. The feeling of speaking a language you can read but not yet speak is exactly what learning feels like, and it passes in about two days."
          ],
          analogy: {
            title: "Dining room vs. kitchen pass (Day 7, same mapping)",
            text: "The GUI is the dining room with its picture menu — easy, forgiving, limited to the menu. The terminal is the kitchen pass: exact language, order anything, and it works in kitchens with no dining room at all."
          }
        },
        {
          h: "Where am I? pwd and ls",
          body: [
            "The terminal is always somewhere — standing in a specific folder, called the current directory. Two commands answer the two questions you always have: 'Where am I?' and 'What is around me?'",
            "pwd — short for print working directory — prints your full current address on the map. ls lists the contents of the folder you are standing in. That is all either one does.",
            "You almost certainly start in your home folder — your personal space. On a Mac it lives inside Users; on Windows, inside the Users folder on the main drive. The tilde — ~ — is shorthand for home: wherever you see ~, read 'my home folder.'",
            "So: pwd reads your address off the map, and ls looks around the room you are standing in. You always have a current location — the terminal never loses track of where you are."
          ],
          analogy: {
            title: "The map",
            text: "pwd is reading your current address off the map. ls is looking around the room you are standing in. And ~ is simply 'home,' marked on the map."
          }
        },
        {
          h: "Walking around: cd",
          body: [
            "cd — change directory — walks you somewhere. cd projects steps into that folder. cd .. steps back out to the folder that contains it — the universal 'back out,' which works from anywhere in the tree.",
            "There are two ways to give directions. An absolute path is the full address from the very top — /Users/you/projects, say. A relative path gives directions from where you are standing: projects means 'the projects folder, from here.' .. means 'one level up, from here.'",
            "And ~ is the magic way home: cd ~ takes you straight back to your home folder from anywhere. Notice you never needed to memorize the full address — directions from where you stand are usually enough."
          ],
          analogy: {
            title: "Walking the map",
            text: "cd is walking to an address. .. is stepping back one intersection. 'projects' is 'next door, second building' — directions from where you stand. /Users/you/projects is the full street address."
          }
        },
        {
          h: "Making space and finishing sentences: mkdir and Tab",
          body: [
            "mkdir makes a folder — make directory. With that, you stop being only a visitor in the file system and become an agent of it: you can create space. Anything you make lands where you are standing when you run it, which is why pwd and cd matter.",
            "Commands take arguments — the nouns a command acts on. In cd Downloads, cd is the verb and Downloads is the noun. Like telling a courier where to deliver: the command is the errand, the argument is the address.",
            "One habit that pays forever: Tab completion. Type the first letters of a folder or file name and press Tab — the shell finishes the name for you, if it can. Faster than typing long addresses, and safer: the shell completes what actually exists, not what you think you remember.",
            "Tomorrow: the verbs that shape files — and the two symbols that let commands talk to each other."
          ],
          analogy: {
            title: "Autocomplete for the file system",
            text: "Tab is phone street-name autocomplete for the file system: start a street name and the phone finishes it. The argument is the address you give the courier — the command is the errand, the argument says where."
          }
        }
      ],
      tryit: "Try it — in the built-in practice terminal (the Terminal mode card on this day's hub), walk the nine steps: (1) pwd — where am I? (2) ls — what is here? (3) cd projects — step inside. (4) ls again — confirm you moved. (5) mkdir notes — make a folder. (6) cd notes — step inside it. (7) pwd — read your new address. (8) cd .. — back out. (9) cd ~ — take me home. The checklist marks each step as you type it. Real-terminal fans: on a Mac, open Terminal from Spotlight and repeat the same nine steps; on Windows, PowerShell knows most of these as built-in nicknames, but details vary by version — the built-in practice terminal is this course's common language.",
      terms: [
        { t: "command prompt", d: "The symbol — often $ or > — where the shell waits for your next command. Distinct from an AI 'prompt,' a written instruction you give a chatbot (Days 11–12): same sound, two different things." },
        { t: "current directory", d: "The folder your terminal is 'standing in.' Every command you type acts around it." },
        { t: "path", d: "The address of a folder or file. Absolute: the full address from the top. Relative: directions from where you stand." },
        { t: "pwd", d: "Prints your current directory — 'where am I on the map?'" },
        { t: "cd", d: "Changes your current directory: cd folder steps in, cd .. steps back out, cd ~ goes home." },
        { t: "tab completion", d: "Press Tab and the shell finishes a path or filename for you — faster and safer than typing long addresses by hand." }
      ],
      quiz: [
        {
          q: "What does the command prompt — the $ or > symbol — mean, and what happens when you press Enter after a command?",
          choices: [
            "The prompt is where the shell waits for you. Enter sends the line, the shell executes it, and the result prints.",
            "The prompt means the command failed. Enter retries it.",
            "The prompt is a password field. Enter logs you in.",
            "Enter does nothing in a terminal. You click a button instead."
          ],
          answer: 0,
          ex: "Meet the three characters: the terminal is the window, the shell is the program listening inside it, and the command prompt — the $ or > symbol — is where the shell waits. You type, Enter sends, the shell executes, the result prints.",
          sourceDay: 8
        },
        {
          q: "pwd and ls — which question does each answer?",
          choices: [
            "pwd: 'where am I?' ls: 'what is in the folder around me?'",
            "pwd: 'what is here?' ls: 'where am I?'",
            "Both print your address.",
            "pwd moves you; ls prints the address."
          ],
          answer: 0,
          ex: "pwd — print working directory — prints your full current address on the map. ls lists the folder you are standing in: looking around the room. You always have a current location.",
          sourceDay: 8
        },
        {
          q: "You are at ~ (home). You type cd projects, then pwd. Where are you?",
          choices: [
            "Inside the projects folder — pwd prints its full address.",
            "Still home — cd only works with absolute paths.",
            "One level above projects.",
            "The terminal returns an error."
          ],
          answer: 0,
          ex: "cd projects walks into that folder from where you stand — a relative path. pwd then prints your new address: home, then projects. cd .. would step back out.",
          sourceDay: 8
        },
        {
          q: "Which is an absolute path, and which is relative?",
          choices: [
            "/Users/you/projects is absolute (full address from the top); projects is relative (directions from where you stand).",
            "Both are absolute.",
            "Both are relative.",
            "projects is absolute; /Users/you/projects is relative."
          ],
          answer: 0,
          ex: "Absolute is the full street address from the very top. Relative is directions from your current spot: 'next door, second building.' And cd ~ is the third form — the magic way home.",
          sourceDay: 8
        },
        {
          q: "Why is Tab completion a safety habit, not just a speed trick?",
          choices: [
            "The shell finishes names that actually exist — safer than typing long addresses from memory, where one wrong character sends you somewhere else.",
            "It deletes typos automatically after the fact.",
            "It is only for passwords.",
            "It speeds up the command prompt symbol."
          ],
          answer: 0,
          ex: "Tab completes paths and filenames from what really exists in the folder — the file system's autocomplete. Faster, yes, but the safety is the point: no misspelled addresses, no guessing.",
          sourceDay: 8
        },
        {
          q: "Spaced review: what is a folder (directory), and where do folders live?",
          choices: [
            "A container holding files and other folders, nesting into a tree — and folders live on storage, the permanent pantry.",
            "A temporary work space in RAM.",
            "A type of computer bug.",
            "A program the OS runs."
          ],
          answer: 0,
          ex: "From Day 3: folders (directories) hold files and other folders, nested into a tree with one top. They live on storage — the permanent pantry — and the file system keeps the catalog of where everything sits.",
          sourceDay: 3
        }
      ],
      terminal: [
        { id: "d8-ex1", goal: "Ask the terminal where you are: run pwd and read your full current address.", hint: "Type pwd, then Enter. Reading the map starts with reading the map.", match: ["pwd"] },
        { id: "d8-ex2", goal: "Look around: run ls and see what is in the folder you are standing in.", hint: "ls lists the current folder. You should see a projects folder among the results.", match: ["ls"] },
        { id: "d8-ex3", goal: "Walk into the projects folder: cd projects.", hint: "cd is the verb, projects is the argument — the address you hand the courier.", match: ["cd projects"] },
        { id: "d8-ex4", goal: "Confirm you moved: run ls again inside projects.", hint: "The list should look different from back at home. pwd would confirm it too.", match: ["ls"] },
        { id: "d8-ex5", goal: "Make space: create a folder called notes with mkdir.", hint: "mkdir notes — make directory, named notes.", match: ["mkdir notes"] },
        { id: "d8-ex6", goal: "Step into your new folder: cd notes.", hint: "You are inside projects right now, so notes is right here — a relative path works.", match: ["cd notes"] },
        { id: "d8-ex7", goal: "Read your new address: run pwd inside notes.", hint: "pwd prints your full current address — it should end with notes.", match: ["pwd"] },
        { id: "d8-ex8", goal: "Back out one level: cd ..", hint: "Type cd, a space, then two dots: cd .. — the universal 'back out.'", match: ["cd .."] },
        { id: "d8-ex9", goal: "Take the magic way home: cd ~", hint: "The tilde is shorthand for home. cd ~ from anywhere lands you back at your home folder.", match: ["cd ~"] }
      ]
    },

    /* ============================ DAY 9 ============================ */
    {
      n: 9,
      week: 2,
      title: "Terminal II: Making, Moving, and Wiring Words Together",
      subtitle: "Verbs that shape files — and two symbols that let commands talk to each other.",
      hook: "Verbs that shape files — and two symbols that let commands talk to each other. Where 'I'm not a tech person' starts to expire.",
      sections: [
        {
          h: "Making and reading: touch, cat, echo",
          body: [
            "Three more verbs, and together they form the smallest complete loop: say something, save it, read it back. touch creates an empty file — hand it a name and it appears. cat prints a file's contents — read the order ticket aloud. echo prints text you hand it — say it so the whole kitchen hears.",
            "Run them together and you have the write-read loop: echo 'hello' prints hello to the screen; echo with a redirect (next section) saves it into a file; cat reads it back. Make, save, verify — the smallest unit of real computer work.",
            "Notice the pattern from yesterday: every command is a verb, and most take an argument — the noun it acts on. touch notes.txt, cat notes.txt: verb, then address."
          ],
          analogy: {
            title: "At the pass",
            text: "touch is putting out an empty plate. cat is reading the order ticket aloud. echo is saying it so the whole kitchen hears."
          }
        },
        {
          h: "Redirecting: > and >>",
          body: [
            "By default, commands print results to the screen. A redirect sends output into a file instead — and there are two flavors. > writes the output into a file by overwriting: if the file already had content, the old text is gone, no undo. >> appends: it adds to the end, keeping everything that was there.",
            "The classic first accident: run echo 'day 1: switches' > notes.txt, then later run a different echo with > into the same file — and the first version is silently destroyed. > destroys without asking, not because it is broken, but because overwriting is exactly what it was told to do.",
            "So the rule of thumb: > rewrites the board; >> adds a line. When in doubt, reach for >>."
          ],
          analogy: {
            title: "Specials board vs. log book",
            text: "> rewrites the specials board — old text gone, no undo. >> adds a line to the log book — everything before it survives."
          }
        },
        {
          h: "Moving things: cp, mv, rm",
          body: [
            "cp copies: the original stays exactly where it is, and a second copy appears at the new spot. mv moves: the file changes address and the original is gone from the old spot — and renaming a file is mv, moving it to a new name. Same operation.",
            "rm removes — deletes — and here is the line every professional says: rm has no recycle bin. No trash, no undo, nothing to recover from. It is the industrial shredder, not the bin with the 'undo' lid.",
            "The habit that follows is the whole lesson: double-check the path before you press Enter. Pros are not braver with rm; they are just more careful."
          ],
          analogy: {
            title: "The office",
            text: "cp is the photocopy — the original stays in the folder. mv is carrying the file across the room, or relabeling it — same operation. rm is the industrial shredder — not the bin with an 'undo' lid."
          }
        },
        {
          h: "Superpowers together: pipes and grep",
          body: [
            "A pipe — | — connects one command's output directly into the next command's input. The chef's output slides straight to the plater. So ls | grep notes means: list everything, then keep only the lines mentioning 'notes.'",
            "grep searches text for a pattern — the filter at the end of the conveyor. Give it a pattern and a stream of lines, and it passes through only the matches.",
            "And here is the whole philosophy of the terminal in one idea: small commands, one job each, chained together. No single command is impressive. Chained, they automate whole jobs — which is exactly the repetitive task you jotted down on Day 7. Remember how weird this felt on Day 8? Two days ago you typed pwd. Today you are wiring commands together. That is genuine fluency territory."
          ],
          analogy: {
            title: "The conveyor at the pass",
            text: "The chef's output slides to the plater — that is the pipe. grep is the expeditor scanning tickets for 'no onions' — keeping only what matches."
          }
        },
        {
          h: "Putting it together: a 30-second workflow",
          body: [
            "Let's run a real sequence end to end: make a folder, walk into it, write a note, read it back, and find it by name. mkdir cs101 makes the space. cd cs101 walks in. echo with > writes your first line into notes.txt. cat reads it back. ls | grep notes finds it. Five commands, one workflow — and every command is one you already know.",
            "Ten words from two days now build a real workflow. That is not programming and not hacking; it is precise sentences in the machine's language. The journal note from Day 7? You now have the words to start on it.",
            "And when you are ready, tomorrow takes the same precision outward — from talking to one computer to how computers all talk to each other.",
            "Tomorrow: how computers talk to each other — the internet, told as a post-office story."
          ],
          analogy: {
            title: "Ordering a full meal at the pass",
            text: "Precise, in sequence: each order exact, the kitchen delivers the whole meal. Small commands chained in order build a real workflow."
          }
        }
      ],
      tryit: "Try it — in the built-in practice terminal, complete the cs101 workflow: (1) mkdir cs101. (2) cd cs101. (3) echo \"day 1: switches\" > notes.txt — write your first saved line. (4) cat notes.txt — read it back. (5) ls | grep notes — find it by name. Then freestyle: add a second line with >> (append, so line one survives), then run cat notes.txt again to prove both survived. Real terminals: on a Mac, Terminal runs all of the above as-is. On Windows, PowerShell knows most of these commands as nicknames, but touch has no nickname — and details vary by version — so the built-in practice terminal remains this course's common language.",
      terms: [
        { t: "redirection (> / >>)", d: "Sending a command's output into a file. > overwrites — old content gone, no undo. >> appends — adds to the end." },
        { t: "pipe (|)", d: "Connects one command's output directly into the next command's input — the conveyor at the pass." },
        { t: "grep", d: "Searches text for a pattern and keeps only the matching lines — the filter at the end of the conveyor." },
        { t: "cp and mv", d: "cp copies — the original stays. mv moves — and renaming a file is moving it to a new name. Same operation." },
        { t: "rm", d: "Deletes, with no recycle bin and no undo. Always check the path first." },
        { t: "touch and cat", d: "touch creates an empty file. cat prints a file's contents — read the ticket aloud." }
      ],
      quiz: [
        {
          q: "You run echo 'day 2: pipes' > notes.txt when notes.txt already contains 'day 1: switches'. What happens?",
          choices: [
            "The file is overwritten — 'day 1: switches' is gone, replaced. No undo.",
            "The new line is added below the old one.",
            "The computer refuses, because the file is busy.",
            "The old content moves to a hidden backup."
          ],
          answer: 0,
          ex: "> redirects into a file by overwriting: the specials board is rewritten, old text gone — no recycle bin, no undo. >> is the one that appends, adding a line to the log book.",
          sourceDay: 9
        },
        {
          q: "After the operation, which command leaves the original file in place?",
          choices: [
            "cp — copying leaves the original where it was. mv does not: moving (or renaming) takes it from the old spot.",
            "mv — moving leaves the original. cp deletes it.",
            "Both leave the original.",
            "Neither leaves the original."
          ],
          answer: 0,
          ex: "cp is the photocopy: the original stays in the folder and a second copy appears. mv is carrying the file across the room — or relabeling it: renaming is moving to a new name, and the old address is gone.",
          sourceDay: 9
        },
        {
          q: "Why does rm deserve more respect than the GUI trash can?",
          choices: [
            "rm has no recycle bin — deletion is permanent, no undo. In the GUI you can usually restore; in the terminal, check the path first.",
            "rm is slower than dragging to trash.",
            "rm only works on folders.",
            "It does not — rm is just a command like any other."
          ],
          answer: 0,
          ex: "Say it every time: rm has no recycle bin. No trash, no undo, nothing to recover from — the industrial shredder, not the bin with the 'undo' lid. The habit that follows: check the path before Enter.",
          sourceDay: 9
        },
        {
          q: "What does ls | grep notes do, step by step?",
          choices: [
            "ls lists everything in the current folder; the pipe feeds that list into grep, which keeps only the lines mentioning 'notes.'",
            "grep lists files; the pipe feeds them into ls.",
            "It searches inside every file's contents.",
            "It renames matching files."
          ],
          answer: 0,
          ex: "The pipe connects one command's output directly into the next command's input — the conveyor. ls produces the list; grep filters it, keeping only lines mentioning notes. Small commands, one job each, chained.",
          sourceDay: 9
        },
        {
          q: "What is grep for?",
          choices: [
            "Searching text for a pattern and keeping only the matching lines — the filter at the end of the conveyor.",
            "Printing whole files to the screen.",
            "Deleting files by name.",
            "Measuring how big files are."
          ],
          answer: 0,
          ex: "grep is the expeditor scanning tickets for 'no onions': give it a pattern, and it passes through only the lines that match. Point it at a piped stream or a named file, and it filters that.",
          sourceDay: 9
        },
        {
          q: "Which sequence creates the cs101 folder, enters it, writes 'hello' to notes.txt, and displays it?",
          choices: [
            "mkdir cs101, cd cs101, echo \"hello\" > notes.txt, cat notes.txt",
            "touch cs101, cd cs101, echo \"hello\" >> notes.txt, ls",
            "mkdir notes.txt, cd cs101, cat notes.txt, echo \"hello\" > cs101",
            "cd cs101, mkdir hello, echo \"hello\" > notes.txt, cat"
          ],
          answer: 0,
          ex: "mkdir makes the folder (touch makes files, not folders). cd walks in. echo with > writes the line into notes.txt. cat reads it back. Make, enter, write, verify — the smallest complete loop.",
          sourceDay: 9
        },
        {
          q: "Spaced review: at ~, you type cd projects, then pwd. What does pwd print?",
          choices: [
            "The full address of the projects folder — your current directory.",
            "The list of files in home.",
            "Nothing — pwd only works with absolute paths.",
            "Your home folder's address, because cd projects failed."
          ],
          answer: 0,
          ex: "From Day 8: cd projects walks into that folder from where you stand (a relative path). pwd — print working directory — then prints your new address on the map. cd ~ would take you back home.",
          sourceDay: 8
        }
      ],
      terminal: [
        { id: "d9-ex1", goal: "Make the course folder: mkdir cs101.", hint: "mkdir is the verb, cs101 is the argument — the folder you are making lands where you are standing.", match: ["mkdir cs101"] },
        { id: "d9-ex2", goal: "Walk into it: cd cs101.", hint: "A relative path — directions from where you stand.", match: ["cd cs101"] },
        { id: "d9-ex3", goal: "Write your first saved line: echo \"day 1: switches\" > notes.txt.", hint: "echo says it, > saves it into notes.txt — remember, > overwrites.", match: ["echo \"day 1: switches\" > notes.txt"] },
        { id: "d9-ex4", goal: "Read it back: cat notes.txt.", hint: "cat prints the file's contents — read the order ticket aloud.", match: ["cat notes.txt"] },
        { id: "d9-ex5", goal: "Find it by name: ls | grep notes.", hint: "Type the pipe as a vertical bar between ls and grep, with spaces around it.", match: ["ls | grep notes"] },
        { id: "d9-ex6", goal: "Freestyle: append a second line to notes.txt with >> , then prove the first line survived with cat notes.txt.", hint: "Any echo with >> works — for example: echo \"day 2: pipes\" >> notes.txt. Then cat notes.txt to see both lines.", match: ["echo", "cat"] }
      ]
    },

    /* ============================ DAY 10 ============================ */
    {
      n: 10,
      week: 2,
      title: "The Internet: The Postal System of the World",
      subtitle: "Addresses, phone books, numbered postcards, and sealed envelopes.",
      hook: "Every message you've sent traveled as numbered postcards over cables on the ocean floor. Today: the sorting office.",
      sections: [
        {
          h: "The internet and the web are not the same thing",
          body: [
            "Two words used interchangeably, and they are not. The internet is the global physical network — the cables under the sea, the radio links, the routers — moving data anywhere in the world. The web is one service riding on it: pages traveling from servers to browsers, the ordering conversation from Day 5.",
            "The web is not the only passenger. Email, multiplayer games, video calls, the app on your phone checking for messages — all services using the same pipes. The internet is the infrastructure; the web, email, and calls are what ride on it.",
            "Keep that split in your pocket for the rest of today: everything else — addresses, names, packets, envelopes — is a detail of how the rides work."
          ],
          analogy: {
            title: "Highways vs. delivery companies",
            text: "The internet is the roads and the rules of the road. The web, email, and video calls are the delivery companies and riders using them."
          }
        },
        {
          h: "Addresses for everyone: IP addresses and your ISP",
          body: [
            "Every device on the internet has an IP address — a number like 203.0.113.7. (That particular range is reserved for documentation examples, so it is safe to use in books and courses.) Machines route to numbers, not names: every delivery needs a precise numeric address.",
            "How does your device join? Your ISP — your internet service provider — is the company you pay to be connected, the local branch that links your home to the national network. Inside your home, the router is the building's mail room: it sorts and forwards mail between your devices and the outside world. And Wi-Fi is the last stretch of road into your devices — delivered by radio.",
            "Branch, mail room, last road — three pieces of one connection, and your device now has an address the whole world's postal system can route to."
          ],
          analogy: {
            title: "The post office",
            text: "Your ISP is the local branch — you pay, and it connects you to the national network. The router is the building's mail room, sorting and forwarding. Wi-Fi is the last stretch of road, delivered by radio."
          }
        },
        {
          h: "Names to numbers: DNS",
          body: [
            "Here is the gap: humans remember names — example.com — but machines route to numbers. DNS is the internet's global phone book: the system that translates names into IP addresses.",
            "When you type an address and press Enter, your device asks DNS, 'What number goes with that name?' — and in milliseconds, usually from a nearby cached copy kept for speed, you get the answer. That is the full story Day 5 promised.",
            "So remember: you never really type an address. You type a name, and the system finds the number."
          ],
          analogy: {
            title: "The phone book",
            text: "You tap a name and the system finds the number. You never typed a phone number to call anyone — same with every website."
          }
        },
        {
          h: "Letters become postcards: packets",
          body: [
            "The internet does not ship your message in one piece. It splits the data into packets — numbered chunks, each stamped with source and destination. Packets can take different routes to the same destination, and at the destination they are reassembled in order.",
            "Sometimes a packet goes missing along the way. The system notices, requests a resend, and the missing piece arrives — which is why the web feels instant but can hiccup: the reassembly is waiting on a reprint.",
            "Split, number, route, reassemble — and lost pieces get requested again. That is the whole journey of every message you have ever sent."
          ],
          analogy: {
            title: "A jigsaw mailed as numbered postcards",
            text: "Each postcard is one packet, stamped with source and destination. They can travel by different routes, and the receiver reassembles them in order. A missing piece? The system notices and asks for a reprint."
          }
        },
        {
          h: "Sealed envelopes: HTTPS and Wi-Fi safety",
          body: [
            "A postcard is readable by anyone who handles it. That is a problem on shared networks. HTTPS fixes it: the conversation between your browser and the server is encrypted — sealed end to end, unreadable by anyone in between — plus a seal (a certificate) proving the site really is who it claims to be.",
            "So the padlock means encrypted and verified. It does not mean 'good' or 'trustworthy content' — never that. A scam site can carry a padlock too. What the padlock does guarantee: on public Wi-Fi, nobody sharing that network can read your login as it travels.",
            "Now you know why the padlock matters — and what it was never claiming to be.",
            "Tomorrow: the chatbot you have probably already met — what an LLM actually is, with no hype and no fear."
          ],
          analogy: {
            title: "Sealed envelope vs. postcard",
            text: "A postcard is readable by every handler between you and the receiver. HTTPS seals the message end to end — carriers can carry, but cannot read — plus a seal verifying the receiver's identity."
          }
        }
      ],
      tryit: "Try it (nothing to install): (1) On any site in Chrome or Firefox, click the padlock icon next to the address — open the connection details and find 'secure.' You are reading today's sealed envelope live. (2) On your phone: Wi-Fi settings, find your network's details — your device holds a local address handed out by your router, the building's mail room. (Optional, real terminal: on a Mac or Windows machine, type ping one.one.one.one — shout across the internet and hear the echoes come back with timing. Entirely optional.)",
      terms: [
        { t: "internet vs. web", d: "Internet: the global network moving data — cables, radio, routers. Web: one service riding on it — pages from servers to browsers." },
        { t: "ISP", d: "Internet service provider — the company that connects you to the internet. The local post office branch." },
        { t: "IP address", d: "A device's numeric internet address — like 203.0.113.7. Machines route to numbers, not names." },
        { t: "DNS", d: "The internet's phone book: translates names like example.com into IP addresses." },
        { t: "packet", d: "One numbered chunk of data — messages split into packets, routed, reassembled in order. Missing pieces get requested again." },
        { t: "HTTPS", d: "Encrypted and identity-verified communication between browser and server — the padlock. Never a 'good site' badge." }
      ],
      quiz: [
        {
          q: "The internet and the web: which statement is true?",
          choices: [
            "The internet is the global network. The web is one service riding on it, alongside email and video calls.",
            "The web is the global network. The internet is one service on it.",
            "They are two names for the same thing.",
            "Email rides on the web, not the internet."
          ],
          answer: 0,
          ex: "The internet is the global physical network — cables, radio, routers. The web is one service on it (pages, server to browser). Email, games, and video calls are other passengers on the same pipes.",
          sourceDay: 10
        },
        {
          q: "What is an IP address, and why do machines use numbers alongside names?",
          choices: [
            "A device's numeric internet address — like 203.0.113.7. Machines route to numbers; names are for humans.",
            "A device's physical street address.",
            "A password for joining Wi-Fi.",
            "The name of your router."
          ],
          answer: 0,
          ex: "Every device has a numeric address — the street address every delivery needs. Machines route to numbers; humans remember names, which is why the translation layer (DNS) exists.",
          sourceDay: 10
        },
        {
          q: "You type an address and press Enter. What does DNS do?",
          choices: [
            "Translates the name into the IP address machines actually use — the internet's phone book, usually answered from a nearby cached copy, in milliseconds.",
            "Encrypts the whole connection.",
            "Downloads the page immediately.",
            "Assigns your device a new IP address."
          ],
          answer: 0,
          ex: "DNS is the phone book: you typed a name, the system finds the number. The lookup happens in milliseconds, often from a nearby copy kept for speed (a cache). You never really type an address.",
          sourceDay: 10
        },
        {
          q: "Why does the internet split data into packets?",
          choices: [
            "Messages split into numbered packets that can take different routes and be reassembled in order — and if a piece goes missing, the system requests a resend.",
            "Packets make files smaller permanently.",
            "To encrypt every packet with a different key.",
            "Because a single large message cannot cross cables."
          ],
          answer: 0,
          ex: "Split, number, route, reassemble: packets travel (often by different routes) and are put back in order at the destination. Lost pieces are noticed and requested again — which is why the web can hiccup.",
          sourceDay: 10
        },
        {
          q: "A website shows a padlock. What does it actually guarantee?",
          choices: [
            "The connection is encrypted and the site's identity is verified — not that the site's content is good or trustworthy.",
            "The site is honest and well-run.",
            "The site is virus-free.",
            "The site is officially endorsed."
          ],
          answer: 0,
          ex: "HTTPS means encrypted plus verified: nobody in between can read the conversation, and a certificate seal proves the site is who it claims. It says nothing about content quality — never a 'good site' badge. On public Wi-Fi, it keeps your login private.",
          sourceDay: 10
        },
        {
          q: "Spaced review: when you load a news page across the internet, who is who?",
          choices: [
            "Your browser is the client, requesting. The news site's server — someone else's computer — responds with files.",
            "Your device is the server. The site is the client.",
            "Both are clients, talking to each other.",
            "Your ISP is the server for every website."
          ],
          answer: 0,
          ex: "Day 5's rhythm, now across the whole internet: the client (your browser) asks, the server (an always-on computer in a warehouse) answers with HTML, CSS, and JavaScript files. Order in, dish out — millions of times a day.",
          sourceDay: 5
        }
      ]
    },

    /* ============================ DAY 11 ============================ */
    {
      n: 11,
      week: 2,
      title: "AI I: What an LLM Actually Is (No Hype, No Fear)",
      subtitle: "One trick at the core — your phone's word predictions, scaled up.",
      hook: "The chatbot is doing one trick at its core — your phone's word predictions, scaled up until it changed the world.",
      sections: [
        {
          h: "AI is older and bigger than you think",
          body: [
            "Artificial intelligence — AI — is software doing tasks that once required human intelligence: recognizing faces, translating languages, recommending what to watch next, beating humans at games. It is not one invention; it is a family of techniques.",
            "The dominant modern approach is machine learning — ML. Instead of a person hand-writing every rule, you show the system thousands of examples and let it learn the patterns. Old-style software was a rule manual: 'if whiskers and meow, call it cat.' Machine learning is teaching by example: thousands of cat pictures until the system forms its own judgment.",
            "And most of the 'AI' in your daily life is not a chatbot at all: spam filters, map arrival estimates, photo search, the feed on your social app. Circles within circles: AI is the big circle. Machine learning sits inside it. Generative AI — and the large language models, LLMs, that power chatbots — sit inside that."
          ],
          analogy: {
            title: "Teaching by example vs. a rule manual",
            text: "Old software was a rule manual — 'if whiskers and meow, call it cat.' Machine learning is thousands of examples until the system forms its own judgment — like showing a child real cats instead of reading definitions."
          }
        },
        {
          h: "The LLM trick: autocomplete that read everything",
          body: [
            "Here is the whole core of how chatbots work, in one sentence: an LLM is trained on enormous amounts of text to do one thing — predict which token comes next. A token is a word-chunk, like a LEGO piece: 'un-' 'believ-' 'able.' The model predicts one token at a time, over and over, and that is how essays, code, and translations get produced.",
            "That is the entire core — a pattern engine, not a search engine. It does not look facts up; it continues patterns. Your phone's keyboard prediction is the same family of trick at toy scale — which is why chatbots feel familiar even when they are strange.",
            "Hold onto that sentence, because tomorrow it explains both the usefulness and the danger: predicting, not looking up."
          ],
          analogy: {
            title: "Autocomplete that read everything",
            text: "The world's most advanced autocomplete — or a student who read an enormous library and learned to continue any text. The patterns are internalized; there is no database of facts inside to look up."
          }
        },
        {
          h: "Training vs. asking: two different moments",
          body: [
            "Two moments, often confused. Training is months of study on enormous piles of text — the learning baked into the model, the way a chef's career skills are baked in over years of service. Inference is when you ask: the model generates an answer token by token, from those baked-in patterns.",
            "So an answer is not read from a cookbook — it is cooked fresh, every time, from internalized patterns. Unless the product adds browsing or tools: some chatbots can fetch live information or use other programs, and that varies by product — check the one you use.",
            "Training shapes the chef. Inference is cooking your order. Different moments, different jobs."
          ],
          analogy: {
            title: "The chef who cooked millions of meals",
            text: "During training, the model cooked millions of meals — the skills are baked in. Each answer you get is cooked fresh from those skills, not read from a cookbook. Unless you hand it a cookbook — the browsing add-on."
          }
        },
        {
          h: "The model is a file: local AI",
          body: [
            "Everything so far assumes the AI lives on someone else's server (Day 5): you type, their GPUs do the calculating, an answer comes back. But a trained model is just an enormous file of baked-in patterns — nothing sacred about where it calculates. Run that same file on your own machine, and you get local AI: the chatbot in your pocket, on your hardware.",
            "What it takes: the model's work is the Day 1 GPU pattern — thousands of simple calculations in parallel — so a GPU with enough memory (VRAM, the GPU's own prep counter) is the fast path; a modern CPU can run smaller models, just slower. Models come in many sizes, and 'quantized' versions trade a little precision for a lot less memory — which is how a laptop can hold one at all.",
            "Why people run local: privacy — your words never leave the machine, which gives Day 12's never-paste rule a hardware answer — plus it works offline, costs nothing per message, and you choose the model. The trade is honest: your hardware sets the ceiling. Big models want big GPUs."
          ],
          analogy: {
            title: "Cooking at home vs ordering in",
            text: "Cloud AI is ordering from the restaurant: their kitchen, their pace, their pantry. Local AI is the same recipe file cooked in your own kitchen: nobody else sees what you cook, it works when the roads are closed (offline), but your kitchen — your hardware — sets the ceiling."
          }
        },
        {
          h: "What this explains — and what it doesn't",
          body: [
            "Predicting rather than looking up explains a lot. It means an answer can be fluent and wrong at the same time — tomorrow is the deep dive. It means an LLM is not a calculator by default; arithmetic can come out wrong for the same reason. And its knowledge has a cutoff: training ends at a date, so recent events may be missing — or guessed at.",
            "What it does not explain: there is no lived experience behind the words, and no stakes riding on them. That is not an insult; it is a boundary. Within language work, these tools are genuinely useful — drafting, explaining, translating — and the boundary is exactly where your judgment belongs.",
            "The honest summary: a mirror of human writing — strong where the internet was strong, thin or wrong where the data was thin or wrong.",
            "Tomorrow: using it wisely — prompts, made-up facts, and what never to paste."
          ],
          analogy: {
            title: "A mirror of human writing",
            text: "The model reflects the enormous pile of human writing it trained on: strong where that writing was strong, thin or wrong where it was thin or wrong. A mirror, not an oracle."
          }
        }
      ],
      tryit: "Try it (zero install, plus one optional external): (1) Offline: open any messaging app, type a sentence, and watch the keyboard's word and emoji predictions — next-token prediction at toy scale. Notice at least one confident wrong completion. (2) AI hunt: list three AI features you used today — a map arrival estimate, a spam filter, autocomplete, photo search — and place each in today's circles: AI, machine learning, or LLM. (3) Optional, with internet: ask any accessible chatbot 'what month and year is it?' or 'summarize today's top news' — watch for cutoff behavior, or whether it browses. Write down what happened.",
      terms: [
        { t: "artificial intelligence (AI)", d: "Software doing tasks that once required human intelligence — the big circle." },
        { t: "machine learning (ML)", d: "Learning patterns from examples instead of hand-written rules. Inside AI." },
        { t: "large language model (LLM)", d: "A model trained on enormous text to predict what comes next — the chatbot engine. Inside ML." },
        { t: "training (data)", d: "Months-long study on huge text piles; the learning is baked into the model." },
        { t: "token", d: "A word-chunk, like a LEGO piece; LLMs predict one at a time." },
        { t: "prompt (AI sense)", d: "Your instruction to an AI — context plus task. Not the Day 8 'command prompt' symbol: two different words, same sound." },
        { t: "local AI (local model)", d: "An AI model running on your own device instead of a company's server — private and offline, bounded by your hardware." }
      ],
      quiz: [
        {
          q: "Place these in the right nesting: AI, machine learning, large language models, a spam filter.",
          choices: [
            "AI is the big circle; machine learning sits inside it; large language models sit inside ML. A spam filter is machine learning at work — an everyday application.",
            "LLMs are the biggest circle; AI sits inside them.",
            "Machine learning and AI are unrelated circles.",
            "A spam filter is a type of large language model."
          ],
          answer: 0,
          ex: "Circles within circles: AI is the big circle — software doing tasks that once required human intelligence. Machine learning (learning patterns from examples) sits inside it. LLMs — the chatbot engines — sit inside ML. Most daily 'AI,' like spam filters and map ETAs, is machine learning, not chatbots.",
          sourceDay: 11
        },
        {
          q: "What is an LLM's core action?",
          choices: [
            "Predicting the next token — a word-chunk — one at a time, from patterns learned during training.",
            "Looking up verified facts in a database.",
            "Searching the web for every answer.",
            "Calculating with perfect arithmetic."
          ],
          answer: 0,
          ex: "The whole core: an LLM predicts which token comes next, over and over — a pattern engine, not a search engine. Essays, code, and translations are that one trick scaled up and tuned helpful.",
          sourceDay: 11
        },
        {
          q: "What is a token?",
          choices: [
            "A word-chunk, like a LEGO piece — the unit an LLM predicts one at a time.",
            "A security password.",
            "A type of computer virus.",
            "A unit of internet speed."
          ],
          answer: 0,
          ex: "'un-' 'believ-' 'able' are tokens. The model predicts one token at a time; strings of tokens become the answers you read.",
          sourceDay: 11
        },
        {
          q: "Which description is training, and which is inference (asking)?",
          choices: [
            "Training: months of study on huge text piles, learning baked into the model. Inference: generating an answer token by token from those baked-in patterns when you ask.",
            "Training: answering your questions. Inference: studying.",
            "They are the same moment.",
            "Training happens on your phone; inference happens in a warehouse."
          ],
          answer: 0,
          ex: "Two different moments: training bakes the patterns in (a chef's career skills); inference cooks your order fresh, token by token, from those patterns — not read from a cookbook, unless the product adds browsing.",
          sourceDay: 11
        },
        {
          q: "Why is an LLM 'not a search engine and not a calculator by default'?",
          choices: [
            "It predicts plausible continuations from patterns instead of looking facts up — so it can be fluent and wrong, and arithmetic can come out wrong.",
            "It is too slow to search.",
            "It only works offline.",
            "It refuses to answer questions."
          ],
          answer: 0,
          ex: "Predicting rather than looking up is the whole point: the model continues patterns; it does not retrieve verified facts. That is why fluency and correctness come apart — and why tomorrow is about judgment.",
          sourceDay: 11
        },
        {
          q: "Spaced review: an AI chatbot runs on…",
          choices: [
            "Servers — someone else's always-on computers. Your phone or laptop is the client requesting answers.",
            "Your phone's battery.",
            "A warehouse you own.",
            "Only the internet's cables."
          ],
          answer: 0,
          ex: "Day 5's pattern again: by default the client asks and the server answers — most chatbots run on someone else's computers (Day 11's local AI is the exception you choose yourself). That is also why privacy matters: by default, what you type travels to their machines.",
          sourceDay: 5
        },
        {
          q: "A friend is trying to run an AI model on their own laptop for privacy. Which fact from the course explains why a GPU helps?",
          choices: [
            "The model's work is thousands of simple calculations in parallel — exactly what a GPU's army of cooks is built for.",
            "GPUs are permanent storage, so models survive power-offs there.",
            "The GPU replaces the operating system's manager duties during AI chats.",
            "GPUs encrypt the model file so it cannot be copied."
          ],
          answer: 0,
          ex: "Day 1: the GPU is an army of line cooks doing simple calculations in parallel, and a neural network is exactly that pattern. It also explains local AI's ceiling: the model's memory needs — VRAM, the GPU's own prep counter — cap how big a model your machine can run.",
          sourceDay: 11
        }
      ]
    },

    /* ============================ DAY 12 ============================ */
    {
      n: 12,
      week: 2,
      title: "AI II: Using It Wisely — Prompts, Made-Up Facts, Privacy",
      subtitle: "Knowing how it works is half the skill. The other half is judgment.",
      hook: "Knowing how it works is half the skill. The other half is judgment: how to ask, when to doubt, what never to paste.",
      sections: [
        {
          h: "Prompting: briefing a brilliant intern with zero context",
          body: [
            "An AI knows general patterns — it knows nothing about your world: your class, your tone, your deadline, your audience. So the quality of your instructions decides the quality of the output. A good prompt gives four things: context (who it is for), a specific task, a format (bullets, email, code), and constraints (length, tone, what to avoid). An example of the style you want helps too.",
            "The first answer is a draft, not a verdict. The norm is iteration: 'shorter,' 'more for beginners,' 'give me three options.' Most disappointment with AI comes from assuming one 'perfect' prompt should have worked — when really, prompting is briefing.",
            "Think about what you assume but the AI does not have: your class, your level, your goals. Say it."
          ],
          analogy: {
            title: "The brilliant new intern",
            text: "You are onboarding a brilliant day-one intern with zero context. You would never say 'make it good' — you would say who it is for, what form it should take, and what to avoid. More context, better output — same as any human."
          }
        },
        {
          h: "Hallucinations: why smart systems make things up",
          body: [
            "A hallucination is AI output that is fluent, confident, and wrong: invented citations, fake facts, made-up code libraries. The cause is yesterday's core: the model predicts plausible continuations — it does not look up verified facts, and it has no built-in 'I don't know' sensor.",
            "So the rule: verify anything that matters — names, numbers, quotes, laws, anything medical, financial, or legal — especially when you cannot check it yourself. A confident tone is not evidence.",
            "One more thing, because it matters: these models learned from human writing, so they can inherit human biases. When output describes people, weigh it carefully."
          ],
          analogy: {
            title: "The intern who never says 'I don't know'",
            text: "An intern who has never once said 'I don't know' — who would rather hand you a confident wrong answer than silence. You would not sign a contract on their word alone."
          }
        },
        {
          h: "Privacy: what never to paste",
          body: [
            "Depending on the product's policy, what you type may be stored, reviewed, or used to train models. Read the policy; some products offer a 'do not train on my data' setting, and school or company versions often differ from personal ones.",
            "The never-paste list: passwords; student or personal data; company confidential information; private health or financial details. If a paragraph contains anyone else's information, scrub it first.",
            "The habit: check before you paste. If you would not leave it on a desk half the company can walk past, do not type it into a chat window whose policy you have not read."
          ],
          analogy: {
            title: "The intern's visible desk",
            text: "The intern's desk is visible to half the company — you would not leave your wallet, HR files, or password notebook there. Same with any chat window whose policy you have not read."
          }
        },
        {
          h: "Right tool, right task",
          body: [
            "AI is excellent at language-shaped work: drafting, summarizing, explaining, brainstorming, translating, even thinking out loud about code. Be careful wherever output must be true and verifiable, where the stakes are high, or where human judgment and lived experience are the point.",
            "And one rule above all: never let it do the thinking when the thinking is the point — learning is the thinking. Use AI to check your understanding, not replace it. Keep a human in the loop for any decision affecting real people: AI drafts, human owns.",
            "Used that way, it is a genuine force multiplier. Used carelessly, it is a confident stranger."
          ],
          analogy: {
            title: "The power tool",
            text: "A power tool: incredible for its purpose with the guard on; dangerous on the wrong material or without attention. The skill is knowing which job needs which tool — or none."
          }
        },
        {
          h: "The client's checklist",
          body: [
            "Five questions before or after every AI interaction. (1) Is this a language-shaped task? (2) Have I given enough context? (3) Will I verify what matters? (4) Is there anything private in what I am pasting? (5) Am I learning, or outsourcing my thinking?",
            "That is the whole 'clients need to know about AI' conversation, distilled — and it travels with you to every tool, because the questions are about the work, not the product.",
            "Pilots do not rely on memory for takeoff. Neither should you, for anything that matters.",
            "Tomorrow: the whole building — every layer you have learned, stacked and connected."
          ],
          analogy: {
            title: "The pre-flight checklist",
            text: "Pilots run the checklist every time — not because they forgot, but because memory is not a procedure. Five questions, every interaction, anything that matters."
          }
        }
      ],
      tryit: "Try it (any accessible chatbot; item 3 offline): (1) A/B prompt experiment: ask something vague — 'write something about photosynthesis for my class' — then ask again with full context (audience: 8th graders; format: five bullets; tone: friendly; no jargon without a gloss). Compare, then iterate once on the second. (2) Hallucination spot-check: ask for a specific obscure fact — the first line of a particular poem — and verify it against a real source. Record whether it confabulated. (3) Offline privacy scrub: rewrite a paragraph containing a name, school, or address so it is safe to paste anywhere.",
      terms: [
        { t: "hallucination", d: "AI output that is fluent, confident, and wrong — invented citations, fake facts. The consequence of predicting, not looking up. Verify what matters." },
        { t: "prompting", d: "Giving an AI context, a specific task, a format, and constraints — then iterating, rather than expecting one perfect prompt." },
        { t: "training cutoff", d: "The date a model's training data ends. It may not know — or may guess about — later events." },
        { t: "data privacy", d: "What you type may be stored, reviewed, or used for training, depending on policy. Check it; never paste secrets or other people's data." },
        { t: "bias", d: "Models learn from human writing and can inherit stereotypes. Weigh output carefully when it describes people." },
        { t: "human in the loop", d: "A human verifies and decides anything that matters. AI drafts; the human owns." }
      ],
      quiz: [
        {
          q: "Which prompt is strongest?",
          choices: [
            "'Write a one-page newsletter for adult students entering tech: friendly tone, three sections, no jargon without a gloss, 500 words max.'",
            "'Write something about computers.'",
            "'Make it good.'",
            "'Hi.'"
          ],
          answer: 0,
          ex: "Context (adult students entering tech), a specific task (newsletter), format (one page, three sections), constraints (tone, jargon, length). The others leave the brilliant intern guessing — and guessing is where bad output comes from.",
          sourceDay: 12
        },
        {
          q: "Why does iterating beat hunting for one 'perfect' prompt?",
          choices: [
            "Because the first answer is a draft: 'shorter,' 'more for beginners,' 'three options' steer it fast. Prompting is a conversation, not a magic-words search.",
            "Because one perfect prompt exists and iterating wastes it.",
            "Because AI cannot understand follow-up instructions.",
            "Because the first prompt deletes previous ones."
          ],
          answer: 0,
          ex: "Briefing an intern is iterative by nature: you see the draft, you steer. Iteration is the norm, not a failure — most disappointment with AI comes from expecting one perfect sentence to work.",
          sourceDay: 12
        },
        {
          q: "What is a hallucination, and why does it happen?",
          choices: [
            "Fluent, confident, wrong output — invented citations and fake facts. It happens because the model predicts plausible continuations from patterns; it does not look up verified facts.",
            "A type of computer virus.",
            "When the AI refuses to answer.",
            "A display glitch in the browser."
          ],
          answer: 0,
          ex: "Prediction, not lookup (Day 11), is the cause: plausible pattern-continuations, with no built-in 'I don't know' sensor. The rule that follows: verify anything that matters — names, numbers, quotes, laws, medical, financial, legal.",
          sourceDay: 12
        },
        {
          q: "Which outputs must be verified before you use them?",
          choices: [
            "Anything that matters: names, numbers, quotes, laws, anything medical, financial, or legal — especially when you cannot check it yourself.",
            "Only outputs written in rhyme.",
            "None — fluent output is always true.",
            "Only outputs longer than a page."
          ],
          answer: 0,
          ex: "Fluency is not evidence. A confident tone comes from the same pattern engine whether the fact is real or invented — so verification scales with stakes, and high-stakes domains always get checked.",
          sourceDay: 12
        },
        {
          q: "What should you never paste into an AI chat?",
          choices: [
            "Passwords; student or personal data; company confidential information; private health or financial details.",
            "A shopping list.",
            "A poem you wrote.",
            "A question about history."
          ],
          answer: 0,
          ex: "Depending on policy, what you type may be stored, reviewed, or used to train models — so other people's data and secrets never go in. Check the policy, use 'do not train on my data' settings where offered, and scrub paragraphs before pasting.",
          sourceDay: 12
        },
        {
          q: "Which task belongs with AI, and which stays human?",
          choices: [
            "AI: drafting a first version of an email. Human: deciding what the email should say to a real person about a conflict.",
            "AI: deciding who gets a scholarship. Human: typing the announcement.",
            "AI: verifying every legal citation. Human: ignoring the check.",
            "AI: making the final decision. Human: filing the paperwork."
          ],
          answer: 0,
          ex: "Right tool, right task: AI shines at language-shaped drafting; judgment about real people stays human — human in the loop. And never outsource the thinking when the thinking is the point: learning is the thinking.",
          sourceDay: 12
        },
        {
          q: "Spaced review and disambiguation: match the two 'prompts.'",
          choices: [
            "Command prompt (Day 8): the symbol — $ or > — where the shell waits for your terminal command. AI prompt (Days 11–12): the written instruction you brief a chatbot with. Same sound, two different things.",
            "They are the same thing: a symbol where the shell waits.",
            "Command prompt is an AI instruction; AI prompt is a terminal symbol.",
            "Neither exists outside textbooks."
          ],
          answer: 0,
          ex: "Two words, one sound. The command prompt is the $ or > symbol at the kitchen pass, waiting for your command. An AI prompt is the context-plus-task instruction you brief a chatbot with. Day 8's Tab habit applies to the first; Day 12's checklist applies to the second.",
          sourceDay: 8
        }
      ]
    },

    /* ============================ DAY 13 ============================ */
    {
      n: 13,
      week: 2,
      title: "The Whole Stack: From Light Switch to Chatbot (And Where to Go Next)",
      subtitle: "Connect everything — and pick your next adventure.",
      hook: "Twelve days: from 'what's a computer' to terminal, internet understanding, and clear AI thinking. Today: connect everything — and pick your next adventure.",
      sections: [
        {
          h: "One journey, recap",
          body: [
            "Let's trace one website visit through every layer you have learned. Your fingers hit the keyboard — switches flipping in patterns (Day 2). The CPU fetches instructions; RAM holds the working state; storage keeps it all (Day 1). The OS manages it all (Day 2). The files live somewhere — local storage, or the cloud, which is someone else's computers (Day 3). The software that rendered the page started as source code, translated to run (Day 4). Your browser — the client — requested the page from a server across a network that resolved names through DNS, split everything into packets, and possibly sealed the conversation with HTTPS (Days 5 and 10). The browser rendered HTML, CSS, and JavaScript into the page (Day 5). And the search box or chat widget on that page? Probably AI — pattern engines, used with judgment (Days 11–12).",
            "One story, the whole course. Run your own morning through it too: phone unlock (facial recognition is machine learning, Day 11), a site you open (Days 5 and 10), a file that synced to the cloud (Day 3). Every step is a day you learned."
          ],
          analogy: {
            title: "Re-walking the journey in fast-forward",
            text: "Trace your morning: every unlock, every page, every sync is a day you learned, in order. The course was never twelve separate topics — it was one journey, told in stretches."
          }
        },
        {
          h: "Layers all the way down: the stack and abstraction",
          body: [
            "Computing is layers — each layer uses the one below it and hides its complexity from the one above. Hardware at the bottom; then the OS; then files and apps; then networks; then the web; then AI services on top. Each layer answers to the one above and asks the one below for help.",
            "That hiding is called abstraction — and it is why you can drive without managing the engine, or email without packet engineering. Every layer you learned this course is an abstraction you now hold the map for.",
            "You do not need to live on every floor. You hold the whole map now; when something breaks or confuses you, the first question is: which floor owns this problem?"
          ],
          analogy: {
            title: "Floors of a building",
            text: "You work on one floor; the plumbing, elevators, and power below let you ignore them. Each floor's engineers design for the floor above — and you never see their wiring."
          }
        },
        {
          h: "Open source, docs, and APIs",
          body: [
            "Three words that come up in every tech conversation. Open source means software whose source code (Day 4) is free to inspect, modify, and learn from — it powers much of the web, including many AI tools.",
            "Documentation — 'docs' — is the official manual every real tool ships with. Reading docs is a professional superpower: the answer to most 'how do I…' questions is in the manual, not in a forum.",
            "An API is a standardized service window: one program requests work from another without seeing its kitchen. Apps embed maps, payments, and AI through APIs — order in a standard format, get the result back."
          ],
          analogy: {
            title: "Published recipes and the take-out window",
            text: "Open source is a restaurant publishing its recipes for anyone to study and improve. An API is the take-out window: order in a standard format, the food comes back — you never enter the kitchen."
          }
        },
        {
          h: "Where to go next: a menu, not a mandate",
          body: [
            "Paths by interest. (a) Want to build? Free intro courses: Harvard's CS50x, freeCodeCamp, The Odin Project. (b) Want web depth? MDN Web Docs — the reference professionals actually use. (c) Want terminal comfort? Ten minutes a day in a real terminal — Terminal on a Mac, PowerShell on Windows. (d) Want AI literacy? Keep using Day 12's five-question checklist. (e) Fastest reinforcement of all: teach someone what you learned.",
            "A community norm worth knowing early: search before you ask, and bring what you already tried. It earns respect everywhere.",
            "No path is obligatory, and practice beats perfection.",
            "Tomorrow: the road test — and graduation."
          ],
          analogy: {
            title: "The trail map opens",
            text: "After a great first hiking day, the trail map opens — pick the next trail by what you enjoyed, not by its reputation. Same here: choose your next path by interest, not obligation."
          }
        }
      ],
      tryit: "Try it (zero install): (1) Teach-back: pick one analogy from this course — the kitchen, the post office, or the recipe book — and explain it out loud to someone in under two minutes. Note where you stumble; that is your weak spot (this site's weak-spots panel will agree). (2) Bookmark one resource from today's menu that matches your interest. (3) Optional: re-run any day's quiz until you score 90% or better, and claim that 'floor cleared.'",
      terms: [
        { t: "stack (layers)", d: "Computing's layered structure: hardware, then OS, then files and apps, then networks, then the web, then AI services. Each layer uses the one below." },
        { t: "abstraction", d: "Hiding a layer's complexity behind a simple interface — why you drive without knowing the engine." },
        { t: "open source", d: "Software whose source code is free to inspect, modify, and learn from." },
        { t: "documentation (docs)", d: "The official manual a tool ships with. Reading docs is a superpower." },
        { t: "API", d: "A standardized service window letting one program request work from another without seeing its internals — the take-out window." }
      ],
      quiz: [
        {
          q: "Put the stack in order, bottom to top:",
          choices: [
            "Hardware, operating system, files and apps, networks, web, AI services.",
            "AI services, web, networks, files and apps, OS, hardware.",
            "Networks, hardware, AI services, web, OS, files.",
            "OS, hardware, web, AI services, networks, files."
          ],
          answer: 0,
          ex: "Each layer uses the one below: hardware at the bottom, then the OS managing it, then files and apps, then networks moving data, then the web riding networks, then AI services on top. Floors of a building.",
          sourceDay: 13
        },
        {
          q: "What does abstraction mean, and why does it let you ignore lower layers?",
          choices: [
            "Hiding a layer's complexity behind a simple interface — so you can drive without managing the engine, or email without packet engineering.",
            "Deleting layers you do not use.",
            "Making every layer visible at once.",
            "A type of computer bug."
          ],
          answer: 0,
          ex: "Abstraction is the reason computing is learnable: each floor designs for the floor above and hides its plumbing. You hold the whole map — and when something breaks, you ask which floor owns the problem.",
          sourceDay: 13
        },
        {
          q: "What does 'open source' mean?",
          choices: [
            "Software whose source code is free to inspect, modify, and learn from.",
            "Software that is free of charge but closed.",
            "Software with no source code.",
            "Software that opens automatically."
          ],
          answer: 0,
          ex: "Open source publishes the recipe: anyone can study, modify, and improve it. It powers much of the web — including many AI tools. The restaurant that publishes its recipes.",
          sourceDay: 13
        },
        {
          q: "What is an API?",
          choices: [
            "A standardized service window: one program requests work from another without seeing its internals — the take-out window.",
            "A type of computer virus.",
            "A cable under the sea.",
            "A programming language for building windows."
          ],
          answer: 0,
          ex: "Order in a standard format, the result comes back — you never enter the kitchen. Apps embed maps, payments, and AI through APIs. A word that comes up in every tech conversation.",
          sourceDay: 13
        },
        {
          q: "Synthesis: you type an address and a page appears. Which day's concept owns each step — finding the number, requesting, receiving files, drawing the page?",
          choices: [
            "DNS finds the number (Day 10); the client requests and the server responds (Day 5); the browser renders HTML, CSS, and JavaScript (Day 5) — over a network of packets (Day 10), possibly sealed with HTTPS (Day 10).",
            "The CPU draws the page; the OS types the address.",
            "DNS downloads the page; the router renders it.",
            "The server renders the page inside your browser's memory."
          ],
          answer: 0,
          ex: "The full trace: DNS translates name to number; the client requests, the server responds with files; the browser renders them. Underneath: packets carry everything, HTTPS may seal it, and every layer hides its complexity below.",
          sourceDay: 13
        },
        {
          q: "Spaced review: order the steps from typing a URL to seeing a page:",
          choices: [
            "DNS lookup, request to the server, response with files, render in the browser.",
            "Render, request, DNS lookup, response.",
            "Request, render, DNS lookup, response.",
            "Response, DNS lookup, render, request."
          ],
          answer: 0,
          ex: "Name to number first (DNS — the phone book), then the client asks, the server answers with HTML, CSS, and JavaScript, then the browser renders. Day 5's ordering conversation, with Day 10's postal system underneath.",
          sourceDay: 10
        }
      ]
    },

    /* ============================ DAY 14 ============================ */
    {
      n: 14,
      week: 2,
      title: "Final Checkpoint and Graduation",
      subtitle: "Fourteen days ago you didn't know what RAM was. Today: the road test — and the trail map for what's next.",
      hook: "Fourteen days ago you didn't know what RAM was. Today: read source code, navigate without a mouse, explain how messages reach the world, think clearly about AI.",
      sections: [
        {
          h: "How today works",
          body: [
            "Today is three things. First, the final checkpoint quiz: seven mixed questions spanning Days 1–13. Then the review deck: curated flashcards of the course's greatest hits — the concepts you are most likely to need later. Then the graduation checklist.",
            "About scoring: misses feed this site's weak-spots panel and re-drill. They are a mirror showing where to look again — not a grade book, not a verdict. Miss a card, it comes back. Beat your personal best. That is the whole game."
          ],
          analogy: {
            title: "The final road test",
            text: "Driver's ed ends with a road test — not because anyone is failing you. Passing proves the skill transfers to the real road."
          }
        },
        {
          h: "The map, one last time",
          body: [
            "The arc, in one paragraph. Inside the machine (Days 1–3): switches, the four stations, the OS, files and folders, the real cloud. How software is born (Days 4–6): recipes translated to run, made through bugs in small loops, snapshotted by git. Talking directly to the machine (Days 7–9): the GUI's dining room, then ten words at the kitchen pass. How machines talk to each other (Day 10): the post office — addresses, phone books, postcards, sealed envelopes. New intelligence on the network (Days 11–12): pattern engines, and the judgment to use them. The whole picture and beyond (Days 13–14): the stack, and where to hike next.",
            "The real change is not knowledge; it is the disappearance of magic. Nothing is magic anymore — everything is layers you recognize."
          ],
          analogy: {
            title: "The journey frame closes",
            text: "You started at the light switch and ended at the chatbot — one story of layers on layers. Every day was a floor; today you see the whole building."
          }
        },
        {
          h: "What 'knowing computers' means now",
          body: [
            "Literacy is not memorizing commands. It is four things. Better questions: when something confuses you, ask which layer owns this problem. No fear of the unfamiliar: every new tool is just layers, docs, and commands you have not met yet. Honesty about limits — yours and the AI's: what you do not know, and what a pattern engine cannot verify. And the habit of small experiments: touch it, break it, look — the dev loop applied to yourself.",
            "That is what changed in fourteen days. Not that you know everything; that nothing can intimidate you the way it used to."
          ],
          analogy: {
            title: "City literacy",
            text: "Not knowing every street, but never being lost: you read a map, ask for directions, and recognize a postal worker when one appears. That is what computer literacy feels like from the inside."
          }
        },
        {
          h: "Graduation checklist and send-off",
          body: [
            "Tick what is true for you: you can explain CPU, RAM, and storage to someone; you can run ten or more terminal commands on a real computer; you know what DNS, HTTPS, and packets are for; you use AI with a verify-and-privacy habit; you have a next-step path bookmarked from Day 13's menu.",
            "Then: share it. Teach one analogy to someone — the kitchen or the post office works — and re-drill any weak spots the panels flagged. Fluency is frequency, not cramming: fifteen minutes a week in a real terminal keeps the pass familiar.",
            "Fourteen days ago, the terminal was a foreign country. Now it is just a room you know how to enter. Welcome to the field."
          ],
          analogy: null
        }
      ],
      tryit: "Try it (zero install): (1) Run the final checkpoint, then the weak-spot drill until you beat your personal best. (2) Teach-back, round two: teach the whole course to someone in five minutes using only three analogies of your choice — the kitchen, the post office, and the recipe book are recommended. (3) Set the habit: fifteen minutes a week in a real terminal — redo one Day 8 or 9 workflow (pwd, ls, cd — or the notes.txt sequence). Fluency is frequency, not cramming.",
      terms: [
        { t: "RAM (memory) — volatile", d: "The computer's fast, temporary work space for open apps and files — the prep counter beside the chef. Wiped clean at power-off; storage is the permanent pantry.", ref: "d1-ram" },
        { t: "Compiler vs. interpreter", d: "Two ways to translate source code so the CPU can run it. A compiler translates the whole program to machine instructions first; an interpreter translates and executes live, line by line. Both end at CPU instructions." },
        { t: "Client / server", d: "The two roles of every web conversation: the client (your browser) requests; the server — an ordinary always-on computer — responds with files. Order in, dish out." },
        { t: "Git commit", d: "One saved snapshot of a project, with a message saying what changed — a labeled save point. Git keeps every commit, so you can travel back to any of them." },
        { t: "Pipe (|)", d: "Connects one command's output directly into the next command's input — the conveyor at the pass. Example: ls | grep notes — list everything, keep lines mentioning notes.", ref: "d9-pipe" },
        { t: "DNS", d: "The internet's phone book: translates names like example.com into the IP addresses machines actually route to. You never really type an address.", ref: "d10-dns" },
        { t: "Packet", d: "One numbered chunk of data. Messages split into packets stamped with source and destination, travel (often different routes), and reassemble in order; missing pieces get requested again.", ref: "d10-packet" },
        { t: "HTTPS", d: "Browser-and-server communication that is encrypted end to end, plus a seal verifying the site is who it claims — the padlock. Encrypted and verified: never a 'good site' badge.", ref: "d10-https" },
        { t: "Token", d: "A word-chunk, like a LEGO piece — the unit an LLM predicts one at a time. Every answer is a string of predicted tokens from patterns learned during training.", ref: "d11-token" },
        { t: "Hallucination", d: "AI output that is fluent, confident, and wrong — invented citations, fake facts. The consequence of predicting the next token, not looking up verified facts. Verify anything that matters.", ref: "d12-hallucination" },
        { t: "Two 'prompts'", d: "The command prompt (Day 8) is the symbol — $ or > — where the shell waits for your terminal command. An AI prompt (Days 11–12) is the written instruction you brief a chatbot with. Same sound, two different things." }
      ],
      quiz: [
        {
          q: "Your laptop dies tomorrow and cannot be revived. What is lost, and what survives?",
          choices: [
            "Unsaved work that lived only in RAM is gone; files saved to storage survive — and anything backed up survives twice over.",
            "Everything is lost; laptops keep nothing.",
            "Only photos are lost; documents survive in RAM.",
            "Nothing is lost; the cloud holds all RAM contents."
          ],
          answer: 0,
          ex: "RAM is the prep counter — volatile, wiped at power-off. Storage is the pantry — permanent. And backups (Day 3) mean important files live in two places, so even a dead drive is not a real loss.",
          sourceDay: 1
        },
        {
          q: "Which statement about programs and the OS is true?",
          choices: [
            "A program is a list of instructions for one job; the OS is the always-running manager that loads programs into RAM and gives them CPU time.",
            "The OS is one program among many, with no special role.",
            "Programs run directly on hardware; the OS is optional decoration.",
            "The OS translates source code; programs manage hardware."
          ],
          answer: 0,
          ex: "From Days 2 and 4: a program is a stored list of instructions; the OS is the kitchen manager — it finds programs in storage, loads them into RAM, and hands out CPU time. Apps are programs the OS runs.",
          sourceDay: 2
        },
        {
          q: "You type an address and a page appears in under a second. Which sequence happened?",
          choices: [
            "DNS lookup, request to the server, response with files, render in the browser.",
            "Render, request, DNS lookup, response.",
            "Request, render, DNS lookup, response.",
            "Response, DNS lookup, render, request."
          ],
          answer: 0,
          ex: "Name to number first (DNS — the phone book, Day 10), then the client asks and the server answers (Day 5), then the browser renders HTML, CSS, and JavaScript. Ordering conversation, postal system underneath.",
          sourceDay: 5
        },
        {
          q: "Terminal mechanics: you need to create a cs101 folder, enter it, write 'hello' into notes.txt, and display it. Which sequence?",
          choices: [
            "mkdir cs101, cd cs101, echo \"hello\" > notes.txt, cat notes.txt",
            "touch cs101, mkdir notes.txt, cd hello, cat cs101",
            "cd cs101, echo \"hello\" >> notes.txt, ls | grep hello",
            "mkdir cs101, echo notes.txt, cd cs101, cat hello"
          ],
          answer: 0,
          ex: "mkdir makes folders (touch makes files), cd walks in, echo with > writes the line, cat reads it back. Make, enter, write, verify — the Day 9 workflow.",
          sourceDay: 9
        },
        {
          q: "A banking site shows a padlock. What does it guarantee?",
          choices: [
            "The connection is encrypted and the site's identity is verified — not that its content or business is trustworthy.",
            "The bank is honest and its rates are good.",
            "No one can ever see the site's code.",
            "The site is virus-free."
          ],
          answer: 0,
          ex: "HTTPS means encrypted plus verified: nobody in between reads the conversation, and a certificate seal proves who the site is. It is never a 'good site' badge — on public Wi-Fi it keeps your login private, nothing more.",
          sourceDay: 10
        },
        {
          q: "What is an LLM's core trick?",
          choices: [
            "Predicting the next token — a word-chunk — from patterns learned during training. A pattern engine, not a database of facts.",
            "Looking up answers in a huge verified database.",
            "Searching the web for every question.",
            "Calculating with perfect arithmetic."
          ],
          answer: 0,
          ex: "One trick, scaled up: predict which token comes next, over and over. That is why output can be fluent and wrong — and why Day 12's verify-what-matters habit exists.",
          sourceDay: 11
        },
        {
          q: "A coworker is about to paste a class roster — names, grades, guardian emails — into a chatbot to 'summarize it quickly.' What do you say?",
          choices: [
            "Don't paste it. Other people's personal data should never go into a chat window whose policy you have not read — scrub it or use an approved tool.",
            "Go ahead — chatbots are private by default.",
            "Only paste it if the chatbot is fast.",
            "Paste it, then delete the chat history."
          ],
          answer: 0,
          ex: "What you type may be stored, reviewed, or used to train models, depending on policy. Student data is exactly what never gets pasted — the Day 12 privacy rule, and the human-in-the-loop habit: verify, protect, decide.",
          sourceDay: 12
        }
      ]
    }

  );
})();
