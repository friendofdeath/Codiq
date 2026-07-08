"use strict";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const blockBank = document.getElementById("blockBank");
const programList = document.getElementById("programList");
const template = document.getElementById("programItemTemplate");
const message = document.getElementById("message");
const levelTitle = document.getElementById("levelTitle");
const levelConcept = document.getElementById("levelConcept");
const lessonText = document.getElementById("lessonText");
const starsEl = document.getElementById("stars");
const levelCount = document.getElementById("levelCount");
const runButton = document.getElementById("runProgram");
const stepButton = document.getElementById("stepProgram");
const resetButton = document.getElementById("resetLevel");
const clearButton = document.getElementById("clearProgram");
const prevButton = document.getElementById("prevLevel");
const nextButton = document.getElementById("nextLevel");
const languageTrack = document.getElementById("languageTrack");
const challengeTitle = document.getElementById("challengeTitle");
const challengeBadge = document.getElementById("challengeBadge");
const codeSnippet = document.getElementById("codeSnippet");
const challengeQuestion = document.getElementById("challengeQuestion");
const choiceList = document.getElementById("choiceList");
const openMenuButton = document.getElementById("openMenu");
const openProgressButton = document.getElementById("openProgress");
const soundToggle = document.getElementById("soundToggle");
const menuOverlay = document.getElementById("menuOverlay");
const progressOverlay = document.getElementById("progressOverlay");
const menuLanguageGrid = document.getElementById("menuLanguageGrid");
const startLearningButton = document.getElementById("startLearning");
const menuProgressButton = document.getElementById("menuProgress");
const closeProgressButton = document.getElementById("closeProgress");
const progressGrid = document.getElementById("progressGrid");
const badgeList = document.getElementById("badgeList");
const resetProgressButton = document.getElementById("resetProgress");

const DIRS = [
  { x: 0, y: -1, name: "north" },
  { x: 1, y: 0, name: "east" },
  { x: 0, y: 1, name: "south" },
  { x: -1, y: 0, name: "west" }
];

const COMMANDS = {
  move: { label: "move()", help: "Move one tile forward." },
  left: { label: "turnLeft()", help: "Turn counter-clockwise." },
  right: { label: "turnRight()", help: "Turn clockwise." },
  loop2: { label: "repeat 2", help: "Run the next command two times." },
  loop3: { label: "repeat 3", help: "Run the next command three times." },
  collect: { label: "collect()", help: "Pick up a data gem on this tile." },
  ifGem: { label: "if gem ahead", help: "Run the next command only when a gem is ahead." },
  functionPath: { label: "use path()", help: "Run a useful saved function." }
};

const LANGUAGES = {
  html: {
    label: "HTML",
    description: "Build web page structure with tags.",
    snippets: {
      sequence: {
        code: "<h1>CodeQuest</h1>\n<p>Learn by playing.</p>",
        question: "Which HTML tag makes the main heading?",
        choices: ["<h1>", "<p>", "<body>"],
        answer: 0
      },
      state: {
        code: "<a href=\"next.html\">Next lesson</a>",
        question: "Which part tells the link where to go?",
        choices: ["href", "lesson", "a"],
        answer: 0
      },
      loops: {
        code: "<ul>\n  <li>Move</li>\n  <li>Turn</li>\n</ul>",
        question: "Which tag is repeated for each list item?",
        choices: ["<ul>", "<li>", "<h1>"],
        answer: 1
      },
      data: {
        code: "<input name=\"playerName\" value=\"Aki\">",
        question: "Which attribute stores the form field name?",
        choices: ["name", "input", "value"],
        answer: 0
      },
      conditions: {
        code: "<button disabled>Locked</button>",
        question: "Which attribute changes whether the button can be used?",
        choices: ["disabled", "button", "Locked"],
        answer: 0
      },
      functions: {
        code: "<form>\n  <input type=\"email\">\n  <button>Join</button>\n</form>",
        question: "Which tag groups inputs into one form?",
        choices: ["<button>", "<form>", "<email>"],
        answer: 1
      }
    }
  },
  python: {
    label: "Python",
    description: "Write friendly code for scripts, apps, and data.",
    snippets: {
      sequence: {
        code: "print(\"Start\")\nprint(\"Move\")\nprint(\"Win\")",
        question: "Which line runs first?",
        choices: ["print(\"Start\")", "print(\"Move\")", "print(\"Win\")"],
        answer: 0
      },
      state: {
        code: "direction = \"east\"\ndirection = \"north\"",
        question: "What is direction after this code runs?",
        choices: ["east", "north", "south"],
        answer: 1
      },
      loops: {
        code: "for step in range(3):\n    move()",
        question: "How many times does move() run?",
        choices: ["1", "2", "3"],
        answer: 2
      },
      data: {
        code: "score = 0\nscore = score + 1",
        question: "What value does score hold at the end?",
        choices: ["0", "1", "score"],
        answer: 1
      },
      conditions: {
        code: "if gem_ahead:\n    collect()",
        question: "When does collect() run?",
        choices: ["Always", "Only if gem_ahead is true", "Never"],
        answer: 1
      },
      functions: {
        code: "def path():\n    move()\n    turn_right()",
        question: "Which keyword creates a Python function?",
        choices: ["def", "function", "class"],
        answer: 0
      }
    }
  },
  java: {
    label: "Java",
    description: "Learn typed code used in Android and large apps.",
    snippets: {
      sequence: {
        code: "System.out.println(\"Start\");\nSystem.out.println(\"Move\");",
        question: "What ends most Java statements?",
        choices: [";", ":", "#"],
        answer: 0
      },
      state: {
        code: "String direction = \"east\";\ndirection = \"north\";",
        question: "What type is direction?",
        choices: ["int", "String", "boolean"],
        answer: 1
      },
      loops: {
        code: "for (int i = 0; i < 3; i++) {\n  move();\n}",
        question: "How many times does move() run?",
        choices: ["2", "3", "4"],
        answer: 1
      },
      data: {
        code: "int score = 0;\nscore = score + 1;",
        question: "Which type stores whole numbers?",
        choices: ["String", "int", "class"],
        answer: 1
      },
      conditions: {
        code: "if (gemAhead) {\n  collect();\n}",
        question: "What surrounds the condition in Java?",
        choices: ["Parentheses", "Quotes", "Square brackets"],
        answer: 0
      },
      functions: {
        code: "void path() {\n  move();\n  turnRight();\n}",
        question: "Which word means this method returns nothing?",
        choices: ["void", "new", "public"],
        answer: 0
      }
    }
  },
  cpp: {
    label: "C++",
    description: "Practice fast typed code used in games and engines.",
    snippets: {
      sequence: {
        code: "cout << \"Start\";\ncout << \"Move\";",
        question: "Which command prints text in this C++ snippet?",
        choices: ["cout", "print", "Console.WriteLine"],
        answer: 0
      },
      state: {
        code: "string direction = \"east\";\ndirection = \"north\";",
        question: "What is direction after the second line?",
        choices: ["east", "north", "string"],
        answer: 1
      },
      loops: {
        code: "for (int i = 0; i < 3; i++) {\n  move();\n}",
        question: "Which part increases i each loop?",
        choices: ["i++", "i < 3", "int i = 0"],
        answer: 0
      },
      data: {
        code: "int score = 0;\nscore += 1;",
        question: "What does score += 1 do?",
        choices: ["Adds 1", "Sets score to 0", "Makes text"],
        answer: 0
      },
      conditions: {
        code: "if (gemAhead) {\n  collect();\n}",
        question: "Which keyword starts a choice?",
        choices: ["if", "for", "int"],
        answer: 0
      },
      functions: {
        code: "void path() {\n  move();\n  turnRight();\n}",
        question: "What is path()?",
        choices: ["A function", "A variable", "A loop counter"],
        answer: 0
      }
    }
  },
  csharp: {
    label: "C#",
    description: "Learn app and Unity-style programming.",
    snippets: {
      sequence: {
        code: "Console.WriteLine(\"Start\");\nConsole.WriteLine(\"Move\");",
        question: "Which C# command prints to the console?",
        choices: ["Console.WriteLine", "cout", "echo"],
        answer: 0
      },
      state: {
        code: "string direction = \"east\";\ndirection = \"north\";",
        question: "Which type stores text?",
        choices: ["bool", "string", "int"],
        answer: 1
      },
      loops: {
        code: "for (int i = 0; i < 3; i++) {\n  Move();\n}",
        question: "How many times does Move() run?",
        choices: ["1", "3", "5"],
        answer: 1
      },
      data: {
        code: "int score = 0;\nscore++;",
        question: "What does score++ do?",
        choices: ["Adds 1", "Subtracts 1", "Makes score text"],
        answer: 0
      },
      conditions: {
        code: "if (gemAhead) {\n  Collect();\n}",
        question: "When does Collect() run?",
        choices: ["When gemAhead is true", "Every frame", "Only after a loop"],
        answer: 0
      },
      functions: {
        code: "void Path() {\n  Move();\n  TurnRight();\n}",
        question: "What do the braces contain?",
        choices: ["The function body", "The file name", "The variable type"],
        answer: 0
      }
    }
  }
};

const LEVELS = [
  {
    title: "Level 1: Sequence",
    key: "sequence",
    concept: "Code runs from top to bottom.",
    lesson: "Add commands in the correct order. The robot must reach the portal. This teaches sequencing, the first habit of programming.",
    start: { x: 1, y: 4, dir: 1 },
    goal: { x: 4, y: 4 },
    gems: [],
    walls: [],
    commands: ["move", "move", "move"],
    max: 6,
    stars: 1
  },
  {
    title: "Level 2: Turns",
    key: "state",
    concept: "Programs change direction with state.",
    lesson: "A robot has state: position and direction. Use turns when the path bends.",
    start: { x: 1, y: 4, dir: 1 },
    goal: { x: 4, y: 1 },
    gems: [],
    walls: [{ x: 3, y: 4 }, { x: 3, y: 3 }, { x: 3, y: 2 }],
    commands: ["move", "left", "right"],
    max: 9,
    stars: 1
  },
  {
    title: "Level 3: Loops",
    key: "loops",
    concept: "Loops repeat work without extra typing.",
    lesson: "Use repeat blocks before a command. For example, repeat 3 then move means move three times.",
    start: { x: 0, y: 5, dir: 1 },
    goal: { x: 5, y: 2 },
    gems: [],
    walls: [{ x: 2, y: 5 }, { x: 2, y: 4 }, { x: 2, y: 3 }],
    commands: ["move", "left", "right", "loop2", "loop3"],
    max: 8,
    stars: 2
  },
  {
    title: "Level 4: Data",
    key: "data",
    concept: "Variables store things you collect or count.",
    lesson: "Collect all data gems before entering the portal. Think of the gem count like a variable named score.",
    start: { x: 0, y: 3, dir: 1 },
    goal: { x: 5, y: 3 },
    gems: [{ x: 2, y: 3 }, { x: 4, y: 3 }],
    walls: [],
    commands: ["move", "collect", "loop2"],
    max: 8,
    stars: 2
  },
  {
    title: "Level 5: Conditions",
    key: "conditions",
    concept: "If statements let code make choices.",
    lesson: "The if block checks the next tile. Put collect after it to collect only when a gem is ahead.",
    start: { x: 0, y: 2, dir: 1 },
    goal: { x: 5, y: 2 },
    gems: [{ x: 1, y: 2 }, { x: 4, y: 2 }],
    walls: [],
    commands: ["move", "collect", "ifGem", "loop2", "loop3"],
    max: 12,
    stars: 3
  },
  {
    title: "Level 6: Functions",
    key: "functions",
    concept: "Functions package steps into a reusable tool.",
    lesson: "use path() runs a prepared mini-program: move, move, right. Functions keep large apps organized.",
    start: { x: 0, y: 5, dir: 1 },
    goal: { x: 4, y: 1 },
    gems: [{ x: 2, y: 5 }, { x: 4, y: 3 }],
    walls: [{ x: 3, y: 5 }, { x: 3, y: 4 }, { x: 1, y: 2 }],
    commands: ["move", "left", "right", "collect", "loop2", "functionPath"],
    max: 12,
    stars: 3
  }
];

const STORAGE_KEY = "codequest-academy-progress";
let progress = loadProgress();
let activeLanguage = progress.activeLanguage || "html";
let levelIndex = getTrackProgress().levelIndex || 0;
let program = [];
let robot;
let gems;
let running = false;
let expandedProgram = [];
let pointer = 0;
let challengeSolved = false;
let soundEnabled = progress.soundEnabled !== false;
let audioContext;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return defaultProgress();
    if (!saved.tracks) {
      return {
        activeLanguage: "html",
        tracks: {
          html: {
            stars: saved.stars || 0,
            unlocked: saved.unlocked || 0,
            levelIndex: saved.levelIndex || 0,
            completed: saved.completed || {}
          }
        }
      };
    }
    return saved;
  } catch {
    return defaultProgress();
  }
}

function defaultProgress() {
  return { activeLanguage: "html", tracks: {} };
}

function getTrackProgress() {
  if (!progress.tracks) progress.tracks = {};
  if (!progress.tracks[activeLanguage]) {
    progress.tracks[activeLanguage] = { stars: 0, unlocked: 0, levelIndex: 0, completed: {} };
  }
  return progress.tracks[activeLanguage];
}

function saveProgress() {
  progress.activeLanguage = activeLanguage;
  progress.soundEnabled = soundEnabled;
  getTrackProgress().levelIndex = levelIndex;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function resetLevelState() {
  const level = LEVELS[levelIndex];
  robot = { ...level.start };
  gems = level.gems.map((gem) => ({ ...gem, collected: false }));
  expandedProgram = [];
  pointer = 0;
  running = false;
  updateButtons();
  draw();
}

function setMessage(text, tone = "neutral") {
  message.textContent = text;
  message.dataset.tone = tone;
}

function playTone(type) {
  if (!soundEnabled) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  audioContext = audioContext || new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  oscillator.type = "sine";
  oscillator.frequency.value = type === "success" ? 740 : type === "warn" ? 180 : 420;
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.18);
}

function renderLevel() {
  const level = LEVELS[levelIndex];
  const track = getTrackProgress();
  levelTitle.textContent = level.title;
  levelConcept.textContent = `${LANGUAGES[activeLanguage].label}: ${level.concept}`;
  lessonText.textContent = `${level.lesson} In ${LANGUAGES[activeLanguage].label}, the card above shows the matching syntax.`;
  levelCount.textContent = `${levelIndex + 1}/${LEVELS.length}`;
  starsEl.textContent = track.stars || 0;
  prevButton.disabled = levelIndex === 0 || running;
  nextButton.disabled = levelIndex >= Math.min(track.unlocked + 1, LEVELS.length - 1) || running;
  challengeSolved = false;

  blockBank.innerHTML = "";
  level.commands.forEach((command) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = COMMANDS[command].label;
    button.title = COMMANDS[command].help;
    button.addEventListener("click", () => addCommand(command));
    blockBank.append(button);
  });

  renderLanguageTabs();
  renderMenuLanguages();
  renderChallenge();
  renderProgram();
  resetLevelState();
  setMessage("Answer the language challenge, build your program, then press Run.");
}

function renderLanguageTabs() {
  languageTrack.innerHTML = "";
  Object.entries(LANGUAGES).forEach(([id, language]) => {
    const track = progress.tracks?.[id] || { stars: 0, unlocked: 0 };
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${language.label} ${track.stars || 0} stars`;
    button.title = language.description;
    button.setAttribute("aria-pressed", String(id === activeLanguage));
    button.addEventListener("click", () => switchLanguage(id));
    languageTrack.append(button);
  });
}

function renderMenuLanguages() {
  menuLanguageGrid.innerHTML = "";
  Object.entries(LANGUAGES).forEach(([id, language]) => {
    const track = progress.tracks?.[id] || { stars: 0, unlocked: 0 };
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-pressed", String(id === activeLanguage));
    button.innerHTML = `<strong>${language.label}</strong><small>${track.stars || 0} stars | Level ${Math.min((track.unlocked || 0) + 1, LEVELS.length)}/${LEVELS.length}</small>`;
    button.addEventListener("click", () => {
      switchLanguage(id);
      renderMenuLanguages();
    });
    menuLanguageGrid.append(button);
  });
}

function renderProgressDashboard() {
  progressGrid.innerHTML = "";
  Object.entries(LANGUAGES).forEach(([id, language]) => {
    const track = progress.tracks?.[id] || { stars: 0, unlocked: 0, completed: {} };
    const completeCount = Object.keys(track.completed || {}).length;
    const card = document.createElement("div");
    card.className = "progress-card";
    card.innerHTML = `<strong>${language.label}</strong><small>${completeCount}/${LEVELS.length} levels complete</small><small>${track.stars || 0} stars earned</small>`;
    progressGrid.append(card);
  });

  const totalStars = getTotalStars();
  const languageIds = Object.keys(LANGUAGES);
  const allTracksComplete = languageIds.every((id) => Object.keys(progress.tracks?.[id]?.completed || {}).length === LEVELS.length);
  const badges = [
    { name: "First Program", unlocked: totalStars >= 1, text: "Complete any level." },
    { name: "Loop Builder", unlocked: totalStars >= 4, text: "Earn 4 stars." },
    { name: "Polyglot Starter", unlocked: completedTrackCount() >= 2, text: "Finish levels in two languages." },
    { name: "CodeQuest Graduate", unlocked: allTracksComplete, text: "Complete every language track." }
  ];

  badgeList.innerHTML = "";
  badges.forEach((badge) => {
    const node = document.createElement("div");
    node.className = `badge${badge.unlocked ? "" : " locked"}`;
    node.innerHTML = `<strong>${badge.unlocked ? "Unlocked" : "Locked"}: ${badge.name}</strong><small>${badge.text}</small>`;
    badgeList.append(node);
  });
}

function getTotalStars() {
  return Object.values(progress.tracks || {}).reduce((sum, track) => sum + (track.stars || 0), 0);
}

function completedTrackCount() {
  return Object.values(progress.tracks || {}).filter((track) => Object.keys(track.completed || {}).length > 0).length;
}

function switchLanguage(id) {
  if (running || id === activeLanguage) return;
  activeLanguage = id;
  levelIndex = getTrackProgress().levelIndex || 0;
  program = [];
  expandedProgram = [];
  pointer = 0;
  saveProgress();
  renderLevel();
}

function renderChallenge() {
  const level = LEVELS[levelIndex];
  const challenge = LANGUAGES[activeLanguage].snippets[level.key];
  challengeTitle.textContent = `${LANGUAGES[activeLanguage].label} Challenge`;
  challengeBadge.textContent = LANGUAGES[activeLanguage].label;
  codeSnippet.textContent = challenge.code;
  challengeQuestion.textContent = challenge.question;
  choiceList.innerHTML = "";
  challenge.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => answerChallenge(button, index === challenge.answer));
    choiceList.append(button);
  });
}

function answerChallenge(button, correct) {
  choiceList.querySelectorAll("button").forEach((choice) => {
    choice.classList.remove("correct", "wrong");
  });

  if (correct) {
    button.classList.add("correct");
    challengeSolved = true;
    setMessage("Correct. Now run the robot program to finish the level.", "success");
    playTone("success");
  } else {
    button.classList.add("wrong");
    challengeSolved = false;
    setMessage("Not that one. Read the code card and try another answer.", "warn");
    playTone("warn");
  }
  updateButtons();
}

function addCommand(command) {
  const level = LEVELS[levelIndex];
  if (program.length >= level.max) {
    setMessage(`This level allows ${level.max} blocks. Try using loops or functions.`, "warn");
    return;
  }
  program.push(command);
  renderProgram();
}

function renderProgram() {
  programList.innerHTML = "";
  program.forEach((command, index) => {
    const item = template.content.firstElementChild.cloneNode(true);
    item.querySelector("span").textContent = COMMANDS[command].label;
    item.querySelector("button").addEventListener("click", () => {
      program.splice(index, 1);
      renderProgram();
    });
    programList.append(item);
  });
  updateButtons();
}

function expandProgram(source) {
  const output = [];
  for (let i = 0; i < source.length; i += 1) {
    const command = source[i];
    if (command === "loop2" || command === "loop3" || command === "ifGem") {
      const next = source[i + 1];
      if (!next) {
        output.push(command);
        continue;
      }
      if (command === "loop2") output.push(next, next);
      if (command === "loop3") output.push(next, next, next);
      if (command === "ifGem") output.push({ type: "ifGem", command: next });
      i += 1;
    } else if (command === "functionPath") {
      output.push("move", "move", "right");
    } else {
      output.push(command);
    }
  }
  return output;
}

function step() {
  if (!challengeSolved) {
    setMessage("Solve the language challenge before stepping through the program.", "warn");
    playTone("warn");
    return;
  }

  if (!expandedProgram.length) {
    expandedProgram = expandProgram(program);
    pointer = 0;
  }

  if (pointer >= expandedProgram.length) {
    finishRun();
    return;
  }

  const command = expandedProgram[pointer];
  pointer += 1;
  execute(command);
  draw();
  checkOutcome(false);
}

function execute(command) {
  if (typeof command === "object" && command.type === "ifGem") {
    const next = ahead();
    if (gems.some((gem) => !gem.collected && gem.x === next.x && gem.y === next.y)) {
      execute(command.command);
    }
    return;
  }

  if (command === "left") robot.dir = (robot.dir + 3) % 4;
  if (command === "right") robot.dir = (robot.dir + 1) % 4;
  if (command === "move") moveForward();
  if (command === "collect") collectGem();
}

function ahead() {
  const dir = DIRS[robot.dir];
  return { x: robot.x + dir.x, y: robot.y + dir.y };
}

function moveForward() {
  const next = ahead();
  if (next.x < 0 || next.y < 0 || next.x > 5 || next.y > 5 || isWall(next.x, next.y)) {
    setMessage("The robot hit a wall. Reset and change the program.", "warn");
    playTone("warn");
    running = false;
    updateButtons();
    return;
  }
  robot.x = next.x;
  robot.y = next.y;
}

function collectGem() {
  const gem = gems.find((item) => !item.collected && item.x === robot.x && item.y === robot.y);
  if (gem) {
    gem.collected = true;
    setMessage("Data gem collected. That is your score variable going up.");
  } else {
    setMessage("collect() only works when the robot is standing on a gem.", "warn");
  }
}

function isWall(x, y) {
  return LEVELS[levelIndex].walls.some((wall) => wall.x === x && wall.y === y);
}

function checkOutcome(finalCheck) {
  const level = LEVELS[levelIndex];
  const track = getTrackProgress();
  const hasAllGems = gems.every((gem) => gem.collected);
  const atGoal = robot.x === level.goal.x && robot.y === level.goal.y;
  if (atGoal && hasAllGems) {
    const newStars = level.stars;
    if (track.unlocked < levelIndex + 1) track.unlocked = levelIndex + 1;
    if (!track.completed) track.completed = {};
    if (!track.completed[levelIndex]) {
      track.stars = (track.stars || 0) + newStars;
      track.completed[levelIndex] = true;
    }
    saveProgress();
    renderLevel();
    setMessage(`${LANGUAGES[activeLanguage].label} level complete. You unlocked the next coding idea.`, "success");
    playTone("success");
    return true;
  }

  if (finalCheck) {
    setMessage("Program ended before the mission was complete. Debug it and run again.", "warn");
  }
  return false;
}

function finishRun() {
  running = false;
  updateButtons();
  checkOutcome(true);
}

function runProgram() {
  if (!program.length || running) return;
  if (!challengeSolved) {
    setMessage("Solve the language challenge before running the program.", "warn");
    playTone("warn");
    return;
  }
  resetLevelState();
  running = true;
  expandedProgram = expandProgram(program);
  pointer = 0;
  updateButtons();
  setMessage("Running program...");
  const timer = setInterval(() => {
    if (!running || pointer >= expandedProgram.length) {
      clearInterval(timer);
      if (running) finishRun();
      return;
    }
    step();
  }, 430);
}

function updateButtons() {
  const track = getTrackProgress();
  runButton.disabled = running || !program.length || !challengeSolved;
  stepButton.disabled = running || !program.length || !challengeSolved;
  clearButton.disabled = running || !program.length;
  resetButton.disabled = running;
  prevButton.disabled = running || levelIndex === 0;
  nextButton.disabled = running || levelIndex >= Math.min(track.unlocked + 1, LEVELS.length - 1);
}

function openMenu() {
  renderMenuLanguages();
  menuOverlay.classList.remove("hidden");
}

function closeMenu() {
  menuOverlay.classList.add("hidden");
}

function openProgress() {
  renderProgressDashboard();
  progressOverlay.classList.remove("hidden");
}

function closeProgress() {
  progressOverlay.classList.add("hidden");
}

function updateSoundButton() {
  soundToggle.textContent = soundEnabled ? "Sound On" : "Sound Off";
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
}

function draw() {
  const level = LEVELS[levelIndex];
  const size = canvas.width;
  const tile = size / 6;
  ctx.clearRect(0, 0, size, size);

  ctx.fillStyle = "#d7c4a2";
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < 6; y += 1) {
    for (let x = 0; x < 6; x += 1) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#eadfca" : "#dfd0b6";
      roundRect(x * tile + 5, y * tile + 5, tile - 10, tile - 10, 10);
      ctx.fill();
    }
  }

  level.walls.forEach((wall) => {
    ctx.fillStyle = "#64574b";
    roundRect(wall.x * tile + 12, wall.y * tile + 12, tile - 24, tile - 24, 8);
    ctx.fill();
    ctx.fillStyle = "#7b6b5c";
    ctx.fillRect(wall.x * tile + 22, wall.y * tile + 26, tile - 44, 8);
  });

  ctx.fillStyle = "#3a6ea5";
  ctx.beginPath();
  ctx.arc(level.goal.x * tile + tile / 2, level.goal.y * tile + tile / 2, tile * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#f6b73c";
  ctx.lineWidth = 5;
  ctx.stroke();

  gems.forEach((gem) => {
    if (gem.collected) return;
    ctx.save();
    ctx.translate(gem.x * tile + tile / 2, gem.y * tile + tile / 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "#d95f43";
    roundRect(-tile * 0.16, -tile * 0.16, tile * 0.32, tile * 0.32, 4);
    ctx.fill();
    ctx.restore();
  });

  drawRobot(robot.x * tile + tile / 2, robot.y * tile + tile / 2, tile * 0.62, robot.dir);
}

function roundRect(x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function drawRobot(cx, cy, size, dir) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((Math.PI / 2) * dir);
  ctx.fillStyle = "#f7f4ec";
  ctx.strokeStyle = "#202633";
  ctx.lineWidth = 4;
  roundRect(-size / 2, -size / 2, size, size, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#202633";
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.6);
  ctx.lineTo(size * 0.22, -size * 0.18);
  ctx.lineTo(-size * 0.22, -size * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#3a6ea5";
  ctx.beginPath();
  ctx.arc(-size * 0.16, size * 0.05, size * 0.08, 0, Math.PI * 2);
  ctx.arc(size * 0.16, size * 0.05, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

runButton.addEventListener("click", runProgram);
stepButton.addEventListener("click", () => {
  if (!program.length) return;
  step();
});
resetButton.addEventListener("click", () => {
  resetLevelState();
  setMessage("Level reset. Try another program.");
});
clearButton.addEventListener("click", () => {
  program = [];
  expandedProgram = [];
  pointer = 0;
  renderProgram();
  resetLevelState();
  setMessage("Program cleared.");
});
prevButton.addEventListener("click", () => {
  levelIndex = Math.max(0, levelIndex - 1);
  program = [];
  saveProgress();
  renderLevel();
});
nextButton.addEventListener("click", () => {
  const track = getTrackProgress();
  levelIndex = Math.min(Math.min(track.unlocked + 1, LEVELS.length - 1), levelIndex + 1);
  program = [];
  saveProgress();
  renderLevel();
});
openMenuButton.addEventListener("click", openMenu);
openProgressButton.addEventListener("click", openProgress);
startLearningButton.addEventListener("click", closeMenu);
menuProgressButton.addEventListener("click", () => {
  closeMenu();
  openProgress();
});
closeProgressButton.addEventListener("click", closeProgress);
soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  saveProgress();
  updateSoundButton();
});
resetProgressButton.addEventListener("click", () => {
  progress = defaultProgress();
  activeLanguage = "html";
  levelIndex = 0;
  program = [];
  expandedProgram = [];
  pointer = 0;
  challengeSolved = false;
  soundEnabled = true;
  saveProgress();
  updateSoundButton();
  renderLevel();
  renderProgressDashboard();
  setMessage("Progress reset. Start fresh from HTML level 1.");
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("service-worker.js");
}

updateSoundButton();
renderLevel();
