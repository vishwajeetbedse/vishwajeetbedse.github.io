(function () {
  "use strict";

  var STORAGE_KEY = "vb_notebook_data_v1";
  var SUPA_CFG_KEY = "vb_notebook_supabase_cfg_v1";
  var SUPA_TOKEN_KEY = "vb_notebook_supabase_session_v1";
  var IS_FILE = window.location.protocol === "file:";

  var DEFAULT_DATA = {
    version: 1,
    updatedAt: "2026-12-28T16:45:00+05:30",
    profile: {
      name: "Vishwajeet Bedse",
      role: "Computer Engineering student, NMIMS Hyderabad",
      intro:
        "I am a 2nd-year undergrad writing mostly C, C++, Rust, Python, and TypeScript. I build small tools, browser extensions, and websites when something annoys me enough to fix it.",
      location: "Hyderabad, India",
      email: "vishwajeetbedse@gmail.com",
      githubUsername: "vishwajeetbedse",
      footerNote: "Vishwajeet Bedse · Hyderabad"
    },
    about: [
      "I study Computer Engineering at SVKM's NMIMS Hyderabad (2025–present). Before that I went to Podar International School (2012–2023). I also handle the website for IEEE Robotics & Automation Society at NMIMS.",
      "I solve problems on LeetCode daily and spend most of my spare coding time learning about systems, low-level programming, and tooling. Away from the laptop, I make playlists and play games in bursts."
    ],
    stack: [
      { id: "st-1", group: "Languages", items: "C, C++, Rust, Python, Java, JavaScript, TypeScript, Lua, Bash" },
      { id: "st-2", group: "Web", items: "React, Next.js, Node.js, Vite, Tailwind CSS, FastAPI" },
      { id: "st-3", group: "Data", items: "PostgreSQL, MySQL, SQLite, Supabase, Prisma" },
      { id: "st-4", group: "Other", items: "Linux, Git, Vercel, Chrome Extensions, Tauri, Arduino" },
      { id: "st-5", group: "Spoken", items: "Marathi (native), English" }
    ],
    links: [
      { id: "ln-1", label: "email", display: "vishwajeetbedse@gmail.com", url: "mailto:vishwajeetbedse@gmail.com" },
      { id: "ln-2", label: "github", display: "github.com/vishwajeetbedse", url: "https://github.com/vishwajeetbedse" },
      { id: "ln-3", label: "linkedin", display: "linkedin.com/in/vishwajeet-bedse", url: "https://www.linkedin.com/in/vishwajeet-bedse/" },
      { id: "ln-4", label: "leetcode", display: "leetcode.com/u/Vishwajeet_Bedse", url: "https://leetcode.com/u/Vishwajeet_Bedse/" },
      { id: "ln-5", label: "codeforces", display: "codeforces.com/profile/VishwajeetBedse", url: "https://codeforces.com/profile/VishwajeetBedse" },
      { id: "ln-6", label: "hackerrank", display: "hackerrank.com/profile/vishwajeetbedse", url: "https://www.hackerrank.com/profile/vishwajeetbedse" },
      { id: "ln-7", label: "x", display: "@VishwajeetBedse", url: "https://x.com/VishwajeetBedse" },
      { id: "ln-8", label: "last.fm", display: "last.fm/user/vishwajeetbedse", url: "https://www.last.fm/user/vishwajeetbedse" },
      { id: "ln-9", label: "steam", display: "steamcommunity.com", url: "https://steamcommunity.com/profiles/76561198723000404" }
    ],
    projects: [
      {
        id: "p-offload",
        slug: "offload",
        title: "offload",
        year: "2026",
        status: "Live",
        accent: "yellow",
        tags: "rust, python, windows",
        summary: "Read-only Windows disk inspector that runs locally, with an optional Python explainer.",
        repoUrl: "https://github.com/vishwajeetbedse/offload",
        liveUrl: "",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "heading", content: "Why I built it" },
          { id: "b2", type: "paragraph", content: "I wanted a fast way to see where disk space on Windows was actually going without running anything destructive or uploading directory trees anywhere." },
          { id: "b3", type: "heading", content: "How it works" },
          { id: "b4", type: "bullet", content: "Scans folders strictly read-only in Rust so it stays fast and cannot accidentally delete files." },
          { id: "b5", type: "bullet", content: "Pairs with an optional local Python explainer to summarize large caches and leftover build folders." },
          { id: "b6", type: "callout", content: "Status: actively iterating on scan speed and clearer output formatting." }
        ]
      },
      {
        id: "p-diagnostix",
        slug: "diagnostix",
        title: "Diagnostix",
        year: "2026",
        status: "Prototype",
        accent: "pink",
        tags: "typescript, react, fastapi, sqlite",
        summary: "Checks medication orders for dose errors, interactions, and duplicate ingredients using local rules and openFDA/FAERS/RxNorm evidence.",
        repoUrl: "https://github.com/vishwajeetbedse/Diagnostrix",
        liveUrl: "",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "callout", content: "Prototype only. Not a certified medical device and not for real patient care." },
          { id: "b2", type: "heading", content: "Architecture" },
          { id: "b3", type: "bullet", content: "Decision layer: local deterministic rules engine (12 rules) over a curated formulary and DDInter." },
          { id: "b4", type: "bullet", content: "Evidence layer: openFDA labels, FAERS reports, and RxNorm cached in SQLite behind a circuit breaker." },
          { id: "b5", type: "bullet", content: "Explanation layer: local Qwen2.5 rewrites text only, with a grounding check that rejects unverified numbers." },
          { id: "b6", type: "bullet", content: "Audit ledger: every decision is appended to a SHA-256 hash chain." }
        ]
      },
      {
        id: "p-notebook2pdf",
        slug: "notebook2pdf",
        title: "Notebook2PDF",
        year: "2026",
        status: "Live",
        accent: "blue",
        tags: "typescript, react, vite, katex",
        summary: "Converts Jupyter notebooks (.ipynb) to A4 PDFs inside the browser without LaTeX or uploads.",
        repoUrl: "https://github.com/vishwajeetbedse/Notebook2PDF",
        liveUrl: "https://notebook2pdf.vercel.app",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "heading", content: "The problem" },
          { id: "b2", type: "paragraph", content: "Jupyter's built-in PDF export needs a huge LaTeX install and routinely cuts off long code lines at the page margin." },
          { id: "b3", type: "heading", content: "Approach" },
          { id: "b4", type: "bullet", content: "Reads the .ipynb file locally with the HTML5 File API — nothing leaves your device." },
          { id: "b5", type: "bullet", content: "Renders markdown and math with remark + KaTeX, and code with syntax highlighting." },
          { id: "b6", type: "bullet", content: "Uses a strict @media print stylesheet for clean A4 margins and wrapped lines." }
        ]
      },
      {
        id: "p-jacamar",
        slug: "jacamar",
        title: "Jacamar",
        year: "2026",
        status: "Live",
        accent: "mint",
        tags: "typescript",
        summary: "A small GitHub issue finder to surface issues worth working on.",
        repoUrl: "https://github.com/vishwajeetbedse/Jacamar",
        liveUrl: "",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "paragraph", content: "Built to cut through GitHub search noise when looking for approachable open-source issues to contribute to." },
          { id: "b2", type: "todo", content: "Write up filtering heuristics and notes here.", checked: false }
        ]
      },
      {
        id: "p-lc-archive",
        slug: "leetcode-archive",
        title: "LeetCode Submission Archive",
        year: "2026",
        status: "Live",
        accent: "yellow",
        tags: "javascript, chrome extension, csv",
        summary: "Chrome extension that exports your complete LeetCode submission history into a CSV file.",
        repoUrl: "https://github.com/vishwajeetbedse/Submission-Code-Archive-for-LeetCode-Export",
        liveUrl: "",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "paragraph", content: "Extracts, archives, and exports LeetCode submissions locally into a structured CSV so you own a backup of your practice." }
        ]
      },
      {
        id: "p-lc-streak",
        slug: "leetcode-streak",
        title: "LeetCode Current Streak",
        year: "2026",
        status: "Live",
        accent: "blue",
        tags: "javascript, chrome extension",
        summary: "Shows your current streak right beside the max streak on your LeetCode profile.",
        repoUrl: "https://github.com/vishwajeetbedse/LeetcodeCurrentStreakExtension",
        liveUrl: "",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "paragraph", content: "LeetCode shows your max streak but hides your active streak. This tiny extension puts it right next to the max number." }
        ]
      },
      {
        id: "p-fierce",
        slug: "fierce",
        title: "F.I.E.R.C.E.",
        year: "2026",
        status: "In Progress",
        accent: "mint",
        tags: "rust, bitboards",
        summary: "A chess engine built from scratch in Rust using 64-bit bitboards (private repo).",
        repoUrl: "",
        liveUrl: "",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "paragraph", content: "Fast Intelligent Evaluation & Recursive Chess Engine — represents the board as 64-bit integers so move generation relies on bitwise shifts and masks." },
          { id: "b2", type: "heading", content: "Progress" },
          { id: "b3", type: "todo", content: "Piece/board struct architecture and terminal visualizers", checked: true },
          { id: "b4", type: "todo", content: "Pawn pushes, captures, and knight moves with wrap-around masks", checked: true },
          { id: "b5", type: "todo", content: "Sliding pieces (magic bitboards or ray casting)", checked: false },
          { id: "b6", type: "todo", content: "Legal-move filtering and alpha-beta search", checked: false }
        ]
      },
      {
        id: "p-ieee-ras",
        slug: "ieee-ras-nmims",
        title: "IEEE RAS NMIMS website",
        year: "2026",
        status: "Live",
        accent: "paper",
        tags: "next.js, typescript, sanity",
        summary: "The chapter website I built and maintain so members can update content themselves.",
        repoUrl: "",
        liveUrl: "https://ieee-ras-nmims-website.vercel.app",
        featured: true,
        source: "manual",
        blocks: [
          { id: "b1", type: "paragraph", content: "Built with Next.js and Sanity CMS so chapter members can add events and updates without touching code." }
        ]
      }
    ],
    templates: [
      {
        id: "tpl-tool",
        name: "Tool / CLI",
        description: "Problem, approach, usage snippet, and notes.",
        defaultStatus: "In Progress",
        defaultAccent: "yellow",
        defaultTags: "rust, cli",
        blocks: [
          { type: "heading", content: "Problem" },
          { type: "paragraph", content: "What annoyed me enough to write this?" },
          { type: "heading", content: "How it works" },
          { type: "bullet", content: "Key design choice 1" },
          { type: "bullet", content: "Key design choice 2" },
          { type: "heading", content: "Usage" },
          { type: "code", content: "# example command here" },
          { type: "heading", content: "Notes" },
          { type: "todo", content: "First thing to improve", checked: false }
        ]
      },
      {
        id: "tpl-web",
        name: "Web App",
        description: "Overview, features, stack, and lessons learned.",
        defaultStatus: "Live",
        defaultAccent: "blue",
        defaultTags: "typescript, react",
        blocks: [
          { type: "heading", content: "Overview" },
          { type: "paragraph", content: "Short summary of what the app does." },
          { type: "heading", content: "What's inside" },
          { type: "bullet", content: "Core feature A" },
          { type: "bullet", content: "Core feature B" },
          { type: "heading", content: "What broke / learned" },
          { type: "paragraph", content: "Honest notes on bugs, trade-offs, or things I would redo." }
        ]
      },
      {
        id: "tpl-ext",
        name: "Browser Extension",
        description: "Why, permissions, privacy, and changelog.",
        defaultStatus: "Live",
        defaultAccent: "mint",
        defaultTags: "javascript, chrome extension",
        blocks: [
          { type: "heading", content: "What it fixes" },
          { type: "paragraph", content: "The one annoying gap on a site that this extension patches." },
          { type: "callout", content: "Runs locally in the browser. No external servers." },
          { type: "heading", content: "Changelog" },
          { type: "bullet", content: "v0.1 — Initial working version" }
        ]
      },
      {
        id: "tpl-systems",
        name: "Systems / Low-Level",
        description: "Goals, data layout, checklist, and references.",
        defaultStatus: "In Progress",
        defaultAccent: "pink",
        defaultTags: "c, rust, systems",
        blocks: [
          { type: "heading", content: "Goals" },
          { type: "paragraph", content: "What I am trying to learn or measure." },
          { type: "heading", content: "Layout / invariants" },
          { type: "code", content: "// sketch data layout or protocol notes" },
          { type: "heading", content: "Checklist" },
          { type: "todo", content: "Working minimal prototype", checked: false },
          { type: "todo", content: "Tests & benchmarks", checked: false }
        ]
      },
      {
        id: "tpl-blank",
        name: "Blank Page",
        description: "Start with an empty sheet.",
        defaultStatus: "In Progress",
        defaultAccent: "paper",
        defaultTags: "",
        blocks: [{ type: "paragraph", content: "" }]
      }
    ],
    ossCache: {
      lastSyncedAt: "",
      repos: [],
      prs: []
    },
    trash: [],
    automation: {
      autoSyncGithub: true,
      githubUsername: "vishwajeetbedse",
      syncIntervalHours: 6,
      includeForks: true
    }
  };

  var ACCENTS = ["paper", "yellow", "blue", "mint", "pink"];
  var STATUS_OPTIONS = ["Live", "Prototype", "In Progress", "Archived"];
  var BLOCK_TYPES = [
    { type: "paragraph", label: "Text" },
    { type: "heading", label: "Heading" },
    { type: "bullet", label: "Bullet" },
    { type: "number", label: "Number" },
    { type: "todo", label: "Checklist" },
    { type: "callout", label: "Callout" },
    { type: "code", label: "Code" },
    { type: "image", label: "Image URL" },
    { type: "divider", label: "Divider" }
  ];

  // State
  var state = {
    data: clone(DEFAULT_DATA),
    route: { page: "home", slug: "" },
    publicFilter: "all",
    adminTab: "projects", // profile | about | stack | links | projects | project-edit | oss | templates | trash | settings
    editingProjectId: null,
    editingTemplateId: null,
    dbView: "table", // table | cards
    dbSearch: "",
    dbStatusFilter: "all",
    slashBlockIndex: null,
    showTemplateModal: false,
    syncingOss: false,
    syncStatusMsg: "",
    supaConfig: loadSupaConfig(),
    supaSession: loadSupaSession(),
    sessionVerified: false,
    loginCooldownUntil: 0,
    localBypass: false,
    authError: "",
    authLoading: false,
    dbSaveState: "",
    lastUndo: null
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function uid(prefix) {
    return (prefix || "id") + "-" + Math.random().toString(36).slice(2, 9);
  }

  function slugify(str) {
    return String(str || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "untitled-project";
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    var s = String(url || "").trim();
    if (!s) return "";
    var normalized = s.replace(/[\u0000-\u0020\u007f]+/g, "");
    if (/^\/\//.test(normalized)) return "";
    if (/^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(normalized)) return s;
    return "";
  }

  function safeImgUrl(url) {
    var s = safeUrl(url);
    if (!s) return "";
    if (/^(https:\/\/|\/(?!\/))/i.test(s)) return s;
    return "";
  }

  function accentBgClass(accent) {
    if (accent === "yellow") return "tint";
    if (accent === "blue") return "tint";
    if (accent === "mint") return "solid";
    if (accent === "pink") return "tint";
    return "";
  }

  function statusBgClass(status) {
    if (status === "Live") return "solid";
    if (status === "Prototype") return "tint";
    if (status === "In Progress") return "tint";
    return "";
  }

  // Toast notifications with optional Undo
  var toastRoot = document.getElementById("toast-root");
  function showToast(msg, undoFn) {
    if (!toastRoot) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = "<span>" + esc(msg) + "</span>";
    if (undoFn) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Undo";
      btn.addEventListener("click", function () {
        undoFn();
        el.remove();
      });
      el.appendChild(btn);
    }
    toastRoot.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.remove();
    }, undoFn ? 5000 : 2600);
  }

  // Storage helpers
  function isConfigLocked() {
    return Boolean(typeof window !== "undefined" && window.SITE_DB && window.SITE_DB.url && window.SITE_DB.anonKey);
  }

  function loadSupaConfig() {
    var fileCfg = (typeof window !== "undefined" && window.SITE_DB) ? window.SITE_DB : {};
    var base = {
      url: String(fileCfg.url || "").trim(),
      anonKey: String(fileCfg.anonKey || "").trim(),
      table: String(fileCfg.table || "portfolio_site").trim(),
      rowId: String(fileCfg.rowId || "main").trim(),
      ownerEmail: ""
    };
    // When supabase-config.js provides the DB config, never allow localStorage to override it.
    if (base.url && base.anonKey) return base;
    try {
      var raw = localStorage.getItem(SUPA_CFG_KEY);
      if (!raw) return base;
      var saved = JSON.parse(raw) || {};
      return {
        url: String(saved.url || base.url).trim(),
        anonKey: String(saved.anonKey || base.anonKey).trim(),
        table: String(saved.table || base.table).trim(),
        rowId: String(saved.rowId || base.rowId).trim(),
        ownerEmail: ""
      };
    } catch (e) {
      return base;
    }
  }

  function saveSupaConfig(cfg) {
    if (isConfigLocked()) {
      showToast("DB config is locked in supabase-config.js");
      return;
    }
    state.supaConfig = cfg;
    try {
      localStorage.setItem(SUPA_CFG_KEY, JSON.stringify(cfg));
    } catch (e) {}
  }

  function loadSupaSession() {
    try {
      var raw = localStorage.getItem(SUPA_TOKEN_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSupaSession(sess) {
    state.supaSession = sess;
    try {
      if (sess) localStorage.setItem(SUPA_TOKEN_KEY, JSON.stringify(sess));
      else localStorage.removeItem(SUPA_TOKEN_KEY);
    } catch (e) {}
  }

  function isSupaConfigured() {
    return Boolean(state.supaConfig && state.supaConfig.url && state.supaConfig.anonKey);
  }

  function isSupaAuthenticated() {
    return Boolean(state.supaSession && state.supaSession.access_token && state.sessionVerified === true);
  }

  var dbSaveTimer = null;
  function scheduleDbSave() {
    if (!isSupaConfigured() || !isSupaAuthenticated()) return;
    state.dbSaveState = "saving";
    clearTimeout(dbSaveTimer);
    dbSaveTimer = setTimeout(function () {
      pushToSupabase(true);
    }, 1200);
  }

  function saveLocal() {
    state.data.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    } catch (e) {}
    scheduleDbSave();
  }

  function normalizeData(raw) {
    var base = clone(DEFAULT_DATA);
    if (!raw || typeof raw !== "object") return base;
    return Object.assign(base, raw, {
      profile: Object.assign(base.profile, raw.profile || {}),
      automation: Object.assign(base.automation, raw.automation || {}),
      ossCache: Object.assign(base.ossCache, raw.ossCache || {}),
      about: Array.isArray(raw.about) ? raw.about : base.about,
      stack: Array.isArray(raw.stack) ? raw.stack : base.stack,
      links: Array.isArray(raw.links) ? raw.links : base.links,
      projects: Array.isArray(raw.projects) ? raw.projects : base.projects,
      templates: Array.isArray(raw.templates) && raw.templates.length ? raw.templates : base.templates,
      trash: Array.isArray(raw.trash) ? raw.trash : []
    });
  }

  // Supabase REST calls (zero SDK bloat, zero Git commits)
  function supaBaseUrl() {
    return String(state.supaConfig.url || "").replace(/\/+$/, "");
  }

  async function pullFromSupabase(silent) {
    if (!isSupaConfigured()) return false;
    var tbl = encodeURIComponent(state.supaConfig.table || "portfolio_site");
    var rowId = encodeURIComponent(state.supaConfig.rowId || "main");
    try {
      var res = await fetch(supaBaseUrl() + "/rest/v1/" + tbl + "?id=eq." + rowId + "&select=data,updated_at", {
        headers: {
          apikey: state.supaConfig.anonKey
        }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      var rows = await res.json();
      if (rows && rows[0] && rows[0].data) {
        state.data = normalizeData(rows[0].data);
        saveLocal();
        if (!silent) showToast("Pulled live data from Supabase");
        render();
        return true;
      }
      if (!silent) showToast("No row found yet — click Push Live to initialize");
      return false;
    } catch (err) {
      if (!silent) showToast("Supabase pull failed: " + err.message);
      return false;
    }
  }

  async function ensureFreshToken() {
    if (!state.supaSession) return "";
    var now = Math.floor(Date.now() / 1000);
    if (state.supaSession.expires_at && state.supaSession.expires_at > now + 60) {
      return state.supaSession.access_token;
    }
    if (!state.supaSession.refresh_token) return state.supaSession.access_token || "";
    try {
      var res = await fetch(supaBaseUrl() + "/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        headers: {
          apikey: state.supaConfig.anonKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ refresh_token: state.supaSession.refresh_token })
      });
      if (!res.ok) {
        saveSupaSession(null);
        return "";
      }
      var body = await res.json();
      if (body && body.access_token) {
        saveSupaSession({
          access_token: body.access_token,
          refresh_token: body.refresh_token || state.supaSession.refresh_token,
          expires_at: Math.floor(Date.now() / 1000) + (body.expires_in || 3600),
          email: (body.user && body.user.email) || state.supaSession.email
        });
        return body.access_token;
      }
    } catch (e) {}
    return state.supaSession.access_token || "";
  }

  async function pushToSupabase(silent) {
    if (!isSupaConfigured()) {
      if (!silent) showToast("Connect Supabase URL & anon key first");
      return false;
    }
    if (!isSupaAuthenticated()) {
      state.dbSaveState = "error";
      if (!silent) showToast("Please sign in to save to DB");
      render();
      return false;
    }
    var token = await ensureFreshToken();
    if (!token) {
      state.dbSaveState = "error";
      if (!silent) showToast("Please sign in to save to DB");
      render();
      return false;
    }
    var tbl = encodeURIComponent(state.supaConfig.table || "portfolio_site");
    var rowId = state.supaConfig.rowId || "main";
    try {
      var res = await fetch(supaBaseUrl() + "/rest/v1/" + tbl, {
        method: "POST",
        headers: {
          apikey: state.supaConfig.anonKey,
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates"
        },
        body: JSON.stringify({
          id: rowId,
          data: state.data,
          updated_at: new Date().toISOString()
        })
      });
      if (!res.ok) {
        var txt = await res.text();
        throw new Error("HTTP " + res.status + " " + txt.slice(0, 80));
      }
      state.dbSaveState = "saved";
      var stEl = document.getElementById("admin-db-state");
      if (stEl) stEl.textContent = "Saved to DB";
      if (!silent) showToast("Saved live to Supabase");
      return true;
    } catch (err) {
      state.dbSaveState = "error";
      var stErr = document.getElementById("admin-db-state");
      if (stErr) stErr.textContent = "DB save error";
      if (!silent) showToast("Save failed: " + err.message);
      return false;
    }
  }

  async function supaSignIn(email, password) {
    if (!isSupaConfigured()) {
      state.authError = "Database is not configured.";
      render();
      return false;
    }
    if (Date.now() < state.loginCooldownUntil) {
      state.authError = "Please wait a moment before trying again.";
      render();
      return false;
    }
    state.authError = "";
    state.authLoading = true;
    render();
    try {
      var res = await fetch(supaBaseUrl() + "/auth/v1/token?grant_type=password", {
        method: "POST",
        headers: {
          apikey: state.supaConfig.anonKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email, password: password })
      });
      var body = await res.json();
      if (!res.ok || !body.access_token) {
        state.loginCooldownUntil = Date.now() + 1500;
        throw new Error(res.status === 429 ? "Too many attempts. Try again shortly." : "Invalid email or password.");
      }
      saveSupaSession({
        access_token: body.access_token,
        refresh_token: body.refresh_token || "",
        expires_at: Math.floor(Date.now() / 1000) + (body.expires_in || 3600),
        email: (body.user && body.user.email) || email
      });
      state.sessionVerified = true;
      state.authError = "";
      state.authLoading = false;
      await pullFromSupabase(true);
      showToast("Signed in");
      render();
      return true;
    } catch (err) {
      state.authLoading = false;
      state.authError = err.message;
      render();
      return false;
    }
  }

  async function verifySupaSession() {
    if (!isSupaConfigured() || !state.supaSession || !state.supaSession.access_token) {
      state.sessionVerified = false;
      return false;
    }
    if (!isSupaAuthenticated()) {
      state.dbSaveState = "error";
      if (!silent) showToast("Please sign in to save to DB");
      render();
      return false;
    }
    var token = await ensureFreshToken();
    if (!token) {
      state.sessionVerified = false;
      saveSupaSession(null);
      return false;
    }
    try {
      var res = await fetch(supaBaseUrl() + "/auth/v1/user", {
        headers: {
          apikey: state.supaConfig.anonKey,
          Authorization: "Bearer " + token
        }
      });
      if (!res.ok) {
        state.sessionVerified = false;
        saveSupaSession(null);
        return false;
      }
      var user = await res.json();
      if (user && user.id) {
        state.supaSession.email = user.email || state.supaSession.email || "";
        state.sessionVerified = true;
        return true;
      }
    } catch (e) {}
    state.sessionVerified = false;
    return false;
  }

  async function supaSignOut() {
    var token = state.supaSession && state.supaSession.access_token;
    if (isSupaConfigured() && token) {
      try {
        await fetch(supaBaseUrl() + "/auth/v1/logout", {
          method: "POST",
          headers: {
            apikey: state.supaConfig.anonKey,
            Authorization: "Bearer " + token
          }
        });
      } catch (e) {}
    }
    state.sessionVerified = false;
    saveSupaSession(null);
    state.authError = "";
    showToast("Signed out");
    render();
  }

  // GitHub Open-Source Automation (public API, cached locally)
  async function syncGithubOss(force) {
    var auto = state.data.automation || {};
    var user = (auto.githubUsername || state.data.profile.githubUsername || "vishwajeetbedse").trim();
    if (!user) return;

    var last = state.data.ossCache && state.data.ossCache.lastSyncedAt;
    var hours = Number(auto.syncIntervalHours || 6);
    if (!force && last) {
      var ageMs = Date.now() - new Date(last).getTime();
      if (ageMs < hours * 3600 * 1000) return;
    }

    state.syncingOss = true;
    state.syncStatusMsg = "Syncing from github.com/" + user + "...";
    if (state.route.page === "admin") render();

    try {
      var repoRes = await fetch("https://api.github.com/users/" + encodeURIComponent(user) + "/repos?sort=pushed&per_page=30");
      var reposRaw = repoRes.ok ? await repoRes.json() : [];
      var repos = (Array.isArray(reposRaw) ? reposRaw : [])
        .filter(function (r) {
          if (!r || r.name === user + ".github.io") return false;
          if (!auto.includeForks && r.fork) return false;
          return true;
        })
        .slice(0, 12)
        .map(function (r) {
          return {
            name: r.name,
            fullName: r.full_name,
            description: r.description || "",
            url: r.html_url,
            language: r.language || "",
            fork: Boolean(r.fork),
            stars: r.stargazers_count || 0,
            pushedAt: r.pushed_at || ""
          };
        });

      var prRes = await fetch(
        "https://api.github.com/search/issues?q=" +
          encodeURIComponent("author:" + user + " type:pr is:merged") +
          "&sort=updated&per_page=15"
      );
      var prBody = prRes.ok ? await prRes.json() : { items: [] };
      var prs = (Array.isArray(prBody.items) ? prBody.items : []).map(function (it) {
        var repoName = (it.repository_url || "").split("/").slice(-2).join("/");
        return {
          title: it.title,
          url: it.html_url,
          repo: repoName,
          closedAt: it.closed_at || it.updated_at || ""
        };
      });

      state.data.ossCache = {
        lastSyncedAt: new Date().toISOString(),
        repos: repos,
        prs: prs
      };
      saveLocal();
      state.syncStatusMsg = "Synced " + prs.length + " merged PRs & " + repos.length + " repos.";
      if (force) showToast(state.syncStatusMsg);
    } catch (err) {
      state.syncStatusMsg = "GitHub sync skipped (offline or rate limited).";
      if (force) showToast(state.syncStatusMsg);
    } finally {
      state.syncingOss = false;
      render();
    }
  }

  function promoteOssToProject(title, summary, url, lang) {
    var baseSlug = slugify(title);
    var slug = uniqueSlug(baseSlug);
    var newProj = {
      id: uid("p"),
      slug: slug,
      title: title,
      year: String(new Date().getFullYear()),
      status: "Live",
      accent: "mint",
      tags: lang ? lang.toLowerCase() + ", open source" : "open source",
      summary: summary || "Open source repository / contribution synced from GitHub.",
      repoUrl: url || "",
      liveUrl: "",
      featured: true,
      source: "github-oss",
      blocks: [
        { id: uid("b"), type: "heading", content: "Overview" },
        { id: uid("b"), type: "paragraph", content: summary || "Notes on this contribution." },
        { id: uid("b"), type: "heading", content: "What I worked on" },
        { id: uid("b"), type: "bullet", content: "Describe the fix, PR, or feature here." }
      ]
    };
    state.data.projects.unshift(newProj);
    saveLocal();
    state.editingProjectId = newProj.id;
    state.adminTab = "project-edit";
    showToast("Created /projects/" + slug + " from GitHub");
    render();
  }

  function uniqueSlug(base, ignoreId) {
    var s = slugify(base);
    var used = state.data.projects.filter(function (p) { return p.id !== ignoreId; }).map(function (p) { return p.slug; });
    if (used.indexOf(s) === -1) return s;
    var n = 2;
    while (used.indexOf(s + "-" + n) !== -1) n++;
    return s + "-" + n;
  }

  // Routing
  function parseRoute() {
    var path = IS_FILE ? (window.location.hash.replace(/^#/, "") || "/") : window.location.pathname;
    path = path.replace(/\/+$/, "") || "/";
    if (path === "/admin") return { page: "admin", slug: "" };
    var m = path.match(/^\/projects\/([^/]+)$/);
    if (m) return { page: "project", slug: decodeURIComponent(m[1]) };
    return { page: "home", slug: "" };
  }

  function routeHref(path) {
    return IS_FILE ? "#" + path : path;
  }

  function navigate(path) {
    if (IS_FILE) {
      window.location.hash = path;
    } else {
      window.history.pushState(null, "", path);
    }
    state.route = parseRoute();
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  window.addEventListener("popstate", function () {
    state.route = parseRoute();
    render();
  });
  window.addEventListener("hashchange", function () {
    if (IS_FILE) {
      state.route = parseRoute();
      render();
    }
  });

  // Boot load
  async function init() {
    state.route = parseRoute();

    // Render immediately from embedded DEFAULT_DATA so visitors never see a blank grid
    if (state.route.page !== "admin") {
      render();
    } else if (isSupaConfigured() && state.supaSession && state.supaSession.access_token) {
      if (app) {
        app.innerHTML = '<div class="notebook-page"><div class="page-inner"><p class="written-p" style="padding-top:56px;">Checking session...</p></div></div>';
      }
    }

    // 1. Verify any cached auth session against Supabase Auth server-side
    if (isSupaConfigured() && state.supaSession && state.supaSession.access_token) {
      await verifySupaSession();
    }

    // 2. Load cached data only when signed in or when no live DB is configured
    var hasLocal = false;
    if (!isSupaConfigured() || isSupaAuthenticated()) {
      try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          state.data = normalizeData(JSON.parse(saved));
          hasLocal = true;
        }
      } catch (e) {}
    }

    // 3. Refresh seed from site-data.json
    if (!hasLocal && !IS_FILE) {
      try {
        var r = await fetch("/site-data.json", { cache: "no-store" });
        if (r.ok) {
          state.data = normalizeData(await r.json());
        }
      } catch (e) {}
    }

    render();

    // 4. Always pull fresh live data from Supabase when configured
    if (isSupaConfigured()) {
      pullFromSupabase(true);
    }

    // 5. Auto-sync GitHub OSS feed in background if enabled
    if (state.data.automation && state.data.automation.autoSyncGithub) {
      syncGithubOss(false);
    }
  }

  // Keyboard shortcut: Ctrl/Cmd + E opens admin editor
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "e") {
      e.preventDefault();
      if (state.route.page === "admin") navigate("/");
      else navigate("/admin");
    }
  });

  // Format date
  function shortDate(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    } catch (e) {
      return "";
    }
  }

  // =========================================================
  // RENDER ROOT
  // =========================================================
  var app = document.getElementById("app");

  function render() {
    if (!app) return;
    document.title = state.data.profile.name || "Portfolio";
    if (state.route.page === "admin") {
      renderAdmin();
    } else if (state.route.page === "project") {
      renderProjectPage(state.route.slug);
    } else {
      renderHome();
    }
  }

  // =========================================================
  // PUBLIC HOME VIEW (/)
  // =========================================================
  function renderHome() {
    var d = state.data;
    var p = d.profile;
    var filter = state.publicFilter;

    var projects = d.projects.filter(function (item) {
      if (filter === "all") return true;
      return String(item.status || "").toLowerCase() === filter;
    });

    var cardsHtml = projects
      .map(function (proj) {
        var href = routeHref("/projects/" + proj.slug);
        var chipCls = statusBgClass(proj.status);
        var cardAccent = accentBgClass(proj.accent);
        return (
          '<article class="proj-card">' +
          '<div class="proj-card-head">' +
          '<a class="proj-title" data-nav="/projects/' + esc(proj.slug) + '" href="' + esc(href) + '">' +
          esc(proj.title) +
          "</a>" +
          '<span class="status-chip ' + chipCls + '">' + esc(proj.status) + "</span>" +
          "</div>" +
          '<p class="proj-summary">' + esc(proj.summary) + "</p>" +
          '<div class="proj-foot">' +
          '<span class="proj-tags">' +
          esc(proj.tags || proj.year) +
          "</span>" +
          '<span class="proj-links">' +
          '<a data-nav="/projects/' + esc(proj.slug) + '" href="' + esc(href) + '">notes →</a>' +
          (safeUrl(proj.repoUrl) ? '<a href="' + esc(safeUrl(proj.repoUrl)) + '" target="_blank" rel="noopener noreferrer">code ↗</a>' : "") +
          (safeUrl(proj.liveUrl) ? '<a href="' + esc(safeUrl(proj.liveUrl)) + '" target="_blank" rel="noopener noreferrer">live ↗</a>' : "") +
          "</span>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    if (!cardsHtml) {
      cardsHtml = '<p class="written-p">No projects match this filter.</p>';
    }

    // Open Source Feed (ordered list: 1. 2. 3. ...)
    var oss = d.ossCache || { repos: [], prs: [], lastSyncedAt: "" };
    var ossRows = "";
    var ossNum = 1;
    if (oss.prs && oss.prs.length) {
      ossRows += oss.prs
        .slice(0, 8)
        .map(function (pr) {
          return (
            '<li class="oss-row">' +
            '<span class="oss-num">' + ossNum++ + '.</span>' +
            '<div class="oss-row-main"><span class="status-chip solid" style="margin-right:8px;">PR merged</span>' +
            '<a href="' + esc(safeUrl(pr.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(pr.title) + "</a></div>" +
            '<div class="oss-row-meta">' + esc(pr.repo) + (pr.closedAt ? " · " + esc(shortDate(pr.closedAt)) : "") + "</div>" +
            "</li>"
          );
        })
        .join("");
    }
    if (oss.repos && oss.repos.length) {
      ossRows += oss.repos
        .slice(0, 6)
        .map(function (r) {
          return (
            '<li class="oss-row">' +
            '<span class="oss-num">' + ossNum++ + '.</span>' +
            '<div class="oss-row-main"><span class="status-chip tint" style="margin-right:8px;">' +
            (r.fork ? "fork" : "repo") +
            "</span>" +
            '<a href="' + esc(safeUrl(r.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(r.name) + "</a>" +
            (r.description ? " — " + esc(r.description) : "") +
            "</div>" +
            '<div class="oss-row-meta">' + esc(r.language || "code") + (r.pushedAt ? " · " + esc(shortDate(r.pushedAt)) : "") + "</div>" +
            "</li>"
          );
        })
        .join("");
    }
    var ossHtml = ossRows
      ? '<ol class="oss-list">' + ossRows + "</ol>"
      : '<p class="oss-empty">No GitHub activity loaded yet.</p>';

    var aboutHtml = d.about
      .map(function (para) {
        return '<p class="written-p">' + esc(para) + "</p>";
      })
      .join("");

    var stackHtml = d.stack
      .map(function (row) {
        return (
          '<div class="kv-row">' +
          '<div class="kv-key">' + esc(row.group) + "</div>" +
          '<div class="kv-val">' + esc(row.items) + "</div>" +
          "</div>"
        );
      })
      .join("");

    var linksHtml = d.links
      .map(function (ln) {
        var u = safeUrl(ln.url);
        return (
          '<div class="kv-row">' +
          '<div class="kv-key">' + esc(ln.label) + "</div>" +
          '<div class="kv-val">' +
          (u ? '<a href="' + esc(u) + '"' + (u.indexOf("mailto:") === 0 ? "" : ' target="_blank" rel="noopener noreferrer"') + ">" + esc(ln.display || u) + "</a>" : esc(ln.display)) +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    var filters = ["all", "live", "prototype", "in progress"];
    var filterHtml = filters
      .map(function (f) {
        return (
          '<button type="button" class="tag-btn' + (filter === f ? " active" : "") + '" data-filter="' + esc(f) + '">' +
          esc(f) +
          "</button>"
        );
      })
      .join("");

    app.innerHTML =
      '<div class="notebook-page">' +
      '<div class="page-inner">' +
      '<header class="topbar">' +
      '<nav class="site-nav" aria-label="Main navigation">' +
      '<a href="#projects">Projects</a>' +
      '<a href="#opensource">Open Source</a>' +
      '<a href="#about">About</a>' +
      '<a href="#links">Links</a>' +
      "</nav>" +

      "</header>" +
      '<section class="hero">' +
      '<h1 class="hero-title">' + esc(p.name) + "</h1>" +
      '<p class="hero-role">' + esc(p.role) + "</p>" +
      '<p class="hero-intro">' + esc(p.intro) + "</p>" +
      "</section>" +
      '<section id="projects" class="nb-section">' +
      '<div class="nb-heading-row">' +
      '<h2 class="nb-h2">Projects</h2>' +
      '<div class="filter-bar">' + filterHtml + "</div>" +
      "</div>" +
      '<div class="project-grid">' + cardsHtml + "</div>" +
      "</section>" +
      '<section id="opensource" class="nb-section">' +
      '<div class="nb-heading-row">' +
      '<h2 class="nb-h2 nb-h2-alt">Open Source</h2>' +
      "</div>" +
      ossHtml +
      "</section>" +
      '<section id="about" class="nb-section">' +
      '<div class="nb-heading-row"><h2 class="nb-h2">About</h2></div>' +
      aboutHtml +
      '<div class="kv-table">' + stackHtml + "</div>" +
      "</section>" +
      '<section id="links" class="nb-section">' +
      '<div class="nb-heading-row"><h2 class="nb-h2 nb-h2-alt">Links</h2></div>' +
      '<div class="kv-table">' + linksHtml + "</div>" +
      "</section>" +
      '<footer class="site-footer">' +
      "<span>" + esc(p.footerNote || p.name) + "</span>" +
      "<span>" + esc(p.location || "") + "</span>" +
      "</footer>" +
      "</div></div>";

    bindPublicNav();
    app.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.publicFilter = b.getAttribute("data-filter");
        renderHome();
      });
    });
  }

  // =========================================================
  // CUSTOM PROJECT PAGE (/projects/<slug>)
  // =========================================================
  function renderProjectPage(slug) {
    var proj = state.data.projects.find(function (p) { return p.slug === slug; });
    if (!proj) {
      app.innerHTML =
        '<div class="notebook-page"><div class="page-inner">' +
        '<header class="topbar">' +
        '<a class="btn btn-sm" data-nav="/" href="' + esc(routeHref("/")) + '">← back</a>' +

        "</header>" +
        '<div class="proj-page-box">' +
        '<h1 class="proj-page-title">Page not found</h1>' +
        '<p class="written-p">No project exists at <code>/projects/' + esc(slug) + "</code> yet.</p>" +
        '<button type="button" class="btn btn-dark" id="create-slug-btn">+ Create /projects/' + esc(slug) + "</button>" +
        "</div></div></div>";
      bindPublicNav();
      var cs = document.getElementById("create-slug-btn");
      if (cs) {
        cs.addEventListener("click", function () {
          var p = {
            id: uid("p"),
            slug: slugify(slug),
            title: slug.replace(/-/g, " "),
            year: String(new Date().getFullYear()),
            status: "In Progress",
            accent: "yellow",
            tags: "",
            summary: "New project page.",
            repoUrl: "",
            liveUrl: "",
            featured: true,
            source: "manual",
            blocks: [{ id: uid("b"), type: "paragraph", content: "Start writing here..." }]
          };
          state.data.projects.unshift(p);
          saveLocal();
          state.editingProjectId = p.id;
          state.adminTab = "project-edit";
          navigate("/admin");
        });
      }
      return;
    }

    document.title = proj.title + " — " + state.data.profile.name;

    var blocksHtml = renderBlocksPublic(proj.blocks || []);

    app.innerHTML =
      '<div class="notebook-page"><div class="page-inner">' +
      '<header class="topbar">' +
      '<a class="btn btn-sm" data-nav="/" href="' + esc(routeHref("/")) + '">← home</a>' +

      "</header>" +
      '<div class="proj-page-box ' + accentBgClass(proj.accent) + '">' +
      '<h1 class="proj-page-title">' + esc(proj.title) + "</h1>" +
      '<p class="proj-page-summary">' + esc(proj.summary) + "</p>" +
      '<div class="proj-page-meta">' +
      '<span class="status-chip ' + statusBgClass(proj.status) + '">' + esc(proj.status) + "</span>" +
      "<span>" + esc(proj.year) + "</span>" +
      (proj.tags ? "<span>" + esc(proj.tags) + "</span>" : "") +
      "<span>/projects/" + esc(proj.slug) + "</span>" +
      (safeUrl(proj.repoUrl) ? '<a href="' + esc(safeUrl(proj.repoUrl)) + '" target="_blank" rel="noopener noreferrer">source ↗</a>' : "") +
      (safeUrl(proj.liveUrl) ? '<a href="' + esc(safeUrl(proj.liveUrl)) + '" target="_blank" rel="noopener noreferrer">live ↗</a>' : "") +
      "</div>" +
      "</div>" +
      '<div class="blocks-view">' + blocksHtml + "</div>" +
      '<footer class="site-footer">' +
      '<a data-nav="/" href="' + esc(routeHref("/")) + '">← back to all projects</a>' +
      "<span>" + esc(state.data.profile.name) + "</span>" +
      "</footer>" +
      "</div></div>";

    bindPublicNav();
  }

  function renderBlocksPublic(blocks) {
    var html = "";
    var i = 0;
    while (i < blocks.length) {
      var b = blocks[i];
      if (b.type === "bullet") {
        html += '<ul class="blk-list">';
        while (i < blocks.length && blocks[i].type === "bullet") {
          html += "<li>" + esc(blocks[i].content) + "</li>";
          i++;
        }
        html += "</ul>";
        continue;
      }
      if (b.type === "number") {
        html += '<ol class="blk-list">';
        while (i < blocks.length && blocks[i].type === "number") {
          html += "<li>" + esc(blocks[i].content) + "</li>";
          i++;
        }
        html += "</ol>";
        continue;
      }
      if (b.type === "heading") {
        html += '<h2 class="blk-heading">' + esc(b.content) + "</h2>";
      } else if (b.type === "callout") {
        html += '<div class="blk-callout">' + esc(b.content) + "</div>";
      } else if (b.type === "code") {
        html += '<pre class="blk-code">' + esc(b.content) + "</pre>";
      } else if (b.type === "todo") {
        html +=
          '<div class="blk-todo' + (b.checked ? " done" : "") + '">' +
          '<span class="blk-todo-box">' + (b.checked ? "✓" : "") + "</span>" +
          "<span>" + esc(b.content) + "</span></div>";
      } else if (b.type === "divider") {
        html += '<hr class="blk-divider" />';
      } else if (b.type === "image" && safeImgUrl(b.content)) {
        html += '<div class="blk-image"><img src="' + esc(safeImgUrl(b.content)) + '" alt="Project image" loading="lazy" referrerpolicy="no-referrer" /></div>';
      } else if (b.content) {
        html += '<p class="blk-p">' + esc(b.content) + "</p>";
      }
      i++;
    }
    return html || '<p class="written-p">Nothing written on this page yet.</p>';
  }

  function bindPublicNav() {
    app.querySelectorAll("[data-nav]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        navigate(el.getAttribute("data-nav"));
      });
    });
  }

  // =========================================================
  // NOTION-STYLE ADMIN WORKSPACE (/admin)
  // =========================================================
  function renderAdminLoginGate() {
    var configured = isSupaConfigured();
    var locked = isConfigLocked();

    var formHtml = configured
      ? '<form id="admin-login-form" style="display:flex;flex-direction:column;gap:12px;">' +
        '<div class="field"><label for="login-email">Email</label>' +
        '<input id="login-email" class="input" type="email" autocomplete="username" value="" required autofocus /></div>' +
        '<div class="field"><label for="login-pass">Password</label>' +
        '<input id="login-pass" class="input" type="password" autocomplete="current-password" required /></div>' +
        (state.authError ? '<p style="margin:0;font-size:13px;color:#57554f;">' + esc(state.authError) + "</p>" : "") +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">' +
        '<button type="submit" class="btn btn-dark">' + (state.authLoading ? "Signing in..." : "Sign in") + "</button>" +
        '<button type="button" class="btn" id="login-back-btn">← back</button>' +
        "</div>" +
        (locked ? "" : '<p style="margin:0;font-size:11px;color:var(--ink-4);">Using local DB override.</p>') +
        "</form>"
      : '<div style="display:flex;flex-direction:column;gap:12px;">' +
        '<p style="margin:0;font-size:14px;line-height:22px;color:var(--ink-2);">Connect a free Supabase project for real password authentication and live database storage (run <code>supabase/schema.sql</code> once).</p>' +
        '<div class="field"><label for="gate-sb-url">Supabase Project URL</label>' +
        '<input id="gate-sb-url" class="input" type="url" placeholder="https://xxxxx.supabase.co" /></div>' +
        '<div class="field"><label for="gate-sb-key">Supabase Anon Public Key</label>' +
        '<input id="gate-sb-key" class="input" type="text" placeholder="eyJ..." /></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">' +
        '<button type="button" class="btn btn-dark" id="gate-sb-save">Connect DB</button>' +
        '<button type="button" class="btn" id="gate-local-btn">Continue locally</button>' +
        '<button type="button" class="btn btn-flat" id="login-back-btn">← back</button>' +
        "</div></div>";

    app.innerHTML =
      '<div class="notebook-page"><div class="page-inner" style="max-width:480px;padding-top:56px;">' +
      '<div class="admin-panel">' +
      '<h3 style="margin:0 0 14px;font-size:18px;">' + (configured ? "Sign in" : "Connect Database") + "</h3>" +
      formHtml +
      "</div></div></div>";

    var backBtn = document.getElementById("login-back-btn");
    if (backBtn) backBtn.addEventListener("click", function () { navigate("/"); });

    var form = document.getElementById("admin-login-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var em = (document.getElementById("login-email").value || "").trim();
        var pw = document.getElementById("login-pass").value || "";
        supaSignIn(em, pw);
      });
    }

    var saveGate = document.getElementById("gate-sb-save");
    if (saveGate) {
      saveGate.addEventListener("click", function () {
        var u = (document.getElementById("gate-sb-url").value || "").trim();
        var k = (document.getElementById("gate-sb-key").value || "").trim();
        if (!u || !k) { showToast("Enter both URL and anon key"); return; }
        saveSupaConfig(Object.assign({}, state.supaConfig, { url: u, anonKey: k }));
        showToast("DB config saved — sign in with your password");
        render();
      });
    }

    var localBtn = document.getElementById("gate-local-btn");
    if (localBtn) {
      localBtn.addEventListener("click", function () {
        state.localBypass = true;
        renderAdmin();
      });
    }
  }

  function renderAdmin() {
    var d = state.data;
    var tab = state.adminTab;
    var live = isSupaConfigured();
    var authed = isSupaAuthenticated();

    // Enforce real password auth whenever Supabase DB is connected,
    // or show DB setup gate on first visit until connected/bypassed locally.
    if (live && !authed) {
      renderAdminLoginGate();
      return;
    }
    if (!live && !state.localBypass) {
      renderAdminLoginGate();
      return;
    }

    var sidebar =
      '<aside class="admin-sidebar">' +
      '<div class="admin-brand">' +
      "<span>Workspace</span>" +
      '<button type="button" class="btn btn-sm" id="admin-back-site">site ↗</button>' +
      "</div>" +
      "<div>" +
      '<p class="admin-group-label">Pages</p>' +
      '<ul class="admin-nav-list">' +
      adminNavBtn("profile", "Profile & Intro") +
      adminNavBtn("about", "About") +
      adminNavBtn("stack", "Stack & Skills", d.stack.length) +
      adminNavBtn("links", "Links", d.links.length) +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<p class="admin-group-label">Database</p>' +
      '<ul class="admin-nav-list">' +
      adminNavBtn("projects", "Projects", d.projects.length) +
      adminNavBtn("oss", "Open Source Feed", (d.ossCache.prs || []).length + (d.ossCache.repos || []).length) +
      adminNavBtn("templates", "Templates", d.templates.length) +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<p class="admin-group-label">Quick Jump</p>' +
      '<ul class="admin-nav-list">' +
      d.projects
        .slice(0, 8)
        .map(function (p) {
          var isAct = tab === "project-edit" && state.editingProjectId === p.id;
          return (
            '<li><button type="button" class="admin-nav-btn' + (isAct ? " active" : "") + '" data-edit-proj="' + esc(p.id) + '">' +
            '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(p.title) + "</span>" +
            "</button></li>"
          );
        })
        .join("") +
      '<li><button type="button" class="btn btn-sm btn-dark" style="width:100%;margin-top:6px;" id="sidebar-new-proj">+ New Project</button></li>' +
      "</ul>" +
      "</div>" +
      '<div style="margin-top:auto;">' +
      '<p class="admin-group-label">System</p>' +
      '<ul class="admin-nav-list">' +
      adminNavBtn("trash", "Trash", (d.trash || []).length) +
      adminNavBtn("settings", "Sync & Settings") +
      "</ul>" +
      "</div>" +
      "</aside>";

    var content = "";
    if (tab === "profile") content = viewAdminProfile();
    else if (tab === "about") content = viewAdminAbout();
    else if (tab === "stack") content = viewAdminStack();
    else if (tab === "links") content = viewAdminLinks();
    else if (tab === "projects") content = viewAdminProjects();
    else if (tab === "project-edit") content = viewAdminProjectEditor();
    else if (tab === "oss") content = viewAdminOss();
    else if (tab === "templates") content = viewAdminTemplates();
    else if (tab === "trash") content = viewAdminTrash();
    else if (tab === "settings") content = viewAdminSettings();

    var topbar =
      '<div class="admin-topbar">' +
      '<span class="admin-status" id="admin-db-state">' +
      (live && authed ? (state.dbSaveState === "saving" ? "Saving..." : "Saved to DB (" + esc(state.supaSession.email || "owner") + ")") : "Local mode") +
      "</span>" +
      '<div class="topbar-controls">' +
      (live && authed ? '<button type="button" class="btn btn-sm btn-dark" id="admin-push-live">Save to DB</button>' : "") +
      '<button type="button" class="btn btn-sm" id="admin-export-json">Export JSON</button>' +
      (live && authed ? '<button type="button" class="btn btn-sm" id="admin-signout-btn">Sign out</button>' : "") +
      '<button type="button" class="btn btn-sm" id="admin-view-home">View Site</button>' +
      "</div>" +
      "</div>";

    var modal = state.showTemplateModal ? renderTemplateModal() : "";

    app.innerHTML =
      '<div class="admin-shell">' +
      sidebar +
      '<main class="admin-main">' + topbar + content + "</main>" +
      "</div>" +
      modal;

    bindAdminShell();
    bindAdminTabEvents(tab);
  }

  function adminNavBtn(id, label, count) {
    var active = state.adminTab === id;
    return (
      '<li><button type="button" class="admin-nav-btn' + (active ? " active" : "") + '" data-admin-tab="' + id + '">' +
      "<span>" + esc(label) + "</span>" +
      (typeof count === "number" ? '<span class="admin-count">' + count + "</span>" : "") +
      "</button></li>"
    );
  }

  function bindAdminShell() {
    var back = document.getElementById("admin-back-site");
    if (back) back.addEventListener("click", function () { navigate("/"); });
    var vh = document.getElementById("admin-view-home");
    if (vh) vh.addEventListener("click", function () { navigate("/"); });
    var pushBtn = document.getElementById("admin-push-live");
    if (pushBtn) pushBtn.addEventListener("click", function () { pushToSupabase(false); });
    var soBtn = document.getElementById("admin-signout-btn");
    if (soBtn) soBtn.addEventListener("click", supaSignOut);
    var expBtn = document.getElementById("admin-export-json");
    if (expBtn) expBtn.addEventListener("click", exportJson);

    var np = document.getElementById("sidebar-new-proj");
    if (np) np.addEventListener("click", function () { state.showTemplateModal = true; renderAdmin(); });

    app.querySelectorAll("[data-admin-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.adminTab = btn.getAttribute("data-admin-tab");
        state.slashBlockIndex = null;
        renderAdmin();
      });
    });

    app.querySelectorAll("[data-edit-proj]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.editingProjectId = btn.getAttribute("data-edit-proj");
        state.adminTab = "project-edit";
        state.slashBlockIndex = null;
        renderAdmin();
      });
    });

    // Template modal handlers
    var closeModal = document.getElementById("close-tpl-modal");
    if (closeModal) {
      closeModal.addEventListener("click", function () {
        state.showTemplateModal = false;
        renderAdmin();
      });
    }
    var backdrop = document.getElementById("tpl-modal-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) {
          state.showTemplateModal = false;
          renderAdmin();
        }
      });
    }
    app.querySelectorAll("[data-pick-tpl]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        createProjectFromTemplate(btn.getAttribute("data-pick-tpl"));
      });
    });
  }

  function renderTemplateModal() {
    var cards = state.data.templates
      .map(function (t) {
        return (
          '<div class="tpl-card ' + accentBgClass(t.defaultAccent) + '">' +
          "<strong>" + esc(t.name) + "</strong>" +
          "<p>" + esc(t.description) + "</p>" +
          '<button type="button" class="btn btn-sm" data-pick-tpl="' + esc(t.id) + '">Use template</button>' +
          "</div>"
        );
      })
      .join("");
    return (
      '<div class="modal-backdrop" id="tpl-modal-backdrop">' +
      '<div class="modal-box">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
      '<h3 style="margin:0;">Choose a project template</h3>' +
      '<button type="button" class="btn btn-sm" id="close-tpl-modal">×</button>' +
      "</div>" +
      '<div class="tpl-grid">' + cards + "</div>" +
      "</div></div>"
    );
  }

  function createProjectFromTemplate(tplId) {
    var tpl = state.data.templates.find(function (t) { return t.id === tplId; }) || state.data.templates[0];
    var count = state.data.projects.length + 1;
    var slug = uniqueSlug("new-project-" + count);
    var proj = {
      id: uid("p"),
      slug: slug,
      title: "Untitled " + (tpl ? tpl.name : "Project"),
      year: String(new Date().getFullYear()),
      status: (tpl && tpl.defaultStatus) || "In Progress",
      accent: (tpl && tpl.defaultAccent) || "yellow",
      tags: (tpl && tpl.defaultTags) || "",
      summary: "One-line summary of this project.",
      repoUrl: "",
      liveUrl: "",
      featured: true,
      source: "manual",
      blocks: ((tpl && tpl.blocks) || [{ type: "paragraph", content: "" }]).map(function (b) {
        return { id: uid("b"), type: b.type, content: b.content || "", checked: Boolean(b.checked) };
      })
    };
    state.data.projects.unshift(proj);
    state.showTemplateModal = false;
    state.editingProjectId = proj.id;
    state.adminTab = "project-edit";
    saveLocal();
    showToast("Created from template: " + (tpl ? tpl.name : "Blank"));
    renderAdmin();
  }

  // ---- TAB: Profile ----
  function viewAdminProfile() {
    var p = state.data.profile;
    return (
      '<div class="admin-panel">' +
      "<h3>Profile &amp; Intro</h3>" +
      '<div class="form-grid">' +
      fieldInput("pf-name", "Name", p.name) +
      fieldInput("pf-role", "Role / subtitle", p.role) +
      '<div class="field form-full"><label for="pf-intro">Intro text</label>' +
      '<textarea id="pf-intro" class="textarea">' + esc(p.intro) + "</textarea></div>" +
      fieldInput("pf-location", "Location", p.location) +
      fieldInput("pf-email", "Email", p.email) +
      fieldInput("pf-gh", "GitHub username", p.githubUsername) +
      fieldInput("pf-footer", "Footer text", p.footerNote) +
      "</div>" +
      '<p style="margin:12px 0 0;font-size:12px;color:#6e6a60;">Changes auto-save locally immediately. Use Push Live in Settings/Topbar when Supabase is connected.</p>' +
      "</div>"
    );
  }

  function fieldInput(id, label, value, placeholder) {
    return (
      '<div class="field"><label for="' + esc(id) + '">' + esc(label) + "</label>" +
      '<input id="' + esc(id) + '" class="input" type="text" value="' + esc(value) + '"' +
      (placeholder ? ' placeholder="' + esc(placeholder) + '"' : "") + " /></div>"
    );
  }

  // ---- TAB: About ----
  function viewAdminAbout() {
    var rows = state.data.about
      .map(function (para, idx) {
        return (
          '<div class="blk-editor-row" style="grid-template-columns:1fr auto;">' +
          '<textarea class="textarea" data-about-idx="' + idx + '">' + esc(para) + "</textarea>" +
          '<button type="button" class="mini-btn del" data-del-about="' + idx + '" title="Delete paragraph">×</button>' +
          "</div>"
        );
      })
      .join("");
    return (
      '<div class="admin-panel">' +
      "<h3>About paragraphs</h3>" +
      '<div class="block-editor-list">' + rows + "</div>" +
      '<button type="button" class="btn btn-sm btn-dark" id="add-about-btn">+ Add paragraph</button>' +
      "</div>"
    );
  }

  // ---- TAB: Stack ----
  function viewAdminStack() {
    var rows = state.data.stack
      .map(function (s, idx) {
        return (
          '<div class="list-edit-row">' +
          '<input class="input" data-stack-group="' + idx + '" value="' + esc(s.group) + '" placeholder="Group" />' +
          '<input class="input" data-stack-items="' + idx + '" value="' + esc(s.items) + '" placeholder="Comma-separated tools" />' +
          '<button type="button" class="mini-btn del" data-del-stack="' + idx + '" title="Delete row">×</button>' +
          "</div>"
        );
      })
      .join("");
    return (
      '<div class="admin-panel">' +
      "<h3>Stack &amp; Skills</h3>" +
      rows +
      '<button type="button" class="btn btn-sm btn-dark" id="add-stack-btn">+ Add row</button>' +
      "</div>"
    );
  }

  // ---- TAB: Links ----
  function viewAdminLinks() {
    var rows = state.data.links
      .map(function (l, idx) {
        return (
          '<div class="list-edit-row-3">' +
          '<input class="input" data-link-label="' + idx + '" value="' + esc(l.label) + '" placeholder="label" />' +
          '<input class="input" data-link-display="' + idx + '" value="' + esc(l.display) + '" placeholder="display text" />' +
          '<input class="input" data-link-url="' + idx + '" value="' + esc(l.url) + '" placeholder="https://..." />' +
          '<button type="button" class="mini-btn del" data-del-link="' + idx + '" title="Delete link">×</button>' +
          "</div>"
        );
      })
      .join("");
    return (
      '<div class="admin-panel">' +
      "<h3>Links</h3>" +
      rows +
      '<button type="button" class="btn btn-sm btn-dark" id="add-link-btn">+ Add link</button>' +
      "</div>"
    );
  }

  // ---- TAB: Projects Database ----
  function viewAdminProjects() {
    var q = state.dbSearch.trim().toLowerCase();
    var sf = state.dbStatusFilter;
    var items = state.data.projects.filter(function (p) {
      var matchQ = !q || (p.title + " " + p.slug + " " + p.tags + " " + p.summary).toLowerCase().indexOf(q) !== -1;
      var matchS = sf === "all" || p.status === sf;
      return matchQ && matchS;
    });

    var toolbar =
      '<div class="db-toolbar">' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
      '<input id="db-search" class="input" style="width:220px;" placeholder="Search projects..." value="' + esc(state.dbSearch) + '" />' +
      '<select id="db-status-filter" class="select" style="width:150px;">' +
      '<option value="all"' + (sf === "all" ? " selected" : "") + ">All statuses</option>" +
      STATUS_OPTIONS.map(function (st) {
        return '<option value="' + esc(st) + '"' + (sf === st ? " selected" : "") + ">" + esc(st) + "</option>";
      }).join("") +
      "</select>" +
      '<button type="button" class="btn btn-sm' + (state.dbView === "table" ? " btn-tint" : "") + '" id="view-table-btn">Table</button>' +
      '<button type="button" class="btn btn-sm' + (state.dbView === "cards" ? " btn-tint" : "") + '" id="view-cards-btn">Cards</button>' +
      "</div>" +
      '<button type="button" class="btn btn-sm btn-dark" id="db-new-proj">+ New from template</button>' +
      "</div>";

    var body = "";
    if (state.dbView === "table") {
      var trs = items
        .map(function (p) {
          return (
            "<tr>" +
            '<td><strong>' + esc(p.title) + "</strong><br/><span style='font-size:11px;color:#6e6a60;'>/projects/" + esc(p.slug) + "</span></td>" +
            '<td><select class="select" style="width:130px;padding:4px 6px;font-size:12px;" data-inline-status="' + esc(p.id) + '">' +
            STATUS_OPTIONS.map(function (st) {
              return '<option value="' + esc(st) + '"' + (p.status === st ? " selected" : "") + ">" + esc(st) + "</option>";
            }).join("") +
            "</select></td>" +
            "<td>" + esc(p.year) + "</td>" +
            "<td>" + esc((p.blocks || []).length) + " blocks</td>" +
            '<td><div style="display:flex;gap:5px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-sm" data-open-edit="' + esc(p.id) + '">edit</button>' +
            '<button type="button" class="btn btn-sm" data-open-slug="' + esc(p.slug) + '">view ↗</button>' +
            '<button type="button" class="btn btn-sm" data-dup-proj="' + esc(p.id) + '">dup</button>' +
            '<button type="button" class="btn btn-sm btn-tint" data-del-proj="' + esc(p.id) + '">del</button>' +
            "</div></td>" +
            "</tr>"
          );
        })
        .join("");
      body =
        '<div class="db-table-wrap"><table class="db-table">' +
        "<thead><tr><th>Project / Path</th><th>Status</th><th>Year</th><th>Content</th><th>Actions</th></tr></thead>" +
        "<tbody>" + (trs || '<tr><td colspan="5">No matching projects.</td></tr>') + "</tbody>" +
        "</table></div>";
    } else {
      body =
        '<div class="project-grid">' +
        items
          .map(function (p) {
            return (
              '<div class="proj-card ' + accentBgClass(p.accent) + '">' +
              '<div class="proj-card-head"><strong>' + esc(p.title) + '</strong><span class="status-chip ' + statusBgClass(p.status) + '">' + esc(p.status) + "</span></div>" +
              '<p class="proj-summary">' + esc(p.summary) + "</p>" +
              '<div class="proj-foot"><span>/projects/' + esc(p.slug) + '</span><span style="display:flex;gap:6px;">' +
              '<button type="button" class="btn btn-sm" data-open-edit="' + esc(p.id) + '">edit</button>' +
              '<button type="button" class="btn btn-sm btn-tint" data-del-proj="' + esc(p.id) + '">del</button>' +
              "</span></div></div>"
            );
          })
          .join("") +
        "</div>";
    }

    return '<h3 style="margin:0 0 12px;">Projects Database</h3>' + toolbar + body;
  }

  // ---- TAB: Notion-style Project Page Editor ----
  function viewAdminProjectEditor() {
    var proj = state.data.projects.find(function (p) { return p.id === state.editingProjectId; });
    if (!proj) {
      state.adminTab = "projects";
      return viewAdminProjects();
    }

    var swatches = ACCENTS.map(function (a) {
      return (
        '<button type="button" class="swatch-btn ' + accentBgClass(a) + (proj.accent === a ? " active" : "") + '" data-proj-accent="' + a + '" title="' + a + '"></button>'
      );
    }).join("");

    var blocks = proj.blocks || [];
    var blkRows = blocks
      .map(function (b, idx) {
        var typeOpts = BLOCK_TYPES.map(function (t) {
          return '<option value="' + t.type + '"' + (b.type === t.type ? " selected" : "") + ">" + t.label + "</option>";
        }).join("");

        var inputEl = "";
        if (b.type === "divider") {
          inputEl = '<div style="padding:10px 4px;border-bottom:2px solid #1b1a17;font-size:12px;color:#6e6a60;">Horizontal divider line</div>';
        } else if (b.type === "code") {
          inputEl = '<textarea class="textarea" data-blk-content="' + idx + '" style="font-size:12.5px;min-height:80px;" placeholder="Code snippet...">' + esc(b.content) + "</textarea>";
        } else if (b.type === "todo") {
          inputEl =
            '<div style="display:flex;gap:8px;align-items:center;">' +
            '<input type="checkbox" data-blk-check="' + idx + '"' + (b.checked ? " checked" : "") + ' style="width:18px;height:18px;accent-color:#1b1a17;" />' +
            '<input class="input" data-blk-content="' + idx + '" value="' + esc(b.content) + '" placeholder="Todo item..." />' +
            "</div>";
        } else if (b.type === "paragraph" || b.type === "callout") {
          inputEl = '<textarea class="textarea" data-blk-content="' + idx + '" style="min-height:54px;" placeholder="Type text, or type / for block menu...">' + esc(b.content) + "</textarea>";
        } else {
          inputEl = '<input class="input" data-blk-content="' + idx + '" value="' + esc(b.content) + '" placeholder="Type text, or / for menu..." />';
        }

        var slashMenu = "";
        if (state.slashBlockIndex === idx) {
          slashMenu =
            '<div class="slash-menu" style="grid-column:1 / -1;">' +
            '<span style="font-size:11px;font-weight:700;align-self:center;margin-right:4px;">Convert to:</span>' +
            BLOCK_TYPES.map(function (t) {
              return '<button type="button" class="btn btn-sm" data-slash-set="' + idx + ":" + t.type + '">' + t.label + "</button>";
            }).join("") +
            '<button type="button" class="btn btn-sm btn-flat" data-slash-close="1">×</button>' +
            "</div>";
        }

        return (
          '<div class="blk-editor-row">' +
          '<select class="select" data-blk-type="' + idx + '" style="font-size:12px;padding:6px;">' + typeOpts + "</select>" +
          inputEl +
          '<div class="blk-editor-controls">' +
          '<button type="button" class="mini-btn" data-blk-up="' + idx + '" title="Move up">↑</button>' +
          '<button type="button" class="mini-btn" data-blk-down="' + idx + '" title="Move down">↓</button>' +
          '<button type="button" class="mini-btn" data-blk-dup="' + idx + '" title="Duplicate">+</button>' +
          '<button type="button" class="mini-btn del" data-blk-del="' + idx + '" title="Delete">×</button>' +
          "</div>" +
          slashMenu +
          "</div>"
        );
      })
      .join("");

    var addBar = BLOCK_TYPES.map(function (t) {
      return '<button type="button" class="btn btn-sm" data-add-blk="' + t.type + '">+ ' + t.label + "</button>";
    }).join("");

    return (
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">' +
      '<button type="button" class="btn btn-sm" id="back-to-db">← All projects</button>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-sm btn-dark" id="save-as-tpl-btn">Save as template</button>' +
      '<button type="button" class="btn btn-sm btn-tint" id="view-live-proj-btn">Open /projects/' + esc(proj.slug) + " ↗</button>" +
      '<button type="button" class="btn btn-sm btn-tint" id="delete-this-proj-btn">Delete</button>' +
      "</div></div>" +
      '<div class="admin-panel">' +
      "<h3>Page Properties</h3>" +
      '<div class="form-grid">' +
      fieldInput("pe-title", "Title", proj.title) +
      fieldInput("pe-slug", "Custom URL path (/projects/<slug>)", proj.slug, "my-project") +
      '<div class="field"><label for="pe-status">Status</label>' +
      '<select id="pe-status" class="select">' +
      STATUS_OPTIONS.map(function (st) {
        return '<option value="' + esc(st) + '"' + (proj.status === st ? " selected" : "") + ">" + esc(st) + "</option>";
      }).join("") +
      "</select></div>" +
      fieldInput("pe-year", "Year", proj.year) +
      fieldInput("pe-tags", "Tags (comma-separated)", proj.tags) +

      '<div class="field form-full"><label for="pe-summary">Summary (shown on home page)</label>' +
      '<textarea id="pe-summary" class="textarea" style="min-height:56px;">' + esc(proj.summary) + "</textarea></div>" +
      fieldInput("pe-repo", "Source / Repo URL", proj.repoUrl, "https://github.com/...") +
      fieldInput("pe-live", "Live Demo URL", proj.liveUrl, "https://...") +
      "</div></div>" +
      '<div class="admin-panel">' +
      "<h3>Page Content (type <code>/</code> at start of a block for menu)</h3>" +
      '<div class="block-editor-list">' + blkRows + "</div>" +
      '<div class="add-block-bar">' + addBar + "</div>" +
      "</div>"
    );
  }

  // ---- TAB: Open Source Feed Automation ----
  function viewAdminOss() {
    var auto = state.data.automation;
    var oss = state.data.ossCache || { repos: [], prs: [], lastSyncedAt: "" };
    var prHtml = (oss.prs || [])
      .map(function (pr, i) {
        return (
          '<div class="oss-row">' +
          '<div class="oss-row-main"><span class="status-chip solid" style="margin-right:8px;">PR</span>' +
          '<a href="' + esc(safeUrl(pr.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(pr.title) + "</a> " +
          '<span style="color:#6e6a60;">(' + esc(pr.repo) + ")</span></div>" +
          '<button type="button" class="btn btn-sm btn-dark" data-promote-pr="' + i + '">+ Promote to page</button>' +
          "</div>"
        );
      })
      .join("");

    var repoHtml = (oss.repos || [])
      .map(function (r, i) {
        return (
          '<div class="oss-row">' +
          '<div class="oss-row-main"><span class="status-chip ' + (r.fork ? "tint" : "tint") + '" style="margin-right:8px;">' + (r.fork ? "fork" : "repo") + "</span>" +
          '<a href="' + esc(safeUrl(r.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(r.name) + "</a> " +
          '<span style="color:#6e6a60;">' + esc(r.language) + "</span></div>" +
          '<button type="button" class="btn btn-sm btn-dark" data-promote-repo="' + i + '">+ Promote to page</button>' +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="admin-panel">' +
      "<h3>GitHub Open-Source Automation (0 commits)</h3>" +
      '<p style="margin:0 0 12px;font-size:13px;color:#3a3832;">Pulls your public repos and merged pull requests straight from the GitHub API into your browser/site cache. No Git commits or GitHub Actions required.</p>' +
      '<div class="form-grid">' +
      fieldInput("oss-user", "GitHub username", auto.githubUsername || state.data.profile.githubUsername) +
      fieldInput("oss-interval", "Auto-sync interval (hours)", String(auto.syncIntervalHours || 6)) +
      '<div class="field"><label><input type="checkbox" id="oss-auto-chk"' + (auto.autoSyncGithub ? " checked" : "") + " /> Auto-sync when site opens</label></div>" +
      '<div class="field"><label><input type="checkbox" id="oss-forks-chk"' + (auto.includeForks ? " checked" : "") + " /> Include forked OSS repos</label></div>" +
      "</div>" +
      '<div style="display:flex;gap:10px;align-items:center;margin-top:14px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-dark" id="oss-sync-now">' + (state.syncingOss ? "Syncing..." : "Sync GitHub Now") + "</button>" +
      '<span style="font-size:12px;color:#6e6a60;">' + esc(state.syncStatusMsg || (oss.lastSyncedAt ? "Last synced: " + shortDate(oss.lastSyncedAt) : "Not synced yet.")) + "</span>" +
      "</div></div>" +
      '<div class="admin-panel"><h3>Merged Pull Requests (' + (oss.prs || []).length + ')</h3><div class="oss-list">' +
      (prHtml || '<p class="oss-empty">No PRs synced yet.</p>') + "</div></div>" +
      '<div class="admin-panel"><h3>Repositories &amp; Forks (' + (oss.repos || []).length + ')</h3><div class="oss-list">' +
      (repoHtml || '<p class="oss-empty">No repos synced yet.</p>') + "</div></div>"
    );
  }

  // ---- TAB: Templates ----
  function viewAdminTemplates() {
    var cards = state.data.templates
      .map(function (t, i) {
        return (
          '<div class="tpl-card ' + accentBgClass(t.defaultAccent) + '">' +
          '<input class="input" style="font-weight:700;padding:4px 6px;" data-tpl-name="' + i + '" value="' + esc(t.name) + '" />' +
          '<textarea class="textarea" style="min-height:52px;font-size:12px;" data-tpl-desc="' + i + '">' + esc(t.description) + "</textarea>" +
          '<div style="font-size:11px;color:#3a3832;">' + (t.blocks || []).length + " starter blocks</div>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-sm btn-dark" data-use-tpl="' + esc(t.id) + '">Use</button>' +
          '<button type="button" class="btn btn-sm btn-tint" data-del-tpl="' + i + '">Delete</button>' +
          "</div></div>"
        );
      })
      .join("");
    return (
      '<div class="admin-panel">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">' +
      '<h3 style="margin:0;">Project Templates</h3>' +
      '<button type="button" class="btn btn-sm btn-dark" id="new-tpl-btn">+ New template</button>' +
      "</div>" +
      '<div class="tpl-grid">' + cards + "</div>" +
      "</div>"
    );
  }

  // ---- TAB: Trash ----
  function viewAdminTrash() {
    var items = state.data.trash || [];
    if (!items.length) {
      return '<div class="admin-panel"><h3>Trash</h3><p style="margin:0;color:#6e6a60;">Trash is empty.</p></div>';
    }
    var rows = items
      .map(function (it, i) {
        return (
          '<div class="oss-row">' +
          '<div class="oss-row-main"><strong>' + esc(it.title) + "</strong> <span style='color:#6e6a60;'>/projects/" + esc(it.slug) + "</span></div>" +
          '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="btn btn-sm btn-dark" data-restore-trash="' + i + '">Restore</button>' +
          '<button type="button" class="btn btn-sm btn-tint" data-purge-trash="' + i + '">Delete forever</button>' +
          "</div></div>"
        );
      })
      .join("");
    return (
      '<div class="admin-panel">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
      '<h3 style="margin:0;">Trash (' + items.length + ")</h3>" +
      '<button type="button" class="btn btn-sm btn-tint" id="empty-trash-btn">Empty trash</button>' +
      "</div>" +
      '<div class="oss-list">' + rows + "</div></div>"
    );
  }

  // ---- TAB: Sync & Settings (Zero-commit backend) ----
  function viewAdminSettings() {
    var cfg = state.supaConfig;
    var sess = state.supaSession;
    var sql =
      "create table if not exists public.portfolio_site (\n" +
      "  id text primary key,\n" +
      "  data jsonb not null,\n" +
      "  updated_at timestamptz not null default now()\n" +
      ");\n" +
      "revoke all on table public.portfolio_site from anon, authenticated;\n" +
      "grant select on table public.portfolio_site to anon, authenticated;\n" +
      "grant insert, update, delete on table public.portfolio_site to authenticated;\n" +
      "alter table public.portfolio_site enable row level security;\n" +
      "create policy \"public read\" on public.portfolio_site\n" +
      "  for select to anon, authenticated using (true);\n" +
      "create policy \"owner insert\" on public.portfolio_site\n" +
      "  for insert to authenticated\n" +
      "  with check ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid);\n" +
      "create policy \"owner update\" on public.portfolio_site\n" +
      "  for update to authenticated\n" +
      "  using ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid)\n" +
      "  with check ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid);\n" +
      "create policy \"owner delete\" on public.portfolio_site\n" +
      "  for delete to authenticated\n" +
      "  using ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid);";

    return (
      '<div class="admin-panel">' +
      "<h3>Live Zero-Commit Sync (Supabase)</h3>" +
      '<p style="margin:0 0 12px;font-size:13px;color:#3a3832;">To make edits visible to <strong>every visitor</strong> without adding a single Git commit to your repo, connect a free Supabase table. Right now edits work locally in your browser.</p>' +
      '<div class="form-grid">' +
      fieldInput("sb-url", "Supabase Project URL", cfg.url, "https://xxxxx.supabase.co") +
      fieldInput("sb-key", "Supabase Publishable Key", cfg.anonKey, "sb_publishable_...") +
      fieldInput("sb-table", "Table name", cfg.table || "portfolio_site") +
      fieldInput("sb-row", "Row ID", cfg.rowId || "main") +
      "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
      '<button type="button" class="btn btn-sm btn-dark" id="sb-save-btn">Save config</button>' +
      '<button type="button" class="btn btn-sm btn-tint" id="sb-pull-btn">Pull live</button>' +
      '<button type="button" class="btn btn-sm btn-dark" id="sb-push-btn">Push live</button>' +
      "</div>" +
      '<hr class="blk-divider" />' +
      '<strong>Owner Sign-in</strong>' +
      (sess
        ? '<p style="margin:6px 0;">Signed in as <strong>' + esc(sess.email) + '</strong> <button type="button" class="btn btn-sm" id="sb-signout-btn" style="margin-left:8px;">Sign out</button></p>'
        : '<div class="form-grid" style="margin-top:8px;">' +
          fieldInput("sb-email", "Email", "") +
          '<div class="field"><label for="sb-pass">Password</label><input id="sb-pass" class="input" type="password" /></div>' +
          '</div><button type="button" class="btn btn-sm" id="sb-signin-btn" style="margin-top:10px;">Sign in</button>') +
      '<details style="margin-top:14px;">' +
      '<summary style="cursor:pointer;font-weight:700;font-size:13px;">Show 1-time SQL setup snippet</summary>' +
      '<pre class="code-box">' + esc(sql) + "</pre>" +
      "</details>" +
      "</div>" +
      '<div class="admin-panel">' +
      "<h3>Backup &amp; Portability</h3>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
      '<button type="button" class="btn btn-sm btn-dark" id="cfg-export-btn">Export site-data.json</button>' +
      '<label class="btn btn-sm" style="cursor:pointer;">Import JSON<input type="file" id="cfg-import-input" accept=".json,application/json" style="display:none;" /></label>' +
      '<button type="button" class="btn btn-sm btn-tint" id="cfg-reset-btn">Reset to defaults</button>' +
      "</div>" +
      "</div>"
    );
  }

  function exportJson() {
    var blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "site-data.json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    showToast("Downloaded site-data.json");
  }

  // =========================================================
  // TAB EVENT BINDINGS
  // =========================================================
  function bindAdminTabEvents(tab) {
    if (tab === "profile") {
      bindInput("pf-name", function (v) { state.data.profile.name = v; saveLocal(); });
      bindInput("pf-role", function (v) { state.data.profile.role = v; saveLocal(); });
      bindInput("pf-intro", function (v) { state.data.profile.intro = v; saveLocal(); });
      bindInput("pf-location", function (v) { state.data.profile.location = v; saveLocal(); });
      bindInput("pf-email", function (v) { state.data.profile.email = v; saveLocal(); });
      bindInput("pf-gh", function (v) { state.data.profile.githubUsername = v; saveLocal(); });
      bindInput("pf-footer", function (v) { state.data.profile.footerNote = v; saveLocal(); });
    }

    if (tab === "about") {
      app.querySelectorAll("[data-about-idx]").forEach(function (el) {
        el.addEventListener("input", function () {
          state.data.about[Number(el.getAttribute("data-about-idx"))] = el.value;
          saveLocal();
        });
      });
      app.querySelectorAll("[data-del-about]").forEach(function (el) {
        el.addEventListener("click", function () {
          state.data.about.splice(Number(el.getAttribute("data-del-about")), 1);
          saveLocal();
          renderAdmin();
        });
      });
      var ab = document.getElementById("add-about-btn");
      if (ab) ab.addEventListener("click", function () { state.data.about.push(""); saveLocal(); renderAdmin(); });
    }

    if (tab === "stack") {
      app.querySelectorAll("[data-stack-group]").forEach(function (el) {
        el.addEventListener("input", function () {
          state.data.stack[Number(el.getAttribute("data-stack-group"))].group = el.value;
          saveLocal();
        });
      });
      app.querySelectorAll("[data-stack-items]").forEach(function (el) {
        el.addEventListener("input", function () {
          state.data.stack[Number(el.getAttribute("data-stack-items"))].items = el.value;
          saveLocal();
        });
      });
      app.querySelectorAll("[data-del-stack]").forEach(function (el) {
        el.addEventListener("click", function () {
          state.data.stack.splice(Number(el.getAttribute("data-del-stack")), 1);
          saveLocal();
          renderAdmin();
        });
      });
      var sb = document.getElementById("add-stack-btn");
      if (sb) sb.addEventListener("click", function () {
        state.data.stack.push({ id: uid("st"), group: "New group", items: "" });
        saveLocal();
        renderAdmin();
      });
    }

    if (tab === "links") {
      app.querySelectorAll("[data-link-label]").forEach(function (el) {
        el.addEventListener("input", function () { state.data.links[Number(el.getAttribute("data-link-label"))].label = el.value; saveLocal(); });
      });
      app.querySelectorAll("[data-link-display]").forEach(function (el) {
        el.addEventListener("input", function () { state.data.links[Number(el.getAttribute("data-link-display"))].display = el.value; saveLocal(); });
      });
      app.querySelectorAll("[data-link-url]").forEach(function (el) {
        el.addEventListener("input", function () { state.data.links[Number(el.getAttribute("data-link-url"))].url = el.value; saveLocal(); });
      });
      app.querySelectorAll("[data-del-link]").forEach(function (el) {
        el.addEventListener("click", function () { state.data.links.splice(Number(el.getAttribute("data-del-link")), 1); saveLocal(); renderAdmin(); });
      });
      var lb = document.getElementById("add-link-btn");
      if (lb) lb.addEventListener("click", function () {
        state.data.links.push({ id: uid("ln"), label: "site", display: "", url: "https://" });
        saveLocal();
        renderAdmin();
      });
    }

    if (tab === "projects") {
      var srch = document.getElementById("db-search");
      if (srch) {
        srch.addEventListener("input", function () {
          state.dbSearch = srch.value;
          var pos = srch.selectionStart;
          renderAdmin();
          var ns = document.getElementById("db-search");
          if (ns) { ns.focus(); ns.setSelectionRange(pos, pos); }
        });
      }
      var sf = document.getElementById("db-status-filter");
      if (sf) sf.addEventListener("change", function () { state.dbStatusFilter = sf.value; renderAdmin(); });
      var vt = document.getElementById("view-table-btn");
      if (vt) vt.addEventListener("click", function () { state.dbView = "table"; renderAdmin(); });
      var vc = document.getElementById("view-cards-btn");
      if (vc) vc.addEventListener("click", function () { state.dbView = "cards"; renderAdmin(); });
      var np = document.getElementById("db-new-proj");
      if (np) np.addEventListener("click", function () { state.showTemplateModal = true; renderAdmin(); });

      app.querySelectorAll("[data-inline-status]").forEach(function (sel) {
        sel.addEventListener("change", function () {
          var p = state.data.projects.find(function (x) { return x.id === sel.getAttribute("data-inline-status"); });
          if (p) { p.status = sel.value; saveLocal(); showToast("Status updated"); }
        });
      });
      app.querySelectorAll("[data-open-edit]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.editingProjectId = btn.getAttribute("data-open-edit");
          state.adminTab = "project-edit";
          renderAdmin();
        });
      });
      app.querySelectorAll("[data-open-slug]").forEach(function (btn) {
        btn.addEventListener("click", function () { navigate("/projects/" + btn.getAttribute("data-open-slug")); });
      });
      app.querySelectorAll("[data-dup-proj]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var orig = state.data.projects.find(function (x) { return x.id === btn.getAttribute("data-dup-proj"); });
          if (!orig) return;
          var copy = clone(orig);
          copy.id = uid("p");
          copy.title = orig.title + " (copy)";
          copy.slug = uniqueSlug(orig.slug + "-copy");
          state.data.projects.unshift(copy);
          saveLocal();
          showToast("Duplicated project");
          renderAdmin();
        });
      });
      app.querySelectorAll("[data-del-proj]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          moveProjectToTrash(btn.getAttribute("data-del-proj"));
        });
      });
    }

    if (tab === "project-edit") {
      var proj = state.data.projects.find(function (p) { return p.id === state.editingProjectId; });
      if (!proj) return;

      var backDb = document.getElementById("back-to-db");
      if (backDb) backDb.addEventListener("click", function () { state.adminTab = "projects"; renderAdmin(); });
      var viewLive = document.getElementById("view-live-proj-btn");
      if (viewLive) viewLive.addEventListener("click", function () { navigate("/projects/" + proj.slug); });
      var delThis = document.getElementById("delete-this-proj-btn");
      if (delThis) delThis.addEventListener("click", function () { moveProjectToTrash(proj.id); state.adminTab = "projects"; renderAdmin(); });
      var saveTpl = document.getElementById("save-as-tpl-btn");
      if (saveTpl) saveTpl.addEventListener("click", function () {
        state.data.templates.push({
          id: uid("tpl"),
          name: proj.title + " template",
          description: proj.summary || "Saved from " + proj.title,
          defaultStatus: proj.status,
          defaultAccent: proj.accent,
          defaultTags: proj.tags,
          blocks: (proj.blocks || []).map(function (b) { return { type: b.type, content: b.content, checked: Boolean(b.checked) }; })
        });
        saveLocal();
        showToast("Saved as reusable template");
      });

      bindInput("pe-title", function (v) { proj.title = v; saveLocal(); });
      bindInput("pe-slug", function (v) {
        proj.slug = uniqueSlug(v, proj.id);
        saveLocal();
        var vl = document.getElementById("view-live-proj-btn");
        if (vl) vl.textContent = "Open /projects/" + proj.slug + " ↗";
      });
      var stSel = document.getElementById("pe-status");
      if (stSel) stSel.addEventListener("change", function () { proj.status = stSel.value; saveLocal(); });
      bindInput("pe-year", function (v) { proj.year = v; saveLocal(); });
      bindInput("pe-tags", function (v) { proj.tags = v; saveLocal(); });
      bindInput("pe-summary", function (v) { proj.summary = v; saveLocal(); });
      bindInput("pe-repo", function (v) { proj.repoUrl = v; saveLocal(); });
      bindInput("pe-live", function (v) { proj.liveUrl = v; saveLocal(); });

      app.querySelectorAll("[data-proj-accent]").forEach(function (sw) {
        sw.addEventListener("click", function () {
          proj.accent = sw.getAttribute("data-proj-accent");
          saveLocal();
          renderAdmin();
        });
      });

      // Block editor bindings
      app.querySelectorAll("[data-blk-type]").forEach(function (sel) {
        sel.addEventListener("change", function () {
          proj.blocks[Number(sel.getAttribute("data-blk-type"))].type = sel.value;
          saveLocal();
          renderAdmin();
        });
      });
      app.querySelectorAll("[data-blk-content]").forEach(function (el) {
        el.addEventListener("input", function () {
          var idx = Number(el.getAttribute("data-blk-content"));
          proj.blocks[idx].content = el.value;
          saveLocal();
          // Trigger Notion-style slash menu when typing "/" alone
          if (el.value === "/") {
            state.slashBlockIndex = idx;
            renderAdmin();
          } else if (state.slashBlockIndex === idx) {
            state.slashBlockIndex = null;
            renderAdmin();
          }
        });
      });
      app.querySelectorAll("[data-blk-check]").forEach(function (el) {
        el.addEventListener("change", function () {
          proj.blocks[Number(el.getAttribute("data-blk-check"))].checked = el.checked;
          saveLocal();
        });
      });
      app.querySelectorAll("[data-slash-set]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var parts = btn.getAttribute("data-slash-set").split(":");
          var idx = Number(parts[0]);
          proj.blocks[idx].type = parts[1];
          proj.blocks[idx].content = "";
          state.slashBlockIndex = null;
          saveLocal();
          renderAdmin();
        });
      });
      app.querySelectorAll("[data-slash-close]").forEach(function (btn) {
        btn.addEventListener("click", function () { state.slashBlockIndex = null; renderAdmin(); });
      });
      app.querySelectorAll("[data-blk-up]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-blk-up"));
          if (i > 0) {
            var tmp = proj.blocks[i - 1];
            proj.blocks[i - 1] = proj.blocks[i];
            proj.blocks[i] = tmp;
            saveLocal();
            renderAdmin();
          }
        });
      });
      app.querySelectorAll("[data-blk-down]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-blk-down"));
          if (i < proj.blocks.length - 1) {
            var tmp = proj.blocks[i + 1];
            proj.blocks[i + 1] = proj.blocks[i];
            proj.blocks[i] = tmp;
            saveLocal();
            renderAdmin();
          }
        });
      });
      app.querySelectorAll("[data-blk-dup]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-blk-dup"));
          var copy = clone(proj.blocks[i]);
          copy.id = uid("b");
          proj.blocks.splice(i + 1, 0, copy);
          saveLocal();
          renderAdmin();
        });
      });
      app.querySelectorAll("[data-blk-del]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-blk-del"));
          proj.blocks.splice(i, 1);
          saveLocal();
          renderAdmin();
        });
      });
      app.querySelectorAll("[data-add-blk]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          proj.blocks.push({ id: uid("b"), type: btn.getAttribute("data-add-blk"), content: "", checked: false });
          saveLocal();
          renderAdmin();
        });
      });
    }

    if (tab === "oss") {
      bindInput("oss-user", function (v) { state.data.automation.githubUsername = v.trim(); saveLocal(); });
      bindInput("oss-interval", function (v) { state.data.automation.syncIntervalHours = Number(v) || 6; saveLocal(); });
      var ac = document.getElementById("oss-auto-chk");
      if (ac) ac.addEventListener("change", function () { state.data.automation.autoSyncGithub = ac.checked; saveLocal(); });
      var fc = document.getElementById("oss-forks-chk");
      if (fc) fc.addEventListener("change", function () { state.data.automation.includeForks = fc.checked; saveLocal(); });
      var sn = document.getElementById("oss-sync-now");
      if (sn) sn.addEventListener("click", function () { syncGithubOss(true); });

      app.querySelectorAll("[data-promote-pr]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var pr = state.data.ossCache.prs[Number(btn.getAttribute("data-promote-pr"))];
          if (pr) promoteOssToProject(pr.title, "Merged PR in " + pr.repo, pr.url, "open source");
        });
      });
      app.querySelectorAll("[data-promote-repo]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var r = state.data.ossCache.repos[Number(btn.getAttribute("data-promote-repo"))];
          if (r) promoteOssToProject(r.name, r.description, r.url, r.language);
        });
      });
    }

    if (tab === "templates") {
      app.querySelectorAll("[data-tpl-name]").forEach(function (el) {
        el.addEventListener("input", function () { state.data.templates[Number(el.getAttribute("data-tpl-name"))].name = el.value; saveLocal(); });
      });
      app.querySelectorAll("[data-tpl-desc]").forEach(function (el) {
        el.addEventListener("input", function () { state.data.templates[Number(el.getAttribute("data-tpl-desc"))].description = el.value; saveLocal(); });
      });
      app.querySelectorAll("[data-use-tpl]").forEach(function (btn) {
        btn.addEventListener("click", function () { createProjectFromTemplate(btn.getAttribute("data-use-tpl")); });
      });
      app.querySelectorAll("[data-del-tpl]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (state.data.templates.length <= 1) { showToast("Keep at least one template"); return; }
          state.data.templates.splice(Number(btn.getAttribute("data-del-tpl")), 1);
          saveLocal();
          renderAdmin();
        });
      });
      var nt = document.getElementById("new-tpl-btn");
      if (nt) nt.addEventListener("click", function () {
        state.data.templates.push({
          id: uid("tpl"),
          name: "Custom template",
          description: "Describe when to use this template.",
          defaultStatus: "In Progress",
          defaultAccent: "yellow",
          defaultTags: "",
          blocks: [{ type: "heading", content: "Overview" }, { type: "paragraph", content: "" }]
        });
        saveLocal();
        renderAdmin();
      });
    }

    if (tab === "trash") {
      app.querySelectorAll("[data-restore-trash]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-restore-trash"));
          var item = state.data.trash.splice(i, 1)[0];
          if (item) {
            state.data.projects.unshift(item);
            saveLocal();
            showToast("Restored " + item.title);
            renderAdmin();
          }
        });
      });
      app.querySelectorAll("[data-purge-trash]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.data.trash.splice(Number(btn.getAttribute("data-purge-trash")), 1);
          saveLocal();
          renderAdmin();
        });
      });
      var et = document.getElementById("empty-trash-btn");
      if (et) et.addEventListener("click", function () {
        state.data.trash = [];
        saveLocal();
        showToast("Trash emptied");
        renderAdmin();
      });
    }

    if (tab === "settings") {
      var saveBtn = document.getElementById("sb-save-btn");
      if (saveBtn) saveBtn.addEventListener("click", function () {
        saveSupaConfig({
          url: (document.getElementById("sb-url").value || "").trim(),
          anonKey: (document.getElementById("sb-key").value || "").trim(),
          table: (document.getElementById("sb-table").value || "portfolio_site").trim(),
          rowId: (document.getElementById("sb-row").value || "main").trim()
        });
        showToast("Saved Supabase settings");
        renderAdmin();
      });
      var pullBtn = document.getElementById("sb-pull-btn");
      if (pullBtn) pullBtn.addEventListener("click", function () { pullFromSupabase(false); });
      var pushBtn = document.getElementById("sb-push-btn");
      if (pushBtn) pushBtn.addEventListener("click", function () { pushToSupabase(false); });
    var soBtn = document.getElementById("admin-signout-btn");
    if (soBtn) soBtn.addEventListener("click", supaSignOut);
      var signInBtn = document.getElementById("sb-signin-btn");
      if (signInBtn) signInBtn.addEventListener("click", function () {
        supaSignIn(
          (document.getElementById("sb-email").value || "").trim(),
          document.getElementById("sb-pass").value || ""
        );
      });
      var signOutBtn = document.getElementById("sb-signout-btn");
      if (signOutBtn) signOutBtn.addEventListener("click", supaSignOut);
      var exp = document.getElementById("cfg-export-btn");
      if (exp) exp.addEventListener("click", exportJson);
      var imp = document.getElementById("cfg-import-input");
      if (imp) imp.addEventListener("change", function () {
        var file = imp.files && imp.files[0];
        if (!file) return;
        if (file.size > 1024 * 1024) {
          showToast("File too large (max 1 MB)");
          return;
        }
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(reader.result);
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || !parsed.profile) {
              throw new Error("Invalid schema");
            }
            state.data = normalizeData(parsed);
            saveLocal();
            showToast("Imported JSON successfully");
            renderAdmin();
          } catch (e) {
            showToast("Invalid JSON file");
          }
        };
        reader.readAsText(file);
      });
      var rst = document.getElementById("cfg-reset-btn");
      if (rst) rst.addEventListener("click", function () {
        state.data = clone(DEFAULT_DATA);
        saveLocal();
        showToast("Reset to default data");
        renderAdmin();
      });
    }
  }

  function bindInput(id, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", function () { fn(el.value); });
  }

  function moveProjectToTrash(id) {
    var idx = state.data.projects.findIndex(function (p) { return p.id === id; });
    if (idx === -1) return;
    var removed = state.data.projects.splice(idx, 1)[0];
    state.data.trash = state.data.trash || [];
    state.data.trash.unshift(removed);
    saveLocal();
    showToast("Moved to Trash: " + removed.title, function () {
      var ti = state.data.trash.findIndex(function (x) { return x.id === removed.id; });
      if (ti !== -1) state.data.trash.splice(ti, 1);
      state.data.projects.splice(idx, 0, removed);
      saveLocal();
      render();
    });
    renderAdmin();
  }

  init();
})();
