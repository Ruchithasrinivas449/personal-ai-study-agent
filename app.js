const STORAGE_KEY = "personal-ai-study-agent-v1";
const API_BASE = window.STUDY_AGENT_API || (
  window.location.hostname === "localhost"
    ? "http://localhost:8080"
    : "http://127.0.0.1:8080"
);

const roadmap = [
  {
    id: "math",
    title: "Mathematics Foundations",
    description: "Build the mathematical intuition needed to understand machine learning models.",
    skills: ["Linear algebra", "Calculus", "Probability", "Statistics"],
    resources: [
      ["Khan Academy — Linear Algebra", "https://www.khanacademy.org/math/linear-algebra"],
      ["MIT 18.06 — Linear Algebra", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"]
    ],
    questions: [
      { level: "Low", text: "What does a matrix represent?", options: ["A table of numbers", "A file format", "A neural network", "A database"], answer: 0 },
      { level: "Low", text: "What is the derivative of a function?", options: ["Its average", "Its rate of change", "Its maximum", "Its integral"], answer: 1 },
      { level: "High", text: "Why is an eigenvector useful?", options: ["It is always zero", "It is unchanged in direction by a transformation", "It has no dimensions", "It removes noise"], answer: 1 },
      { level: "High", text: "What does a probability distribution describe?", options: ["Possible outcomes and their likelihoods", "Only average values", "A model's architecture", "A dataset's size"], answer: 0 }
    ],
    intermediateQuestions: [
      { level: "Intermediate", text: "Why is matrix multiplication not commutative?", options: ["The order changes the dimensions and transformation", "It always uses decimals", "Matrices are not numbers", "It only works for vectors"], answer: 0 },
      { level: "Intermediate", text: "What does variance measure?", options: ["How far values spread from the mean", "The largest value", "The number of rows", "The derivative"], answer: 0 }
    ]
  },
  {
    id: "python",
    title: "Python & Scientific Computing",
    description: "Learn the core programming and data tools used in AI research.",
    skills: ["Python", "NumPy", "Pandas", "Jupyter"],
    resources: [
      ["Python Official Tutorial", "https://docs.python.org/3/tutorial/"],
      ["NumPy Quickstart", "https://numpy.org/doc/stable/user/quickstart.html"]
    ],
    questions: [
      { level: "Low", text: "Which library is best for numerical arrays?", options: ["NumPy", "Matplotlib", "Flask", "SQLite"], answer: 0 },
      { level: "Low", text: "What does a Python list store?", options: ["An ordered collection", "Only numbers", "A fixed-size matrix", "A database"], answer: 0 },
      { level: "High", text: "What is vectorization?", options: ["Using loops for every element", "Applying operations to arrays without explicit loops", "Converting text to vectors only", "Deleting dimensions"], answer: 1 },
      { level: "High", text: "Why is broadcasting useful?", options: ["It sends network messages", "It makes arrays of compatible shapes operate together", "It compresses files", "It randomizes rows"], answer: 1 }
    ],
    intermediateQuestions: [
      { level: "Intermediate", text: "When should you use a NumPy array instead of a Python list?", options: ["For fast numeric vector operations", "For storing passwords", "For HTML pages", "For network requests"], answer: 0 },
      { level: "Intermediate", text: "What does a Pandas DataFrame represent?", options: ["A labeled two-dimensional table", "A neural network", "A single image", "A JSON file only"], answer: 0 }
    ]
  },
  {
    id: "ml",
    title: "Machine Learning",
    description: "Understand model training, evaluation, and the trade-offs behind common algorithms.",
    skills: ["Supervised learning", "Model evaluation", "Feature engineering", "Scikit-learn"],
    resources: [
      ["Scikit-learn User Guide", "https://scikit-learn.org/stable/user_guide.html"],
      ["Google ML Crash Course", "https://developers.google.com/machine-learning/crash-course"]
    ],
    questions: [
      { level: "Low", text: "What is supervised learning?", options: ["Learning from labeled examples", "Learning without data", "Only clustering", "A database query"], answer: 0 },
      { level: "Low", text: "What does a validation set measure?", options: ["Model performance on unseen data", "Training speed", "File size", "The number of features"], answer: 0 },
      { level: "High", text: "What is overfitting?", options: ["The model learns training noise and generalizes poorly", "The model is too simple", "The dataset is too large", "Training has stopped"], answer: 0 },
      { level: "High", text: "Why can accuracy be misleading?", options: ["It ignores class imbalance", "It requires no labels", "It always equals 100%", "It only works for regression"], answer: 0 }
    ],
    intermediateQuestions: [
      { level: "Intermediate", text: "What is the purpose of cross-validation?", options: ["Estimate performance across multiple splits", "Train without data", "Remove all validation", "Increase labels"], answer: 0 },
      { level: "Intermediate", text: "Which approach helps reduce overfitting?", options: ["Regularization", "Removing the test set", "Increasing noise", "Ignoring validation"], answer: 0 }
    ]
  },
  {
    id: "dl",
    title: "Deep Learning",
    description: "Master neural networks, optimization, and modern training practices.",
    skills: ["Neural networks", "Backpropagation", "CNNs", "Transformers", "PyTorch"],
    resources: [
      ["PyTorch Tutorials", "https://pytorch.org/tutorials/"],
      ["Deep Learning Book", "https://www.deeplearningbook.org/"]
    ],
    questions: [
      { level: "Low", text: "What does an activation function add?", options: ["Non-linearity", "More files", "A learning rate", "A label"], answer: 0 },
      { level: "Low", text: "What does backpropagation compute?", options: ["Gradients", "Input labels", "Dataset statistics", "A model's architecture"], answer: 0 },
      { level: "High", text: "Why is normalization used in training?", options: ["To stabilize and accelerate learning", "To make a model smaller", "To remove all labels", "To guarantee zero error"], answer: 0 },
      { level: "High", text: "What does attention allow a transformer to do?", options: ["Weight relevant context dynamically", "Store every value in RAM", "Remove all sequence order", "Train without gradients"], answer: 0 }
    ],
    intermediateQuestions: [
      { level: "Intermediate", text: "What is the role of a loss function?", options: ["Measure how wrong predictions are", "Choose the learning rate", "Define the dataset", "Remove gradients"], answer: 0 },
      { level: "Intermediate", text: "Why use a validation set during deep learning?", options: ["Monitor generalization during training", "Increase the parameter count", "Replace the test set", "Store hidden states"], answer: 0 }
    ]
  },
  {
    id: "research",
    title: "Research Methodology",
    description: "Learn to read papers, design experiments, and communicate research clearly.",
    skills: ["Paper reading", "Experiment design", "Reproducibility", "Scientific writing"],
    resources: [
      ["How to Read a Paper", "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf"],
      ["Arxiv", "https://arxiv.org/"]
    ],
    questions: [
      { level: "Low", text: "What is a baseline?", options: ["A reference method for comparison", "The final result", "A type of dataset", "An experiment log"], answer: 0 },
      { level: "Low", text: "Why use a random seed?", options: ["To make experiments reproducible", "To increase accuracy", "To hide data", "To choose a model"], answer: 0 },
      { level: "High", text: "What makes an ablation study useful?", options: ["It isolates the effect of individual components", "It removes all variables", "It compares only one run", "It increases model size"], answer: 0 },
      { level: "High", text: "What should a strong research claim include?", options: ["Evidence, scope, and limitations", "Only a headline", "No comparison", "A large vocabulary"], answer: 0 }
    ],
    intermediateQuestions: [
      { level: "Intermediate", text: "What is a confounding variable?", options: ["A hidden factor that affects results", "A fixed random seed", "A baseline model", "A metric"], answer: 0 },
      { level: "Intermediate", text: "Why report confidence intervals?", options: ["Show uncertainty around an estimate", "Hide the sample size", "Increase accuracy", "Remove variability"], answer: 0 }
    ]
  }
];

const interviewQuestions = [
  ["Explain the bias-variance trade-off.", "Discuss underfitting, overfitting, model complexity, and data size."],
  ["How would you detect data leakage?", "Look for feature-time violations, duplicated rows, target proxies, and preprocessing before splitting."],
  ["What is the difference between L1 and L2 regularization?", "L1 encourages sparsity; L2 encourages smaller weights."],
  ["How does self-attention work?", "Queries, keys, and values compute weighted context for each token."],
  ["How would you design an experiment for a new model?", "Define a hypothesis, baseline, metrics, splits, seeds, ablations, and error analysis."]
];

const careerTracks = window.CAREER_CATALOG;

const diagnosticQuestions = [
  { level: "Beginner", text: "Which skill is most important before starting machine learning?", options: ["Basic programming", "Advanced quantum physics", "Graphic design", "Legal writing"], answer: 0 },
  { level: "Beginner", text: "What does a dataset contain?", options: ["Examples used for learning", "Only model weights", "Only source code", "Only documentation"], answer: 0 },
  { level: "Intermediate", text: "Why split data into training and validation sets?", options: ["To estimate generalization", "To increase file size", "To remove labels", "To make training faster"], answer: 0 },
  { level: "Intermediate", text: "What should a learner do after a failed quiz?", options: ["Review the missed concept and retry", "Ignore the result", "Skip to a harder topic", "Delete the attempt"], answer: 0 },
  { level: "Advanced", text: "Why is a baseline important in an experiment?", options: ["It provides a fair comparison", "It guarantees success", "It removes uncertainty", "It replaces evaluation"], answer: 0 },
  { level: "Advanced", text: "What makes a research claim trustworthy?", options: ["Evidence, limitations, and reproducibility", "A confident headline", "A large model", "A single favorable run"], answer: 0 }
];

function getDiagnosticQuestions() {
  const track = careerTracks.find(item => item.id === state.selectedTrack);
  if (!track || state.selectedTrack === "researcher") return diagnosticQuestions;
  const moduleNames = track.modules.map(item => item.title || item);
  const skill = track.skills[0] || "core knowledge";
  return [
    { level: "Beginner", text: `What is the first step for ${track.name}?`, options: [`Learn ${skill}`, "Skip the fundamentals", "Use no resources", "Avoid practice"], answer: 0 },
    { level: "Beginner", text: `Which topic belongs to ${track.name}?`, options: [moduleNames[0] || skill, "Unrelated entertainment", "Random trivia", "No topic"], answer: 0 },
    { level: "Intermediate", text: `How should you prepare for ${track.name}?`, options: ["Use a sequence, practice, and review errors", "Study only once", "Memorize headings", "Ignore feedback"], answer: 0 },
    { level: "Intermediate", text: `What is strong evidence of progress in ${track.name}?`, options: ["Completed work and assessment evidence", "Only time spent", "Only a checklist", "Only a certificate"], answer: 0 },
    { level: "Advanced", text: `How do you handle uncertainty in ${track.name}?`, options: ["Use reliable sources and explain limitations", "Guess confidently", "Hide the uncertainty", "Use unsupported claims"], answer: 0 },
    { level: "Advanced", text: `What makes a ${track.name} plan effective?`, options: ["Prerequisites, practice, feedback, and revision", "A list without sequence", "No assessment", "No review"], answer: 0 }
  ];
}

function getInterviewQuestions() {
  const track = careerTracks.find(item => item.id === state.selectedTrack);
  if (!track) return interviewQuestions;
  if (track.interviewQuestions) return track.interviewQuestions;
  return track.skills.slice(0, 5).map((skill, index) => [
    `How would you apply ${skill} in ${track.name}?`,
    `Explain the core idea, one real example, a common mistake, and how you would verify your result.`
  ]);
}

function createCustomTrack(goal) {
  const track = window.buildCustomTrack(goal);
  careerTracks.push(track);
  state.customTracks.push(track);
  state.goalSelected = true;
  state.profile = state.profile || { education: "", experience: "Beginner", weeklyHours: 5, interest: "", confidence: 3 };
  state.profile.interest = goal;
  activateTrack(track.id);
  setView("roadmap");
  showToast(`Complete roadmap created for ${goal}.`);
}

const projectBriefs = {
  researcher: {
    title: "Reproducibility Mini-Project",
    description: "Reproduce a small published result using a clearly documented experiment.",
    milestones: ["Choose a manageable paper", "Define baseline and metrics", "Run experiments with fixed seeds", "Write limitations and results"]
  },
  engineer: {
    title: "RAG Assistant Portfolio Project",
    description: "Build a retrieval-augmented assistant and evaluate grounded responses.",
    milestones: ["Define user and source data", "Build retrieval pipeline", "Add evaluation cases", "Deploy and document limitations"]
  },
  cyber: {
    title: "Defensive Monitoring Plan",
    description: "Create an authorized monitoring plan for a simulated small organization.",
    milestones: ["Map assets and risks", "Define log sources", "Create detection scenarios", "Write incident response steps"]
  }
};

const practiceProblems = {
  math: [
    { prompt: "A 2×3 matrix multiplied by a 3×2 matrix produces what shape?", options: ["2×2", "3×3", "2×3", "3×2"], answer: 0, hint: "The outer dimensions remain." },
    { prompt: "Which value is most useful for describing the spread of results?", options: ["Mean", "Variance", "Median", "Mode"], answer: 1, hint: "Look for a measure of dispersion." }
  ],
  python: [
    { prompt: "What is the result of np.array([1, 2]) + np.array([3, 4])?", options: ["[4, 6]", "[1, 2, 3, 4]", "[3, 8]", "Error"], answer: 0, hint: "NumPy applies addition element by element." },
    { prompt: "Which expression selects the first three rows of a Pandas DataFrame?", options: ["df[:3]", "df.first(3)", "df.rows(3)", "df[0,3]"], answer: 0, hint: "Python slicing works with DataFrame rows." }
  ],
  ml: [
    { prompt: "A model has 99% training accuracy but 61% test accuracy. What is most likely?", options: ["Underfitting", "Overfitting", "Perfect generalization", "Data leakage"], answer: 1, hint: "The gap between training and test performance is large." },
    { prompt: "Which metric is more informative for a rare positive class?", options: ["Accuracy", "F1 score", "Training loss", "Number of rows"], answer: 1, hint: "Consider precision and recall together." }
  ],
  dl: [
    { prompt: "Which operation calculates gradients through a neural network?", options: ["Forward pass", "Backpropagation", "Pooling", "Tokenization"], answer: 1, hint: "It moves derivatives backward through the graph." },
    { prompt: "What is the purpose of a learning rate?", options: ["Controls update step size", "Sets the batch count", "Defines the loss", "Removes layers"], answer: 0, hint: "It scales the gradient before updating weights." }
  ],
  research: [
    { prompt: "Which practice makes an experiment easier to reproduce?", options: ["Changing seeds", "Recording seeds and environment", "Removing baselines", "Using only one run"], answer: 1, hint: "Capture everything needed to repeat the experiment." },
    { prompt: "What should an ablation study change?", options: ["Everything at once", "One component at a time", "Only the dataset size", "Only the test labels"], answer: 1, hint: "Isolate the contribution of individual components." }
  ]
};

const defaultState = {
  completedModules: [],
  completedTopics: {},
  quizScores: {},
  quizAttempts: [],
  practiceScores: {},
  studySessions: [],
  todos: [],
  profile: null,
  selectedTrack: "researcher",
  goalSelected: false,
  diagnosticAttempts: [],
  projectSubmission: null,
  mentorMessages: [],
  notifications: { enabled: false, time: "19:00", lastReminderDate: "" },
  trackProgress: {},
  customTracks: [],
  view: "dashboard"
};

let appStore = loadAppStore();
let state = appStore.memberData[appStore.activeMemberId] || structuredClone(defaultState);
syncCustomTracks();
let activeModuleId = null;
let activeMode = "quiz";
let activeTimedExam = false;
let examEndTime = null;
let examTimerId = null;
let verifiedPYQs = [];
let csrfToken = "";

function normalizeMemberState(saved) {
  const loaded = saved ? {
    ...structuredClone(defaultState),
    ...saved,
    goalSelected: saved.goalSelected ?? Boolean(saved.profile?.interest),
    quizAttempts: Array.isArray(saved.quizAttempts) ? saved.quizAttempts : [],
    completedTopics: saved.completedTopics || {},
    practiceScores: saved.practiceScores || {},
    todos: Array.isArray(saved.todos) ? saved.todos : [],
    diagnosticAttempts: Array.isArray(saved.diagnosticAttempts) ? saved.diagnosticAttempts : [],
    mentorMessages: Array.isArray(saved.mentorMessages) ? saved.mentorMessages : [],
    notifications: saved.notifications || defaultState.notifications,
    trackProgress: saved.trackProgress || {},
    customTracks: Array.isArray(saved.customTracks)
      ? saved.customTracks.map(track => {
          if (!track?.name || !window.buildCustomTrack) return track;
          const rebuilt = window.buildCustomTrack(track.name);
          rebuilt.id = track.id;
          rebuilt.modules.forEach((module, index) => {
            module.id = track.modules?.[index]?.id || module.id;
          });
          return rebuilt;
        })
      : []
  } : structuredClone(defaultState);
  loaded.customTracks.forEach(track => {
    if (!careerTracks.some(item => item.id === track.id)) careerTracks.push(track);
  });
  return loaded;
}

function ensureAppStoreShape(store) {
  store.accounts = Array.isArray(store.accounts) ? store.accounts : [];
  store.accountMemberMap = store.accountMemberMap || {};
  store.activeSessionAccountId = store.activeSessionAccountId || null;
  store.members = Array.isArray(store.members) ? store.members : [];
  store.memberData = store.memberData || {};
  store.activeMemberId = store.activeMemberId || store.members[0]?.id || null;
  store.pendingSync = Array.isArray(store.pendingSync) ? store.pendingSync : [];
  if (!store.activeMemberId) {
    const memberId = "member-local";
    store.members.push({ id: memberId, name: "Local learner", email: "local@example.com", createdAt: Date.now() });
    store.memberData[memberId] = structuredClone(defaultState);
    store.activeMemberId = memberId;
  }
  return store;
}

function syncCustomTracks() {
  for (let index = careerTracks.length - 1; index >= 0; index -= 1) {
    if (careerTracks[index].id.startsWith("custom-")) careerTracks.splice(index, 1);
  }
  (state.customTracks || []).forEach(track => {
    if (!careerTracks.some(item => item.id === track.id)) careerTracks.push(track);
  });
}

function loadAppStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.memberData && saved?.members) {
      Object.keys(saved.memberData).forEach(id => {
        saved.memberData[id] = normalizeMemberState(saved.memberData[id]);
      });
      if (!saved.memberData[saved.activeMemberId]) {
        saved.activeMemberId = saved.members[0]?.id || Object.keys(saved.memberData)[0];
      }
      return ensureAppStoreShape(saved);
    }
    const memberId = "member-local";
    const memberState = normalizeMemberState(saved);
    return ensureAppStoreShape({
      activeMemberId: memberId,
      members: [{ id: memberId, name: "Local learner", email: "local@example.com", createdAt: Date.now() }],
      memberData: { [memberId]: memberState }
    });
  } catch {
    const memberId = "member-local";
    return ensureAppStoreShape({
      activeMemberId: memberId,
      members: [{ id: memberId, name: "Local learner", email: "local@example.com", createdAt: Date.now() }],
      memberData: { [memberId]: structuredClone(defaultState) }
    });
  }
}

function switchMember(memberId) {
  if (!appStore.memberData[memberId]) return;
  saveState();
  appStore.activeMemberId = memberId;
  state = appStore.memberData[memberId];
  syncCustomTracks();
  saveState();
  setView("dashboard");
  showToast("Member journey loaded.");
}

function registerMember(name, email, goalId) {
  const id = `member-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 8)}`;
  const memberState = structuredClone(defaultState);
  memberState.profile = { education: "", experience: "Beginner", weeklyHours: 5, interest: goalId, confidence: 3 };
  memberState.selectedTrack = goalId || "researcher";
  appStore.members.push({ id, name, email, createdAt: Date.now() });
  appStore.memberData[id] = memberState;
  appStore.activeMemberId = id;
  state = memberState;
  syncCustomTracks();
  saveState();
  setView("onboarding");
  showToast(`Welcome, ${name}. Your separate roadmap is ready.`);
}

function saveState() {
  state.updatedAt = Date.now();
  state.trackProgress[state.selectedTrack] = {
    completedModules: [...state.completedModules],
    completedTopics: { ...state.completedTopics },
    quizScores: { ...state.quizScores },
    practiceScores: { ...state.practiceScores },
    quizAttempts: [...state.quizAttempts]
  };
  appStore.memberData[appStore.activeMemberId] = state;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
  syncMemberDataToServer();
  updateSidebar();
}

async function serverRequest(path, options = {}) {
  const mutating = ["POST", "PUT", "DELETE"].includes((options.method || "GET").toUpperCase());
  const csrfHeader = mutating && csrfToken ? { "X-CSRF-Token": csrfToken } : {};
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...csrfHeader,
      ...(options.headers || {})
    }
  });
  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error || "Server request failed");
    error.status = response.status;
    error.payload = payload;
    throw error;
  }
  return payload;
}

async function syncMemberDataToServer() {
  const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
  if (!account?.serverAccountId) return;
  updateSyncStatus("syncing", "Syncing...");
  try {
    await serverRequest("/api/data", {
      method: "PUT",
      body: JSON.stringify({ ...state, _updatedAt: state.updatedAt })
    });
  } catch (error) {
    if (error.status === 409 && error.payload?.serverData) {
      state = error.payload.serverData;
      appStore.memberData[appStore.activeMemberId] = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
      showToast("Server version restored after a data conflict.");
      updateSyncStatus("ready", "Server version restored");
      return;
    }
    appStore.pendingSync.push({
      data: structuredClone(state),
      createdAt: Date.now()
    });
    appStore.pendingSync = appStore.pendingSync.slice(-20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
    updateSyncStatus("error", "Saved offline");
    console.warn("Server sync unavailable; browser data remains available.", error);
  }
  updateSyncStatus("ready", "Synced");
}

async function flushPendingSync() {
  const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
  if (!account?.serverAccountId || !appStore.pendingSync.length) return;
  updateSyncStatus("syncing", "Syncing queued changes...");
  const pending = [...appStore.pendingSync];
  for (const item of pending) {
    try {
      await serverRequest("/api/data", {
        method: "PUT",
        body: JSON.stringify({ ...item.data, _updatedAt: item.data.updatedAt })
      });
      appStore.pendingSync = appStore.pendingSync.filter(entry => entry.createdAt !== item.createdAt);
    } catch (error) {
      if (error.status === 409 && error.payload?.serverData) {
        state = error.payload.serverData;
        appStore.memberData[appStore.activeMemberId] = state;
        appStore.pendingSync = appStore.pendingSync.filter(entry => entry.createdAt !== item.createdAt);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
        showToast("A server conflict was resolved by restoring the latest server version.");
        updateSyncStatus("ready", "Conflict resolved");
        return;
      }
      return;
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
  updateSyncStatus("ready", "Queued changes synced");
}

function updateSyncStatus(mode, label) {
  const status = document.getElementById("sync-status");
  if (!status) return;
  status.className = `sync-status ${mode}`;
  status.textContent = label;
}

function activateTrack(trackId) {
  saveState();
  const saved = state.trackProgress[trackId] || {};
  state.selectedTrack = trackId;
  state.completedModules = saved.completedModules ? [...saved.completedModules] : [];
  state.completedTopics = saved.completedTopics ? { ...saved.completedTopics } : {};
  state.quizScores = saved.quizScores ? { ...saved.quizScores } : {};
  state.practiceScores = saved.practiceScores ? { ...saved.practiceScores } : {};
  state.quizAttempts = saved.quizAttempts ? [...saved.quizAttempts] : [];
  saveState();
}

function bytesToHex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  return Uint8Array.from(hex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
}

async function derivePasswordHash(password, saltHex) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: hexToBytes(saltHex),
      iterations: 100000,
      hash: "SHA-256"
    },
    key,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

async function createPasswordHash(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const saltHex = bytesToHex(salt);
  return { salt: saltHex, passwordHash: await derivePasswordHash(password, saltHex) };
}

function authMessage(message, success = false) {
  const element = document.getElementById("auth-message");
  element.textContent = message;
  element.classList.toggle("success", success);
}

function showAuthScreen() {
  document.getElementById("auth-screen").hidden = false;
  document.getElementById("app-shell").hidden = true;
  document.getElementById("login-form").hidden = false;
  document.getElementById("register-form").hidden = true;
  document.getElementById("reset-form").hidden = true;
  document.querySelectorAll(".auth-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.authMode === "login"));
  document.querySelectorAll(".auth-tab").forEach(tab => tab.setAttribute("aria-selected", tab.dataset.authMode === "login" ? "true" : "false"));
  authMessage("");
}

function showAuthenticatedApp() {
  document.getElementById("auth-screen").hidden = true;
  document.getElementById("app-shell").hidden = false;
  updateSidebar();
  setView(state.goalSelected ? (state.view || "dashboard") : "careerTracks");
}

async function registerAccount(form) {
  const values = new FormData(form);
  const username = values.get("username").trim().toLowerCase();
  const name = values.get("name").trim();
  const email = values.get("email").trim().toLowerCase();
  const password = values.get("password");
  if (!/^[a-z0-9_]{3,30}$/.test(username)) {
    authMessage("Username must be 3–30 characters using letters, numbers, or underscores.");
    return;
  }
  if (password.length < 6) {
    authMessage("Password must be at least 6 characters.");
    return;
  }
  if (appStore.accounts.some(account => account.username === username)) {
    authMessage("That username is already registered.");
    return;
  }
  if (appStore.accounts.some(account => account.email === email)) {
    authMessage("That email is already registered.");
    return;
  }
  const passwordData = await createPasswordHash(password);
  const accountId = `account-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 8)}`;
  let memberId;
  const isFirstAccount = appStore.accounts.length === 0;
  const canMigrateLocal = isFirstAccount && appStore.members.length === 1 && appStore.members[0].id === "member-local";
  if (canMigrateLocal) {
    memberId = "member-local";
    appStore.members[0] = { id: memberId, name, email, createdAt: Date.now() };
  } else {
    memberId = `member-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 8)}`;
    appStore.members.push({ id: memberId, name, email, createdAt: Date.now() });
    appStore.memberData[memberId] = structuredClone(defaultState);
  }
  appStore.accounts.push({
    id: accountId,
    username,
    name,
    email,
    salt: passwordData.salt,
    passwordHash: passwordData.passwordHash,
    serverAccountId: null,
    createdAt: Date.now()
  });
  appStore.accountMemberMap[accountId] = memberId;
  appStore.activeSessionAccountId = accountId;
  appStore.activeMemberId = memberId;
  state = appStore.memberData[memberId] || structuredClone(defaultState);
  state.goalSelected = false;
  state.profile = state.profile || { education: "", experience: "Beginner", weeklyHours: 5, interest: "", confidence: 3 };
  syncCustomTracks();
  saveState();
  try {
    try {
      await serverRequest("/api/register", {
        method: "POST",
        body: JSON.stringify({ username, name, email, password })
      });
    } catch (error) {
      if (!error.message.includes("already registered")) throw error;
    }
    const login = await serverRequest("/api/login", {
      method: "POST",
      body: JSON.stringify({ identifier: username, password })
    });
    const account = appStore.accounts.find(item => item.id === accountId);
    account.serverAccountId = login.accountId;
    csrfToken = login.csrfToken || "";
    saveState();
  } catch (error) {
    console.warn("Server registration unavailable; account remains browser-local.", error);
  }
  authMessage("Account created. Opening your study agent...", true);
  showAuthenticatedApp();
}

async function loginAccount(form) {
  const values = new FormData(form);
  const identifier = values.get("identifier").trim().toLowerCase();
  const password = values.get("password");
  try {
    const login = await serverRequest("/api/login", {
      method: "POST",
      body: JSON.stringify({ identifier, password })
    });
    let account = appStore.accounts.find(item => item.serverAccountId === login.accountId);
    let memberId = account ? appStore.accountMemberMap[account.id] : null;
    if (!account) {
      const accountId = `account-local-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 8)}`;
      memberId = `member-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 8)}`;
      account = {
        id: accountId,
        username: identifier.includes("@") ? "" : identifier,
        email: identifier.includes("@") ? identifier : "",
        name: login.name,
        serverAccountId: login.accountId,
        createdAt: Date.now()
      };
      appStore.accounts.push(account);
      appStore.accountMemberMap[accountId] = memberId;
      appStore.memberData[memberId] = structuredClone(defaultState);
    }
    appStore.activeSessionAccountId = account.id;
    appStore.activeMemberId = memberId;
    state = appStore.memberData[memberId] || structuredClone(defaultState);
    csrfToken = login.csrfToken || "";
    try {
      const serverData = await serverRequest("/api/data");
      if (serverData.data && Object.keys(serverData.data).length) {
        state = normalizeMemberState(serverData.data);
        appStore.memberData[memberId] = state;
      }
    } catch (error) {
      console.warn("Server learning data unavailable; using browser data.", error);
    }
    syncCustomTracks();
    saveState();
    authMessage("Login successful.", true);
    showAuthenticatedApp();
    return;
  } catch (error) {
    console.warn("Server login unavailable; trying browser-local account.", error);
  }
  const account = appStore.accounts.find(item => item.username === identifier || item.email === identifier);
  if (!account) {
    authMessage("No account found for that username or email.");
    return;
  }
  if (!account.salt || !account.passwordHash) {
    authMessage("This account requires a server connection. Please check your network and try again.");
    return;
  }
  const passwordHash = await derivePasswordHash(password, account.salt);
  if (passwordHash !== account.passwordHash) {
    authMessage("Incorrect password.");
    return;
  }
  const memberId = appStore.accountMemberMap[account.id];
  if (!memberId || !appStore.memberData[memberId]) {
    authMessage("This account has no learning data. Please register again.");
    return;
  }
  appStore.activeSessionAccountId = account.id;
  appStore.activeMemberId = memberId;
  state = appStore.memberData[memberId];
  syncCustomTracks();
  saveState();
  authMessage("Login successful.", true);
  showAuthenticatedApp();
}

async function logoutAccount() {
  const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
  if (account?.serverAccountId) {
    try {
      await serverRequest("/api/logout", {
        method: "POST",
        body: JSON.stringify({})
      });
    } catch (error) {
      console.warn("Server logout unavailable; browser session was cleared.", error);
    }
  }
  appStore.activeSessionAccountId = null;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
  showAuthScreen();
}

function initializeAuth() {
  const accountId = appStore.activeSessionAccountId;
  const account = appStore.accounts.find(item => item.id === accountId);
  const memberId = account ? appStore.accountMemberMap[account.id] : null;
  if (account && memberId && appStore.memberData[memberId]) {
    appStore.activeMemberId = memberId;
    state = appStore.memberData[memberId];
    syncCustomTracks();
    serverRequest("/api/csrf")
      .then(response => {
        csrfToken = response.csrfToken || "";
        flushPendingSync();
      })
      .catch(() => {
        csrfToken = "";
      });
    loadRoadmapReviews();
    showAuthenticatedApp();
  } else {
    appStore.activeSessionAccountId = null;
    showAuthScreen();
  }

  async function loadRoadmapReviews() {
    try {
      const response = await serverRequest("/api/roadmap-reviews");
      (response.reviews || []).forEach(review => {
        const track = careerTracks.find(item => item.id === review.track_id);
        if (!track) return;
        track.reviewStatus = review.status;
        track.reviewedBy = review.reviewer;
        track.syllabusVersion = review.syllabus_version;
        track.reviewedAt = review.reviewed_at;
        track.sourceUrls = review.source_urls;
      });
    } catch (error) {
      console.warn("Roadmap review metadata unavailable.", error);
    }
  }

}

function openNotificationSettings() {
  const form = document.getElementById("notification-form");
  form.elements.time.value = state.notifications.time || "19:00";
  form.elements.enabled.checked = Boolean(state.notifications.enabled);
  document.getElementById("notification-dialog").showModal();
}

function checkStudyReminder() {
  if (!state.notifications.enabled || !("Notification" in window) || Notification.permission !== "granted") return;
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const today = localDateKey(now);
  if (currentTime !== state.notifications.time || state.notifications.lastReminderDate === today) return;
  const next = nextModule();
  new Notification("Study reminder", {
    body: next ? `Continue with ${next.title}` : "Review your completed roadmap and project evidence."
  });
  state.notifications.lastReminderDate = today;
  saveState();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function completedCount() {
  return state.completedModules.length;
}

function completedTopicIndexes(moduleId) {
  return state.completedTopics[moduleId] || [];
}

function isTopicCompleted(moduleId, topicIndex) {
  return completedTopicIndexes(moduleId).includes(topicIndex);
}

function allTopicsCompleted(module) {
  return module.topicDetails.every((_, index) => isTopicCompleted(module.id, index));
}

function toggleTopicCompletion(moduleId, topicIndex) {
  const completed = completedTopicIndexes(moduleId);
  state.completedTopics[moduleId] = completed.includes(topicIndex)
    ? completed.filter(index => index !== topicIndex)
    : [...completed, topicIndex].sort((a, b) => a - b);
  saveState();
}

function completeModuleIfReady(module) {
  const quizPassed = (state.quizScores[module.id]?.score || 0) >= 83;
  const practicePassed = (state.practiceScores[module.id]?.score || 0) >= 75;
  if (allTopicsCompleted(module) && quizPassed && practicePassed && !state.completedModules.includes(module.id)) {
    state.completedModules.push(module.id);
    saveState();
    return true;
  }
  return false;
}

function topicCompletionSummary(module) {
  const completed = completedTopicIndexes(module.id).length;
  const total = module.topicDetails.length;
  return { completed, total, percent: total ? Math.round((completed / total) * 100) : 0 };
}

function getActiveRoadmap() {
  if (state.selectedTrack === "researcher") {
    return window.buildCareerRoadmap({
      id: "researcher",
      category: "IT",
      name: "AI Researcher",
      modules: roadmap
    });
  }
  const track = careerTracks.find(item => item.id === state.selectedTrack);
  return track ? window.buildCareerRoadmap(track) : roadmap;
}

function progressPercent() {
  const activeRoadmap = getActiveRoadmap();
  return activeRoadmap.length ? Math.round((completedCount() / activeRoadmap.length) * 100) : 0;
}

function averageQuizScore() {
  const scores = Object.values(state.quizScores);
  return scores.length ? Math.round(scores.reduce((sum, item) => sum + item.score, 0) / scores.length) : 0;
}

function totalMinutes() {
  return state.studySessions.reduce((sum, item) => sum + item.minutes, 0);
}

function currentWeekSessions() {
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return state.studySessions.filter(item => new Date(item.date).getTime() >= weekAgo);
}

function previousWeekSessions() {
  const now = Date.now();
  const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
  const twoWeeksAgo = now - 14 * 24 * 60 * 60 * 1000;
  return state.studySessions.filter(item => {
    const time = new Date(item.date).getTime();
    return time >= twoWeeksAgo && time < weekAgo;
  });
}

function changePercent(current, previous) {
  if (!previous) return current ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

function nextModule() {
  return getActiveRoadmap().find(module => !state.completedModules.includes(module.id));
}

function moduleQuizQuestions(module) {
  if (module.questions.some(question => question.level === "Beginner" || question.level === "Intermediate" || question.level === "Advanced")) {
    return [
      ...module.questions.filter(question => question.level === "Beginner"),
      ...module.questions.filter(question => question.level === "Intermediate"),
      ...module.questions.filter(question => question.level === "Advanced")
    ];
  }
  const beginner = module.questions.slice(0, 2).map(question => ({ ...question, level: "Beginner" }));
  const intermediate = (module.intermediateQuestions || []).map(question => ({ ...question, level: "Intermediate" }));
  const advanced = module.questions.slice(2).map(question => ({ ...question, level: "Advanced" }));
  return [...beginner, ...intermediate, ...advanced];
}

function getModuleLearningPlan(module) {
  const topics = module.topics?.length ? module.topics : module.skills;
  const topicDetails = module.topicDetails?.length
    ? module.topicDetails
    : topics.map((title, index) => ({
        title,
        level: index < 2 ? "Basic" : index < 5 ? "Intermediate" : "Advanced",
        description: index < 2
          ? `Learn the meaning, vocabulary, and a simple example of ${title}.`
          : index < 5
            ? `Apply ${title} to a realistic task and review common mistakes.`
            : `Use ${title} in complex cases, compare alternatives, and explain limitations.`
      }));
  topicDetails.forEach(detail => {
    if (!detail.note) {
      detail.note = {
        core: `${detail.title} is a core topic in ${module.title}.`,
        keyPoints: [
          `Define ${detail.title} in your own words.`,
          `Identify how ${detail.title} connects to the next topic.`,
          `Use one concrete example.`
        ],
        example: `Create one realistic example for ${detail.title}.`,
        mistake: `Do not memorize the topic without explaining the process or evidence.`,
        action: detail.level === "Basic"
          ? "Learn the definition and a simple example."
          : detail.level === "Intermediate"
            ? "Apply it to a realistic task and review mistakes."
            : "Compare alternatives and explain limitations."
      };
    }
  });
  const learningSteps = module.learningSteps || [
    { title: "Learn the concept", detail: `Study ${topics[0]} and explain it in your own words.` },
    { title: "Use an example", detail: `Connect ${topics[1] || topics[0]} to one real-world example.` },
    { title: "Practice actively", detail: "Complete a focused task without notes, then check your answer." },
    { title: "Review mistakes", detail: "Record errors, identify the cause, and revise the weak topic." },
    { title: "Demonstrate mastery", detail: "Complete the practice module and pass the six-question assessment." }
  ];
  return {
    topics,
    topicDetails,
    learningSteps,
    lessonContent: module.lessonContent || [
      `Core idea: ${module.description}`,
      `Study in this order: ${topics.join(", ")}.`,
      `Apply it: use one realistic example and explain each step in your own words.`,
      `Check it: answer a question without notes, review errors, and revise the weak topic.`
    ],
    outcomes: module.outcomes || `Explain, apply, and demonstrate ${module.title}.`,
    completionCriteria: module.completionCriteria || "Complete the learning topics, practice task, and pass the module quiz."
  };
}

function resourceDetails(resource) {
  const [name, url, rating = 3, type = "Learning resource", reason = "A useful source for this topic.", sourceSummary = "Provider details require manual verification.", verifiedAt = "Not verified"] = resource;
  return {
    name,
    url,
    rating: Math.max(1, Math.min(5, Number(rating) || 3)),
    type,
    reason,
    sourceSummary,
    verifiedAt
  };
}

function renderResourceList(resources) {
  return resources.map(resource => {
    const item = resourceDetails(resource);
    return `
      <article class="resource-card">
        <div class="resource-card-top">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)} ↗</a>
          <span class="resource-rating" aria-label="${item.rating} out of 5">${"★".repeat(item.rating)}${"☆".repeat(5 - item.rating)} <b>${item.rating}/5</b></span>
        </div>
        <small>${escapeHtml(item.type)}</small>
        <p>${escapeHtml(item.reason)}</p>
        <div class="source-extract"><strong>Extracted source note</strong><p>${escapeHtml(item.sourceSummary)}</p><small>Verified: ${escapeHtml(item.verifiedAt)}</small></div>
      </article>`;
  }).join("");
}

function buildMindMap(module, learningPlan) {
  const topics = learningPlan.topicDetails;
  return `
    <div class="mind-map" role="img" aria-label="Mind map for ${escapeHtml(module.title)}">
      <div class="mind-map-center">${escapeHtml(module.title)}</div>
      <div class="mind-map-branches">
        ${topics.map((detail, index) => `
          <div class="mind-map-node level-${detail.level.toLowerCase()}">
            <span>${index + 1}</span>
            <strong>${escapeHtml(detail.title)}</strong>
            <small>${escapeHtml(detail.level)}</small>
          </div>`).join("")}
      </div>
    </div>`;
}

function questionExplanation(question) {
  return question.explanation || `The correct answer is "${question.options[question.answer]}".`;
}

function isModuleUnlocked(index) {
  const activeRoadmap = getActiveRoadmap();
  return index === 0 || state.completedModules.includes(activeRoadmap[index - 1].id);
}

function learningPercent() {
  return progressPercent();
}

function remainingPercent() {
  return 100 - learningPercent();
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function weeklyMinutesData() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const dateKey = localDateKey(date);
    const minutes = state.studySessions
      .filter(item => localDateKey(new Date(item.date)) === dateKey)
      .reduce((sum, item) => sum + item.minutes, 0);
    return { label: date.toLocaleDateString(undefined, { weekday: "short" }), minutes };
  });
}

function monthlyMinutesData() {
  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));
    const year = date.getFullYear();
    const month = date.getMonth();
    const minutes = state.studySessions
      .filter(item => {
        const sessionDate = new Date(item.date);
        return sessionDate.getFullYear() === year && sessionDate.getMonth() === month;
      })
      .reduce((sum, item) => sum + item.minutes, 0);
    return {
      label: date.toLocaleDateString(undefined, { month: "short" }),
      minutes
    };
  });
}

function estimatedCompletionDate() {
  const activeRoadmap = getActiveRoadmap();
  const remaining = activeRoadmap.length - completedCount();
  if (remaining <= 0) return "Roadmap complete";
  const weeklyMinutes = currentWeekSessions().reduce((sum, item) => sum + item.minutes, 0);
  const weeklyHours = state.profile?.weeklyHours || 5;
  const estimatedWeeklyMinutes = weeklyMinutes || weeklyHours * 60;
  const weeks = Math.ceil((remaining * 120) / estimatedWeeklyMinutes);
  const date = new Date();
  date.setDate(date.getDate() + weeks * 7);
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function buildMonthlyChart() {
  const data = monthlyMinutesData();
  const max = Math.max(300, ...data.map(item => item.minutes));
  return `
    <div class="monthly-chart" role="img" aria-label="Study minutes over the last six months">
      ${data.map(item => {
        const height = Math.round((item.minutes / max) * 110);
        return `<div class="monthly-column"><span style="height:${height}px"></span><small>${escapeHtml(item.label)}</small><b>${item.minutes}</b></div>`;
      }).join("")}
    </div>`;
}

function buildLearningDonut() {
  const learned = learningPercent();
  const activeRoadmap = getActiveRoadmap();
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (learned / 100) * circumference;
  return `
    <div class="donut-wrap">
      <svg viewBox="0 0 140 140" role="img" aria-label="${learned}% learned and ${remainingPercent()}% remaining">
        <circle class="donut-track" cx="70" cy="70" r="${radius}"></circle>
        <circle class="donut-value" cx="70" cy="70" r="${radius}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"></circle>
      </svg>
      <div class="donut-label"><strong>${learned}%</strong><span>learned</span></div>
    </div>
    <div>
      <p><strong>${completedCount()} modules learned</strong></p>
      <p>${activeRoadmap.length - completedCount()} modules still to learn.</p>
      <div class="legend"><span><i class="learned-dot"></i>Learned</span><span><i class="remaining-dot"></i>Remaining</span></div>
    </div>`;
}

function buildWeeklyChart() {
  const data = weeklyMinutesData();
  const max = Math.max(60, ...data.map(item => item.minutes));
  const bars = data.map((item, index) => {
    const height = Math.round((item.minutes / max) * 96);
    const x = 38 + index * 82;
    const y = 126 - height;
    return `
      <g>
        <rect x="${x}" y="${y}" width="48" height="${height}" rx="8" class="bar"></rect>
        <text x="${x + 24}" y="${y - 8}" text-anchor="middle" class="bar-value">${item.minutes}</text>
        <text x="${x + 24}" y="151" text-anchor="middle" class="bar-label">${escapeHtml(item.label)}</text>
      </g>`;
  }).join("");
  return `<svg class="bar-chart" viewBox="0 0 620 165" role="img" aria-label="Minutes studied over the last seven days">${bars}</svg>`;
}

function improvementRecommendations() {
  const recommendations = [];
  const next = nextModule();
  const avgConfidence = state.studySessions.length
    ? state.studySessions.reduce((sum, item) => sum + item.confidence, 0) / state.studySessions.length
    : 0;
  const currentMinutes = currentWeekSessions().reduce((sum, item) => sum + item.minutes, 0);

  if (!state.studySessions.length) recommendations.push("Log a 30-minute study session to begin your personal learning baseline.");
  if (avgConfidence && avgConfidence < 4) recommendations.push("Review the topic where your confidence is lowest and explain it aloud.");
  if (averageQuizScore() && averageQuizScore() < 75) recommendations.push("Retake your lowest quiz and review the missed concept before continuing.");
  if (currentMinutes < 150) recommendations.push("Aim for 25 focused minutes per day to reach a 150-minute weekly target.");
  if (next) recommendations.push(`Complete ${next.title} before unlocking the next roadmap step.`);
  if (!recommendations.length) recommendations.push("Start a small research project and document your experiment.");
  return recommendations.slice(0, 4);
}

function adaptiveNextAction() {
  const activeRoadmap = getActiveRoadmap();
  const next = nextModule();
  const weakModule = activeRoadmap
    .map(module => ({ module, score: state.quizScores[module.id]?.score || 0 }))
    .filter(item => item.score > 0 && item.score < 83)
    .sort((a, b) => a.score - b.score)[0];
  if (weakModule) {
    return {
      title: `Revise ${weakModule.module.title}`,
      reason: `Your latest quiz score was ${weakModule.score}%`,
      action: "Review missed concepts, complete practice, then retry the quiz."
    };
  }
  if (next) {
    return {
      title: `Start ${next.title}`,
      reason: "This is the next unlocked step in your roadmap",
      action: "Learn the topics, mark them complete, then finish practice and quiz."
    };
  }
  return {
    title: "Build your portfolio evidence",
    reason: "Your roadmap is complete",
    action: "Complete a project, document limitations, and request human review."
  };
}

function revisionQueue() {
  const items = [];
  const activeRoadmap = getActiveRoadmap();
  state.quizAttempts.filter(attempt => !attempt.passed).slice(-4).forEach(attempt => {
    const module = activeRoadmap.find(item => item.id === attempt.moduleId);
    items.push(`Retake ${module?.title || "module"} quiz — ${attempt.score}% on the last attempt.`);
  });
  Object.entries(state.practiceScores).forEach(([moduleId, score]) => {
    if (score.score < 75) {
      const module = activeRoadmap.find(item => item.id === moduleId);
      items.push(`Review ${module?.title || "module"} practice problems — ${score.score}% score.`);
    }
  });
  state.studySessions.filter(item => item.confidence <= 2).slice(-3).forEach(item => {
    items.push(`Revisit "${item.topic}" — confidence was ${item.confidence}/5.`);
  });
  return [...new Set(items)].slice(0, 5);
}

function buildSkillEvidence() {
  return getActiveRoadmap().slice(0, 5).map(module => {
    const completed = state.completedModules.includes(module.id);
    const quiz = state.quizScores[module.id]?.score || 0;
    const practice = state.practiceScores[module.id]?.score || 0;
    const evidence = completed ? 100 : Math.round(Math.max(quiz, practice * 0.8));
    return `
      <div class="skill-evidence">
        <div><strong>${escapeHtml(module.skills[0])}</strong><span>${evidence}% evidence</span></div>
        <div class="progress-track"><span style="width:${evidence}%"></span></div>
      </div>`;
  }).join("");
}

function renderDashboard() {
  const currentWeek = currentWeekSessions();
  const previousWeek = previousWeekSessions();
  const currentMinutes = currentWeek.reduce((sum, item) => sum + item.minutes, 0);
  const previousMinutes = previousWeek.reduce((sum, item) => sum + item.minutes, 0);
  const improvement = changePercent(currentMinutes, previousMinutes);
  const currentConfidence = currentWeek.length
    ? currentWeek.reduce((sum, item) => sum + item.confidence, 0) / currentWeek.length
    : 0;
  const previousConfidence = previousWeek.length
    ? previousWeek.reduce((sum, item) => sum + item.confidence, 0) / previousWeek.length
    : 0;
  const confidenceChange = currentConfidence - previousConfidence;
  const next = nextModule();
  const recommendations = improvementRecommendations();
  const revisionItems = revisionQueue();
  const adaptive = adaptiveNextAction();
  const completionDate = estimatedCompletionDate();
  const activeRoadmap = getActiveRoadmap();

  document.getElementById("app").innerHTML = `
    <section class="grid stats">
      <article class="card"><span class="stat-icon">◎</span><div class="stat-value">${progressPercent()}%</div><div class="stat-label">Roadmap complete</div></article>
      <article class="card"><span class="stat-icon">✓</span><div class="stat-value">${completedCount()}/${activeRoadmap.length}</div><div class="stat-label">Modules completed</div></article>
      <article class="card"><span class="stat-icon">◈</span><div class="stat-value">${averageQuizScore()}%</div><div class="stat-label">Average quiz score</div></article>
      <article class="card"><span class="stat-icon">◷</span><div class="stat-value">${totalMinutes()}</div><div class="stat-label">Minutes studied</div></article>
    </section>

    <section class="grid two" style="margin-top:18px">
      <article class="card learning-chart">
        <p class="eyebrow">How much have you learned?</p>
        <h2>Learning coverage</h2>
        ${buildLearningDonut()}
      </article>
      <article class="card">
        <p class="eyebrow">Weekly improvement</p>
        <h2>${improvement >= 0 ? "+" : ""}${improvement}% study time</h2>
        <p>${currentMinutes} minutes this week versus ${previousMinutes} minutes in the previous week.</p>
        <p><strong>${confidenceChange >= 0 ? "+" : ""}${confidenceChange.toFixed(1)}</strong> confidence points versus the previous week.</p>
        ${buildWeeklyChart()}
      </article>
    </section>

    <section class="card adaptive-card" style="margin-top:18px">
      <p class="eyebrow">Adaptive next action</p>
      <h2>${escapeHtml(adaptive.title)}</h2>
      <p><strong>${escapeHtml(adaptive.reason)}.</strong> ${escapeHtml(adaptive.action)}</p>
      <button class="button primary" data-go="roadmap">Open my roadmap</button>
    </section>

    <section class="grid two" style="margin-top:18px">
      <article class="card">
        <p class="eyebrow">Monthly learning growth</p>
        <h2>Study minutes by month</h2>
        ${buildMonthlyChart()}
      </article>
      <article class="card">
        <p class="eyebrow">Completion forecast</p>
        <h2>${escapeHtml(completionDate)}</h2>
        <p>Estimated from remaining modules and your weekly study availability. This is a forecast, not a guarantee.</p>
      </article>
    </section>

    <section class="grid two" style="margin-top:18px">
      <article class="card">
        <p class="eyebrow">What to do next</p>
        <h2>${next ? escapeHtml(next.title) : "Roadmap complete"}</h2>
        <p>${next ? escapeHtml(next.description) : "You completed every module. Review weak areas and begin a research project."}</p>
        ${next ? `<button class="button primary" data-go="roadmap">Open roadmap</button>` : ""}
      </article>
      <article class="card">
        <p class="eyebrow">Personal improvement plan</p>
        <h2>How to improve next</h2>
        <div class="recommendations">
          ${recommendations.map(item => `<div><span>→</span>${escapeHtml(item)}</div>`).join("")}
        </div>
      </article>
    </section>

    <section class="card" style="margin-top:18px">
      <p class="eyebrow">Skills you still need</p>
      <h2>${next ? "Next skill set" : "Career-ready skill set"}</h2>
      <div class="tag-list">${(next ? next.skills : activeRoadmap.flatMap(item => item.skills)).slice(0, 8).map(skill => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}</div>
    </section>

    <section class="card" style="margin-top:18px">
      <p class="eyebrow">Evidence-backed skill graph</p>
      <h2>Demonstrated knowledge</h2>
      <p>Evidence comes from passed quizzes, practice scores, and completed module criteria—not study time alone.</p>
      ${buildSkillEvidence()}
    </section>

    <section class="card" style="margin-top:18px">
      <p class="eyebrow">Evidence-based revision</p>
      <h2>Revision Queue</h2>
      ${revisionItems.length ? `<div class="recommendations">${revisionItems.map(item => `<div><span>↻</span>${escapeHtml(item)}</div>`).join("")}</div>` : `<p>No revision tasks yet. Failed attempts and low-confidence sessions will appear here.</p>`}
    </section>
  `;
}

function renderRoadmap() {
  const selectedTrack = careerTracks.find(item => item.id === state.selectedTrack) || careerTracks[0];
  const activeRoadmap = getActiveRoadmap();
  const reviewStatus = activeRoadmap[0]?.reviewStatus || "source-backed";
  document.getElementById("app").innerHTML = `
    <section class="card" style="margin-bottom:18px">
      <p class="eyebrow">Personal career roadmap</p>
      <h2>Become a ${escapeHtml(selectedTrack.name)}</h2>
      <div class="review-banner">
        <strong>Roadmap status: ${escapeHtml(reviewStatus.replaceAll("-", " "))}</strong>
        <p>Official and recognized learning sources are listed for every module. Check the latest syllabus before high-stakes exams.</p>
      </div>
      <p>Complete each module by passing a six-question quiz (5/6), completing its practice problems, and producing the listed evidence. Your progress is saved automatically.</p>
      <div class="progress-track"><span style="width:${progressPercent()}%"></span></div>
      <div class="progress-meta"><span>${completedCount()} of ${activeRoadmap.length} modules</span><span>${progressPercent()}%</span></div>
    </section>
    <section class="roadmap">
      ${activeRoadmap.map((module, index) => {
        const complete = state.completedModules.includes(module.id);
        const score = state.quizScores[module.id];
        const locked = !isModuleUnlocked(index);
        const learningPlan = getModuleLearningPlan(module);
        const topicSummary = topicCompletionSummary(module);
        return `
          <article class="module ${complete ? "completed" : ""} ${locked ? "locked" : ""}">
            <div class="module-number">${complete ? "✓" : index + 1}</div>
            <div>
              <h3>${escapeHtml(module.title)}</h3>
              <p>${escapeHtml(module.description)}</p>
              <p class="module-outcome"><strong>Outcome:</strong> ${escapeHtml(learningPlan.outcomes)}</p>
              ${module.estimatedTime ? `<span class="pill">${escapeHtml(module.estimatedTime)}</span>` : ""}
              ${locked ? `<span class="pill warning">Locked — complete the previous step</span>` : ""}
              <div class="tag-list" style="margin-top:12px">${module.skills.map(skill => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}</div>
              <p class="completion-criteria"><strong>Complete when:</strong> ${escapeHtml(learningPlan.completionCriteria)}</p>
              ${learningPlan.topics?.length ? `
                <div class="topic-preview">
                  <strong>Topics to learn</strong>
                  <div class="topic-progress">
                    <div class="progress-track"><span style="width:${topicSummary.percent}%"></span></div>
                    <small>${topicSummary.completed}/${topicSummary.total} topics completed</small>
                  </div>
                  <div class="topic-detail-list">${learningPlan.topicDetails.map(detail => `
                    <div class="topic-detail topic-${detail.level.toLowerCase()}">
                      <strong>${escapeHtml(detail.level)} — ${escapeHtml(detail.title)}</strong>
                      <p>${escapeHtml(detail.description)}</p>
                    </div>`).join("")}</div>
                </div>` : ""}
              <div class="lesson-content">
                <strong>What to learn</strong>
                ${learningPlan.lessonContent.map(item => `<p>${escapeHtml(item)}</p>`).join("")}
              </div>
              <div class="step-preview">
                <strong>Step-by-step process</strong>
                ${learningPlan.learningSteps.map((step, stepIndex) => `
                  <span><b>${stepIndex + 1}</b>${escapeHtml(step.title)}</span>`).join("")}
              </div>
              <div class="resource-heading"><strong>Where to learn</strong></div>
              <div class="resource-list">${renderResourceList(module.resources)}</div>
              <p class="resource-disclaimer">Ratings are editorial estimates based on usefulness, reach, and learning format. Verify current popularity and availability before choosing.</p>
            </div>
            <div class="module-actions">
              ${score ? `<span class="pill ${score.score >= 75 ? "success" : "warning"}">Quiz ${score.score}%</span>` : ""}
              <button class="button ghost" data-quiz="${module.id}" ${locked ? "disabled" : ""}>Take quiz</button>
              <button class="button primary" data-module-details="${module.id}" ${locked ? "disabled" : ""}>Study topics</button>
              <button class="button ${complete ? "ghost" : "success"}" data-toggle="${module.id}" ${locked ? "disabled" : ""}>${complete ? "Mark incomplete" : "Pass quiz + practice"}</button>
            </div>
          </article>`;
      }).join("")}
    </section>`;
}

function renderStudy() {
  const sessions = [...state.studySessions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const attempts = [...state.quizAttempts].sort((a, b) => new Date(b.date) - new Date(a.date));
  const activeRoadmap = getActiveRoadmap();
  document.getElementById("app").innerHTML = `
    <section class="grid stats">
      <article class="card"><div class="stat-value">${state.studySessions.length}</div><div class="stat-label">Study sessions</div></article>
      <article class="card"><div class="stat-value">${totalMinutes()}</div><div class="stat-label">Total minutes</div></article>
      <article class="card"><div class="stat-value">${currentWeekSessions().length}</div><div class="stat-label">Sessions this week</div></article>
      <article class="card"><div class="stat-value">${(currentWeekSessions().reduce((sum, item) => sum + item.confidence, 0) / (currentWeekSessions().length || 1)).toFixed(1)}</div><div class="stat-label">Average confidence</div></article>
    </section>
    <section class="card" style="margin-top:18px">
      <div class="dialog-header">
        <div><p class="eyebrow">Your learning history</p><h2>Study Log</h2></div>
        <button class="button primary" id="open-study">+ Log session</button>
      </div>
      ${sessions.length ? `
        <table class="table">
          <thead><tr><th>Date</th><th>Topic</th><th>Minutes</th><th>Confidence</th><th>Takeaway</th></tr></thead>
          <tbody>${sessions.map(item => `
            <tr><td>${new Date(item.date).toLocaleDateString()}</td><td>${escapeHtml(item.topic)}</td><td>${item.minutes}</td><td>${item.confidence}/5</td><td>${escapeHtml(item.note)}</td></tr>
          `).join("")}</tbody>
        </table>` : `<div class="empty-state">No study sessions yet. Log your first session to start tracking progress.</div>`}
    </section>      <section class="card" style="margin-top:18px">
        <p class="eyebrow">Assessment evidence</p>
        <h2>Quiz Attempt History</h2>
        ${attempts.length ? `
          <table class="table">
            <thead><tr><th>Date</th><th>Module</th><th>Score</th><th>Result</th></tr></thead>
            <tbody>${attempts.map(attempt => {
              const module = activeRoadmap.find(item => item.id === attempt.moduleId);
              return `<tr><td>${new Date(attempt.date).toLocaleDateString()}</td><td>${escapeHtml(module?.title || attempt.moduleId)}</td><td>${attempt.correct}/${attempt.total} (${attempt.score}%)</td><td><span class="pill ${attempt.passed ? "success" : "warning"}">${attempt.passed ? "Passed" : "Needs revision"}</span></td></tr>`;
            }).join("")}</tbody>
          </table>` : `<div class="empty-state">No quiz attempts yet. Complete a module quiz to build evidence.</div>`}
      </section>
    </section>`;
}

function renderOnboarding() {
    const profile = state.profile || {};
    document.getElementById("app").innerHTML = `
      <section class="card">
        <p class="eyebrow">Personalize your journey</p>
        <h2>Tell the agent about your starting point</h2>
        <p>This local profile drives pacing recommendations and your diagnostic. It remains in this browser.</p>
        <form id="onboarding-form" class="profile-form">
          <label>Education or experience
            <input name="education" required maxlength="120" value="${escapeHtml(profile.education || "")}" placeholder="e.g. Computer science graduate">
          </label>
          <label>Programming experience
            <select name="experience" required>
              ${["Beginner", "Some experience", "Intermediate", "Advanced"].map(value => `<option ${profile.experience === value ? "selected" : ""}>${value}</option>`).join("")}
            </select>
          </label>
          <label>Weekly study time
            <select name="weeklyHours" required>
              ${[3, 5, 7, 10, 15].map(value => `<option value="${value}" ${Number(profile.weeklyHours) === value ? "selected" : ""}>${value} hours</option>`).join("")}
            </select>
          </label>
          <label>Learning interest
            <input name="interest" required maxlength="120" value="${escapeHtml(profile.interest || "")}" placeholder="e.g. Building useful AI systems">
          </label>
          <label>Starting confidence
            <input name="confidence" type="range" min="1" max="5" value="${profile.confidence || 3}">
          </label>
          <button class="button primary" type="submit">Save profile & continue</button>
        </form>
      </section>`;
}

function renderCareerTracks() {
    document.getElementById("app").innerHTML = `
      <section class="card">
        <p class="eyebrow">Career discovery</p>
        <h2>What do you want to become?</h2>
        <p>Choose your destination. We will create a complete basic-to-advanced roadmap with topics, step-by-step learning, practice, and 3–4 verified learning channels.</p>
        <div class="career-filter">
          <input id="career-search" type="search" placeholder="Search any career or goal...">
          <select id="career-category" aria-label="Career category">
            <option value="all">All categories</option>
            ${[...new Set(careerTracks.map(track => track.category))].map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}
          </select>
        </div>
      </section>
      <section class="grid three" style="margin-top:18px">
        ${careerTracks.map(track => `
          <article class="card track-card ${state.goalSelected && state.selectedTrack === track.id ? "selected" : ""}" data-track-card data-category="${escapeHtml(track.category)}" data-name="${escapeHtml(track.name.toLowerCase())}">
            ${state.goalSelected && state.selectedTrack === track.id ? `<span class="pill success">Current goal</span>` : ""}
            <h3>${escapeHtml(track.name)}</h3>
            <p>${escapeHtml(track.description)}</p>
            <span class="pill success">Roadmap: ${escapeHtml(track.reviewStatus || "source-backed")}</span>
            <div class="track-detail"><strong>Prerequisites</strong><span>${escapeHtml(track.prerequisites)}</span></div>
            <div class="track-detail"><strong>Typical work</strong><span>${escapeHtml(track.work)}</span></div>
            <div class="track-detail"><strong>Portfolio project</strong><span>${escapeHtml(track.project)}</span></div>
            <div class="tag-list">${track.skills.map(skill => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}</div>
            <button class="button ${state.goalSelected && state.selectedTrack === track.id ? "ghost" : "primary"}" data-track-select="${track.id}" ${state.goalSelected && state.selectedTrack === track.id ? "disabled" : ""}>${state.goalSelected && state.selectedTrack === track.id ? "Selected" : "Choose this track"}</button>
          </article>`).join("")}
      </section>
      <section class="card" style="margin-top:18px">
          <p class="eyebrow">Create a custom destination</p>
          <h2>My goal is not listed</h2>
          <p>Add any career, government exam, private role, or personal learning destination. The agent creates a sequenced starter roadmap and goal-specific assessments.</p>
          <form id="custom-track-form" class="custom-track-form">
            <input name="goal" required maxlength="80" placeholder="e.g. UPSC IPS, Fashion Designer, Entrepreneur">
            <button class="button primary" type="submit">Create my roadmap</button>
          </form>
      </section>`;
}

function renderMembers() {
  document.getElementById("app").innerHTML = `
    <section class="card">
      <p class="eyebrow">Separate learner journeys</p>
      <h2>Register a new member</h2>
      <p>Each member receives a private roadmap, progress, assessments, practice, and project evidence in this browser.</p>
      <form id="member-form" class="member-form">
        <input name="name" required maxlength="60" placeholder="Learner name">
        <input name="email" required type="email" maxlength="120" placeholder="Email address">
        <select name="goal" required>
          ${careerTracks.map(track => `<option value="${track.id}">${escapeHtml(track.name)} — ${escapeHtml(track.category)}</option>`).join("")}
        </select>
        <button class="button primary" type="submit">Create member journey</button>
      </form>
    </section>
    <section class="card" style="margin-top:18px">
      <p class="eyebrow">Member switcher</p>
      <h2>${appStore.members.length} learner${appStore.members.length === 1 ? "" : "s"}</h2>
      <div class="member-list">
        ${appStore.members.map(member => `
          <div class="member-row ${member.id === appStore.activeMemberId ? "active" : ""}">
            <div><strong>${escapeHtml(member.name)}</strong><small>${escapeHtml(member.email)}</small></div>
            <span class="pill">${escapeHtml(careerTracks.find(track => track.id === appStore.memberData[member.id]?.selectedTrack)?.name || "Custom goal")}</span>
            <button class="button ${member.id === appStore.activeMemberId ? "ghost" : "primary"}" data-switch-member="${member.id}" ${member.id === appStore.activeMemberId ? "disabled" : ""}>${member.id === appStore.activeMemberId ? "Active" : "Open"}</button>
          </div>`).join("")}
      </div>
    </section>`;
}

function renderDiagnostic() {
    const latest = state.diagnosticAttempts[state.diagnosticAttempts.length - 1];
    const questions = getDiagnosticQuestions();
    document.getElementById("app").innerHTML = `
      <section class="card">
        <p class="eyebrow">Baseline skill assessment</p>
        <h2>Find your starting level</h2>
        <p>Six questions cover beginner, intermediate, and advanced concepts. Results help personalize your next action.</p>
        ${latest ? `<div class="diagnostic-result"><strong>${latest.level}</strong><span>${latest.score}% — ${latest.correct}/6 correct</span></div>` : ""}
      </section>
      <form id="diagnostic-form" class="card" style="margin-top:18px">
        ${questions.map((question, index) => `
          <fieldset class="quiz-question">
            <legend>${index + 1}. <span class="pill">${question.level}</span> ${escapeHtml(question.text)}</legend>
            ${question.options.map((option, optionIndex) => `<label><input type="radio" name="diagnostic-${index}" value="${optionIndex}" required> ${escapeHtml(option)}</label>`).join("")}
          </fieldset>`).join("")}
        <button class="button primary" type="submit">Submit diagnostic</button>
      </form>`;
}

function renderProjects() {
    const track = careerTracks.find(item => item.id === state.selectedTrack) || careerTracks[0];
    const brief = projectBriefs[state.selectedTrack] || {
      title: track.project,
      description: `Build a concrete portfolio evidence project for ${track.name}.`,
      milestones: track.modules.slice(0, 4).map(item => `Complete ${item.title || item}`)
    };
    const submission = state.projectSubmission?.trackId === state.selectedTrack ? state.projectSubmission : null;
    const reviewStatus = submission?.reviewStatus || "not-submitted";
    const rubricScore = submission
      ? Math.min(100, 25 + (submission.summary?.length >= 120 ? 25 : 10) + (submission.link ? 20 : 0) + (submission.milestones?.length || 0) * 7)
      : 0;
    document.getElementById("app").innerHTML = `
      <section class="card project-hero">
        <p class="eyebrow">${escapeHtml(track.name)} portfolio project</p>
        <h2>${escapeHtml(brief.title)}</h2>
        <p>${escapeHtml(brief.description)}</p>
        <div class="project-warning">High-stakes claims require human review. This prototype records evidence but does not verify that code ran.</div>
        ${submission ? `<div class="rubric-feedback"><strong>Automatic rubric preview: ${rubricScore}%</strong><p>${rubricScore >= 80 ? "Strong evidence. Add a human-reviewed limitation and next step." : "Improve your summary, add a working project link, and complete more milestones."}</p></div>` : ""}
        ${submission ? `
          <div class="review-status review-${escapeHtml(reviewStatus)}">
            <strong>Human review status: ${escapeHtml(reviewStatus.replaceAll("-", " "))}</strong>
            <p>${reviewStatus === "pending" ? "Your evidence is queued for reviewer assessment." : reviewStatus === "approved" ? "A reviewer approved the evidence." : "Request human review for consequential claims."}</p>
            ${reviewStatus === "not-requested" || reviewStatus === "not-submitted" ? `<button class="button primary" data-request-review type="button">Request human review</button>` : ""}
          </div>` : ""}
      </section>
      <section class="grid two" style="margin-top:18px">
        <article class="card">
          <p class="eyebrow">Milestones</p>
          <h2>Project plan</h2>
          <div class="milestone-list">${brief.milestones.map((item, index) => `<div><span>${index + 1}</span>${escapeHtml(item)}</div>`).join("")}</div>
        </article>
        <article class="card">
          <p class="eyebrow">Transparent rubric</p>
          <h2>What good evidence looks like</h2>
          <ul class="rubric-list">
            <li>Clear problem and success metric</li>
            <li>Reproducible setup and data/source notes</li>
            <li>Baseline comparison and limitations</li>
            <li>Honest reflection and next improvement</li>
          </ul>
        </article>
      </section>
      <form id="project-form" class="card" style="margin-top:18px">
        <p class="eyebrow">Submission evidence</p>
        <h2>${submission ? "Update your project" : "Submit your project"}</h2>
        <label>Project link or repository
          <input name="link" required type="url" value="${escapeHtml(submission?.link || "")}" placeholder="https://github.com/...">
        </label>
        <label>What did you build and learn?
          <textarea name="summary" required maxlength="500" placeholder="Describe evidence, methods, results, and limitations...">${escapeHtml(submission?.summary || "")}</textarea>
        </label>
        <label>Completed milestones</label>
        <div class="milestone-checks">
          ${brief.milestones.map((item, index) => `<label><input type="checkbox" name="milestone" value="${index}" ${submission?.milestones?.includes(String(index)) ? "checked" : ""}> ${escapeHtml(item)}</label>`).join("")}
        </div>
        <button class="button primary" type="submit">${submission ? "Update evidence" : "Save project evidence"}</button>
      </form>`;
}

function generateMentorResponse(prompt, mode) {
  const next = nextModule();
  const context = next?.title || "your current learning topic";
  const text = prompt.toLowerCase();
  let answer;
  if (text.includes("overfit")) {
      answer = "Overfitting happens when a model learns training noise instead of the stable pattern. Compare training and validation performance, then use regularization, simpler models, or more varied data.";
  } else if (text.includes("attention")) {
      answer = "Attention computes relevance weights between queries, keys, and values. It lets a model focus on the most useful context instead of treating every token equally.";
  } else if (text.includes("derivative")) {
      answer = "A derivative describes the instantaneous rate of change. In learning, gradients tell a model which direction to change parameters to reduce loss.";
  } else if (text.includes("matrix") || text.includes("eigen")) {
      answer = "A matrix represents a linear transformation or a table of values. Eigenvectors are directions that a transformation stretches without changing direction.";
  } else if (text.includes("experiment") || text.includes("baseline")) {
      answer = "Start with a hypothesis, a fair baseline, a fixed metric, and controlled variables. Report seeds, data splits, uncertainty, and limitations.";
  } else {
      answer = `For "${context}", start by explaining the core idea in one sentence, then connect it to a real example. Identify one confusing term and ask a specific question about it.`;
  }
  if (mode === "hint") return `Hint: ${answer.split(".")[0]}. Try to explain the next step without opening the full answer.`;
  if (mode === "example") return `Example: ${answer} Then apply it to a tiny dataset or a simple two-step scenario.`;
  if (mode === "practice") return `Practice prompt: ${answer} Now create one question you can answer without notes, then check it against the explanation.`;
  if (mode === "check") return `Check: ${answer} Verify this with a reviewed source and state any uncertainty.`;
  return answer;
}

async function getMentorResponse(prompt, mode) {
  const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
  if (!account?.serverAccountId) return generateMentorResponse(prompt, mode);
  try {
    const response = await serverRequest("/api/mentor", {
      method: "POST",
      body: JSON.stringify({
        prompt,
        mode,
        context: nextModule()?.title || "current roadmap"
      })
    });
    return response.answer;
  } catch (error) {
    console.warn("Server mentor unavailable; using local mentor.", error);
    return generateMentorResponse(prompt, mode);
  }
}

function handleAuthQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const verifyToken = params.get("verify");
  const resetToken = params.get("reset");
  if (verifyToken) {
    document.getElementById("verify-dialog").showModal();
    document.querySelector("#verify-form [name='token']").value = verifyToken;
  }
  if (resetToken) {
    document.querySelector('[data-auth-mode="reset"]').click();
    document.querySelector("#reset-form [name='token']").value = resetToken;
  }
}

function renderMentor() {
  const next = nextModule();
  document.getElementById("app").innerHTML = `
      <section class="card mentor-header">
        <p class="eyebrow">Context-aware study mentor</p>
        <h2>Ask about ${escapeHtml(next?.title || "your learning")}</h2>
        <p>This local mentor gives progressive explanations, hints, examples, and practice prompts using your current roadmap context.</p>
      </section>
      <section class="card mentor-chat" style="margin-top:18px">
        <div class="mentor-messages">
          ${state.mentorMessages.length ? state.mentorMessages.map(message => `
            <div class="mentor-message ${message.role}">
              <small>${message.role === "user" ? "You" : "Study Mentor"}</small>
              <p>${escapeHtml(message.text)}</p>
            </div>`).join("") : `<div class="empty-state">Ask a question or choose a quick prompt below.</div>`}
        </div>
        <div class="quick-prompts">
          <button class="button ghost" data-mentor-prompt="Explain overfitting">Explain overfitting</button>
          <button class="button ghost" data-mentor-prompt="Give me a hint for attention">Hint: attention</button>
          <button class="button ghost" data-mentor-prompt="Create a practice question about experiments">Practice: experiments</button>
        </div>
        <form id="mentor-form" class="mentor-form">
          <select name="mode" aria-label="Mentor mode">
            <option value="explain">Explain</option>
            <option value="hint">Hint</option>
            <option value="example">Example</option>
            <option value="practice">Practice</option>
            <option value="check">Verify / uncertainty</option>
          </select>
          <input name="prompt" required maxlength="240" placeholder="Ask about a concept...">
          <button class="button primary" type="submit">Ask</button>
        </form>
      </section>`;
}

function renderPractice() {
  const selectedTrack = careerTracks.find(item => item.id === state.selectedTrack) || careerTracks[0];
  const activeRoadmap = getActiveRoadmap();
  document.getElementById("app").innerHTML = `
    <section class="card">
      <p class="eyebrow">Practice modules</p>
      <h2>Solve problems in the same sequence</h2>
      <p>Each module unlocks after the previous roadmap step is completed. Practice scores are saved separately from quiz scores.</p>
    </section>
    <section class="grid two" style="margin-top:18px">
      ${activeRoadmap.map((module, index) => {
        const locked = !isModuleUnlocked(index);
        const score = state.practiceScores[module.id];
        return `
          <article class="card practice-card ${locked ? "locked" : ""}">
            <span class="pill">${index + 1}. ${locked ? "Locked" : "Available"}</span>
            ${score ? `<span class="pill ${score.score >= 75 ? "success" : "warning"}" style="float:right">Practice ${score.score}%</span>` : ""}
            <h3 style="margin-top:16px">${escapeHtml(module.title)}</h3>
            <p>${(module.practice || practiceProblems[module.id] || []).length} application problems with answer hints.</p>
            <button class="button primary" data-practice="${module.id}" ${locked ? "disabled" : ""}>${score ? "Practice again" : "Start practice"}</button>
            <button class="button ghost" data-timed-practice="${module.id}" ${locked ? "disabled" : ""}>Timed 30-minute mock</button>
            ${locked ? `<small>Complete the previous roadmap step to unlock.</small>` : ""}
          </article>`;
      }).join("")}
    </section>
    <section class="card" style="margin-top:18px">
      <p class="eyebrow">Verified previous-year questions</p>
      <h2>Official-source question bank</h2>
      <div id="verified-pyq-list" class="verified-pyq-list">
        <p>Loading verified questions...</p>
      </div>
    </section>`;
  loadVerifiedPYQs(selectedTrack.id);
}

async function loadVerifiedPYQs(trackId) {
  try {
    const response = await serverRequest(`/api/verified-pyqs?track_id=${encodeURIComponent(trackId)}`);
    verifiedPYQs = response.questions || [];
  } catch {
    verifiedPYQs = [];
  }
  const container = document.getElementById("verified-pyq-list");
  if (!container) return;
  container.innerHTML = verifiedPYQs.length
    ? verifiedPYQs.slice(0, 10).map(question => `
        <article class="verified-pyq">
          <span class="pill">${escapeHtml(question.exam)} — ${escapeHtml(question.year)}</span>
          <h3>${escapeHtml(question.question)}</h3>
          <p>${escapeHtml(question.explanation)}</p>
          <a href="${escapeHtml(question.source_url)}" target="_blank" rel="noopener noreferrer">Official source ↗</a>
        </article>`).join("")
    : `<p>No verified previous-year questions have been imported for this role yet. Generated practice questions remain separate.</p>`;
}

function renderTodos() {
  const todos = [...state.todos].sort((a, b) => Number(a.done) - Number(b.done) || b.createdAt - a.createdAt);
  document.getElementById("app").innerHTML = `
    <section class="card">
      <p class="eyebrow">Personal action plan</p>
      <h2>My To-Do List</h2>
      <p>Add the exact actions you need to complete. Your list is saved in this browser.</p>
      <form id="todo-form" class="todo-form">
        <input id="todo-text" required maxlength="120" placeholder="e.g. Review eigenvectors for 20 minutes">
        <button class="button primary" type="submit">Add task</button>
      </form>
    </section>
    <section class="card" style="margin-top:18px">
      <div class="dialog-header">
        <div><p class="eyebrow">Tasks</p><h2>${state.todos.filter(item => !item.done).length} remaining</h2></div>
        <span class="pill">${state.todos.filter(item => item.done).length} completed</span>
      </div>
      ${todos.length ? `
        <div class="todo-list">
          ${todos.map(item => `
            <div class="todo-item ${item.done ? "done" : ""}">
              <button class="todo-check" data-todo-toggle="${item.id}" aria-label="${item.done ? "Reopen" : "Complete"} task">${item.done ? "✓" : ""}</button>
              <span>${escapeHtml(item.text)}</span>
              <button class="todo-delete" data-todo-delete="${item.id}" aria-label="Delete task">×</button>
            </div>`).join("")}
        </div>` : `<div class="empty-state">No tasks yet. Add one action above.</div>`}
    </section>`;
}

function renderInterviews() {
  const track = careerTracks.find(item => item.id === state.selectedTrack) || careerTracks[0];
  const questions = getInterviewQuestions();
  document.getElementById("app").innerHTML = `
    <section class="card">
      <p class="eyebrow">${escapeHtml(track.name)} interview prep</p>
      <h2>Practice the questions that reveal your depth</h2>
      <p>Use the answer hints as a checklist. Try to explain each idea aloud before opening the hint.</p>
    </section>
    <section class="grid two" style="margin-top:18px">
      ${questions.map(([question, hint], index) => `
        <article class="card">
          <span class="pill">Question ${index + 1}</span>
          <h3 style="margin-top:14px">${escapeHtml(question)}</h3>
          <details><summary>Show answer checklist</summary><p>${escapeHtml(hint)}</p></details>
        </article>`).join("")}
    </section>`;
}

function setView(view) {
  state.view = view;
  saveState();
  const selectedTrack = careerTracks.find(item => item.id === state.selectedTrack);
  const titles = {
    dashboard: ["Overview", "Welcome back"],
    members: ["Member accounts", "Learner Journeys"],
    onboarding: ["Personalization", "Build My Learning Profile"],
    careerTracks: ["Career discovery", "Compare Career Tracks"],
    diagnostic: ["Skill baseline", "Diagnostic Assessment"],
    mentor: ["Personal tutor", "AI Study Mentor"],
    roadmap: ["Career plan", state.selectedTrack === "researcher" ? "My AI Researcher Roadmap" : `${selectedTrack?.name || "Career"} Roadmap Template`],
    study: ["Learning history", "Track every study session"],
    practice: ["Problem solving", "Practice Modules"],
    todos: ["Daily plan", "My To-Do List"],
    projects: ["Portfolio evidence", "Project Workspace"],
    interviews: ["Career preparation", "Interview Questions"]
  };
  document.getElementById("header-eyebrow").textContent = titles[view][0];
  document.getElementById("page-title").textContent = titles[view][1];
  document.querySelectorAll(".nav-button").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  document.querySelectorAll(".nav-button").forEach(button => {
    if (button.dataset.view === view) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const renderers = {
    dashboard: renderDashboard,
    members: renderMembers,
    onboarding: renderOnboarding,
    careerTracks: renderCareerTracks,
    diagnostic: renderDiagnostic,
    mentor: renderMentor,
    roadmap: renderRoadmap,
    study: renderStudy,
    practice: renderPractice,
    todos: renderTodos,
    projects: renderProjects,
    interviews: renderInterviews
  };
  renderers[view]();
}

function updateSidebar() {
  const percent = progressPercent();
  const track = careerTracks.find(item => item.id === state.selectedTrack);
  document.getElementById("sidebar-progress").style.width = `${percent}%`;
  document.getElementById("sidebar-progress-label").textContent = `${percent}% complete`;
  document.getElementById("sidebar-goal-name").textContent = track?.name || "AI Researcher";
}

function openModuleDetails(moduleId) {
  const module = getActiveRoadmap().find(item => item.id === moduleId);
  if (!module) return;
  const learningPlan = getModuleLearningPlan(module);
  const selectedTrack = careerTracks.find(item => item.id === state.selectedTrack) || careerTracks[0];
  const topicSummary = topicCompletionSummary(module);
  document.getElementById("module-dialog-title").textContent = module.title;
  document.getElementById("module-dialog-content").innerHTML = `
    <p class="module-dialog-description">${escapeHtml(module.description)}</p>
    <div class="module-callout"><strong>What you will achieve</strong><p>${escapeHtml(learningPlan.outcomes)}</p></div>
    <div class="topic-progress">
      <div class="progress-track"><span style="width:${topicSummary.percent}%"></span></div>
      <small>${topicSummary.completed}/${topicSummary.total} topics completed</small>
    </div>
    <section>
      <p class="eyebrow">Topics to learn</p>
      <div class="topic-grid">
        ${learningPlan.topicDetails.map((detail, index) => `
          <div class="topic-item topic-${detail.level.toLowerCase()}"><span>${index + 1}</span><div><small>${escapeHtml(detail.level)}</small><strong>${escapeHtml(detail.title)}</strong><p>${escapeHtml(detail.description)}</p></div></div>`).join("")}
      </div>
    </section>
    <section style="margin-top:22px">
      <p class="eyebrow">Topic notes</p>
      <div class="topic-note-list">
        ${learningPlan.topicDetails.map((detail, index) => `
          <article class="topic-note topic-${detail.level.toLowerCase()}">
            <span>${index + 1}</span>
            <div>
              <h3>${escapeHtml(detail.title)} — ${escapeHtml(detail.level)}</h3>
              <p><strong>Core note:</strong> ${escapeHtml(detail.note.core)}</p>
              <p><strong>How to study:</strong> ${escapeHtml(detail.note.action)}</p>
              <ul>${detail.note.keyPoints.map(point => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
              <p><strong>Example:</strong> ${escapeHtml(detail.note.example)}</p>
              <p><strong>Common mistake:</strong> ${escapeHtml(detail.note.mistake)}</p>
            </div>
          </article>`).join("")}
      </div>
    </section>
    <section style="margin-top:22px">
      <p class="eyebrow">Step-by-step study process</p>
      <div class="learning-steps">
        ${learningPlan.learningSteps.map((step, index) => `
          <div class="learning-step">
            <span>${index + 1}</span>
            <div><strong>${escapeHtml(step.title)}</strong><p>${escapeHtml(step.detail)}</p></div>
          </div>`).join("")}
      </div>
    </section>
    <section style="margin-top:22px">
      <p class="eyebrow">What to learn</p>
      <div class="lesson-content detail">
        ${learningPlan.lessonContent.map(item => `<p>${escapeHtml(item)}</p>`).join("")}
      </div>
    </section>
    ${module.resources?.length ? `
      <section style="margin-top:22px">
        <p class="eyebrow">Where to learn</p>
        <div class="resource-list">${renderResourceList(module.resources)}</div>
        <p class="resource-disclaimer">Ratings are editorial estimates based on usefulness, reach, and learning format. Verify current popularity and availability before choosing.</p>
      </section>` : `
      <section style="margin-top:22px">
        <p class="eyebrow">Where to learn</p>
        <p>Use a reviewed official source, recognized course, or trusted textbook. Verify the latest syllabus before studying.</p>
        <a class="resource-search" href="https://www.google.com/search?q=${encodeURIComponent(`${selectedTrack.name} ${module.title} official course`)}" target="_blank" rel="noopener noreferrer">Search trusted learning resources ↗</a>
      </section>`}
    <section style="margin-top:22px">
      <p class="eyebrow">Previous-year questions / problems</p>
      <p>Use official papers for government exams, or problem/case-study sources for private and professional roles.</p>
      <a class="resource-search" href="${escapeHtml(module.previousYearUrl || `https://www.google.com/search?q=${encodeURIComponent(`${selectedTrack.name} ${module.title} previous year questions`)}`)}" target="_blank" rel="noopener noreferrer">${escapeHtml(module.previousYearLabel || "Search previous-year questions / problems")} ↗</a>
    </section>
    <section style="margin-top:22px">
      <p class="eyebrow">Learn one topic at a time</p>
      <div class="topic-sequence">
        ${learningPlan.topicDetails.map((detail, index) => `
          <div class="topic-sequence-item ${isTopicCompleted(module.id, index) ? "completed" : ""}">
            <span>${index + 1}</span>
            <div><strong>${escapeHtml(detail.title)}</strong><small>${escapeHtml(detail.level)}</small><p>${escapeHtml(detail.description)}</p></div>
            <button class="button ${isTopicCompleted(module.id, index) ? "ghost" : "success"}" data-topic-toggle="${module.id}:${index}">
              ${isTopicCompleted(module.id, index) ? "Completed ✓" : "Mark topic complete"}
            </button>
          </div>`).join("")}
      </div>
    </section>
    <section style="margin-top:22px">
      <p class="eyebrow">Mind map</p>
      ${buildMindMap(module, learningPlan)}
    </section>
    <div class="module-dialog-footer">
      <button class="button ghost" data-module-practice="${module.id}">Practice this module</button>
      <button class="button primary" data-module-quiz="${module.id}">Take module quiz</button>
    </div>`;
  document.getElementById("module-dialog").showModal();
}

function openQuiz(moduleId) {
  const activeRoadmap = getActiveRoadmap();
  const module = activeRoadmap.find(item => item.id === moduleId);
  const moduleIndex = activeRoadmap.findIndex(item => item.id === moduleId);
  if (!isModuleUnlocked(moduleIndex)) {
    showToast("Complete the previous roadmap step first.");
    return;
  }
  activeModuleId = moduleId;
  activeMode = "quiz";
  document.getElementById("quiz-title").textContent = module.title;
  document.getElementById("quiz-content").innerHTML = moduleQuizQuestions(module).map((question, index) => `
    <fieldset class="quiz-question">
      <legend>${index + 1}. <span class="pill">${question.level}</span> ${escapeHtml(question.text)}</legend>
      ${question.options.map((option, optionIndex) => `
        <label><input type="radio" name="q-${index}" value="${optionIndex}" required> ${escapeHtml(option)}</label>
      `).join("")}
    </fieldset>`).join("");
  document.getElementById("quiz-dialog").showModal();
}

function openPractice(moduleId) {
  const activeRoadmap = getActiveRoadmap();
  const module = activeRoadmap.find(item => item.id === moduleId);
  const moduleIndex = activeRoadmap.findIndex(item => item.id === moduleId);
  if (!isModuleUnlocked(moduleIndex)) {
    showToast("Complete the previous roadmap step first.");
    return;
  }
  activeModuleId = moduleId;
  activeMode = "practice";
  activeTimedExam = arguments[1] === true;
  document.getElementById("quiz-title").textContent = `${module.title} Practice`;
  const problems = module.practice || practiceProblems[moduleId] || [];
  document.getElementById("quiz-content").innerHTML = problems.map((problem, index) => `
    <fieldset class="quiz-question">
      <legend>${index + 1}. <span class="pill">${escapeHtml(problem.level || "Practice")}</span> ${escapeHtml(problem.prompt)}</legend>
      ${problem.source ? `<div class="question-source">${escapeHtml(problem.source)}${problem.sourceNote ? ` — ${escapeHtml(problem.sourceNote)}` : ""}${problem.sourceLink ? ` <a href="${escapeHtml(problem.sourceLink)}" target="_blank" rel="noopener noreferrer">Official previous-year search ↗</a>` : ""}</div>` : ""}
      ${problem.options.map((option, optionIndex) => `
        <label><input type="radio" name="q-${index}" value="${optionIndex}" required> ${escapeHtml(option)}</label>
      `).join("")}
      <details><summary>Hint</summary><p>${escapeHtml(problem.hint)}</p></details>
    </fieldset>`).join("");
  document.getElementById("quiz-timer").textContent = "";
  if (activeTimedExam) {
    examEndTime = Date.now() + 30 * 60 * 1000;
    startExamTimer();
  }
  document.getElementById("quiz-dialog").showModal();
}

function startExamTimer() {
  clearInterval(examTimerId);
  const timer = document.getElementById("quiz-timer");
  const update = () => {
    const remaining = Math.max(0, examEndTime - Date.now());
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    timer.textContent = `Time remaining: ${minutes}:${String(seconds).padStart(2, "0")}`;
    if (remaining <= 0) {
      clearInterval(examTimerId);
      document.getElementById("submit-quiz").click();
    }
  };
  update();
  examTimerId = setInterval(update, 1000);
}

function submitQuiz(event) {
  event.preventDefault();
  const module = getActiveRoadmap().find(item => item.id === activeModuleId);
  const questions = activeMode === "practice"
    ? (module.practice || practiceProblems[module.id] || [])
    : moduleQuizQuestions(module);
  const selected = questions.map((_, index) => document.querySelector(`input[name="q-${index}"]:checked`)?.value);
  if (selected.some(value => value === undefined)) {
    if (activeTimedExam && Date.now() >= examEndTime) {
      showToast("Time expired. Submit the questions you answered.");
      selected.forEach((value, index) => {
        if (value === undefined) selected[index] = "-1";
      });
    } else {
    showToast("Please answer every question.");
    return;
    }
  }
  const correct = questions.filter((question, index) => Number(selected[index]) === question.answer).length;
  const score = Math.round((correct / questions.length) * 100);
  if (activeMode === "practice") {
    state.practiceScores[module.id] = { score, date: new Date().toISOString() };
  } else {
    state.quizScores[module.id] = { score, date: new Date().toISOString() };
    state.quizAttempts.push({
      moduleId: module.id,
      score,
      correct,
      total: questions.length,
      passed: score >= 83,
      date: new Date().toISOString()
    });
  }
  saveState();
  completeModuleIfReady(module);
  document.getElementById("quiz-content").innerHTML = `
    <div class="quiz-result ${score < 75 ? "failed" : ""}">
      ${score >= 75 ? "Great work!" : "Keep studying!"} You scored ${score}% (${correct}/${questions.length} correct).
    </div>
    <p>${activeMode === "practice"
      ? (score >= 75 ? "You solved the problems confidently." : "Review the hints and try the problems again.")
      : (score >= 83
        ? ((state.practiceScores[module.id]?.score || 0) >= 75
          ? "You passed the quiz and completed the practice. This module is complete."
          : "Quiz passed. Complete the practice module to finish this step.")
        : "Review the missed concepts and retry. A pass requires 5 of 6 correct.")}</p>`;
  document.getElementById("quiz-content").insertAdjacentHTML("beforeend", `
    <div class="answer-review">
      ${questions.map((question, index) => `
        <div class="answer-review-item ${Number(selected[index]) === question.answer ? "correct" : "incorrect"}">
          <strong>${index + 1}. ${Number(selected[index]) === question.answer ? "Correct" : "Review"}</strong>
          <p>${escapeHtml(questionExplanation(question))}</p>
        </div>`).join("")}
    </div>`);
  document.getElementById("submit-quiz").hidden = true;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("main-nav").addEventListener("click", event => {
  const button = event.target.closest("[data-view]");
  if (button) setView(button.dataset.view);
});

document.getElementById("app").addEventListener("click", async event => {
  const quizButton = event.target.closest("[data-quiz]");
  const practiceButton = event.target.closest("[data-practice]");
  const timedPracticeButton = event.target.closest("[data-timed-practice]");
  const toggleButton = event.target.closest("[data-toggle]");
  const goButton = event.target.closest("[data-go]");
  const trackButton = event.target.closest("[data-track-select]");
  const switchMemberButton = event.target.closest("[data-switch-member]");
  const requestReviewButton = event.target.closest("[data-request-review]");
  const moduleDetailsButton = event.target.closest("[data-module-details]");
  const mentorPrompt = event.target.closest("[data-mentor-prompt]");
  const todoToggle = event.target.closest("[data-todo-toggle]");
  const todoDelete = event.target.closest("[data-todo-delete]");
  if (quizButton) openQuiz(quizButton.dataset.quiz);
  if (practiceButton) openPractice(practiceButton.dataset.practice);
  if (timedPracticeButton) openPractice(timedPracticeButton.dataset.timedPractice, true);
  if (moduleDetailsButton) openModuleDetails(moduleDetailsButton.dataset.moduleDetails);
  if (trackButton) {
    const track = careerTracks.find(item => item.id === trackButton.dataset.trackSelect);
    state.goalSelected = true;
    state.profile = state.profile || { education: "", experience: "Beginner", weeklyHours: 5, interest: "", confidence: 3 };
    state.profile.interest = track?.name || trackButton.dataset.trackSelect;
    activateTrack(trackButton.dataset.trackSelect);
    updateSidebar();
    setView("roadmap");
    showToast(`Roadmap created for ${track?.name || "your goal"}.`);
  }
  if (switchMemberButton) switchMember(switchMemberButton.dataset.switchMember);
  if (requestReviewButton && state.projectSubmission) {
    state.projectSubmission.reviewStatus = "pending";
    state.projectSubmission.reviewRequestedAt = new Date().toISOString();
    saveState();
    const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
    if (account?.serverAccountId) {
      try {
        await serverRequest("/api/project-review", {
          method: "POST",
          body: JSON.stringify({ track_id: state.selectedTrack })
        });
      } catch (error) {
        console.warn("Server review request unavailable; browser request remains saved.", error);
      }
    }
    renderProjects();
    showToast("Human review requested.");
  }
  if (mentorPrompt) {
    const input = document.querySelector("#mentor-form input[name='prompt']");
    input.value = mentorPrompt.dataset.mentorPrompt;
    input.focus();
  }
  if (toggleButton) {
    const id = toggleButton.dataset.toggle;
    if (state.completedModules.includes(id)) {
      state.completedModules = state.completedModules.filter(item => item !== id);
      saveState();
      renderRoadmap();
      showToast("Module reopened.");
    } else {
      openQuiz(id);
      showToast("Pass the quiz and practice module to complete this step.");
    }
  }
  if (goButton) setView(goButton.dataset.go);
  if (todoToggle) {
    const todo = state.todos.find(item => item.id === todoToggle.dataset.todoToggle);
    if (todo) {
      todo.done = !todo.done;
      saveState();
      renderTodos();
    }
  }
  if (todoDelete) {
    state.todos = state.todos.filter(item => item.id !== todoDelete.dataset.todoDelete);
    saveState();
    renderTodos();
  }
  if (event.target.id === "open-study") document.getElementById("study-dialog").showModal();
});

document.getElementById("module-dialog").addEventListener("click", event => {
  if (event.target.id === "close-module-dialog") {
    document.getElementById("module-dialog").close();
    return;
  }
  const quizButton = event.target.closest("[data-module-quiz]");
  const practiceButton = event.target.closest("[data-module-practice]");
  const topicButton = event.target.closest("[data-topic-toggle]");
  if (topicButton) {
    const [moduleId, topicIndex] = topicButton.dataset.topicToggle.split(":");
    const module = getActiveRoadmap().find(item => item.id === moduleId);
    toggleTopicCompletion(moduleId, Number(topicIndex));
    completeModuleIfReady(module);
    document.getElementById("module-dialog").close();
    openModuleDetails(moduleId);
    showToast(isTopicCompleted(moduleId, Number(topicIndex)) ? "Topic marked complete." : "Topic reopened.");
  }
  if (quizButton) {
    document.getElementById("module-dialog").close();
    openQuiz(quizButton.dataset.moduleQuiz);
  }
  if (practiceButton) {
    document.getElementById("module-dialog").close();
    openPractice(practiceButton.dataset.modulePractice);
  }
});

document.getElementById("app").addEventListener("submit", async event => {
  event.preventDefault();
  if (event.target.id === "todo-form") {
  const input = document.getElementById("todo-text");
  const text = input.value.trim();
  if (!text) return;
  state.todos.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    done: false,
    createdAt: Date.now()
  });
  saveState();
  renderTodos();
  showToast("Task added.");
    return;
  }
  if (event.target.id === "onboarding-form") {
    const form = new FormData(event.target);
    state.profile = {
      education: form.get("education").trim(),
      experience: form.get("experience"),
      weeklyHours: Number(form.get("weeklyHours")),
      interest: form.get("interest").trim(),
      confidence: Number(form.get("confidence"))
    };
    saveState();
    setView("diagnostic");
    showToast("Profile saved.");
    return;
  }
  if (event.target.id === "diagnostic-form") {
    const questions = getDiagnosticQuestions();
    const selected = questions.map((_, index) => document.querySelector(`input[name="diagnostic-${index}"]:checked`)?.value);
    if (selected.some(value => value === undefined)) {
      showToast("Please answer every diagnostic question.");
      return;
    }
    const correct = questions.filter((question, index) => Number(selected[index]) === question.answer).length;
    const score = Math.round((correct / questions.length) * 100);
    const level = score >= 83 ? "Advanced-ready" : score >= 67 ? "Intermediate" : "Beginner";
    state.diagnosticAttempts.push({ score, correct, total: questions.length, level, date: new Date().toISOString() });
    saveState();
    renderDiagnostic();
    showToast(`Diagnostic complete: ${level}.`);
    return;
  }
  if (event.target.id === "project-form") {
    const form = new FormData(event.target);
    state.projectSubmission = {
      link: form.get("link").trim(),
      summary: form.get("summary").trim(),
      milestones: form.getAll("milestone"),
      reviewStatus: "not-requested",
      trackId: state.selectedTrack,
      date: new Date().toISOString()
    };
    saveState();
    renderProjects();
    showToast("Project evidence saved.");
    return;
  }
  if (event.target.id === "mentor-form") {
    const form = new FormData(event.target);
    const prompt = form.get("prompt").trim();
    const mode = form.get("mode");
    state.mentorMessages.push({ role: "user", text: prompt, date: new Date().toISOString() });
    state.mentorMessages.push({ role: "mentor", text: await getMentorResponse(prompt, mode), date: new Date().toISOString() });
    saveState();
    renderMentor();
    return;
  }
  if (event.target.id === "custom-track-form") {
    const form = new FormData(event.target);
    const goal = form.get("goal").trim();
    if (!goal) return;
    createCustomTrack(goal);
    return;
  }
  if (event.target.id === "member-form") {
    const form = new FormData(event.target);
    const name = form.get("name").trim();
    const email = form.get("email").trim();
    const goalId = form.get("goal");
    if (!name || !email) return;
    registerMember(name, email, goalId);
  }
});

document.getElementById("app").addEventListener("input", event => {
  if (event.target.id !== "career-search") return;
  filterCareerCards();
});

document.getElementById("app").addEventListener("change", event => {
  if (event.target.id === "career-category") filterCareerCards();
});

function filterCareerCards() {
  const search = document.getElementById("career-search")?.value.toLowerCase() || "";
  const category = document.getElementById("career-category")?.value || "all";
  document.querySelectorAll("[data-track-card]").forEach(card => {
    const matchesSearch = card.dataset.name.includes(search);
    const matchesCategory = category === "all" || card.dataset.category === category;
    card.hidden = !(matchesSearch && matchesCategory);
  });
}

document.getElementById("quiz-form").addEventListener("submit", submitQuiz);
document.getElementById("quiz-dialog").addEventListener("close", () => {
  clearInterval(examTimerId);
  activeTimedExam = false;
  document.getElementById("quiz-timer").textContent = "";
  document.getElementById("submit-quiz").hidden = false;
  activeMode = "quiz";
  if (state.view === "roadmap") renderRoadmap();
  if (state.view === "practice") renderPractice();
});

document.getElementById("study-form").addEventListener("submit", event => {
  event.preventDefault();
  state.studySessions.push({
    topic: document.getElementById("study-topic").value.trim(),
    minutes: Number(document.getElementById("study-minutes").value),
    note: document.getElementById("study-note").value.trim(),
    confidence: Number(document.getElementById("study-confidence").value),
    date: new Date().toISOString()
  });
  saveState();
  document.getElementById("study-dialog").close();
  document.getElementById("study-form").reset();
  renderStudy();
  showToast("Study session saved.");
});

document.getElementById("reset-data").addEventListener("click", () => {
  if (!confirm("Delete this member's progress and study history?")) return;
  state = structuredClone(defaultState);
  appStore.memberData[appStore.activeMemberId] = state;
  saveState();
  setView("dashboard");
  showToast("Member data deleted.");
});

document.getElementById("export-data").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "personal-ai-study-agent-data.json";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Your learning data was exported.");
});

document.querySelectorAll(".auth-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    const mode = tab.dataset.authMode;
    document.querySelectorAll(".auth-tab").forEach(item => item.classList.toggle("active", item === tab));
    document.querySelectorAll(".auth-tab").forEach(item => item.setAttribute("aria-selected", item === tab ? "true" : "false"));
    document.getElementById("login-form").hidden = mode !== "login";
    document.getElementById("register-form").hidden = mode !== "register";
    document.getElementById("reset-form").hidden = mode !== "reset";
    authMessage("");
  });
});

document.getElementById("login-form").addEventListener("submit", async event => {
  event.preventDefault();
  try {
    await loginAccount(event.target);
  } catch (error) {
    authMessage("Login could not be completed. Please try again.");
    console.error("Login failed", error);
  }
});

document.getElementById("register-form").addEventListener("submit", async event => {
  event.preventDefault();
  try {
    await registerAccount(event.target);
  } catch (error) {
    authMessage("Registration could not be completed. Please try again.");
    console.error("Registration failed", error);
  }
});

document.getElementById("reset-form").addEventListener("submit", async event => {
  event.preventDefault();
  const values = new FormData(event.target);
  try {
    await serverRequest("/api/reset-password", {
      method: "POST",
      body: JSON.stringify({
        token: values.get("token").trim(),
        password: values.get("password")
      })
    });
    authMessage("Password reset successfully. You can login now.", true);
    document.querySelector('[data-auth-mode="login"]').click();
  } catch (error) {
    authMessage(error.message || "Password reset failed.");
  }
});

document.getElementById("request-reset").addEventListener("click", async () => {
  const identifier = document.querySelector("#login-form [name='identifier']").value.trim();
  if (!identifier) {
    authMessage("Enter your username or email first.");
    return;
  }
  try {
    const response = await serverRequest("/api/request-password-reset", {
      method: "POST",
      body: JSON.stringify({ identifier })
    });
    if (response.resetToken) {
      document.querySelector("#reset-form [name='token']").value = response.resetToken;
    }
    authMessage("If that account exists, reset instructions were prepared.", true);
    document.querySelector('[data-auth-mode="reset"]').click();
  } catch (error) {
    authMessage(error.message || "Reset request failed.");
  }
});

document.getElementById("logout").addEventListener("click", logoutAccount);

document.getElementById("logout-all").addEventListener("click", async () => {
  const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
  if (!account?.serverAccountId) return;
  try {
    await serverRequest("/api/logout-all", {
      method: "POST",
      body: JSON.stringify({})
    });
  } catch (error) {
    console.warn("Logout-all unavailable.", error);
  }
  appStore.activeSessionAccountId = null;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
  showAuthScreen();
  showToast("Logged out from all devices.");
});

window.addEventListener("online", () => {
  updateSyncStatus("syncing", "Back online...");
  flushPendingSync();
  navigator.serviceWorker?.ready.then(registration => {
    if (registration.sync) registration.sync.register("sync-study-data").catch(() => {});
  });
  showToast("Back online. Syncing learning data...");
});

window.addEventListener("offline", () => {
  updateSyncStatus("offline", "Offline - saved locally");
  showToast("Offline. Changes are saved locally and queued for sync.");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.warn("Service worker registration failed.", error);
    });
  });
}

navigator.serviceWorker?.addEventListener("message", event => {
  if (event.data?.type === "SYNC_STUDY_DATA") flushPendingSync();
});

document.getElementById("verify-email").addEventListener("click", () => {
  document.getElementById("verify-dialog").showModal();
});

document.getElementById("close-verify-dialog").addEventListener("click", () => {
  document.getElementById("verify-dialog").close();
});

document.getElementById("request-verification").addEventListener("click", async () => {
  const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
  if (!account?.serverAccountId) {
    showToast("Server account is unavailable. Browser account verification is not supported.");
    return;
  }
  try {
    const response = await serverRequest("/api/request-verification", {
      method: "POST",
      body: JSON.stringify({})
    });
    if (response.verificationToken) {
      document.querySelector("#verify-form [name='token']").value = response.verificationToken;
    }
    showToast(response.verificationToken ? "Verification token created." : "Verification request created.");
  } catch (error) {
    showToast(error.message || "Verification request failed.");
  }
});

document.getElementById("verify-form").addEventListener("submit", async event => {
  event.preventDefault();
  const token = new FormData(event.target).get("token").trim();
  try {
    await serverRequest("/api/verify-email", {
      method: "POST",
      body: JSON.stringify({ token })
    });
    document.getElementById("verify-dialog").close();
    showToast("Email verified.");
  } catch (error) {
    showToast(error.message || "Email verification failed.");
  }
});

document.getElementById("delete-account").addEventListener("click", async () => {
  if (!confirm("Delete this account and all learning data permanently?")) return;
  const account = appStore.accounts.find(item => item.id === appStore.activeSessionAccountId);
  try {
    if (account?.serverAccountId) {
      await serverRequest("/api/data", {
        method: "DELETE",
      });
    }
  } catch (error) {
    console.warn("Server account deletion unavailable.", error);
  }
  appStore.accounts = appStore.accounts.filter(item => item.id !== appStore.activeSessionAccountId);
  delete appStore.accountMemberMap[appStore.activeSessionAccountId];
  delete appStore.memberData[appStore.activeMemberId];
  appStore.members = appStore.members.filter(member => member.id !== appStore.activeMemberId);
  appStore.activeSessionAccountId = null;
  appStore.activeMemberId = appStore.members.find(member => member.id !== appStore.activeMemberId)?.id || null;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appStore));
  showAuthScreen();
  showToast("Account deleted.");
});

document.getElementById("notification-settings").addEventListener("click", openNotificationSettings);
document.getElementById("close-notification-dialog").addEventListener("click", () => {
  document.getElementById("notification-dialog").close();
});
document.getElementById("notification-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  const enabled = form.elements.enabled.checked;
  if (enabled && "Notification" in window && Notification.permission !== "granted") {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      showToast("Browser notification permission was not granted.");
      return;
    }
  }
  state.notifications = {
    enabled,
    time: form.elements.time.value,
    lastReminderDate: state.notifications.lastReminderDate || ""
  };
  saveState();
  document.getElementById("notification-dialog").close();
  showToast(enabled ? "Daily reminder enabled." : "Daily reminder disabled.");
});

setInterval(checkStudyReminder, 60 * 1000);

initializeAuth();
handleAuthQueryParams();
