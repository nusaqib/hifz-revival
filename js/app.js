/* Hifz Revival — app logic (vanilla JS + Supabase) */
(function () {
  "use strict";

  const KEY = "hifzWebV1";
  const STATES = ["", "s1", "s2", "s3"]; // 0 none, 1 reviving, 2 memorized, 3 solid
  const TASKS = ["listen", "sabaq", "sabqi", "manzil"];

  let state = loadLocal();
  let TOTAL = state.total || 548;
  let sb = null, user = null, profile = null, saveTimer = null;

  if (typeof SUPABASE_URL === "string" && SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase) {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  // ── persistence ────────────────────────────────────────────────────────────
  function loadLocal() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { console.warn("local load failed", e); }
    return { pages: {}, daily: {}, pace: 0.5, total: 548, lang: "en" };
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { console.warn("local save failed", e); }
    if (sb && user) {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(pushRemote, 1200);
    }
  }

  async function pushRemote() {
    if (!sb || !user) return;
    const now = new Date().toISOString();
    const { error: e1 } = await sb.from("progress")
      .upsert({ user_id: user.id, data: state, updated_at: now });
    const c = counts();
    const { error: e2 } = await sb.from("profiles")
      .update({ pages_done: c[2] + c[3], streak: streak(), total_pages: TOTAL, updated_at: now })
      .eq("id", user.id);
    if (e1 || e2) console.warn("sync failed", e1 || e2);
  }

  async function loadRemote() {
    const { data: prog } = await sb.from("progress").select("data").eq("user_id", user.id).maybeSingle();
    const remote = prog && prog.data;
    const remoteHas = remote && remote.pages && Object.keys(remote.pages).length > 0;
    const localHas = Object.keys(state.pages).length > 0 || Object.keys(state.daily).length > 0;
    if (remoteHas) {
      state = Object.assign({ pages: {}, daily: {}, pace: 0.5, total: 548, lang: state.lang }, remote);
    } else if (localHas) {
      pushRemote(); // first login on this device: adopt local progress
    }
    TOTAL = state.total || 548;
    const { data: p } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
    profile = p || null;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  // ── i18n ───────────────────────────────────────────────────────────────────
  function t(k) {
    const d = I18N[state.lang] || I18N.en;
    return d[k] !== undefined ? d[k] : (I18N.en[k] !== undefined ? I18N.en[k] : k);
  }

  function applyLang() {
    const lang = state.lang || "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ur" || lang === "ar") ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.getElementById("planBody").innerHTML = t("plan_html");
    document.getElementById("sessionCard").innerHTML = t("session_html");
    document.getElementById("langSel").value = lang;
  }

  // ── mushaf geometry ────────────────────────────────────────────────────────
  function juzRange(j) {
    if (TOTAL === 604) { // exact Madani boundaries
      const start = j === 1 ? 1 : (j - 1) * 20 + 2;
      const end = j === 30 ? 604 : j * 20 + 1;
      return [start, end];
    }
    return [Math.round((j - 1) * TOTAL / 30) + 1, Math.round(j * TOTAL / 30)];
  }

  function counts() {
    const c = { 1: 0, 2: 0, 3: 0 };
    for (const p in state.pages) {
      if (+p > TOTAL) continue;
      const s = state.pages[p];
      if (s) c[s]++;
    }
    return c;
  }

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  // ── Today tab ──────────────────────────────────────────────────────────────
  function renderToday() {
    const tk = todayKey();
    const day = state.daily[tk] || {};
    const langMap = { en: undefined, ur: "ur-PK", ar: "ar" };
    document.getElementById("todayDate").textContent =
      new Date().toLocaleDateString(langMap[state.lang], { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    const holder = document.getElementById("taskList");
    holder.innerHTML = "";
    TASKS.forEach(id => {
      const row = document.createElement("div");
      row.className = "task-row" + (day[id] ? " done" : "");
      row.innerHTML = '<input type="checkbox" ' + (day[id] ? "checked" : "") +
        '><div><div class="t-title">' + t("t_" + id) + '</div><div class="t-desc">' + t("t_" + id + "_d") + "</div></div>";
      row.addEventListener("click", () => {
        const nd = state.daily[tk] || {};
        nd[id] = !nd[id];
        state.daily[tk] = nd;
        save(); renderToday(); renderStats();
      });
      holder.appendChild(row);
    });
    document.getElementById("streakLine").textContent = t("streak_pre") + " " + streak() + " " + t("streak_post");
  }

  function dayComplete(k) {
    const d = state.daily[k];
    return !!d && TASKS.every(id => d[id]);
  }

  function streak() {
    let n = 0;
    const d = new Date();
    if (!dayComplete(todayKey())) d.setDate(d.getDate() - 1);
    for (;;) {
      if (dayComplete(todayKey(d))) { n++; d.setDate(d.getDate() - 1); }
      else break;
    }
    if (dayComplete(todayKey()) && n === 0) n = 1;
    return n;
  }

  // ── stats ──────────────────────────────────────────────────────────────────
  function renderStats() {
    const c = counts();
    const done = c[2] + c[3];
    const remaining = TOTAL - done;
    const pace = parseFloat(state.pace) || 0.5;
    const fin = new Date();
    fin.setDate(fin.getDate() + Math.ceil(remaining / pace));
    const langMap = { en: undefined, ur: "ur-PK", ar: "ar" };
    const finStr = remaining <= 0 ? t("s_done") : fin.toLocaleDateString(langMap[state.lang], { year: "numeric", month: "short" });
    const pct = Math.round(done / TOTAL * 100);
    document.getElementById("statsRow").innerHTML =
      stat(done + " / " + TOTAL, t("s_pages")) + stat(pct + "%", t("s_pct")) +
      stat(c[3], t("s_solid")) + stat(finStr, t("s_finish"));
    const bar = document.getElementById("mainBar");
    bar.innerHTML =
      '<div class="seg-solid" style="width:' + (c[3] / TOTAL * 100) + '%"></div>' +
      '<div class="seg-mem" style="width:' + (c[2] / TOTAL * 100) + '%"></div>' +
      '<div class="seg-learn" style="width:' + (c[1] / TOTAL * 100) + '%"></div>';
    document.getElementById("barCaption").textContent =
      c[3] + " " + t("cap_solid") + " · " + c[2] + " " + t("cap_mem") + " · " +
      c[1] + " " + t("cap_rev") + " · " + (TOTAL - c[1] - c[2] - c[3]) + " " + t("cap_togo");
  }

  function stat(num, lbl) {
    return '<div class="stat"><div class="num">' + num + '</div><div class="lbl">' + lbl + "</div></div>";
  }

  // ── progress map ───────────────────────────────────────────────────────────
  function renderJuz() {
    const holder = document.getElementById("juzList");
    holder.innerHTML = "";
    for (let j = 1; j <= 30; j++) {
      const row = document.createElement("div");
      row.className = "juz-row";
      const head = document.createElement("div");
      head.className = "juz-head";
      head.innerHTML = '<span class="jname"></span><span class="jmini"></span><span class="jpct"></span>';
      head.addEventListener("click", () => {
        row.classList.toggle("open");
        if (row.classList.contains("open") && !row.dataset.built) buildPages(row, j);
      });
      row.appendChild(head);
      const pages = document.createElement("div");
      pages.className = "juz-pages";
      row.appendChild(pages);
      holder.appendChild(row);
      refreshHead(row, j);
    }
  }

  function refreshHead(row, j) {
    const [a, b] = juzRange(j);
    let mini = "", doneCt = 0;
    for (let p = a; p <= b; p++) {
      const s = state.pages[p] || 0;
      if (s >= 2) doneCt++;
      const col = s === 3 ? "var(--solid)" : s === 2 ? "var(--memorized)" : s === 1 ? "var(--learning)" : "var(--border)";
      mini += '<i style="background:' + col + '"></i>';
    }
    row.querySelector(".jname").textContent = t("juz") + " " + j;
    row.querySelector(".jmini").innerHTML = mini;
    row.querySelector(".jpct").textContent = doneCt + "/" + (b - a + 1) + " " + t("pg");
  }

  function buildPages(row, j) {
    row.dataset.built = "1";
    const holder = row.querySelector(".juz-pages");
    const [a, b] = juzRange(j);
    holder.innerHTML = "";
    for (let p = a; p <= b; p++) {
      const btn = document.createElement("button");
      btn.className = "pg " + STATES[state.pages[p] || 0];
      btn.textContent = p;
      btn.addEventListener("click", () => {
        const nxt = ((state.pages[p] || 0) + 1) % 4;
        if (nxt) state.pages[p] = nxt; else delete state.pages[p];
        save();
        btn.className = "pg " + STATES[nxt];
        refreshHead(row, j); renderStats();
      });
      holder.appendChild(btn);
    }
    const bulk = document.createElement("div");
    bulk.className = "bulk";
    [["b_rev", 1], ["b_mem", 2], ["b_solid", 3], ["b_clear", 0]].forEach(([lbl, val]) => {
      const bb = document.createElement("button");
      bb.textContent = t(lbl);
      bb.addEventListener("click", () => {
        for (let p = a; p <= b; p++) { if (val) state.pages[p] = val; else delete state.pages[p]; }
        save();
        row.dataset.built = "";
        buildPages(row, j); refreshHead(row, j); renderStats();
      });
      bulk.appendChild(bb);
    });
    holder.appendChild(bulk);
  }

  // seed: Juz 1, 2, first half of 3, 29, 30 → memorized(2)
  document.getElementById("seedBtn").addEventListener("click", () => {
    const mark = (j, frac) => {
      const [a, b] = juzRange(j);
      const end = frac ? a + Math.floor((b - a + 1) * frac) - 1 : b;
      for (let p = a; p <= end; p++) if (!state.pages[p]) state.pages[p] = 2;
    };
    mark(1); mark(2); mark(3, 0.5); mark(29); mark(30);
    save(); renderJuz(); renderStats();
  });

  // ── community ──────────────────────────────────────────────────────────────
  async function renderCommunity() {
    const el = document.getElementById("communityBody");
    if (!sb) { el.innerHTML = '<div class="card"><p class="note">' + t("c_nocfg") + "</p></div>"; return; }
    el.innerHTML = '<div class="card"><p class="note">…</p></div>';
    let stats = null;
    try {
      const { data, error } = await sb.rpc("get_global_stats");
      if (!error) stats = data;
    } catch (e) { console.warn("stats failed", e); }
    let html = "";
    if (stats) {
      html += '<div class="card"><h2>' + t("c_title") + '</h2><div class="stats" style="margin-bottom:0">' +
        stat(stats.users || 0, t("c_users")) + stat(stats.pages || 0, t("c_pages_total")) + "</div></div>";
      html += '<div class="card"><h2>' + t("c_leaders") + "</h2>";
      const leaders = stats.leaders || [];
      if (!leaders.length) html += '<p class="note">' + t("c_empty") + "</p>";
      else leaders.forEach((l, i) => {
        html += '<div class="lead-row"><span><span class="rank">#' + (i + 1) + "</span>" + escapeHtml(l.display_name) +
          "</span><span>🔥 " + l.streak + " " + t("c_days") + " · " + l.pages_done + " " + t("c_pages_short") + "</span></div>";
      });
      html += "</div>";
    }
    if (user && profile) {
      html += '<div class="card"><div class="share-form">' +
        '<label><input type="checkbox" id="shareChk" ' + (profile.share_streak ? "checked" : "") + ">" + t("c_share") + "</label>" +
        '<input type="text" id="shareName" maxlength="30" placeholder="' + t("c_name") + '" value="' + escapeHtml(profile.display_name || "") + '">' +
        '<button class="btn" id="shareSave">' + t("c_save") + "</button></div></div>";
    } else if (sb && !user) {
      html += '<div class="card"><p class="note">' + t("c_signin") + "</p></div>";
    }
    el.innerHTML = html;
    const saveBtn = document.getElementById("shareSave");
    if (saveBtn) saveBtn.addEventListener("click", async () => {
      const share = document.getElementById("shareChk").checked;
      const name = document.getElementById("shareName").value.trim();
      const { error } = await sb.from("profiles")
        .update({ share_streak: share, display_name: name, streak: streak(), pages_done: counts()[2] + counts()[3] })
        .eq("id", user.id);
      if (!error) { profile.share_streak = share; profile.display_name = name; saveBtn.textContent = t("c_saved"); setTimeout(renderCommunity, 800); }
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // ── controls ───────────────────────────────────────────────────────────────
  const paceSel = document.getElementById("paceSel");
  paceSel.addEventListener("change", () => { state.pace = parseFloat(paceSel.value); save(); renderStats(); });

  const mushafSel = document.getElementById("mushafSel");
  const customTotal = document.getElementById("customTotal");
  function applyTotal(tt) {
    TOTAL = tt; state.total = tt;
    for (const p in state.pages) { if (+p > TOTAL) delete state.pages[p]; }
    save(); renderJuz(); renderStats();
  }
  mushafSel.addEventListener("change", () => {
    if (mushafSel.value === "custom") { customTotal.style.display = ""; customTotal.value = TOTAL; }
    else { customTotal.style.display = "none"; applyTotal(parseInt(mushafSel.value, 10)); }
  });
  customTotal.addEventListener("change", () => {
    const tt = parseInt(customTotal.value, 10);
    if (tt >= 300 && tt <= 900) applyTotal(tt);
  });

  document.getElementById("langSel").addEventListener("change", (e) => {
    state.lang = e.target.value;
    save(); applyLang(); renderAll();
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab").forEach(tb => tb.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
      if (btn.dataset.tab === "community") renderCommunity();
    });
  });

  // ── auth ───────────────────────────────────────────────────────────────────
  const authView = document.getElementById("authView");
  const appView = document.getElementById("appView");
  const authMsg = document.getElementById("authMsg");

  function showApp(guest) {
    authView.style.display = "none";
    appView.style.display = "";
    document.getElementById("guestBanner").style.display = (guest && sb) ? "" : "none";
    document.getElementById("signOutBtn").style.display = user ? "" : "none";
    document.getElementById("whoAmI").textContent = user ? (user.email || "") : "";
    syncControls(); renderAll();
  }

  function showAuth() {
    authView.style.display = "";
    appView.style.display = "none";
    document.getElementById("signOutBtn").style.display = "none";
    document.getElementById("whoAmI").textContent = "";
  }

  function syncControls() {
    paceSel.value = String(state.pace || 0.5);
    if (TOTAL === 548 || TOTAL === 604) { mushafSel.value = String(TOTAL); customTotal.style.display = "none"; }
    else { mushafSel.value = "custom"; customTotal.style.display = ""; customTotal.value = TOTAL; }
  }

  function renderAll() { renderToday(); renderStats(); renderJuz(); }

  document.getElementById("signInBtn").addEventListener("click", async () => {
    if (!sb) return;
    authMsg.className = "msg"; authMsg.textContent = "…";
    const { data, error } = await sb.auth.signInWithPassword({
      email: document.getElementById("authEmail").value.trim(),
      password: document.getElementById("authPass").value
    });
    if (error) { authMsg.className = "msg err"; authMsg.textContent = t("auth_error") + error.message; return; }
    user = data.user;
    await loadRemote();
    applyLang(); showApp(false);
  });

  document.getElementById("signUpBtn").addEventListener("click", async () => {
    if (!sb) return;
    authMsg.className = "msg"; authMsg.textContent = "…";
    const { data, error } = await sb.auth.signUp({
      email: document.getElementById("authEmail").value.trim(),
      password: document.getElementById("authPass").value
    });
    if (error) { authMsg.className = "msg err"; authMsg.textContent = t("auth_error") + error.message; return; }
    if (data.session) {
      user = data.user;
      await loadRemote();
      applyLang(); showApp(false);
    } else {
      authMsg.textContent = t("check_email");
    }
  });

  document.getElementById("guestBtn").addEventListener("click", () => showApp(true));

  document.getElementById("signOutBtn").addEventListener("click", async () => {
    if (sb) await sb.auth.signOut();
    user = null; profile = null;
    showAuth();
  });

  // ── boot ───────────────────────────────────────────────────────────────────
  async function boot() {
    applyLang();
    if (!sb) { showApp(false); return; } // no backend configured: device-only mode
    const { data } = await sb.auth.getSession();
    if (data && data.session) {
      user = data.session.user;
      await loadRemote();
      applyLang(); showApp(false);
    } else {
      showAuth();
    }
  }
  boot();
})();
