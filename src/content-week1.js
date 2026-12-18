/* content-week1.js — DAYS 1–7. PURE DATA. IIFE. No top-level const/let. */
(function () {
  window.DAYS = window.DAYS || [];
  window.DAYS.push(

    /* ============================ DAY 1 ============================ */
    {
      n: 1,
      week: 1,
      title: "What IS a Computer? (It's a Restaurant)",
      subtitle: "Four parts, one kitchen — and you can name all of them tonight.",
      hook: "Phone, laptop, car dashboard, thermostat — same kind of machine. Tonight you can explain what's inside one.",
      sections: [
        {
          h: "More than a typing machine",
          body: [
            "Your phone, your laptop, the dashboard in your car, the thermostat on your wall — all of these are the same kind of machine. A computer is any machine that follows stored instructions to take information in, change it, and give it back. That is the whole definition, and it fits every device on that list.",
            "Picture a food truck and a full restaurant. Inside, both have the same stations — heat, prep, storage, and a spot to hand food to customers. The truck is smaller; the restaurant is bigger. Phones and laptops work the same way: the same kinds of parts, in different sizes.",
            "One idea to carry all week: everything a computer does comes from instructions — stored lists of steps it was handed. Hold onto that; it is the thread that runs through this whole course."
          ],
          analogy: {
            title: "Food truck vs. full restaurant",
            text: "Same stations inside — heat, prep, storage, hand-off — just different sizes. Your phone is the food truck; your laptop is the full kitchen. The machine underneath is the same."
          }
        },
        {
          h: "The CPU: the chef",
          body: [
            "Inside every one of these machines sits a chip called the CPU — short for central processing unit. The CPU is the part that actually carries out instructions: it does millions of tiny operations a second — compare, add, move, decide.",
            "Think of the head chef at the stove. The chef is the only one actually cooking. Everything else in the kitchen exists to feed that one person: ingredients handed over, finished plates taken away. The CPU works the same way — the other parts of the computer exist to supply it and carry its results out.",
            "One correction to make early: the CPU is a worker, not a memory keeper. It does not remember your open documents the way you remember where you parked. That job belongs to the next part."
          ],
          analogy: {
            title: "The head chef at the stove",
            text: "The CPU is the only one actually cooking. Every other part of the computer exists to hand ingredients to the chef and carry finished plates away."
          }
        },
        {
          h: "RAM: the prep counter",
          body: [
            "RAM — short for random access memory, often just called memory — is the computer's fast, temporary work space. When you open an app or a document, it gets loaded into RAM so the CPU can reach it instantly.",
            "This is the prep counter right beside the chef. Everything being worked on right now sits there, within arm's reach. But the prep counter has limits, and here is the part that matters: at closing time, the counter is wiped clean. RAM is volatile — power off, and everything in it is gone.",
            "That single fact explains a lot. Have you ever had a computer crawl with forty browser tabs open? That is the prep counter overflowing — too much on it for the chef to work cleanly. Closing tabs clears the counter."
          ],
          analogy: {
            title: "The prep counter beside the chef",
            text: "Open apps and documents sit on the prep counter, within the chef's reach. Fast. Limited. And wiped clean at closing time — power off, counter empty."
          }
        },
        {
          h: "Storage: the walk-in pantry",
          body: [
            "Storage — the hard drive or SSD inside your machine — is the computer's permanent space. Your photos, apps, documents, and the operating system itself all live here, and they stay here even with the power completely off.",
            "Back in the kitchen: the walk-in pantry. It is huge compared to the prep counter, but slower to reach — the chef has to walk there and back. That is the trade-off every computer makes: storage is bigger and permanent, RAM is faster and temporary.",
            "So when you save a photo, it goes to the pantry. When you open that photo, a copy is carried to the counter so you can work with it. Permanent storage, temporary counter — keep that pair straight and you have half of Day 1 already."
          ],
          analogy: {
            title: "The walk-in pantry",
            text: "Storage is huge and permanent — everything survives power-off. But it is slower than the prep counter, so the computer carries what you are working on from pantry to counter."
          }
        },
        {
          h: "Input and output: the waiters",
          body: [
            "The last station is input and output — usually called I/O. Input (getting information IN) means anything that carries your actions into the machine: keyboard, mouse, trackpad, microphone, camera. Output (getting information OUT) means anything that carries the machine's results back to you: screen, speakers, printer.",
            "The waiters and the order screens do exactly this in a restaurant. Order screens carry requests from diners into the kitchen; waiters carry finished dishes back out. Neither one cooks — they just shuttle.",
            "Some devices are both. A touchscreen is input when you tap it and output when it displays. A headset with a mic is two devices in one. Try sorting the objects around you right now into in, out, or both — you will get nearly all of them."
          ],
          analogy: {
            title: "Waiters and order screens",
            text: "I/O shuttles information in and out, never changing it: order screens carry requests into the kitchen, waiters carry dishes out. Keyboard and mic are order screens; screen and speakers are waiters."
          }
        },
        {
          h: "The other worker: the GPU",
          body: [
            "Most computers hide a second processor inside: the GPU — the graphics processing unit. It was built to draw the moving pictures in games and video, and drawing a picture is thousands of tiny calculations at the same time. So a GPU is designed to do exactly that: thousands of simple calculations, in parallel, all at once.",
            "Here is why you are hearing about it on Day 1: that parallel style of work is precisely what AI models run on. The brain of a modern AI is a huge network of simple calculations repeated millions of times — a job the head-chef CPU is actually bad at and the GPU army is perfect for. Every AI feature you meet this week — and the local-AI ideas in week two — ride on that hardware.",
            "You will meet the GPU again on Day 11, when we explain why AI lives on servers with GPUs, and why some people now run AI on their own laptop instead."
          ],
          analogy: {
            title: "One chef vs. an army of line cooks",
            text: "The CPU is the head chef: one brilliant worker following complex steps one at a time. The GPU is an army of thousands of line cooks each doing one simple task — thousands of prep cooks chopping at the same instant. Simple repeated work? The army wins. That is why AI runs on GPUs."
          }
        }
      ],
      tryit: "Try it: Open the app that shows what your computer is doing right now. On a Mac, open Activity Monitor (Finder, then Applications, then Utilities). On Windows, press Ctrl+Shift+Esc to open Task Manager. Find the three apps using the most memory — memory means RAM, the fast temporary work space from today's lesson. Close one you don't need and watch the numbers change. Then check how full your storage — the permanent pantry where files live — is: on a Mac, Apple menu, then About This Mac, then Storage.",
      terms: [
        { t: "computer", d: "A machine that follows stored instructions to take information in, change it, and give it back." },
        { t: "hardware", d: "The physical parts of the machine — the pieces you could kick. Opposite of software." },
        { t: "CPU", d: "The chip that executes instructions — the head chef at the stove." },
        { t: "RAM (memory)", d: "Fast, temporary work space for open apps and files; wiped clean at power-off." },
        { t: "storage", d: "The permanent part that holds your files and apps (hard drive or SSD) — the walk-in pantry." },
        { t: "input/output (I/O)", d: "Anything that gets information in or out: keyboard, mic, screen, speakers, printer." },
        { t: "GPU (graphics processing unit)", d: "A second processor built for thousands of simple calculations in parallel — originally for graphics, now the engine behind most AI." }
      ],
      quiz: [
        {
          q: "Sort these parts: keyboard, screen, hard drive, microphone. Which group is input/output (I/O) — the waiters that shuttle information in and out?",
          choices: [
            "keyboard, screen, microphone",
            "hard drive alone",
            "keyboard and hard drive",
            "screen and hard drive"
          ],
          answer: 0,
          ex: "I/O is anything that carries information in or out: keyboard, screen, microphone. The hard drive is not I/O — it is storage, the permanent pantry where files live.",
          sourceDay: 1
        },
        {
          q: "You were writing a document, the power went out, and the unsaved part is gone. Why?",
          choices: [
            "The unsaved work was only in RAM — the temporary prep counter that gets wiped at power-off.",
            "The hard drive deleted it automatically to free space.",
            "The CPU discarded unfinished work.",
            "Documents only exist while the screen is on."
          ],
          answer: 0,
          ex: "Unsaved work lives in RAM, the fast temporary work space — the prep counter, wiped clean at power-off. Saving is the act of carrying the work to storage, the permanent pantry, where it survives shutdowns.",
          sourceDay: 1
        },
        {
          q: "Your computer crawls when you have forty browser tabs open. Which part is overwhelmed?",
          choices: [
            "RAM (memory) — the prep counter is overflowing with too much open at once.",
            "Storage — the pantry is full of tabs.",
            "The CPU quit working.",
            "The screen cannot refresh fast enough."
          ],
          answer: 0,
          ex: "Open tabs and apps live in RAM, the prep counter beside the chef. RAM is fast but limited; when too much is open at once, the counter overflows and everything slows down. Closing tabs clears the counter.",
          sourceDay: 1
        },
        {
          q: "Where do your photos live so they survive a shutdown and a reboot?",
          choices: [
            "Storage — the permanent pantry (hard drive or SSD).",
            "RAM (memory) — the prep counter.",
            "The CPU's workspace.",
            "The screen's memory."
          ],
          answer: 0,
          ex: "Photos live on storage — the walk-in pantry — which is permanent and survives power-off. RAM, the prep counter, is wiped at power-off, so nothing survives there.",
          sourceDay: 1
        },
        {
          q: "In today's food-truck-vs-restaurant analogy, a phone and a laptop are…",
          choices: [
            "Different sizes of the same machine — same stations inside, different scale.",
            "Completely different kinds of machines.",
            "Two kinds of storage devices.",
            "Only different because of their screens."
          ],
          answer: 0,
          ex: "The food truck and the full restaurant have the same stations inside — heat, prep, storage, hand-off — just different sizes. Phones and laptops are the same: same kinds of parts (CPU, RAM, storage, I/O), different scale.",
          sourceDay: 1
        },
        {
          q: "A touchscreen lets you tap icons and also shows you the result. Is it input, output, or both?",
          choices: [
            "Both — input when you tap, output when it displays.",
            "Input only — tapping is the only thing it does.",
            "Output only — it is just a display.",
            "Neither — touchscreens are storage."
          ],
          answer: 0,
          ex: "I/O shuttles information in and out. A touchscreen does both jobs: your tap travels in (input), and the picture travels out to your eyes (output). The waiter analogy covers both directions in one device.",
          sourceDay: 1
        }
      ],
      // bridge: last section ends — see closing line below
    },

    /* ============================ DAY 2 ============================ */
    {
      n: 2,
      week: 1,
      title: "How Computers Actually Work: Switches, Instructions, the Manager",
      subtitle: "No magic inside — billions of tiny switches flipped in exactly the right patterns.",
      hook: "No magic inside — billions of tiny switches flipped in exactly the right patterns.",
      sections: [
        {
          h: "Everything is a switch",
          body: [
            "Open a computer up as far as your imagination goes and you never find a tiny librarian or a drop of silicon wisdom. You find switches — billions of them — that are either on or off. Nothing in between.",
            "Every piece of information a computer handles — a letter, a photo, a song — is stored as patterns of those on/off states. One single switch's state is called a bit: on or off, written as 1 or 0. Group eight bits together and you get a byte, the classic unit for measuring memory and storage.",
            "That is the whole trick at the bottom: no letters, no photos, no songs — just switch patterns. A photo is a pattern of bits. A song is a pattern of bits. A message is a pattern of bits. Everything is switches."
          ],
          analogy: {
            title: "A light-switch panel",
            text: "A wall panel with a switch per light, each either up or down. One switch is one bit. Information is just which switches are up and which are down — like Morse code with only two signals."
          }
        },
        {
          h: "Binary: counting with on and off",
          body: [
            "Humans count in base ten — probably because we have ten fingers. Computers count in base two: on and off, 1 and 0. The sequence goes 0, 1, 10, 11, 100… where each position is worth double the one before it.",
            "Try it with switches: three switches have eight possible combinations, from all-off (000) to all-on (111) — that is eight different values, zero through seven. Add switches and the combinations explode: your ten fingers, if each were on or off, could represent thirty-two different numbers.",
            "Why two states instead of ten? Because a switch is physically on or off, and two states are dead reliable — there is no 'half on' to confuse. You do not need to be good at math to use any of this; the computer does the counting. You just need the idea: any number, any letter, any photo — enough switches can represent all of it."
          ],
          analogy: {
            title: "Three switches, eight combos",
            text: "Line up three switches: all-off through all-on gives 8 combinations (000 to 111, which is 0 to 7). Each extra switch doubles what you can represent — ten fingers would reach 31."
          }
        },
        {
          h: "Instructions: the to-do list for the chef",
          body: [
            "Switch patterns are still just numbers. What makes a computer do something is instructions — tiny commands the CPU carries out: add these two numbers, move that piece of data there, check whether this happened.",
            "One instruction is one command. A program — an app, a game, this very website's code — is simply a list of such instructions stored together. And here is the flow you learned yesterday, now with real substance: the program sits in storage, the permanent pantry. When you open it, the operating system carries it to RAM, the prep counter, and the CPU starts following the list, one instruction at a time.",
            "A program does not think and does not improvise. It follows the list exactly, line after line. Remember that — it explains both why computers are so reliable and, later this week, why they can be so surprisingly wrong."
          ],
          analogy: {
            title: "Recipe steps",
            text: "An instruction is one recipe step — 'chop the onions' — one action, followed exactly. A program is the whole recipe card: a stored list of steps the chef works through, one line at a time."
          }
        },
        {
          h: "The OS: the kitchen manager",
          body: [
            "If every program is a recipe list, something has to actually run the kitchen. That job belongs to the operating system — the OS. The OS is an always-running program whose whole job is managing everything else: how much CPU time each app gets, how much RAM each one gets, where files live, and handling the keyboard, screen, and every other piece.",
            "The kitchen manager never cooks. The manager assigns stations, settles arguments over the prep counter, keeps the pantry organized, and makes sure every cook has what they need. Apps cannot coordinate among themselves — they do not even know each other exists — so without the manager, nothing would work.",
            "You already use one every day: macOS, Windows, and Linux on computers; Android and iOS on phones. When you say 'I opened an app,' what really happened is: the OS found the program in storage, loaded it into RAM, and gave it CPU time. Apps are programs the OS runs."
          ],
          analogy: {
            title: "The kitchen manager",
            text: "The OS never cooks. It assigns stations, resolves counter fights, keeps the pantry organized, and hands ingredients to the chef. Every app is a cook it hired — and the manager is on shift always."
          }
        },
        {
          h: "Boot: opening the restaurant for the day",
          body: [
            "So how does all of this start? Press the power button and a tiny built-in program runs first — its one job is to find the operating system on storage and start it. That startup is called booting. The OS loads itself into RAM, the manager clocks in, and only then can your apps run.",
            "Now watch what this explains. Rebooting wipes RAM — the prep counter gets cleared — and the OS starts fresh from storage. If an app was stuck or the counter was overflowing, a restart clears it all. That is literally why 'turn it off and on again' works: not as a ritual, but because reboot is restaurant-opening — the manager arrives, wipes the counters, checks the pantry, and the kitchen starts clean.",
            "Switches, instructions, programs, the manager, the opening shift — that is the whole inside of a computer. Nothing magic. Just patterns, followed exactly."
          ],
          analogy: {
            title: "Opening day at the restaurant",
            text: "Booting is opening day: the manager (OS) is found in the pantry (storage), arrives, wipes the counters (RAM) clean, and the kitchen starts the day fresh. A reboot is just doing that again."
          }
        }
      ],
      tryit: "Try it: Count to 31 using your fingers in binary — each finger is worth double the one before it: 1, 2, 4, 8, 16, left to right. Finger down means 0, finger up means 1. With those five fingers you can show 0 through 31. Then answer with the same method: how high could you count with six fingers? With ten? (Hint: each finger doubles it — this is exactly what today's lesson said.) Optional bonus: look at every app open right now and note that each one is a program, currently loaded from storage into RAM, waiting for the OS to give it CPU time.",
      terms: [
        { t: "bit", d: "One switch: on or off, 1 or 0. The smallest possible piece of information." },
        { t: "binary", d: "Counting in base two (0, 1, 10, 11…) — how computers write every number using switches." },
        { t: "byte", d: "A group of 8 bits; the classic unit for measuring memory and storage." },
        { t: "instruction", d: "One tiny command the CPU executes — 'add these two numbers,' 'move that.'" },
        { t: "program", d: "A list of instructions, stored as a file, that tells the computer to do a job." },
        { t: "operating system (OS)", d: "The always-running manager program: macOS, Windows, Linux, Android, iOS." }
      ],
      quiz: [
        {
          q: "How many states does a single bit have?",
          choices: [
            "Two — on or off, written 1 or 0.",
            "Ten — one per digit, 0 through 9.",
            "Eight — one per bit in a byte.",
            "Unlimited — it can be any value."
          ],
          answer: 0,
          ex: "A bit is one switch, and a switch is either on or off — two states, written 1 or 0. Eight bits grouped together make a byte, but each individual bit still has exactly two states.",
          sourceDay: 2
        },
        {
          q: "Why do computers use two states instead of ten?",
          choices: [
            "Because switches are physically on or off, and two states are reliable — nothing in between to confuse.",
            "Because ten was too many keys on a keyboard.",
            "Because base ten is illegal in circuit design.",
            "Because screens only show two colors."
          ],
          answer: 0,
          ex: "At the hardware level everything is a switch, and a switch is physically on or off. Two states are dead reliable — there is no 'half on' — so all information becomes patterns of those two states.",
          sourceDay: 2
        },
        {
          q: "What is the difference between a program and the operating system?",
          choices: [
            "A program is a list of instructions for one job; the OS is the always-running manager that runs all programs and hands out CPU and RAM.",
            "They are the same thing — the OS is just a big program.",
            "A program manages the hardware; the OS is an app you open.",
            "The OS runs on the CPU; programs run on storage."
          ],
          answer: 0,
          ex: "A program is a stored list of instructions for a specific job — the recipe card. The OS is the always-running manager program: it assigns CPU time and RAM, keeps files, and runs every other program. The manager never cooks.",
          sourceDay: 2
        },
        {
          q: "A restart often 'fixes' a stuck computer, partly because…",
          choices: [
            "Rebooting wipes RAM — the prep counter is cleared — and the OS starts fresh from storage.",
            "Restarting permanently deletes the stuck program from storage.",
            "The CPU forgets how to be stuck after a reboot.",
            "Restarting charges the battery."
          ],
          answer: 0,
          ex: "Booting is restaurant-opening: RAM (the prep counter) is wiped clean and the OS reloads fresh from storage. Anything stuck in temporary memory is gone — which is why 'off and on again' works. Note: storage, the pantry, is untouched by a reboot.",
          sourceDay: 2
        },
        {
          q: "Which of these is an operating system?",
          choices: [
            "Android",
            "Google Chrome",
            "Microsoft Excel",
            "Your Wi-Fi network"
          ],
          answer: 0,
          ex: "Android is an operating system — the always-running manager program, like macOS, Windows, and Linux. Chrome and Excel are programs (apps) the OS runs, and Wi-Fi is hardware, not software.",
          sourceDay: 2
        },
        {
          q: "Spaced review: right now, with a document open on your screen, where is the document's working data?",
          choices: [
            "In RAM (memory) — loaded there from storage so the CPU can reach it.",
            "Permanently in storage until you close the app.",
            "Inside the CPU forever.",
            "On the screen's panel."
          ],
          answer: 0,
          ex: "From Day 1: files live permanently in storage (the pantry), but when you open one, it is carried into RAM (the prep counter) so the chef can work with it. Close the app without saving and the RAM copy is wiped.",
          sourceDay: 1
        },
        {
          q: "Spaced review: in yesterday's kitchen, the chef, the prep counter, and the walk-in pantry are which computer parts, in that order?",
          choices: [
            "CPU, RAM, storage",
            "RAM, CPU, storage",
            "Storage, CPU, RAM",
            "OS, CPU, storage"
          ],
          answer: 0,
          ex: "The chef is the CPU (the only one cooking), the prep counter is RAM (fast, wiped at power-off), and the walk-in pantry is storage (permanent, slower). The waiters shuttling orders are I/O.",
          sourceDay: 1
        }
      ]
    },

    /* ============================ DAY 3 ============================ */
    {
      n: 3,
      week: 1,
      title: "Files, Folders, and 'the Cloud' (It's Not Actually a Cloud)",
      subtitle: "One filing cabinet fixes your Downloads folder — and debunks the sky.",
      hook: "Files on your phone, photos in 'the cloud,' a Downloads folder you're afraid to open — one filing cabinet fixes it.",
      sections: [
        {
          h: "Files: every piece of info has a name and address",
          body: [
            "Everything your computer keeps for you — a photo, a document, a song, an app — is a file: a named bundle of information. The name matters (it is how you find it again), and so does the fact that a file always lives somewhere specific.",
            "Where does it live? On storage — the permanent pantry from Day 1. Your phone bill from last month is a file on storage. This week's vacation photos are files on storage.",
            "And you already know what happens when you open one: it gets carried into RAM, the prep counter, so you can actually work with it. Edit a document and you are changing the RAM copy; the moment you save, the change is carried back to the file on storage. File on the shelf, copy on the counter — that rhythm never changes."
          ],
          analogy: {
            title: "A labeled file in a filing cabinet",
            text: "A file is a labeled folder in a cabinet: named, findable, stored permanently. Opening it means pulling it out onto the desk (RAM) to work; saving puts the updated copy back."
          }
        },
        {
          h: "Folders: cabinets within cabinets",
          body: [
            "A folder — also called a directory — is a container that holds files and other folders. Folders hold folders, which hold folders, and the whole thing forms a tree with exactly one top: your computer's main drive.",
            "You have seen trees your whole life. The top is the trunk — the drive itself. Branches are your main folders: Documents, Downloads, Pictures, Desktop. Smaller branches hang off those: Documents contains a folder for work, which contains a folder for this year.",
            "The point of the tree is findability. A filing cabinet with labeled drawers inside labeled folders beats a heap of loose papers every time — but only if the labels are consistent. When your 'tax 2025' folder is in Documents one year and stuck on the Desktop the next, the tree stops helping. Naming and nesting consistently is the whole skill."
          ],
          analogy: {
            title: "A cabinet with drawers of labeled folders",
            text: "Folders are drawers in a cabinet; folders inside folders are labeled file folders inside the drawer. One cabinet (the drive) holds everything, and the nesting is what makes things findable."
          }
        },
        {
          h: "The file system: the card catalog",
          body: [
            "So how does the computer itself keep all this straight? A layer called the file system. The file system tracks where every file lives, its name, its size, and its permissions — who and what is allowed to read or change it.",
            "Behind every moment of 'where did I save that?' is this catalog doing the searching for you. When you type part of a name and hit enter, the computer consults its catalog, finds the address, and fetches the file.",
            "The permissions part is worth one line: the catalog also records which files are private (your messages, your passwords) and which programs are allowed near them. That is the quiet layer doing security work every time an app asks for your photos."
          ],
          analogy: {
            title: "The library card catalog",
            text: "The file system is the card catalog: it says which shelf each book sits on. The books themselves do not know where they are — the catalog does. Search the catalog, get the address, fetch the file."
          }
        },
        {
          h: "Local vs. the cloud: whose computer?",
          body: [
            "'It's in the cloud' — a phrase everyone uses and almost nobody unpacks. Here is the unpacking: local means on this device's own storage — your laptop's pantry. The cloud means on someone else's computers, reached over the internet.",
            "The cloud is not a sky, and it is not magic. It is warehouses full of other people's computers — called servers — that hold copies of your files. When you open 'cloud' photos, your device asks one of those computers to send the file over the internet.",
            "The benefits are real: access from any device, and automatic syncing between them. The limits are real too: it is still wires and other people's machines — no internet, no cloud. And 'someone else's computers' deserves a longer conversation about privacy, which we will have properly later in this course."
          ],
          analogy: {
            title: "Your bookshelf vs. a remote library",
            text: "Local files are books on your own shelf. Cloud files are books at a remote library you request from — real physical shelves, somewhere else, reached by request over the internet. Never a cloud; always someone's computers."
          }
        },
        {
          h: "Backups: because pantries catch fire",
          body: [
            "Here is the uncomfortable truth about any single copy of anything: it is fragile. A drive fails. A phone is lost or stolen. A laptop goes for a swim. Ransomware — malicious software that locks your files and demands payment — encrypts your only copy and holds it hostage.",
            "A backup is simply a second copy of important files, kept somewhere else: an external drive in a drawer, or a second copy in the cloud. The rule is simple — anything you would panic about losing should live in two places at minimum.",
            "Notice how the pieces fit: files live on storage (permanent), the cloud is just someone else's storage, and a backup means your important stuff is on storage in two different places. Pantries catch fire. Two pantries, two cities — that is the whole backup idea."
          ],
          analogy: {
            title: "The photo album in one car vs. copies in two places",
            text: "One photo album in one car is one flat tire from gone. Copies in two places means a flat tire, a stolen bag, or a flooded garage costs you nothing. Backups are the second place."
          }
        }
      ],
      tryit: "Try it: (1) Open your Downloads folder and count how many files are in it — no judgment, just a count. (2) Create a new folder called cs-course, then move one file into it — watch how much easier it is to find afterward. (3) Look for cloud badges: icons next to files from iCloud, Dropbox, OneDrive, or Google Drive mean those files also live on someone else's computers — a server, right now, is holding a copy.",
      terms: [
        { t: "file", d: "A named bundle of information — photo, document, song, program — stored permanently on storage." },
        { t: "folder (directory)", d: "A container holding files and other folders; folders nest inside folders to form a tree." },
        { t: "file system", d: "The computer's tracking layer: where every file lives, its name, size, and permissions — the card catalog." },
        { t: "local", d: "On this device's own storage — your machine's pantry." },
        { t: "cloud", d: "On someone else's computers (servers), reached over the internet. Not a sky — a warehouse." },
        { t: "backup", d: "A second copy of important files kept somewhere else, so one loss is not a real loss." }
      ],
      quiz: [
        {
          q: "What is the difference between a file and a folder?",
          choices: [
            "A file is one named bundle of information; a folder is a container that holds files and other folders.",
            "A file is permanent; a folder is temporary.",
            "A file lives in RAM; a folder lives in storage.",
            "There is no difference — two words for the same thing."
          ],
          answer: 0,
          ex: "A file is a single named bundle of info — the labeled folder in the cabinet. A folder (directory) is the container: it holds files and other folders, and nesting them is what makes things findable.",
          sourceDay: 3
        },
        {
          q: "You are editing a document right now, and you have not saved. Where is your edited version, and where will it be after you save?",
          choices: [
            "In RAM while editing; on storage (the file) after saving.",
            "In storage while editing; in RAM after saving.",
            "In RAM both times.",
            "On storage both times."
          ],
          answer: 0,
          ex: "Opening a file carries it from storage into RAM — the prep counter — where you actually work. Until you save, the changes exist only in that temporary RAM copy. Saving carries the update back to the file on storage, the pantry, where it survives power-off.",
          sourceDay: 3
        },
        {
          q: "'My photos are in the cloud' really means…",
          choices: [
            "They are on someone else's computers (servers), reached over the internet.",
            "They are stored in the atmosphere as radio signals.",
            "They are on your own device's storage.",
            "They have been deleted and backed up by the government."
          ],
          answer: 0,
          ex: "The cloud is always someone else's computers — warehouses of servers holding copies of your files, reached over the internet. The sky is not involved, and 'the cloud' is not a substitute for backups unless the copies are yours too.",
          sourceDay: 3
        },
        {
          q: "What does the file system do?",
          choices: [
            "It tracks where every file lives — name, size, and permissions — like a library card catalog.",
            "It converts files into binary switches.",
            "It encrypts every file automatically.",
            "It backs up every file to the cloud."
          ],
          answer: 0,
          ex: "The file system is the catalog layer: it knows which 'shelf' every file sits on, its name and size, and its permissions (who may read or change it). When you search for a file, the catalog does the finding.",
          sourceDay: 3
        },
        {
          q: "Why should important files live in at least two places?",
          choices: [
            "Because one copy is fragile — drives fail, devices get lost or stolen, and ransomware can lock your only copy.",
            "Because computers require two copies to run.",
            "Because folders only work with duplicates.",
            "Because the cloud deletes single copies automatically."
          ],
          answer: 0,
          ex: "Any single copy can be lost to a dead drive, a stolen phone, or ransomware. A backup — a second copy somewhere else, like an external drive or a second cloud copy — means one disaster costs you nothing. Two places, minimum.",
          sourceDay: 3
        },
        {
          q: "Spaced review: you reboot your computer. What happens to your unsaved, open work — and what does that teach about backups?",
          choices: [
            "RAM is wiped, so unsaved work in memory is gone — backups only protect files that were saved to storage in the first place.",
            "Nothing — RAM keeps everything through a reboot.",
            "The work moves to the cloud automatically.",
            "The OS saves everything for you before rebooting."
          ],
          answer: 0,
          ex: "From Days 1–2: rebooting wipes RAM (the prep counter) and reloads the OS from storage. Unsaved work lives only in RAM, so it dies. And backups protect saved files — a backup of a file you never saved still would not have contained the unsaved part.",
          sourceDay: 2
        }
      ]
    },

    /* ============================ DAY 4 ============================ */
    {
      n: 4,
      week: 1,
      title: "What IS Software? Recipes, Code, Two Ways to Cook",
      subtitle: "Every app started as text someone wrote — today you read one.",
      hook: "Every app started as text someone wrote. Tonight you can read the source code of this very course.",
      sections: [
        {
          h: "Hardware does the work; software tells it what",
          body: [
            "Yesterday you learned the hardware — the physical machine: chef, counter, pantry, waiters. Software is the other half: the programs and instructions that tell the hardware what to do. Hardware is the restaurant; software is the recipes and routines followed inside it.",
            "An app is software built for one job — your banking app, your maps app, the photo editor. And remember from Day 2: the operating system is software too. It is the most important program on the machine, the manager that runs everything else.",
            "So when someone says 'my computer is slow,' the hardware might be fine — the software running on it might be the problem. Two halves, one machine: the pieces you could kick, and the instructions that make them do anything."
          ],
          analogy: {
            title: "Recipe books in the same kitchen",
            text: "Same kitchen, different recipe book: this one produces a bakery, that one a steakhouse. Hardware is the kitchen; software is the book of recipes that decides what gets cooked."
          }
        },
        {
          h: "Source code: the recipe in human words",
          body: [
            "Here is the fact that changes how you see every app: every piece of software started as text — words and symbols written by a human, in a programming language. That text is called source code.",
            "Source code is plain text. You can read it, in principle, the way you can read a recipe — ingredients, steps, in order. It even lives in files, just like your photos do (Day 3): a program is a file full of instructions, stored on the pantry, loaded into RAM when opened (Day 2).",
            "But there is a catch. The computer cannot run source code directly. The CPU only understands its own tiny machine instructions — the on/off patterns from Day 2. So whatever a person writes has to be translated first. That translation is the job of the next two ideas."
          ],
          analogy: {
            title: "The readable recipe vs. the cake",
            text: "Source code is the recipe written in human words; the running app is the cake. A guest who only speaks 'machine' cannot read your recipe — someone has to translate it first."
          }
        },
        {
          h: "Programming languages: a toolbox",
          body: [
            "Programming languages are constructed languages for writing instructions — hundreds of them exist, and each is a tool with its own grammar and habits. Some are great for websites, some for data work, some for the code inside apps, some for controlling robots.",
            "The important mental shift: there is no single 'best' language, and no language is 'the computer's language.' Just like a toolbox — a hammer and a screwdriver do different jobs, and neither is better in the abstract. Choosing a language is choosing a tool for the job.",
            "And the ideas transfer. Learn how instructions, data, and loops work in one language and the next language feels like a dialect of the same thing. You are learning to read the toolbox, not to master any one wrench. Next time you hear 'it's written in Python' or 'that's a JavaScript thing,' you will know exactly what that sentence means."
          ],
          analogy: {
            title: "A toolbox",
            text: "Programming languages are tools: hammers, screwdrivers, saws — different jobs, no universal 'best' tool, and the skill of using tools transfers between them."
          }
        },
        {
          h: "Compiled vs. interpreted: two ways to cook",
          body: [
            "Back to the catch: source code must be translated before the CPU can run it. There are two classic ways to do that translation, and knowing them is half of reading any tech conversation.",
            "A compiler translates the whole program into machine instructions first — all at once, ahead of time — and then the finished machine version runs, fast. An interpreter translates and executes live, line by line: read a line, run it, read the next.",
            "One mapping to lock in, because we will reuse it all course: compiler = translate the whole book to kitchen shorthand ahead of time; interpreter = a live translator at the pass, line by line. Both end in the same place — instructions the CPU executes (Day 2). Neither is 'better'; they are different services with different trade-offs."
          ],
          analogy: {
            title: "Whole-book translation vs. live translator",
            text: "A compiler translates the entire recipe book into kitchen shorthand before service starts, so cooks move fast. An interpreter stands at the pass translating each line live as the cook works. Both deliver instructions to the same chef."
          }
        },
        {
          h: "From text to 'thing you tap'",
          body: [
            "Let's run the whole chain once, end to end, in one breath. A person writes source code — human-readable text in a programming language. That code is translated: compiled all at once, or interpreted line by line. The result is instructions the CPU understands. The operating system loads the program from storage into RAM. The CPU executes the instructions, one at a time. The result is the app — the thing you tap.",
            "Every app you have ever used is that same chain. This course itself is that chain: the files you are reading right now are text, translated by your browser as they load.",
            "Your goal this week is not to become a programmer. It is map-reading: when someone says 'compile,' 'source code,' or 'the app is written in…,' you should picture the chain without panic. That is all."
          ],
          analogy: {
            title: "Recipe card, translated, cooked, served",
            text: "The chain in one line: recipe card written (source code), translated (compiled or interpreted), instructions handed to the chef (CPU via RAM), dish served (the app you tap)."
          }
        }
      ],
      tryit: "Try it: Tonight you can read real source code. Find this course's index.html file (the one you double-clicked to open this site) and open it in TextEdit on a Mac or Notepad on Windows — right-click the file, then Open With. The page you are reading IS this file: plain text, readable, with structure tags you can spot (look for lines starting with an angle-bracket letter — that is a tag). No file handy? Any website works: right-click an empty part of the page and choose View Page Source. Either way: you just read the recipe behind a dish.",
      terms: [
        { t: "software", d: "The programs and instructions that tell hardware what to do — the opposite of hardware, the pieces you could kick." },
        { t: "source code", d: "Instructions written by a person in a programming language; plain, human-readable text." },
        { t: "programming language", d: "A constructed language for writing instructions for computers; many exist, each suited to different jobs." },
        { t: "compiler", d: "Translates a whole program into machine instructions before it runs — then it runs fast." },
        { t: "interpreter", d: "Translates and executes live, line by line — read a line, run it, move on." }
      ],
      quiz: [
        {
          q: "Sort these: laptop, spreadsheet app, keyboard, operating system. Which are software?",
          choices: [
            "The spreadsheet app and the operating system.",
            "The laptop and the keyboard.",
            "All four are software.",
            "Only the laptop."
          ],
          answer: 0,
          ex: "Software is instructions — programs that tell hardware what to do. The spreadsheet app and the operating system (the manager program from Day 2) are software. The laptop and keyboard are hardware — the physical machine and an I/O device.",
          sourceDay: 4
        },
        {
          q: "Why can't a computer run source code directly?",
          choices: [
            "Because the CPU only executes its own machine instructions — source code is human-readable text that must be translated first.",
            "Because source code is too long to fit in RAM.",
            "Because source code is encrypted.",
            "Because computers can only run programs written in binary by hand."
          ],
          answer: 0,
          ex: "Source code is written for humans, in a programming language. The CPU executes only its own tiny machine instructions (the switch patterns from Day 2), so the code must be translated — by a compiler or an interpreter — before it can run.",
          sourceDay: 4
        },
        {
          q: "Which pair describes compiler and interpreter correctly?",
          choices: [
            "Compiler: translates the whole program to machine instructions before running. Interpreter: translates and executes live, line by line.",
            "Compiler: runs programs line by line. Interpreter: translates everything ahead of time.",
            "Compiler: makes apps pretty. Interpreter: deletes old code.",
            "They are the same thing with different names."
          ],
          answer: 0,
          ex: "Locked mapping: a compiler translates the whole program up front (whole book into kitchen shorthand), then the machine version runs fast. An interpreter translates and executes live, line by line (live translator at the pass). Both end at CPU instructions.",
          sourceDay: 4
        },
        {
          q: "Why do so many programming languages exist?",
          choices: [
            "Because different jobs suit different tools — like a toolbox where hammer and screwdriver each have their place.",
            "Because programmers enjoy making things confusing.",
            "Because each language runs on a different brand of computer.",
            "Because only one language is real and the rest are translations."
          ],
          answer: 0,
          ex: "Languages are tools for different jobs — websites, data, apps, robots — with no universal 'best.' And the core ideas transfer between them, so learning one makes the others feel like dialects.",
          sourceDay: 4
        },
        {
          q: "Spaced review: from Day 2 — what exactly does the OS do when you open an app?",
          choices: [
            "It finds the program in storage, loads it into RAM, and gives it CPU time.",
            "It downloads the app from the cloud every time.",
            "It converts the app into binary by hand.",
            "It deletes other apps to free memory."
          ],
          answer: 0,
          ex: "The OS is the always-running manager: the program file sits in storage (the pantry), and opening it means the OS carries it into RAM (the prep counter) and assigns the CPU to execute its instructions. Apps are programs the OS runs.",
          sourceDay: 2
        },
        {
          q: "You open a .html file in Notepad and see readable text with tags. What does that tell you?",
          choices: [
            "It is source code — human-readable instructions — which confirms that software starts as text someone wrote.",
            "The file is broken and should be deleted.",
            "It is a virus hiding in plain text.",
            "It proves the file is compiled machine code."
          ],
          answer: 0,
          ex: "Source code is plain text you can read — that is the whole point of today's lesson. A webpage file opened in a text editor shows exactly that: the recipe, not the cake. The browser translates it into the page you see.",
          sourceDay: 4
        }
      ]
    },

    /* ============================ DAY 5 ============================ */
    {
      n: 5,
      week: 1,
      title: "How Websites Work: Ordering From a Restaurant Across Town",
      subtitle: "Between typing an address and a page appearing: a conversation between two computers.",
      hook: "You've 'ordered from' hundreds of websites this week. Today: what happens between typing an address and a page appearing.",
      sections: [
        {
          h: "Two computers, two roles: client and server",
          body: [
            "Every website is a conversation between two computers, and each has one role. Your device plays the client: an app called the browser — the one you are reading this in — sends requests. 'Bring me the news homepage.' 'Bring me this video.'",
            "The other computer plays the server. A server is not a special magical machine — it is an ordinary computer, left always on, sitting in a warehouse, storing website files and sending them when asked. This is the cloud from Day 3, up close: someone else's computers, doing exactly what we said.",
            "The pattern is request and response: the client asks, the server answers. You have done this thousands of times without seeing it — you order, the kitchen sends the dish back. The whole web is that conversation, millions of times a day."
          ],
          analogy: {
            title: "Ordering at a restaurant",
            text: "You are the customer (the client) placing an order (the request). The kitchen is the server — it receives the order and sends the dish (the response) back out. No conversation, no meal."
          }
        },
        {
          h: "The response: HTML, CSS, JavaScript",
          body: [
            "So what does the server actually send back? Files — and usually three kinds. HTML is the structure and content: what IS on the page — this heading, that paragraph, this image. CSS is the style: colors, fonts, and layout — how it LOOKS. JavaScript is the behavior: clicks, typing, scrolling, animations — how it ACTS.",
            "Think of a person: HTML is the skeleton, CSS is the clothes, JavaScript is the muscles and reflexes that make them move. Three roles, one page.",
            "The files arrive from the server as plain text — remember Day 4, software as readable text. Then the browser renders them: it 'cooks' the files into the page on your screen. Rendering is the browser's job; the server never draws anything for you. The server hands over ingredients; your browser is the kitchen that plates them."
          ],
          analogy: {
            title: "Skeleton, clothes, muscles",
            text: "HTML is the skeleton (structure and content), CSS is the clothes (style and layout), JavaScript is the muscles and reflexes (behavior). The browser puts all three on one body — the page you see."
          }
        },
        {
          h: "Type a URL, hit enter",
          body: [
            "Let's walk the light version of the sequence. You type an address and press enter. First, your browser needs to know which computer to contact — addresses are names, and computers are reached by numbers, so the browser asks a lookup service: 'what number goes with that name?' (That lookup service has a name and a whole story of its own — Day 10 tells the full DNS story; today we keep it light.)",
            "Next, the browser contacts the server and requests the page. The server responds with the files — the HTML, CSS, and JavaScript. The browser renders them into the page in front of you.",
            "And here is the part that makes the web feel alive: when you click something — a menu, a 'load more' button — JavaScript on the page often updates it right there, without ordering a whole new page from the kitchen. It is the 'reorder' button: same restaurant, no re-entry."
          ],
          analogy: {
            title: "Ordering at your favorite spot",
            text: "Behind the scenes: a name lookup finds the kitchen's number, the kitchen sends the dish, and the 'reorder' button updates your table without making you walk in again. The full lookup story is Day 10's dish."
          }
        },
        {
          h: "Front end vs. back end",
          body: [
            "You have now met both halves of the web. The front end is everything the browser renders for the user — the HTML, CSS, and JavaScript from a moment ago. Buttons, colors, layouts, that little animation when you like a post: front end.",
            "The back end is everything happening on the server side — the decisions and the data. Your account, your messages, the database (the organized store where the server keeps all its records), the business rules: whose order goes first, what you are allowed to see. Back end.",
            "Restaurant version: front of house is the dining room and the menu — what the customer experiences. Back of house is the kitchen, the pantry, the inventory — where the real work and the records live. When someone says 'the site is down,' ask which half: the dining room or the kitchen?"
          ],
          analogy: {
            title: "Front of house vs. back of house",
            text: "Front end is the dining room and menu — what customers see and touch. Back end is the kitchen, pantry, and inventory — the server-side decisions and data (like a database) that make the meal possible."
          }
        },
        {
          h: "Why this matters to you",
          body: [
            "Once you see the pattern, you cannot unsee it — and that is the point. Anything on the web is files traveling from a server to a browser: news, banking, streaming, this course if it were online.",
            "And the same client/server conversation powers far more than websites. Email: your device requests, a server answers. Apps on your phone: same pattern. Even the AI chatbots you may have tried — those are servers too, and we will meet them properly later in this course.",
            "Restaurant version: once you recognize an order being placed and a dish sent back, every restaurant runs on the same rhythm — different menu, same kitchen logic. That rhythm is client and server, request and response, and now you can spot it everywhere."
          ],
          analogy: {
            title: "One rhythm, every restaurant",
            text: "Once you recognize the order-and-dish rhythm, every restaurant uses it — menus differ, the kitchen logic does not. Same for the web: sites differ, the client/server rhythm is one."
          }
        }
      ],
      tryit: "Try it (desktop browser, nothing to install): Open any website in Chrome, Edge, or Firefox. Right-click on some text and choose Inspect (Firefox and Edge may call it Inspect Element) — a built-in developer panel opens showing the actual HTML behind the page. Double-click any headline in that panel, change the text, and press Enter — the page updates live. You just edited someone else's front end with tools that were already on your machine. Safari note: first enable Settings, then Advanced, then turn on 'Show features for web developers'; then right-click and choose Inspect Element. Mobile browsers work differently — tonight, use a desktop or laptop.",
      terms: [
        { t: "browser (the client)", d: "The app on your device that requests and renders web pages — the customer placing orders." },
        { t: "server", d: "An always-on computer that stores website files and sends them on request — the kitchen." },
        { t: "HTML", d: "The structure and content language of a page — what is on it. The skeleton." },
        { t: "CSS", d: "The style language: colors, fonts, layout — how it looks. The clothes." },
        { t: "JavaScript", d: "The behavior language: clicks, typing, scrolling — how it acts. The muscles." },
        { t: "front end / back end", d: "Front: what the browser shows the user. Back: server-side decisions and data, like databases." }
      ],
      quiz: [
        {
          q: "You open a news site. Which computer sends the request?",
          choices: [
            "Your device — the browser, acting as the client.",
            "The news site's server.",
            "A warehouse of DNS servers.",
            "Your internet provider's router."
          ],
          answer: 0,
          ex: "The client asks and the server answers. Your browser (the client) sends the request; the news site's server (an ordinary always-on computer) responds with files. The customer orders; the kitchen sends the dish.",
          sourceDay: 5
        },
        {
          q: "Match the trio to its role: HTML, CSS, JavaScript.",
          choices: [
            "HTML: structure and content. CSS: style and layout. JavaScript: behavior and interactivity.",
            "HTML: style. CSS: behavior. JavaScript: structure.",
            "HTML: behavior. CSS: structure. JavaScript: style.",
            "All three are the same thing in different eras."
          ],
          answer: 0,
          ex: "Skeleton, clothes, muscles: HTML is the structure and content (skeleton), CSS is the style and layout (clothes), JavaScript is the behavior — clicks and motion (muscles). The browser renders all three into one page.",
          sourceDay: 5
        },
        {
          q: "What does the browser do with the files the server sends?",
          choices: [
            "It renders them — turns the HTML, CSS, and JavaScript into the page on your screen.",
            "It emails them to you.",
            "It stores them on the server permanently.",
            "It converts them into the operating system."
          ],
          answer: 0,
          ex: "Rendering is the browser's job: the server hands over plain-text files, and the browser 'cooks' them into the page you see. The server never draws anything for you.",
          sourceDay: 5
        },
        {
          q: "Which is a front end task, and which is back end?",
          choices: [
            "Front end: the color of the buttons you see. Back end: checking your account balance against the database.",
            "Front end: the database. Back end: the button colors.",
            "Both are front end.",
            "Both are back end."
          ],
          answer: 0,
          ex: "Front end is what the browser renders for the user — colors, layouts, buttons. Back end is the server side: decisions and data, like looking up your balance in a database. Dining room vs. kitchen.",
          sourceDay: 5
        },
        {
          q: "Spaced review: a server is an ordinary computer. Which Day 1 parts does it run on?",
          choices: [
            "The same four stations: CPU, RAM, storage, and I/O — just in a warehouse, always on.",
            "Special server parts that do not exist in laptops.",
            "Only storage — servers do not compute.",
            "Only the CPU — servers have no memory."
          ],
          answer: 0,
          ex: "A server is just a computer: CPU (chef), RAM (prep counter), storage (pantry), I/O (waiters) — the Day 1 stations — left always on in a warehouse so it can answer requests. That is the cloud from Day 3, up close.",
          sourceDay: 1
        },
        {
          q: "Spaced review / teaser: addresses like website names are easy for humans but computers are reached by numbers. What problem does the Day 10 lookup system (DNS) solve?",
          choices: [
            "It maps human-friendly names to the numbers computers actually use to reach each other.",
            "It makes websites load faster by shrinking files.",
            "It encrypts every website automatically.",
            "It stores copies of every website."
          ],
          answer: 0,
          ex: "Today we kept it light: before contacting a server, the browser asks 'what number goes with that name?' That name-to-number lookup is DNS — and Day 10 tells the full post-office story of how it works. Today you only needed to know the problem it solves.",
          sourceDay: 5
        }
      ]
    },

    /* ============================ DAY 6 ============================ */
    {
      n: 6,
      week: 1,
      title: "How Software Gets Made: Recipes, Mistakes, the Time Machine",
      subtitle: "People write it, get it wrong, fix it, save versions — that is the whole craft.",
      hook: "Software doesn't fall from the sky — people write it, get it wrong, fix it, save versions.",
      sections: [
        {
          h: "Algorithms: recipes so precise a machine could follow",
          body: [
            "An algorithm is a finite sequence of exact steps that solves a problem. That is the entire definition — and you already use algorithms daily. A recipe is one. Directions to a friend's house are one. The way you make the same sandwich every morning is one.",
            "What makes them 'algorithm-shaped' is precision: each step is exact, the steps happen in order, and following them always produces the result. The recipe for a robot chef cannot say 'add a pinch of salt' — it must say 'add 2 grams of salt,' because the robot has no idea what a pinch is.",
            "That precision is the whole magic. Computers are not clever; they are exact. Give an algorithm a computer and it will follow it millions of times without wandering off. The cleverness lives in the person who wrote the steps."
          ],
          analogy: {
            title: "A recipe for a robot chef",
            text: "An algorithm is a recipe written so precisely a robot chef could follow it: exact amounts, exact order, no 'to taste.' Follow it exactly, get the dish exactly — every time."
          }
        },
        {
          h: "Bugs: when the recipe makes burnt toast",
          body: [
            "So what happens when the recipe is wrong? The software does the wrong thing — and in the trade, an error like that is called a bug. The app crashes, shows the wrong total, sends the email to the wrong person. Bugs are not shameful and not rare: professionals ship software with bugs every single day.",
            "Finding and fixing them is called debugging, and it is a loop, not a leap: reproduce the problem (make it happen again), guess where it came from, test the guess, fix it, repeat until the toast stops burning.",
            "The mindset that makes debugging sane comes from Day 2: the computer does exactly what you said, not what you meant. The software is not misbehaving — it is obeying a recipe with a flaw. Your job is to find the flaw in the steps, not to be angry at the chef."
          ],
          analogy: {
            title: "Cooking, tasting, asking 'where did this go wrong?'",
            text: "Debugging is cooking, tasting, and asking where it went wrong — each taste-test is a test of a guess. Burnt toast means a flaw in the recipe steps, not a rebellious kitchen."
          }
        },
        {
          h: "The dev loop: write a little, run it, look",
          body: [
            "Beginners imagine software being written for months in silence, then unveiled. Real software is built in small cycles called the development loop — the dev loop for short. Write a few lines. Run it. Look at what happened. Adjust. Repeat.",
            "Why small? Because small cycles make bugs findable. If you write two hundred lines and then run, and something breaks, you have two hundred suspects. If you write five lines, run, and it breaks, you have five — and you know exactly which ones you just wrote.",
            "Cooking version: tasting at every stage, not just at plating. Salt the sauce, taste. Adjust, taste again. The whole craft — and honestly, the whole way to learn anything technical, including this course — is small steps with feedback in between."
          ],
          analogy: {
            title: "Tasting while cooking, not just at plating",
            text: "The dev loop is tasting at every stage: write a little, run it (taste), look (is it right?), adjust. Small bites mean mistakes are small and easy to find."
          }
        },
        {
          h: "Git: the time machine for projects",
          body: [
            "Now: projects change. Recipes get improved, mistakes get made, experiments go wrong. How do professionals avoid fear when editing? A system called git, which saves snapshots of a project as it changes.",
            "Three words to own. A repository (repo for short) is one project plus its complete history — every snapshot ever saved. A commit is one saved snapshot, with a short message saying what changed and why. And branches are parallel drafts — you can experiment on a branch without touching the main version.",
            "Think of video-game save points — except git is better: it saves every meaningful moment, and it keeps every save, so you can travel back to any of them. That gives you three gifts: an undo button for your whole project, a way for many people to work on one project without stepping on each other, and a written record of why each change was made."
          ],
          analogy: {
            title: "Video-game save points, except every save is kept",
            text: "Git saves snapshots like save points — but every meaningful moment is saved, every save is kept, and you can load any of them. Repo = the whole playthrough; commit = one save with a label."
          }
        },
        {
          h: "Why this matters if you'll never program",
          body: [
            "You might finish this course and never write a program — and today was still worth it. Understanding how software gets made changes how you use ALL software. You will spot why an app broke ('probably a bug in the last update'), read release notes and know what they mean, and resist the mystique of anything with a screen.",
            "And the barrier has genuinely dropped. The first programs people write today are often ten lines long — a script that renames a hundred photos, or a note that texts you when it rains. 'I could make a tiny version of that' is no longer absurd; it is just a small algorithm, written precisely.",
            "Restaurant version: knowing how a restaurant works changes how you dine out — you order smarter, you spot a problem faster, and the mystique is gone. Software literacy is the same: not a career, a set of eyeglasses."
          ],
          analogy: {
            title: "Knowing how a restaurant works changes how you dine out",
            text: "You do not need to be a chef to order smarter and spot problems faster in any restaurant. Same with software: understanding how it is made changes how you use all of it."
          }
        }
      ],
      tryit: "Try it — the literal-recipe game: Write down the exact steps to make a peanut butter and jelly sandwich, for someone who has never seen a sandwich. Hand it (or read it aloud to a rubber duck, or a patient friend) and follow it literally. 'Spread the peanut butter' without 'use a knife' and 'on the bread' is an algorithm bug — the result will NOT be what you meant. Fix the wording, run it again. Solo variant: write your morning routine as exact numbered steps, then have someone (or tomorrow-you, fresh-eyed) find every ambiguity. Precision is the lesson.",
      terms: [
        { t: "algorithm", d: "A finite sequence of exact steps that solves a problem — a recipe a robot chef could follow." },
        { t: "bug", d: "An error that makes software do the wrong thing. Normal, common, not shameful." },
        { t: "debugging", d: "Finding and fixing bugs: reproduce the problem, guess, test, fix, repeat." },
        { t: "development loop (dev loop)", d: "The small cycle: write a little, run it, look at what happened, adjust — repeat." },
        { t: "git", d: "A system that saves snapshots of a project's history, so you can go back to any earlier version." },
        { t: "repository / commit", d: "Repo: one project plus its full history. Commit: one saved snapshot, with a message saying what changed." }
      ],
      quiz: [
        {
          q: "Which is the best definition of an algorithm?",
          choices: [
            "A finite sequence of exact steps that solves a problem.",
            "Any random collection of computer instructions.",
            "A type of computer bug.",
            "A program written in the hardest programming language."
          ],
          answer: 0,
          ex: "An algorithm is exact steps, in order, producing a result — the robot-chef recipe with no 'to taste.' You use them daily: recipes, directions, your same-every-morning sandwich.",
          sourceDay: 6
        },
        {
          q: "You find a bug in an app. What is the FIRST step of debugging?",
          choices: [
            "Reproduce the problem — make it happen again so you can study it.",
            "Delete the app and reinstall it.",
            "Blame the programming language.",
            "Write a long message about it on social media."
          ],
          answer: 0,
          ex: "Debugging is a loop that starts with reproduction: make the problem happen again, then guess where it came from, test, fix, repeat. You cannot fix what you cannot make appear.",
          sourceDay: 6
        },
        {
          q: "Put the dev loop in order:",
          choices: [
            "Write a little, run it, look at what happened, adjust — repeat.",
            "Write everything, run once, fix everything, ship.",
            "Run it, write a little, ship it, look later.",
            "Adjust first, then write, then never run."
          ],
          answer: 0,
          ex: "The dev loop is small cycles with feedback: write a few lines, run, observe, adjust. Small steps make bugs findable — when it breaks after five lines, you have five suspects, not two hundred.",
          sourceDay: 6
        },
        {
          q: "In git, what is a commit?",
          choices: [
            "One saved snapshot of the project, with a message saying what changed.",
            "A mistake in the code.",
            "A parallel draft you can experiment on.",
            "The project's complete history."
          ],
          answer: 0,
          ex: "A commit is one saved snapshot with a message — a labeled save point. The repository is the project plus its full history of commits, and branches are parallel drafts. Git keeps every save, so you can travel back to any of them.",
          sourceDay: 6
        },
        {
          q: "Spaced review (Day 4): source code is human-readable, but the computer can't run it directly. Why not?",
          choices: [
            "Because the CPU only executes machine instructions — source must be translated by a compiler or interpreter first.",
            "Because source code is written in a language the CPU finds rude.",
            "Because source code files are always too big.",
            "Because only the OS can read text files."
          ],
          answer: 0,
          ex: "From Day 4: source code is the readable recipe; the CPU only follows its own machine instructions. Translation — compiling the whole book ahead, or interpreting line by line — bridges the two. Same recipe, different service.",
          sourceDay: 4
        },
        {
          q: "Spaced review (Day 2): in the OS's words, what IS a program?",
          choices: [
            "A list of instructions, stored as a file, that tells the computer to do a job.",
            "A type of hardware chip.",
            "The always-running manager program.",
            "A snapshot saved by git."
          ],
          answer: 0,
          ex: "From Day 2: an instruction is one tiny CPU command; a program is the whole list of them, stored as a file in storage and loaded into RAM to run. The OS is the manager that runs programs — it is itself a program, but the most important one.",
          sourceDay: 2
        }
      ]
    },

    /* ============================ DAY 7 ============================ */
    {
      n: 7,
      week: 1,
      title: "Checkpoint: A Week Inside — and the Room With No Picture Menu",
      subtitle: "Prove what stuck, then meet the terminal: the kitchen's own language.",
      hook: "A week inside the computer. Today: prove what stuck — then step outside, into the room where the real power lives.",
      sections: [
        {
          h: "Week one in one breath",
          body: [
            "Let's walk the trail you hiked this week, in order — Day 1: switches… no, start earlier. Day 1: a computer is a machine that follows stored instructions, with four stations — CPU (chef), RAM (prep counter, wiped at power-off), storage (pantry, permanent), and I/O (waiters). Day 2: all information is switch patterns — bits and bytes — and the OS is the always-running kitchen manager that boots from storage into RAM. Day 3: files and folders form a tree the file system catalogs; the cloud is someone else's computers; important things live in two places. Day 4: software is recipes — source code translated by compilers or interpreters into instructions the CPU runs. Day 5: the web is ordering across town — client requests, server responds, browser renders HTML, CSS, and JavaScript. Day 6: software is made by precise algorithms, fixed through bugs in small dev-loop cycles, and snapshotted by git.",
            "That is the whole route. The checkpoint quiz tests exactly these stretches — if one feels foggy, the day is right there to re-hike."
          ],
          analogy: {
            title: "The week's trail map",
            text: "You hiked each stretch separately this week; today you see the whole route on one map. Every stop connects to the next — switches to instructions to files to software to the web to how software is made."
          }
        },
        {
          h: "The GUI: the polished dining room",
          body: [
            "Right now you are using a GUI — Graphical User Interface. That is just a formal name for the point-and-click world: icons, windows, buttons, menus, everything you touch with a finger or a trackpad.",
            "And let's be honest about it, because tech culture often isn't: the GUI is genuinely wonderful. It is fast to learn, forgiving of mistakes, and it covers roughly ninety percent of everyday computing. Point, click, see the result. You do not need to feel guilty about preferring it — you should prefer it, for most things.",
            "The dining room analogy holds: picture menus, comfortable tables, staff who guide you. Easy, welcoming, impossible to get lost in. The one limitation: you can only order what is on the menu. Everything the kitchen can do that the menu does not offer? Invisible. To reach that, you need the next room."
          ],
          analogy: {
            title: "The dining room with picture menus",
            text: "The GUI is the polished dining room: easy, forgiving, and you can never get lost — but you can only order what the picture menu shows. The kitchen can do far more than the menu lists."
          }
        },
        {
          h: "The terminal: speaking the kitchen's language",
          body: [
            "The terminal is a text-only window. No icons, no menus — you type commands, lines of text telling the computer to do one specific thing, and it executes them exactly as written. It is the most direct conversation you can have with the operating system from Day 2: the OS is the manager, and the terminal is how you speak to the manager directly.",
            "Why bother, with point-and-click right there? Three powers. Precision: you say exactly what you mean, no menu guessing. Automation: the same words produce the same result every time, so a list of commands can do a whole job while you make coffee — that is automating, making the computer repeat work for you. Universality: servers — those warehouse computers from Day 5 — often have no GUI at all, just a terminal. If you want to reach the machine itself, this is the language.",
            "Dining room vs. kitchen pass: in the dining room you order from a picture menu. At the kitchen pass, you speak exact kitchen language — no pictures, but you can order anything, and it works even in kitchens with no dining room at all."
          ],
          analogy: {
            title: "Dining room vs. kitchen pass",
            text: "GUI = dining room, picture menu, easy but limited to the menu. Terminal = the kitchen pass, exact language, no pictures — order anything, and it works in kitchens with no dining room (servers with no GUI)."
          }
        },
        {
          h: "What the next week holds",
          body: [
            "Here is the shape of week two. Days 8 and 9: about ten words that unlock the machine — the map of where you are, how to move, how to make and read files. Day 10: the internet, told as a post office story. Days 11 and 12: AI — what these tools actually are and how to work with them honestly. Day 13: pulling the whole building together. Day 14: the road test — and by the end, exploring any computer without a mouse.",
            "One honest warning before you start: the terminal will feel strange for about two days. You will type a command, get an error, and think 'I am bad at this.' You are not. Everyone hits that wall — the feeling of speaking a language you can read but not yet speak. Two days in, it clicks. The strangeness is not a sign you lack talent; it is the feeling of learning.",
            "Language analogy: about ten key words in a new language unlock whole libraries. Not fluency — ten words, used precisely. That is all week two asks of you, and you have already proven this week that you can learn a machine's inner logic. The wall is normal. Walk into it."
          ],
          analogy: {
            title: "Ten key words unlock whole libraries",
            text: "You do not need fluency to enter a library — about ten key words in a new language get you through the doors. The terminal asks the same: ten precise commands, then the whole building is open."
          }
        }
      ],
      tryit: "Try it — two quick things, no installs. (1) GUI scavenger hunt (a Days 1–2 recap): open Activity Monitor on a Mac, or Task Manager with Ctrl+Shift+Esc on Windows, and answer out loud: which app is using the most memory (RAM) right now, and which uses the most CPU? You should be able to explain both without looking anything up. (2) Journal prompt: write down one thing you have never gotten your computer to do, or one repetitive task that feels dumb — the file renaming, the weekly screenshot, the ten clicks to do one thing. Keep the note. By Day 9 you will have the words to start on it.",
      terms: [
        { t: "GUI (graphical user interface)", d: "The point-and-click world of icons, windows, and menus — the polished dining room." },
        { t: "terminal", d: "A text-only window where you type commands and the computer executes them exactly — the kitchen pass." },
        { t: "shell", d: "The program inside the terminal that understands your commands — the listener at the pass." },
        { t: "command", d: "A line of text that makes the computer do one specific thing." },
        { t: "command prompt", d: "The symbol (dollar-sign or greater-than) where the shell waits for your next command. Do not confuse with an AI 'prompt' — a written instruction you give an AI chatbot, which we meet in week two." }
      ],
      quiz: [
        {
          q: "Review: you shut down your computer. Which of today's parts keeps its contents?",
          choices: [
            "Storage — the pantry is permanent; RAM, the prep counter, is wiped.",
            "RAM — it remembers everything through shutdowns.",
            "Both keep everything.",
            "Neither keeps anything."
          ],
          answer: 0,
          ex: "From Day 1, never contradicted since: storage (hard drive or SSD) is permanent — files survive power-off. RAM is volatile — the prep counter is wiped clean at shutdown, which is why unsaved work dies.",
          sourceDay: 1
        },
        {
          q: "Review: in this scenario — you type with a keyboard, see results on the screen, and the file saves to the drive — which part does each? (keyboard, screen, drive)",
          choices: [
            "Keyboard: input. Screen: output. Drive: storage.",
            "Keyboard: output. Screen: input. Drive: RAM.",
            "All three are I/O.",
            "Keyboard: storage. Screen: CPU. Drive: output."
          ],
          answer: 0,
          ex: "Day 1's waiters: input carries your actions IN (keyboard), output carries results OUT (screen), and the drive is storage — the permanent pantry where the saved file lives.",
          sourceDay: 1
        },
        {
          q: "Review: what does the OS do that a bare computer — hardware alone — cannot?",
          choices: [
            "It manages everything: hands out CPU time and RAM, organizes files, and runs all the other programs.",
            "It makes the hardware faster than physics allows.",
            "It replaces the CPU when the chip gets tired.",
            "It converts files into binary by itself."
          ],
          answer: 0,
          ex: "From Day 2: hardware is the kitchen, but without the kitchen manager (OS) nobody assigns stations, settles counter fights, or hands ingredients to the chef. Apps are programs the OS runs — no manager, no service.",
          sourceDay: 2
        },
        {
          q: "Review: 'my photos are in the cloud' means…",
          choices: [
            "They are on someone else's computers — servers in warehouses — reached over the internet.",
            "They are stored in the atmosphere.",
            "They live only in RAM until you need them.",
            "They have been deleted from every device."
          ],
          answer: 0,
          ex: "Day 3's rule, every time: the cloud is always someone else's computers. Real servers, real warehouses, real wires — accessed by request. And remember the backup rule: cloud access is not automatically a second copy you control.",
          sourceDay: 3
        },
        {
          q: "Review: which description matches a compiler and an interpreter, respectively?",
          choices: [
            "Compiler: translates the whole program to machine instructions before running. Interpreter: translates and executes live, line by line.",
            "Compiler: executes line by line. Interpreter: translates everything ahead.",
            "Compiler: styles pages. Interpreter: structures pages.",
            "Both translate, but only compilers are real."
          ],
          answer: 0,
          ex: "Day 4's locked mapping: compiler = whole book translated to kitchen shorthand ahead of time; interpreter = live translator at the pass, line by line. Both deliver instructions the CPU executes.",
          sourceDay: 4
        },
        {
          q: "Review: you type a web address and the page loads. Pick the correct pair of roles and their action:",
          choices: [
            "Client (your browser) requests; server (someone else's computer) responds with files the browser renders.",
            "Server requests; client responds with cookies.",
            "Both are the same computer talking to itself.",
            "The browser requests; the ISP prints the page."
          ],
          answer: 0,
          ex: "Day 5: the client (your browser) asks, the server — an ordinary always-on computer — answers with HTML, CSS, and JavaScript files, which the browser renders. Order in, dish out.",
          sourceDay: 5
        },
        {
          q: "Today: a company runs a server with no screen, no mouse, and no graphical interface at all. To reach it, you would use…",
          choices: [
            "The terminal — text commands, which work even where there is no GUI.",
            "The GUI — icons and windows would appear automatically.",
            "A printer.",
            "The file system's card catalog."
          ],
          answer: 0,
          ex: "Servers often have no GUI — no dining room at all. The terminal is the kitchen pass: text commands that work in any kitchen. That is one of its three powers: precision, automation, and universality.",
          sourceDay: 7
        }
      ]
    }

  );

  /* Day bridges — one line each, shown as the closing beat of the final section.
     Kept as a parallel array so the day objects stay pure schema data. */
  var bridges = {
    1: "Tomorrow: we open the kitchen and find out how those instructions are actually followed — switches all the way down.",
    2: "Tomorrow: where all this lives — files, folders, and the truth about 'the cloud.'",
    3: "Tomorrow: what software actually IS — recipes, code, and two ways to cook.",
    4: "Tomorrow: how websites work — ordering from a restaurant across town.",
    5: "Tomorrow: how software gets made — recipes, mistakes, and the time machine.",
    6: "Tomorrow: a checkpoint — prove what stuck, then meet the room where the real power lives.",
    7: "Tomorrow: week two begins — the map, and the first words of the kitchen's language."
  };
  window.DAYS.forEach(function (d) {
    var b = bridges[d.n];
    if (b && d.sections && d.sections.length) {
      d.sections[d.sections.length - 1].body.push(b);
    }
  });
})();
