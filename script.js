const moduleData = {
  listening: {
    type: "Listening",
    title: "Train for detail, sequence, and spelling.",
    summary:
      "Practice with section-by-section audio habits: preview questions, predict answer types, and check plural endings before moving on.",
    drills: [
      "Underline keywords before the recording starts.",
      "Write numbers, names, and dates exactly as heard.",
      "Review the transcript and mark missed signal words."
    ]
  },
  reading: {
    type: "Reading",
    title: "Improve speed without losing accuracy.",
    summary:
      "Use skimming for structure, scanning for facts, and slow reading only around the sentence that proves the answer.",
    drills: [
      "Spend three minutes mapping each paragraph.",
      "Circle names, years, and comparison words.",
      "Check whether the answer needs one word, two words, or a number."
    ]
  },
  writing: {
    type: "Writing",
    title: "Make arguments clear and easy to score.",
    summary:
      "Focus on direct answers, paragraph control, useful examples, and sentence variety without forcing complex grammar.",
    drills: [
      "Write a one-sentence position before the essay.",
      "Plan two body paragraphs with one clear example each.",
      "Replace repeated nouns with accurate paraphrases."
    ]
  },
  speaking: {
    type: "Speaking",
    title: "Build natural answers with better structure.",
    summary:
      "Practice expanding answers with reasons, examples, contrast, and a short closing thought while keeping pronunciation steady.",
    drills: [
      "Answer Part 1 questions in two or three sentences.",
      "Record a two-minute Part 2 response and note pauses.",
      "Use Part 3 to compare past, present, and future views."
    ]
  }
};

const writingPrompts = [
  "Some people believe that students should learn practical skills at school, while others think academic subjects are more important. Discuss both views and give your opinion.",
  "Many cities are becoming more crowded every year. What problems does this cause, and what solutions can governments introduce?",
  "Online learning is becoming more common in universities. Do the advantages of this development outweigh the disadvantages?",
  "Some people think that public money should be spent on healthcare rather than the arts. To what extent do you agree or disagree?"
];

const speakingPrompts = [
  "Describe a book or article that changed how you think. You should say what it was about, when you read it, why you remember it, and how it influenced you.",
  "Describe a place in your city that you like visiting. You should say where it is, what people do there, when you go there, and why you like it.",
  "Describe a skill you would like to improve. You should say what the skill is, how you started learning it, what is difficult about it, and why it matters to you.",
  "Describe a time when you helped someone. You should say who you helped, what you did, how the person responded, and how you felt afterwards."
];

const referenceBasePath = "references/";
const references = [
  {
    title: "IELTS Writing Task 1 + 2",
    category: "writing",
    detail: "123 pages",
    size: "3.0 MB",
    file: "397018922-ielts-writing-task-1.pdf",
    summary: "Use this for Task 1 structure, Task 2 planning, and band-focused essay habits."
  },
  {
    title: "Vocabulary for IELTS",
    category: "vocabulary",
    detail: "132 pages",
    size: "57 MB",
    file: "413845995-Vocabulary-for-IELTS.pdf",
    summary: "A larger vocabulary book for topic language, practice exercises, and word-building."
  },
  {
    title: "IELTS Reading Strategy",
    category: "reading",
    detail: "PDF",
    size: "1.8 MB",
    file: "417178173-IELTS-reading-strategy.pdf",
    summary: "Use this when practicing skimming, scanning, matching headings, and answer location."
  },
  {
    title: "IELTS All-in-One",
    category: "overview",
    detail: "62 pages",
    size: "23 MB",
    file: "421568193-IELTS-All-in-One-pdf.pdf",
    summary: "A broad guide for reviewing the full exam before choosing a specific skill focus."
  },
  {
    title: "IELTS Speaking Ultimate Guide",
    category: "speaking",
    detail: "434 pages",
    size: "1.2 MB",
    file: "469569584-darshan-singh-ielts-speaking-ultimate-guide-for-ielts-succes.pdf",
    summary: "A deep speaking reference for answer structure, fluency, and topic development."
  },
  {
    title: "IELTS Speaking Full Course",
    category: "speaking",
    detail: "PDF",
    size: "8.5 MB",
    file: "563492863-IELTS-Speaking-Preparation-Full-Course.pdf",
    summary: "A course-style speaking file for Part 1, Part 2 cue cards, and Part 3 practice."
  },
  {
    title: "Thematic IELTS Reading",
    category: "reading",
    detail: "33 pages",
    size: "3.0 MB",
    file: "647526380-Thematic-IELTS-Reading-UPDATED-EDITION.pdf",
    summary: "Topic-based reading material for practicing comprehension with common IELTS themes."
  },
  {
    title: "IELTS Cheat Sheet",
    category: "overview",
    detail: "10 pages",
    size: "181 KB",
    file: "791790722-IELTS-Cheat-Sheet.pdf",
    summary: "A quick review file for rules, reminders, and last-minute exam-day checks."
  },
  {
    title: "IELTS Vocabulary 2024-2025",
    category: "vocabulary",
    detail: "19 pages",
    size: "427 KB",
    file: "812965023-IELTS-Vocabulary-2024-2025.pdf",
    summary: "A compact vocabulary reference for current topic words and quick revision."
  },
  {
    title: "Makkar Speaking Jan-April 2026",
    category: "speaking",
    detail: "PDF",
    size: "4.3 MB",
    file: "Makkar Speaking Jan-April 2026 Final Version.pdf",
    summary: "A current speaking topic pack for cue-card practice and answer preparation."
  }
];

const moduleReferenceMap = {
  listening: ["overview"],
  reading: ["reading", "overview"],
  writing: ["writing", "overview"],
  speaking: ["speaking"],
  vocabulary: ["vocabulary"]
};

const bandGoal = document.querySelector("#bandGoal");
const bandValue = document.querySelector("#bandValue");
const tabs = document.querySelectorAll(".tab");
const moduleType = document.querySelector("#moduleType");
const moduleTitle = document.querySelector("#moduleTitle");
const moduleSummary = document.querySelector("#moduleSummary");
const moduleDrills = document.querySelector("#moduleDrills");
const moduleResources = document.querySelector("#moduleResources");
const checkboxes = document.querySelectorAll(".task-item input");
const completionValue = document.querySelector("#completionValue");
const completionBar = document.querySelector("#completionBar");
const completionMessage = document.querySelector("#completionMessage");
const writingPrompt = document.querySelector("#writingPrompt");
const speakingPrompt = document.querySelector("#speakingPrompt");
const timerTitle = document.querySelector("#timerTitle");
const timerStatus = document.querySelector("#timerStatus");
const timerProgress = document.querySelector("#timerProgress");
const themeToggle = document.querySelector("#themeToggle");
const referenceGrid = document.querySelector("#referenceGrid");
const referenceFilterButtons = document.querySelectorAll(".filter-button");

const totalSeconds = 25 * 60;
let remainingSeconds = totalSeconds;
let timerId = null;

function setModule(moduleKey) {
  const selected = moduleData[moduleKey];
  moduleType.textContent = selected.type;
  moduleTitle.textContent = selected.title;
  moduleSummary.textContent = selected.summary;
  moduleDrills.innerHTML = "";

  selected.drills.forEach((drill) => {
    const item = document.createElement("li");
    item.textContent = drill;
    moduleDrills.append(item);
  });

  tabs.forEach((tab) => {
    const isActive = tab.dataset.module === moduleKey;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  renderModuleResources(moduleKey);
}

function getReferenceUrl(fileName) {
  return `${referenceBasePath}${encodeURIComponent(fileName)}`;
}

function disableReferenceLink(link) {
  link.removeAttribute("href");
  link.removeAttribute("target");
  link.classList.add("is-disabled");
  link.textContent = "PDF not published";
}

function checkReferenceAvailability(link, fileName) {
  if (window.location.protocol === "file:") {
    disableReferenceLink(link);
    return;
  }

  fetch(getReferenceUrl(fileName), { method: "HEAD" })
    .then((response) => {
      if (!response.ok) disableReferenceLink(link);
    })
    .catch(() => disableReferenceLink(link));
}

function renderModuleResources(moduleKey) {
  const categories = moduleReferenceMap[moduleKey] || ["overview"];
  const recommended = references
    .filter((reference) => categories.includes(reference.category))
    .slice(0, 3);

  moduleResources.innerHTML = "";
  recommended.forEach((reference) => {
    const link = document.createElement("a");
    link.className = "resource-chip";
    link.href = getReferenceUrl(reference.file);
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = reference.title;
    moduleResources.append(link);
  });
}

function renderReferences(filter = "all") {
  const selectedReferences =
    filter === "all" ? references : references.filter((reference) => reference.category === filter);

  referenceGrid.innerHTML = "";
  selectedReferences.forEach((reference) => {
    const card = document.createElement("article");
    card.className = "reference-card";

    const category = document.createElement("span");
    category.className = "reference-tag";
    category.textContent = reference.category;

    const title = document.createElement("h3");
    title.textContent = reference.title;

    const summary = document.createElement("p");
    summary.textContent = reference.summary;

    const meta = document.createElement("div");
    meta.className = "reference-meta";
    meta.textContent = `${reference.detail} · ${reference.size}`;

    const openLink = document.createElement("a");
    openLink.className = "reference-link";
    openLink.href = getReferenceUrl(reference.file);
    openLink.target = "_blank";
    openLink.rel = "noopener";
    openLink.textContent = "Open PDF";

    card.append(category, title, summary, meta, openLink);
    referenceGrid.append(card);
    checkReferenceAvailability(openLink, reference.file);
  });
}

function getRandomItem(items, currentText) {
  if (items.length === 1) return items[0];
  let next = currentText;
  while (next === currentText) {
    next = items[Math.floor(Math.random() * items.length)];
  }
  return next;
}

function setPrompt(type) {
  if (type === "writing") {
    writingPrompt.textContent = getRandomItem(writingPrompts, writingPrompt.textContent);
  } else {
    speakingPrompt.textContent = getRandomItem(speakingPrompts, speakingPrompt.textContent);
  }
}

function updateCompletion() {
  const complete = [...checkboxes].filter((checkbox) => checkbox.checked).length;
  const percentage = Math.round((complete / checkboxes.length) * 100);
  completionValue.textContent = `${percentage}%`;
  completionBar.style.width = `${percentage}%`;

  if (percentage === 100) {
    completionMessage.textContent = "Today's plan is complete. Nice work.";
  } else if (percentage >= 50) {
    completionMessage.textContent = "Good momentum. Finish one more skill block.";
  } else {
    completionMessage.textContent = "Start with the task that feels easiest.";
  }

  const taskState = {};
  checkboxes.forEach((checkbox) => {
    taskState[checkbox.dataset.task] = checkbox.checked;
  });
  localStorage.setItem("ieltsTasks", JSON.stringify(taskState));
}

function restoreTasks() {
  const saved = JSON.parse(localStorage.getItem("ieltsTasks") || "{}");
  checkboxes.forEach((checkbox) => {
    checkbox.checked = Boolean(saved[checkbox.dataset.task]);
  });
  updateCompletion();
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
}

function updateTimer() {
  timerTitle.textContent = formatTime(remainingSeconds);
  const progress = 326.73 * (1 - remainingSeconds / totalSeconds);
  timerProgress.style.strokeDashoffset = progress;
}

function stopTimer(status = "Paused") {
  clearInterval(timerId);
  timerId = null;
  timerStatus.textContent = status;
}

function startTimer() {
  if (timerId) return;
  timerStatus.textContent = "Running";
  timerId = setInterval(() => {
    remainingSeconds -= 1;
    updateTimer();

    if (remainingSeconds <= 0) {
      remainingSeconds = 0;
      updateTimer();
      stopTimer("Done");
    }
  }, 1000);
}

function resetTimer() {
  stopTimer("Ready");
  remainingSeconds = totalSeconds;
  updateTimer();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setModule(tab.dataset.module));
});

bandGoal.addEventListener("input", () => {
  bandValue.textContent = Number(bandGoal.value).toFixed(1);
  localStorage.setItem("ieltsBandGoal", bandGoal.value);
});

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", updateCompletion);
});

referenceFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    referenceFilterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    renderReferences(button.dataset.filter);
  });
});

document.querySelector("#newWritingPrompt").addEventListener("click", () => setPrompt("writing"));
document.querySelector("#newSpeakingPrompt").addEventListener("click", () => setPrompt("speaking"));
document.querySelector("#startTimer").addEventListener("click", startTimer);
document.querySelector("#pauseTimer").addEventListener("click", () => stopTimer());
document.querySelector("#resetTimer").addEventListener("click", resetTimer);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("ieltsTheme", document.body.classList.contains("dark") ? "dark" : "light");
});

const savedBand = localStorage.getItem("ieltsBandGoal");
if (savedBand) {
  bandGoal.value = savedBand;
  bandValue.textContent = Number(savedBand).toFixed(1);
}

if (localStorage.getItem("ieltsTheme") === "dark") {
  document.body.classList.add("dark");
}

setModule("listening");
setPrompt("writing");
setPrompt("speaking");
renderReferences();
restoreTasks();
updateTimer();
