(function () {
  const HUB_STORAGE_KEY = "hcmut_multi_exam_hub_v1";

  const defaultCourseState = {
    theme: "dark",
    activeView: "dashboard",
    theoryChapter: "ch1",
    completedSections: {}, // sectionId: true
    fcFilterChapter: "all",
    fcFilterStatus: "all",
    fcIndex: 0,
    fcFlipped: false,
    fcOrder: null,
    fcMastery: {}, // cardId: 'mastered' | 'learning' | 'hard'
    mcqFilterChapter: "all",
    mcqFilterMode: "all", // all | wrong | bookmarked | unanswered
    mcqAnswers: {}, // qId: selectedIndex
    mcqBookmarks: {}, // qId: true
    csFilterChapter: "all",
    csDrafts: {}, // csId: text
    csRubrics: {}, // csId_idx: true
    csRevealed: {}, // csId: bool
    stylePriorities: {}, // key: true
    examHistory: [] // { date, score, total, pct, durationUsed, presetTitle }
  };

  function getCourses() {
    return (window.getStudyCourses && window.getStudyCourses()) || [];
  }

  function loadHubState() {
    let initialTheme = "dark";
    try {
      const legacySa = localStorage.getItem("hcmut_sa_exam_platform_v1");
      if (legacySa) {
        const parsedSa = JSON.parse(legacySa);
        if (parsedSa && parsedSa.theme) initialTheme = parsedSa.theme;
      }
    } catch (e) {}

    const fallback = { activeCourseId: "sa", theme: initialTheme, searchScope: "all" };
    try {
      const raw = localStorage.getItem(HUB_STORAGE_KEY);
      if (!raw) return fallback;
      return Object.assign(fallback, JSON.parse(raw));
    } catch (e) {
      return fallback;
    }
  }

  function saveHubState() {
    try {
      localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(hubState));
    } catch (e) {}
  }

  function loadCourseState(storageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return JSON.parse(JSON.stringify(defaultCourseState));
      return Object.assign(JSON.parse(JSON.stringify(defaultCourseState)), JSON.parse(raw));
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultCourseState));
    }
  }

  let hubState = loadHubState();
  let courses = [];
  let activeCourse = null;
  let state = JSON.parse(JSON.stringify(defaultCourseState));
  let examSession = null;
  let examTimerId = null;

  function getCourseById(id) {
    return courses.find(c => c.id === id) || courses[0];
  }

  function saveState() {
    if (!activeCourse) return;
    state.theme = hubState.theme;
    try {
      localStorage.setItem(activeCourse.storageKey, JSON.stringify(state));
    } catch (e) {}
    updateSidebarStats();
    renderCourseSwitcher();
  }

  function applyThemeAndCourseAccent() {
    document.documentElement.setAttribute("data-theme", hubState.theme);
    if (activeCourse) {
      document.documentElement.setAttribute("data-course", activeCourse.id);
      document.title = `Ôn Thi: ${activeCourse.titleVi} (${activeCourse.title}) — HCMUT`;
    }
    const btn = document.getElementById("theme-btn");
    if (btn) btn.textContent = hubState.theme === "dark" ? "☀️ Light" : "🌙 Dark";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function computeCourseStats(course, courseState) {
    const theory = course.getTheory();
    const flashcards = course.getFlashcards();
    const mcqs = course.getMcq();
    const cases = course.getCaseStudies();

    const validSectionIds = new Set();
    theory.forEach(ch => ch.sections.forEach(s => validSectionIds.add(s.id)));

    const totalSections = validSectionIds.size;
    const doneSections = Object.keys(courseState.completedSections || {}).filter(
      k => courseState.completedSections[k] && validSectionIds.has(k)
    ).length;

    const validFcIds = new Set(flashcards.map(f => f.id));
    const totalFc = flashcards.length;
    const masteredFc = Object.keys(courseState.fcMastery || {}).filter(
      k => validFcIds.has(k) && courseState.fcMastery[k] === "mastered"
    ).length;

    const totalMcq = mcqs.length;
    const mcqMap = new Map(mcqs.map(q => [q.id, q]));
    const answeredMcqIds = Object.keys(courseState.mcqAnswers || {}).filter(id => mcqMap.has(id));
    let correctMcq = 0;
    let wrongMcq = 0;
    answeredMcqIds.forEach(id => {
      const q = mcqMap.get(id);
      if (courseState.mcqAnswers[id] === q.correct) correctMcq++;
      else wrongMcq++;
    });

    const totalCs = cases.length;
    const practicedCs = cases.filter(cs => {
      const hasDraft = ((courseState.csDrafts && courseState.csDrafts[cs.id]) || "").trim().length > 15;
      const hasRubric = (cs.rubric || []).some((_, i) => courseState.csRubrics && courseState.csRubrics[cs.id + "_" + i]);
      return hasDraft || hasRubric;
    }).length;

    const sRatio = totalSections > 0 ? doneSections / totalSections : 0;
    const fRatio = totalFc > 0 ? masteredFc / totalFc : 0;
    const mRatio = totalMcq > 0 ? correctMcq / totalMcq : 0;
    const cRatio = totalCs > 0 ? practicedCs / totalCs : 0;

    const overallPct = Math.round((sRatio * 0.3 + fRatio * 0.25 + mRatio * 0.3 + cRatio * 0.15) * 100);

    return {
      totalSections,
      doneSections,
      totalFc,
      masteredFc,
      totalMcq,
      answeredCount: answeredMcqIds.length,
      correctMcq,
      wrongMcq,
      totalCs,
      practicedCs,
      overallPct
    };
  }

  function getStats() {
    return computeCourseStats(activeCourse, state);
  }

  function renderCourseSwitcher() {
    const box = document.getElementById("course-switcher-list");
    if (!box) return;
    box.innerHTML = courses.map(c => {
      const cState = c.id === activeCourse.id ? state : loadCourseState(c.storageKey);
      const st = computeCourseStats(c, cState);
      return `
        <button class="course-tab-btn ${c.id === activeCourse.id ? "active" : ""}" data-switch-course="${c.id}">
          <span style="display:flex;align-items:center;gap:7px;min-width:0;">
            <span>${c.icon}</span>
            <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(c.shortName)}</span>
          </span>
          <span class="course-tab-pct">${st.overallPct}%</span>
        </button>
      `;
    }).join("");

    box.querySelectorAll("[data-switch-course]").forEach(btn => {
      btn.addEventListener("click", () => switchCourse(btn.dataset.switchCourse));
    });
  }

  function updateSidebarBrandAndStats() {
    if (!activeCourse) return;
    const badgeEl = document.getElementById("brand-badge");
    const titleEl = document.getElementById("brand-title");
    const subEl = document.getElementById("brand-subtitle");
    const navThEl = document.getElementById("nav-label-theory");
    const navCsEl = document.getElementById("nav-label-cs");
    const searchInput = document.getElementById("global-search-input");

    if (badgeEl) badgeEl.textContent = activeCourse.brandBadge;
    if (titleEl) titleEl.textContent = activeCourse.title;
    if (subEl) subEl.textContent = activeCourse.subtitle;
    if (navThEl) navThEl.textContent = activeCourse.theoryNavLabel || "Lý thuyết";
    if (navCsEl) navCsEl.textContent = activeCourse.casestudyNavLabel || "Tự luận & Case Study";
    if (searchInput) searchInput.placeholder = activeCourse.searchPlaceholder || "Nhập từ khóa tìm kiếm...";

    updateSidebarStats();
  }

  function updateSidebarStats() {
    if (!activeCourse) return;
    const st = getStats();
    const pctEl = document.getElementById("overall-pct");
    const fillEl = document.getElementById("overall-bar");
    if (pctEl) pctEl.textContent = st.overallPct + "%";
    if (fillEl) fillEl.style.width = st.overallPct + "%";

    const pillTheory = document.getElementById("pill-theory");
    const pillFc = document.getElementById("pill-fc");
    const pillMcq = document.getElementById("pill-mcq");
    const pillCs = document.getElementById("pill-cs");
    if (pillTheory) pillTheory.textContent = `${st.doneSections}/${st.totalSections}`;
    if (pillFc) pillFc.textContent = `${st.masteredFc}/${st.totalFc}`;
    if (pillMcq) pillMcq.textContent = `${st.correctMcq}/${st.totalMcq}`;
    if (pillCs) pillCs.textContent = `${st.practicedCs}/${st.totalCs}`;
  }

  function switchCourse(courseId, opts) {
    const target = getCourseById(courseId);
    if (!target) return;
    if (activeCourse && target.id === activeCourse.id && !opts) return;

    if (examSession && !examSession.submitted) {
      if (!confirm("Bạn đang có bài thi thử chưa nộp. Chuyển môn học sẽ hủy bài thi thử đang làm. Tiếp tục?")) {
        return;
      }
    }
    if (examTimerId) clearInterval(examTimerId);
    examSession = null;

    hubState.activeCourseId = target.id;
    saveHubState();

    activeCourse = target;
    state = loadCourseState(activeCourse.storageKey);

    // Ensure theoryChapter exists in target course
    const th = activeCourse.getTheory();
    if (th.length > 0 && !th.some(c => c.id === state.theoryChapter)) {
      state.theoryChapter = th[0].id;
    }

    if (opts && opts.view) {
      state.activeView = opts.view;
      if (opts.chapter) {
        if (opts.view === "theory") state.theoryChapter = opts.chapter;
        if (opts.view === "flashcards") state.fcFilterChapter = opts.chapter;
        if (opts.view === "mcq") state.mcqFilterChapter = opts.chapter;
        if (opts.view === "casestudy") state.csFilterChapter = opts.chapter;
      }
    }

    applyThemeAndCourseAccent();
    renderCourseSwitcher();
    updateSidebarBrandAndStats();

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.activeView);
    });
    document.getElementById("sidebar").classList.remove("open");
    renderActiveView();
    if (!opts || !opts.noScrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setView(viewName, opts) {
    state.activeView = viewName;
    if (opts && opts.chapter) {
      if (viewName === "theory") state.theoryChapter = opts.chapter;
      if (viewName === "flashcards") {
        state.fcFilterChapter = opts.chapter;
        state.fcIndex = 0;
        state.fcFlipped = false;
      }
      if (viewName === "mcq") state.mcqFilterChapter = opts.chapter;
      if (viewName === "casestudy") state.csFilterChapter = opts.chapter;
    }
    saveState();
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.getElementById("sidebar").classList.remove("open");
    renderActiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderActiveView() {
    const root = document.getElementById("app-content");
    if (!root || !activeCourse) return;
    if (state.activeView === "dashboard") renderDashboard(root);
    else if (state.activeView === "theory") renderTheory(root);
    else if (state.activeView === "flashcards") renderFlashcards(root);
    else if (state.activeView === "mcq") renderMcq(root);
    else if (state.activeView === "casestudy") renderCaseStudies(root);
    else if (state.activeView === "exam") renderExam(root);
  }

  // ==================== 1. DASHBOARD ====================
  function renderDashboard(root) {
    const st = getStats();
    const theory = activeCourse.getTheory();
    const flashcards = activeCourse.getFlashcards();
    const mcqs = activeCourse.getMcq();
    const acc = st.answeredCount > 0 ? Math.round((st.correctMcq / st.answeredCount) * 100) : 0;

    const hubCardsHtml = courses.map(c => {
      const cState = c.id === activeCourse.id ? state : loadCourseState(c.storageKey);
      const cst = computeCourseStats(c, cState);
      const cTh = c.getTheory();
      const totalSlides = cTh.reduce((s, x) => s + (Number(x.slidesCount) || 0), 0);
      return `
        <button class="hub-course-card ${c.id === activeCourse.id ? "active" : ""}" data-hub-course="${c.id}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="badge ${c.id === activeCourse.id ? "badge-ok" : ""}">${c.icon} ${escapeHtml(c.brandBadge)}</span>
              <span style="font-weight:800;font-size:0.95rem;color:var(--primary);">${cst.overallPct}%</span>
            </div>
            <div style="font-size:1.04rem;font-weight:800;color:var(--text);">${escapeHtml(c.titleVi)}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">${escapeHtml(c.title)} • ${cTh.length} chương • ${totalSlides} slides • ${cst.totalMcq} MCQs</div>
          </div>
          <div class="mastery-bar-wrap" style="margin-top:10px;">
            <div class="mastery-bar-fill" style="width:${cst.overallPct}%;"></div>
          </div>
        </button>
      `;
    }).join("");

    const chapterCards = theory.map(ch => {
      const secDone = ch.sections.filter(s => state.completedSections[s.id]).length;
      const chFcs = flashcards.filter(f => f.chapter === ch.id);
      const fcDone = chFcs.filter(f => state.fcMastery[f.id] === "mastered").length;
      const chMcqs = mcqs.filter(q => q.chapter === ch.id);
      const mcqOk = chMcqs.filter(q => state.mcqAnswers[q.id] === q.correct).length;

      const r1 = ch.sections.length > 0 ? secDone / ch.sections.length : 0;
      const r2 = chFcs.length > 0 ? fcDone / chFcs.length : 0;
      const r3 = chMcqs.length > 0 ? mcqOk / chMcqs.length : 0;
      const chPct = Math.round(((r1 + r2 + r3) / 3) * 100);

      const isCore = ch.tier === "Core" || (ch.loTags || []).some(t => t.toUpperCase().includes("CORE"));

      return `
        <div class="card" style="${isCore ? "border-color:rgba(45, 212, 191, 0.45);" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="badge">${escapeHtml(ch.number)} • ${ch.slidesCount} slides</span>
            <span style="font-weight:800;color:var(--primary);">${chPct}%</span>
          </div>
          <h3 style="font-size:1.06rem;margin-bottom:4px;">${escapeHtml(ch.title)}</h3>
          <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:10px;">${escapeHtml(ch.titleVi)}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
            ${(ch.loTags || []).map(lo => `<span class="badge ${String(lo).toUpperCase().includes("CORE") ? "badge-warn" : "badge-lo"}">${escapeHtml(lo)}</span>`).join("")}
            <span class="badge badge-ok">Lý thuyết ${secDone}/${ch.sections.length}</span>
            <span class="badge">Quiz ${mcqOk}/${chMcqs.length}</span>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" data-goto="theory" data-ch="${ch.id}">📖 Học Lý thuyết</button>
            <button class="btn btn-sm" data-goto="flashcards" data-ch="${ch.id}">🗂️ Flashcards (${chFcs.length})</button>
            <button class="btn btn-sm" data-goto="mcq" data-ch="${ch.id}">✅ Làm Quiz (${chMcqs.length})</button>
          </div>
        </div>
      `;
    }).join("");

    const historyHtml = state.examHistory.length === 0
      ? `<p style="color:var(--text-muted);font-size:0.88rem;">Chưa có lượt thi thử nào cho môn <strong>${escapeHtml(activeCourse.titleVi)}</strong>. Hãy vào tab <strong>Thi Thử Cuối Kỳ</strong> để làm bài bấm giờ!</p>`
      : `<div class="table-wrap"><table><thead><tr><th>Thời gian nộp</th><th>Điểm MCQ</th><th>Tỷ lệ</th><th>Thời gian làm</th></tr></thead><tbody>
          ${state.examHistory.slice().reverse().slice(0, 6).map(h => `
            <tr>
              <td>${escapeHtml(h.date)}</td>
              <td><strong>${h.score} / ${h.total}</strong></td>
              <td><span class="badge ${h.pct >= 80 ? "badge-ok" : "badge-warn"}">${h.pct}%</span></td>
              <td>${escapeHtml(h.durationUsed)}</td>
            </tr>
          `).join("")}
        </tbody></table></div>`;

    root.innerHTML = `
      <div class="hub-banner">${hubCardsHtml}</div>

      <div class="view-header">
        <h2>${activeCourse.heroTitle}</h2>
        <p>${activeCourse.heroSubtitle}</p>
      </div>

      <div class="kpi-grid">
        <div class="card kpi-card">
          <div class="kpi-label">Lý thuyết đã nắm vững</div>
          <div class="kpi-val">${st.doneSections} / ${st.totalSections}</div>
          <div class="kpi-sub">Mục kiến thức cốt lõi &amp; bẫy đề thi</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Flashcards đã thuộc</div>
          <div class="kpi-val">${st.masteredFc} / ${st.totalFc}</div>
          <div class="kpi-sub">Thuật ngữ, công thức &amp; quy tắc chuẩn</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Ngân hàng Trắc nghiệm</div>
          <div class="kpi-val">${st.correctMcq} / ${st.totalMcq}</div>
          <div class="kpi-sub">Độ chính xác: <strong>${acc}%</strong> (${st.wrongMcq} câu đang sai)</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">${escapeHtml(activeCourse.casestudyNavLabel || "Tự luận & Case Study")}</div>
          <div class="kpi-val">${st.practicedCs} / ${st.totalCs}</div>
          <div class="kpi-sub">Bài tập phân tích, tính toán &amp; thiết kế</div>
        </div>
      </div>

      <h3 style="margin-bottom:14px;font-size:1.18rem;">${escapeHtml(activeCourse.roadmapHeading)}</h3>
      <div class="grid-3" style="margin-bottom:26px;">
        ${chapterCards}
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 style="font-size:1.06rem;margin-bottom:10px;">${activeCourse.loBoxTitle}</h3>
          ${activeCourse.loBoxHtml}
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 style="font-size:1.06rem;">⏱️ Lịch Sử Thi Thử Gần Đây</h3>
            <button class="btn btn-sm btn-primary" data-goto="exam">Vào phòng thi &rarr;</button>
          </div>
          ${historyHtml}
          <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span style="font-size:0.8rem;color:var(--text-muted);">${activeCourse.footerNote}</span>
            <button class="btn btn-sm btn-danger" id="reset-progress-btn">🗑️ Reset tiến độ môn này</button>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-hub-course]").forEach(btn => {
      btn.addEventListener("click", () => switchCourse(btn.dataset.hubCourse));
    });

    root.querySelectorAll("[data-goto]").forEach(btn => {
      btn.addEventListener("click", () => setView(btn.dataset.goto, { chapter: btn.dataset.ch }));
    });

    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm(`Bạn có chắc muốn xóa toàn bộ tiến độ đánh dấu, kết quả quiz và lịch sử thi thử của môn "${activeCourse.titleVi}" không? (Các môn khác không bị ảnh hưởng)`)) {
          state = JSON.parse(JSON.stringify(defaultCourseState));
          state.theme = hubState.theme;
          const th = activeCourse.getTheory();
          if (th.length > 0) state.theoryChapter = th[0].id;
          saveState();
          renderActiveView();
        }
      });
    }
  }

  // ==================== 2. THEORY & INTERACTIVE LABS ====================
  function renderTheory(root) {
    const theory = activeCourse.getTheory();
    if (!theory.length) {
      root.innerHTML = `<div class="card"><h3>Đang nạp dữ liệu lý thuyết...</h3></div>`;
      return;
    }
    const ch = theory.find(c => c.id === state.theoryChapter) || theory[0];

    const tabsHtml = theory.map(c => {
      const doneAll = c.sections.length > 0 && c.sections.every(s => state.completedSections[s.id]);
      const shortTitle = c.title.split("&")[0].split(":")[0].trim();
      return `<button class="chip ${c.id === ch.id ? "active" : ""}" data-th-ch="${c.id}">
        ${doneAll ? "✓ " : ""}${escapeHtml(c.number)}: ${escapeHtml(shortTitle)}
      </button>`;
    }).join("");

    const sectionsHtml = ch.sections.map(sec => {
      const isDone = !!state.completedSections[sec.id];
      return `
        <div class="card section-card" id="${sec.id}">
          <div class="section-top">
            <div>
              <h3>${escapeHtml(sec.title)}</h3>
              <div class="slide-ref">📑 ${escapeHtml(sec.slideRef)}</div>
            </div>
            <button class="btn btn-sm ${isDone ? "btn-success" : ""}" data-toggle-sec="${sec.id}">
              ${isDone ? "✓ Đã nắm vững" : "Đánh dấu đã học"}
            </button>
          </div>
          <div class="prose">${sec.content}</div>
          ${sec.examTrap ? `<div class="callout callout-trap"><strong>⚠️ Bẫy Đề Thi (Exam Trap):</strong> ${escapeHtml(sec.examTrap)}</div>` : ""}
          ${sec.keyTakeaway ? `<div class="callout callout-key"><strong>💡 Chốt Kiến Thức (Key Takeaway):</strong> ${escapeHtml(sec.keyTakeaway)}</div>` : ""}
        </div>
      `;
    }).join("");

    const calcHtml = ch.hasMetricsCalculator ? buildMetricsCalculatorHtml() : "";
    const matrixHtml = ch.hasStylesMatrix && activeCourse.getStylesMatrix() ? buildStylesMatrixHtml() : "";
    const netDelayHtml = ch.hasDelayCalculator ? buildNetDelayLabHtml() : "";
    const subnetHtml = ch.hasSubnetCalculator ? buildSubnetLabHtml() : "";
    const testingLabHtml = ch.hasTestingLab ? buildTestingLabHtml() : "";
    const agileLabHtml = ch.hasAgileLab ? buildAgileLabHtml() : "";

    root.innerHTML = `
      <div class="view-header">
        <h2>📖 Lý Thuyết Chuyên Sâu — ${escapeHtml(activeCourse.titleVi)}</h2>
        <p>${activeCourse.theorySubtitle}</p>
      </div>
      <div class="filter-bar">${tabsHtml}</div>

      <div class="card" style="margin-bottom:20px;border-color:var(--primary);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <span class="badge">${escapeHtml(ch.number)} • ${ch.slidesCount} slides gốc</span>
            ${(ch.loTags || []).map(lo => `<span class="badge ${String(lo).toUpperCase().includes("CORE") ? "badge-warn" : "badge-lo"}" style="margin-left:6px;">${escapeHtml(lo)}</span>`).join("")}
            <h3 style="font-size:1.25rem;margin-top:6px;">${escapeHtml(ch.title)} — ${escapeHtml(ch.titleVi)}</h3>
            <p style="font-size:0.89rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(ch.summary)}</p>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm" id="jump-ch-fc">🗂️ Lật Flashcards ${escapeHtml(ch.number)}</button>
            <button class="btn btn-sm btn-primary" id="jump-ch-mcq">✅ Luyện Quiz ${escapeHtml(ch.number)}</button>
          </div>
        </div>
      </div>

      ${sectionsHtml}
      ${calcHtml}
      ${matrixHtml}
      ${netDelayHtml}
      ${subnetHtml}
      ${testingLabHtml}
      ${agileLabHtml}
    `;

    root.querySelectorAll("[data-th-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.theoryChapter = btn.dataset.thCh;
        saveState();
        renderTheory(root);
      });
    });

    root.querySelectorAll("[data-toggle-sec]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleSec;
        state.completedSections[id] = !state.completedSections[id];
        saveState();
        renderTheory(root);
      });
    });

    document.getElementById("jump-ch-fc").addEventListener("click", () => setView("flashcards", { chapter: ch.id }));
    document.getElementById("jump-ch-mcq").addEventListener("click", () => setView("mcq", { chapter: ch.id }));

    if (ch.hasMetricsCalculator) bindMetricsCalculator();
    if (ch.hasStylesMatrix && activeCourse.getStylesMatrix()) bindStylesMatrix(root);
    if (ch.hasDelayCalculator) bindNetDelayLab();
    if (ch.hasSubnetCalculator) bindSubnetLab();
    if (ch.hasTestingLab) bindTestingLab();
    if (ch.hasAgileLab) bindAgileLab();
  }

  // --- LAB A: SA Metrics Calculator ---
  function buildMetricsCalculatorHtml() {
    return `
      <div class="card" style="border-color:var(--accent);margin-top:22px;">
        <h3 style="font-size:1.15rem;margin-bottom:6px;">🧮 Phòng Thí Nghiệm Công Thức Chương 3: LCOM1, LCOM2 &amp; Instability (I)</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-bottom:14px;">Kiểm tra nhanh bài tập tính toán hoặc nạp trực tiếp 4 ví dụ gốc trên Slide 24 (C1, C2, C3, C4).</p>
        <div class="grid-2">
          <div class="info-card">
            <h5>1. Máy tính LCOM1 &amp; LCOM2 (Mỗi dòng: <code>method: attr1, attr2</code>)</h5>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
              <button class="btn btn-sm" data-lcom-preset="c1">Slide C1</button>
              <button class="btn btn-sm" data-lcom-preset="c2">Slide C2</button>
              <button class="btn btn-sm" data-lcom-preset="c3">Slide C3</button>
              <button class="btn btn-sm" data-lcom-preset="c4">Slide C4 (Bẫy gọi hàm!)</button>
            </div>
            <textarea id="lcom-input" style="min-height:115px;font-family:monospace;font-size:0.84rem;">m1: a1, a2
m2: a1, a2
m3: a3
m4: a4</textarea>
            <div id="lcom-result" style="margin-top:10px;font-size:0.88rem;"></div>
          </div>

          <div class="info-card">
            <h5>2. Máy tính Coupling (C<sub>a</sub>, C<sub>e</sub>) &amp; Instability (I)</h5>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
              <div>
                <label style="font-size:0.8rem;color:var(--text-muted);">Afferent C<sub>a</sub> (Incoming: 0..500)</label>
                <input type="number" id="ca-input" min="0" value="1" />
              </div>
              <div>
                <label style="font-size:0.8rem;color:var(--text-muted);">Efferent C<sub>e</sub> (Outgoing: 0..20)</label>
                <input type="number" id="ce-input" min="0" value="3" />
              </div>
            </div>
            <div id="instability-result" style="margin-top:12px;font-size:0.89rem;"></div>
          </div>
        </div>
      </div>
    `;
  }

  function bindMetricsCalculator() {
    const presets = {
      c1: "m1: a1, a2\nm2: a1, a2\nm3: a3\nm4: a4",
      c2: "m1: a1, a2\nm2: a1, a2\nm3: a3, a4\nm4: a4",
      c3: "m1: a1, a2\nm2: a1, a3\nm3: a3\nm4: a4",
      c4: "m1: a1, a2\nm2: a1, a2\nm3: a3\nm4: a4"
    };
    const lcomInput = document.getElementById("lcom-input");
    const lcomRes = document.getElementById("lcom-result");

    function calcLcom() {
      const lines = lcomInput.value.split("\n").map(l => l.trim()).filter(Boolean);
      const methods = lines.map((line, idx) => {
        const parts = line.split(":");
        const name = (parts[0] || "m" + (idx + 1)).trim();
        const attrs = (parts[1] || "").split(",").map(a => a.trim()).filter(Boolean);
        return { name, attrs: new Set(attrs) };
      });
      const M = methods.length;
      if (M < 2) {
        lcomRes.innerHTML = `<span style="color:var(--warning);">Nhập ít nhất 2 phương thức để tính cặp!</span>`;
        return;
      }
      const NP = (M * (M - 1)) / 2;
      let Q = 0;
      const sharedPairs = [];
      for (let i = 0; i < M; i++) {
        for (let j = i + 1; j < M; j++) {
          const common = [...methods[i].attrs].filter(a => methods[j].attrs.has(a));
          if (common.length > 0) {
            Q++;
            sharedPairs.push(`${methods[i].name} & ${methods[j].name} (${common.join(",")})`);
          }
        }
      }
      const P = NP - Q;
      const lcom1 = P;
      const lcom2 = P >= Q ? P - Q : 0;
      lcomRes.innerHTML = `
        <div>Số methods <code>M = ${M}</code> &rArr; Tổng cặp <strong>NP = ${NP}</strong></div>
        <div>Số cặp chung thuộc tính <strong>Q = ${Q}</strong> ${sharedPairs.length ? `<code>[${escapeHtml(sharedPairs.join("; "))}]</code>` : ""}</div>
        <div>Số cặp KHÔNG chung thuộc tính <strong>P = ${P}</strong></div>
        <div style="margin-top:6px;padding:8px 10px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);">
          <strong>LCOM1 = ${lcom1}</strong> &nbsp;|&nbsp; <strong>LCOM2 = ${lcom2}</strong>
          <span style="margin-left:8px;color:${lcom2 === 0 ? "var(--success)" : "var(--warning)"};">
            ${lcom2 === 0 ? "(Gắn kết tốt!)" : "(LCOM > 0: Cân nhắc tách lớp nếu các cụm rời rạc)"}
          </span>
        </div>
      `;
    }

    document.querySelectorAll("[data-lcom-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.lcomPreset;
        lcomInput.value = presets[key];
        calcLcom();
        if (key === "c4") {
          lcomRes.innerHTML += `<div style="margin-top:6px;color:var(--warning);font-size:0.82rem;">⚠️ Lưu ý ở Class C4: Dù trên hình vẽ <code>m2 &rarr; m3</code> và <code>m4 &rarr; m3</code>, lời gọi hàm KHÔNG tính vào Q nên kết quả vẫn giống hệt C1 (LCOM1 = 5, LCOM2 = 4)!</div>`;
        }
      });
    });
    lcomInput.addEventListener("input", calcLcom);
    calcLcom();

    const caIn = document.getElementById("ca-input");
    const ceIn = document.getElementById("ce-input");
    const instRes = document.getElementById("instability-result");

    function calcInst() {
      const ca = Math.max(0, Number(caIn.value) || 0);
      const ce = Math.max(0, Number(ceIn.value) || 0);
      const sum = ca + ce;
      const I = sum === 0 ? 0 : ce / sum;
      const iStr = I.toFixed(2);
      const inBadZone = sum > 0 && I > 0.3 && I < 0.7;
      const ceTooHigh = ce > 20;

      instRes.innerHTML = `
        <div style="padding:10px 12px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);">
          <div style="font-size:1.1rem;font-weight:800;color:var(--primary);">Instability I = ${ce} / (${ce} + ${ca}) = ${iStr}</div>
          <div style="margin-top:6px;color:${inBadZone ? "var(--danger)" : "var(--success)"};font-weight:600;">
            ${inBadZone
              ? "⚠️ CẢNH BÁO: Rơi vào vùng ổn định trung bình (0.3 < I < 0.7) cần TRÁNH theo Slide 29!"
              : I <= 0.3
              ? "✓ Nằm trong vùng RẤT ỔN ĐỊNH [0, 0.3] (khó thay đổi, nhiều bên phụ thuộc)."
              : "✓ Nằm trong vùng DỄ BIẾN ĐỘNG/LINH HOẠT [0.7, 1.0] (phù hợp tầng lá/UI)."}
          </div>
          ${ceTooHigh ? `<div style="margin-top:5px;color:var(--danger);font-weight:600;">⚠️ CẢNH BÁO: Ce = ${ce} > 20 vượt ngưỡng khuyến nghị [0..20] trên Slide 27!</div>` : ""}
        </div>
      `;
    }
    caIn.addEventListener("input", calcInst);
    ceIn.addEventListener("input", calcInst);
    calcInst();
  }

  // --- LAB B: SA Architecture Styles Matrix ---
  function renderStars(n) {
    return `<span class="stars-${n}">${"★".repeat(n)}${"☆".repeat(5 - n)}</span>`;
  }

  function buildStylesMatrixHtml() {
    const M = activeCourse.getStylesMatrix();
    if (!M) return "";
    const prios = state.stylePriorities || {};
    const selectedKeys = Object.keys(prios).filter(k => prios[k]);

    const scores = {};
    M.styles.forEach(st => {
      scores[st.id] = selectedKeys.reduce((acc, k) => acc + (Number(st[k]) || 0), 0);
    });
    const maxScore = selectedKeys.length > 0 ? Math.max(...Object.values(scores)) : -1;

    const filterBtns = M.characteristics.filter(c => !c.isText).map(c => `
      <button class="chip ${prios[c.key] ? "active" : ""}" data-prio-key="${c.key}">${escapeHtml(c.label.replace(" (5★ = Cheapest)", ""))}</button>
    `).join("");

    const rowsHtml = M.characteristics.map(c => `
      <tr class="${prios[c.key] ? "highlight-row" : ""}">
        <td><strong>${escapeHtml(c.label)}</strong></td>
        ${M.styles.map(st => `<td>${c.isText ? `<span class="badge">${escapeHtml(st[c.key])}</span>` : renderStars(st[c.key])}</td>`).join("")}
      </tr>
    `).join("");

    return `
      <div class="card" style="border-color:var(--primary);margin-top:22px;">
        <h3 style="font-size:1.15rem;margin-bottom:6px;">⭐ Ma Trận Đối Chiếu &amp; Tư Vấn Chọn Kiến Trúc (5 Architecture Styles)</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-bottom:10px;">Bấm chọn các đặc tính Driving Characteristics mà đề bài yêu cầu để tìm kiến trúc <em>"Least Worst"</em> đạt tổng điểm sao cao nhất:</p>
        <div class="filter-bar">${filterBtns}
          ${selectedKeys.length ? `<button class="btn btn-sm" id="clear-prio-btn">Xóa chọn</button>` : ""}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Architecture Characteristic</th>
                ${M.styles.map(st => `
                  <th>
                    ${escapeHtml(st.name)}<br>
                    <span style="font-size:0.74rem;font-weight:500;color:var(--text-muted);">${st.category}</span>
                    ${selectedKeys.length ? `<div style="margin-top:4px;"><span class="badge ${scores[st.id] === maxScore ? "badge-ok" : ""}">Điểm: ${scores[st.id]}/${selectedKeys.length * 5} ${scores[st.id] === maxScore ? "🏆" : ""}</span></div>` : ""}
                  </th>
                `).join("")}
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function bindStylesMatrix(root) {
    root.querySelectorAll("[data-prio-key]").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.prioKey;
        state.stylePriorities[k] = !state.stylePriorities[k];
        saveState();
        renderTheory(root);
      });
    });
    const clr = document.getElementById("clear-prio-btn");
    if (clr) {
      clr.addEventListener("click", () => {
        state.stylePriorities = {};
        saveState();
        renderTheory(root);
      });
    }
  }

  // --- LAB C: Computer Networks Nodal Delay, Utilization & TCP Timeout Lab ---
  function buildNetDelayLabHtml() {
    return `
      <div class="card" style="border-color:var(--primary);margin-top:22px;">
        <h3 style="font-size:1.15rem;margin-bottom:6px;">🧮 Phòng Lab Đề Đóng Mạng Máy Tính: Nodal Delay, Utilization &amp; TCP Timeout</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-bottom:14px;">Rèn kỹ năng đổi đơn vị chuẩn xác (1 Byte = 8 bits; tốc độ truyền R tính theo luỹ thừa 10: 1 Mbps = 10<sup>6</sup> bps, 1 Gbps = 10<sup>9</sup> bps).</p>
        <div class="grid-2">
          <div class="info-card">
            <h5>1. Tính <code>d<sub>trans</sub> = L/R</code>, <code>d<sub>prop</sub> = d/s</code> &amp; Stop-and-Wait Utilization</h5>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">Kích thước gói L (Bytes)</label>
                <input type="number" id="nd-bytes" min="1" value="1000" />
              </div>
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">Băng thông R (Mbps)</label>
                <input type="number" id="nd-rate" min="0.1" step="0.5" value="100" />
              </div>
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">Khoảng cách d (km)</label>
                <input type="number" id="nd-dist" min="0.1" step="10" value="3000" />
              </div>
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">Vận tốc lan truyền s (×10<sup>8</sup> m/s)</label>
                <input type="number" id="nd-speed" min="0.5" step="0.1" value="2.0" />
              </div>
            </div>
            <div id="nd-result" style="margin-top:10px;font-size:0.86rem;"></div>
          </div>

          <div class="info-card">
            <h5>2. Tính TCP EWMA <code>EstimatedRTT</code>, <code>DevRTT</code> &amp; <code>TimeoutInterval</code></h5>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:8px;">
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">EstRTT cũ (ms)</label>
                <input type="number" id="tcp-est" min="1" value="100" />
              </div>
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">DevRTT cũ (ms)</label>
                <input type="number" id="tcp-dev" min="0" value="5" />
              </div>
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">SampleRTT mới (ms)</label>
                <input type="number" id="tcp-sample" min="1" value="140" />
              </div>
            </div>
            <div id="tcp-rtt-result" style="margin-top:10px;font-size:0.86rem;"></div>
          </div>
        </div>
      </div>
    `;
  }

  function bindNetDelayLab() {
    const bIn = document.getElementById("nd-bytes");
    const rIn = document.getElementById("nd-rate");
    const dIn = document.getElementById("nd-dist");
    const sIn = document.getElementById("nd-speed");
    const res = document.getElementById("nd-result");

    function calcDelay() {
      const Lbits = Math.max(8, (Number(bIn.value) || 0) * 8);
      const Rbps = Math.max(1000, (Number(rIn.value) || 1) * 1e6);
      const distM = Math.max(1, (Number(dIn.value) || 1) * 1000);
      const speed = Math.max(0.1, Number(sIn.value) || 2) * 1e8;

      const dTransMs = (Lbits / Rbps) * 1000;
      const dPropMs = (distM / speed) * 1000;
      const rttMs = 2 * dPropMs;
      const uSw = (dTransMs / (rttMs + dTransMs)) * 100;

      res.innerHTML = `
        <div style="padding:9px 11px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);display:flex;flex-direction:column;gap:4px;">
          <div>• <code>L = ${Lbits.toLocaleString()} bits</code> &rArr; <strong>d<sub>trans</sub> = L/R = ${dTransMs.toFixed(4)} ms</strong> (${(dTransMs * 1000).toFixed(1)} &mu;s)</div>
          <div>• <code>d = ${(distM / 1000).toLocaleString()} km</code> &rArr; <strong>d<sub>prop</sub> = d/s = ${dPropMs.toFixed(3)} ms</strong> (RTT &approx; ${rttMs.toFixed(2)} ms)</div>
          <div>• Tổng 1-hop (bỏ qua queue/proc): <strong>${(dTransMs + dPropMs).toFixed(4)} ms</strong></div>
          <div>• Hiệu suất Stop-and-Wait: <strong>U<sub>sender</sub> = ${uSw.toFixed(4)}%</strong> (Pipelining N=3 tăng gấp 3 lần!)</div>
        </div>
      `;
    }
    [bIn, rIn, dIn, sIn].forEach(el => el.addEventListener("input", calcDelay));
    calcDelay();

    const estIn = document.getElementById("tcp-est");
    const devIn = document.getElementById("tcp-dev");
    const smpIn = document.getElementById("tcp-sample");
    const tcpRes = document.getElementById("tcp-rtt-result");

    function calcTcpRtt() {
      const oldEst = Number(estIn.value) || 100;
      const oldDev = Number(devIn.value) || 5;
      const smp = Number(smpIn.value) || 140;
      const newEst = 0.875 * oldEst + 0.125 * smp;
      const newDev = 0.75 * oldDev + 0.25 * Math.abs(smp - oldEst);
      const timeout = newEst + 4 * newDev;

      tcpRes.innerHTML = `
        <div style="padding:9px 11px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);display:flex;flex-direction:column;gap:4px;">
          <div>• <code>EstimatedRTT</code> (&alpha;=0.125) = 0.875×${oldEst} + 0.125×${smp} = <strong>${newEst.toFixed(2)} ms</strong></div>
          <div>• <code>DevRTT</code> (&beta;=0.25) = 0.75×${oldDev} + 0.25×|${smp} - ${oldEst}| = <strong>${newDev.toFixed(2)} ms</strong></div>
          <div style="color:var(--primary);font-weight:800;">• TimeoutInterval = EstRTT + 4×DevRTT = ${timeout.toFixed(2)} ms</div>
        </div>
      `;
    }
    [estIn, devIn, smpIn].forEach(el => el.addEventListener("input", calcTcpRtt));
    calcTcpRtt();
  }

  // --- LAB D: Computer Networks CIDR Subnetting & IPv4 Fragmentation Lab ---
  function buildSubnetLabHtml() {
    return `
      <div class="card" style="border-color:var(--primary);margin-top:22px;">
        <h3 style="font-size:1.15rem;margin-bottom:6px;">🧮 Phòng Lab Lớp Mạng (Ch.4): Chia Subnet CIDR &amp; Phân Mảnh IPv4 (MTU)</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-bottom:14px;">Hai dạng bài tập tính toán chắc chắn xuất hiện trong đề thi trắc nghiệm Đề Đóng Mạng máy tính.</p>
        <div class="grid-2">
          <div class="info-card">
            <h5>1. Máy tính CIDR Subnetting (Nhập dạng <code>a.b.c.d/x</code>)</h5>
            <div style="display:flex;gap:8px;margin-top:8px;">
              <input type="text" id="cidr-input" value="200.23.18.50/23" placeholder="VD: 192.168.10.75/26" />
            </div>
            <div id="cidr-result" style="margin-top:10px;font-size:0.85rem;"></div>
          </div>

          <div class="info-card">
            <h5>2. Máy tính Phân mảnh IPv4 (Slide 101: Offset chia 8!)</h5>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">Tổng kích thước Datagram (Bytes)</label>
                <input type="number" id="frag-total" min="40" value="4000" />
              </div>
              <div>
                <label style="font-size:0.78rem;color:var(--text-muted);">MTU của Link (Bytes, Header=20B)</label>
                <input type="number" id="frag-mtu" min="68" value="1500" />
              </div>
            </div>
            <div id="frag-result" style="margin-top:10px;font-size:0.85rem;"></div>
          </div>
        </div>
      </div>
    `;
  }

  function bindSubnetLab() {
    const cidrIn = document.getElementById("cidr-input");
    const cidrRes = document.getElementById("cidr-result");

    function intToIp(n) {
      return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
    }

    function calcCidr() {
      const m = cidrIn.value.trim().match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)\/(\d+)$/);
      if (!m) {
        cidrRes.innerHTML = `<span style="color:var(--warning);">Nhập đúng định dạng <code>a.b.c.d/x</code> (VD: <code>200.23.16.0/23</code>)</span>`;
        return;
      }
      const octs = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
      const prefix = Number(m[5]);
      if (octs.some(o => o > 255) || prefix < 1 || prefix > 32) {
        cidrRes.innerHTML = `<span style="color:var(--warning);">Octet phải từ 0..255 và prefix /1 đến /32!</span>`;
        return;
      }
      const ipInt = (((octs[0] << 24) | (octs[1] << 16) | (octs[2] << 8) | octs[3]) >>> 0);
      const mask = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
      const net = (ipInt & mask) >>> 0;
      const bcast = (net | (~mask >>> 0)) >>> 0;
      const hostBits = 32 - prefix;
      const usableHosts = hostBits >= 2 ? Math.pow(2, hostBits) - 2 : (hostBits === 1 ? 2 : 1);
      const firstHost = hostBits >= 2 ? intToIp((net + 1) >>> 0) : intToIp(net);
      const lastHost = hostBits >= 2 ? intToIp((bcast - 1) >>> 0) : intToIp(bcast);

      cidrRes.innerHTML = `
        <div style="padding:9px 11px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);display:flex;flex-direction:column;gap:4px;">
          <div>• <strong>Subnet Mask:</strong> <code>${intToIp(mask)}</code> (${prefix} subnet bits, ${hostBits} host bits)</div>
          <div>• <strong>Network Address:</strong> <code>${intToIp(net)}/${prefix}</code></div>
          <div>• <strong>Broadcast Address:</strong> <code>${intToIp(bcast)}</code></div>
          <div>• <strong>Dải IP gán cho Host:</strong> <code>${firstHost}</code> &rarr; <code>${lastHost}</code> (<strong>${usableHosts.toLocaleString()}</strong> hosts)</div>
        </div>
      `;
    }
    cidrIn.addEventListener("input", calcCidr);
    calcCidr();

    const totIn = document.getElementById("frag-total");
    const mtuIn = document.getElementById("frag-mtu");
    const fragRes = document.getElementById("frag-result");

    function calcFrag() {
      const totalLen = Math.max(28, Number(totIn.value) || 4000);
      const mtu = Math.max(68, Number(mtuIn.value) || 1500);
      const hdr = 20;
      const payloadTotal = totalLen - hdr;
      const maxDataPerFrag = Math.floor((mtu - hdr) / 8) * 8;
      if (maxDataPerFrag <= 0) return;

      let sent = 0;
      const frags = [];
      while (sent < payloadTotal) {
        const rem = payloadTotal - sent;
        const isLast = rem <= (mtu - hdr);
        const dataLen = isLast ? rem : maxDataPerFrag;
        frags.push({
          idx: frags.length + 1,
          len: dataLen + hdr,
          dataLen,
          flag: isLast ? 0 : 1,
          offset: sent / 8
        });
        sent += dataLen;
        if (frags.length > 15) break;
      }

      fragRes.innerHTML = `
        <div style="padding:9px 11px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);">
          <div style="margin-bottom:5px;">Payload gốc = <code>${payloadTotal}B</code> • Payload tối đa/mảnh (chia hết cho 8) = <code>${maxDataPerFrag}B</code> &rArr; <strong>${frags.length} mảnh</strong>:</div>
          ${frags.map(f => `<div style="font-family:monospace;font-size:0.8rem;">Mảnh #${f.idx}: length=${f.len}B (${f.dataLen}B data) | fragflag=${f.flag} | offset=${f.offset}</div>`).join("")}
        </div>
      `;
    }
    totIn.addEventListener("input", calcFrag);
    mtuIn.addEventListener("input", calcFrag);
    calcFrag();
  }

  // --- LAB E: CO3001 Software Testing BVA & Equivalence Partitioning Lab ---
  function buildTestingLabHtml() {
    return `
      <div class="card" style="border-color:var(--primary);margin-top:22px;">
        <h3 style="font-size:1.15rem;margin-bottom:6px;">🧪 Phòng Lab Kiểm Thử CO3001: Equivalence Partitioning &amp; Boundary Value Analysis (BVA)</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-bottom:12px;">Nhập miền giá trị hợp lệ <code>[Min, Max]</code> của biến đầu vào để tự động sinh các Phân vùng tương đương (EP) và bộ 7 điểm Kiểm thử Giá trị biên chuẩn.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:12px;">
          <div>
            <label style="font-size:0.8rem;color:var(--text-muted);">Cận dưới hợp lệ (Min)</label>
            <input type="number" id="bva-min" value="100" />
          </div>
          <div>
            <label style="font-size:0.8rem;color:var(--text-muted);">Cận trên hợp lệ (Max)</label>
            <input type="number" id="bva-max" value="5000" />
          </div>
          <div>
            <label style="font-size:0.8rem;color:var(--text-muted);">Bước nhảy đơn vị (Step)</label>
            <input type="number" id="bva-step" min="1" value="1" />
          </div>
        </div>
        <div id="bva-result" style="font-size:0.88rem;"></div>
      </div>
    `;
  }

  function bindTestingLab() {
    const minIn = document.getElementById("bva-min");
    const maxIn = document.getElementById("bva-max");
    const stepIn = document.getElementById("bva-step");
    const res = document.getElementById("bva-result");

    function calcBva() {
      const min = Number(minIn.value) || 0;
      const max = Number(maxIn.value) || 100;
      const step = Math.max(1, Number(stepIn.value) || 1);
      if (min >= max) {
        res.innerHTML = `<span style="color:var(--warning);">Cận dưới Min phải nhỏ hơn cận trên Max!</span>`;
        return;
      }
      const nom = Math.round((min + max) / 2);
      res.innerHTML = `
        <div class="grid-2">
          <div class="info-card">
            <h5>3 Phân vùng Tương đương (Equivalence Partitions)</h5>
            <ul class="compact-list" style="margin-top:6px;">
              <li><strong>EP1 (Invalid Low):</strong> <code>x &lt; ${min}</code> (VD: <code>${min - 10 * step}</code>) &rarr; Reject</li>
              <li><strong>EP2 (Valid Partition):</strong> <code>${min} &le; x &le; ${max}</code> (VD: <code>${nom}</code>) &rarr; Accept</li>
              <li><strong>EP3 (Invalid High):</strong> <code>x &gt; ${max}</code> (VD: <code>${max + 10 * step}</code>) &rarr; Reject</li>
            </ul>
          </div>
          <div class="info-card">
            <h5>Bộ Test Values Giá Trị Biên (BVA — Nơi lỗi tập trung cao nhất!)</h5>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
              <span class="badge badge-warn">Min-step: ${min - step} (Invalid)</span>
              <span class="badge badge-ok">Min: ${min} (Valid)</span>
              <span class="badge badge-ok">Min+step: ${min + step} (Valid)</span>
              <span class="badge">Nominal: ${nom}</span>
              <span class="badge badge-ok">Max-step: ${max - step} (Valid)</span>
              <span class="badge badge-ok">Max: ${max} (Valid)</span>
              <span class="badge badge-warn">Max+step: ${max + step} (Invalid)</span>
            </div>
          </div>
        </div>
      `;
    }
    [minIn, maxIn, stepIn].forEach(el => el.addEventListener("input", calcBva));
    calcBva();
  }

  // --- LAB F: CO3001 Agile Scrum Planning Poker & Burndown Lab ---
  function buildAgileLabHtml() {
    return `
      <div class="card" style="border-color:var(--primary);margin-top:22px;">
        <h3 style="font-size:1.15rem;margin-bottom:6px;">🏃 Phòng Lab Agile Scrum (Ch.10): Planning Poker &amp; Sprint Burndown Simulator</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-bottom:12px;">Mô phỏng tiến độ giờ công còn lại trong Sprint (theo ví dụ Slide 32: 44 giờ công trong 5 ngày Mon&rarr;Fri).</p>
        <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:12px;">
          <div><label style="font-size:0.75rem;color:var(--text-muted);">Start (h)</label><input type="number" id="bd-d0" value="44" min="1" /></div>
          <div><label style="font-size:0.75rem;color:var(--text-muted);">Mon (h)</label><input type="number" id="bd-d1" value="36" min="0" /></div>
          <div><label style="font-size:0.75rem;color:var(--text-muted);">Tue (h)</label><input type="number" id="bd-d2" value="28" min="0" /></div>
          <div><label style="font-size:0.75rem;color:var(--text-muted);">Wed (h)</label><input type="number" id="bd-d3" value="22" min="0" /></div>
          <div><label style="font-size:0.75rem;color:var(--text-muted);">Thu (h)</label><input type="number" id="bd-d4" value="10" min="0" /></div>
          <div><label style="font-size:0.75rem;color:var(--text-muted);">Fri (h)</label><input type="number" id="bd-d5" value="0" min="0" /></div>
        </div>
        <div id="bd-result" style="font-size:0.86rem;"></div>
      </div>
    `;
  }

  function bindAgileLab() {
    const ids = ["bd-d0", "bd-d1", "bd-d2", "bd-d3", "bd-d4", "bd-d5"];
    const labels = ["Start", "Mon", "Tue", "Wed", "Thu", "Fri"];
    const inputs = ids.map(id => document.getElementById(id));
    const res = document.getElementById("bd-result");

    function calcBd() {
      const vals = inputs.map(el => Math.max(0, Number(el.value) || 0));
      const total = Math.max(1, vals[0]);
      const rows = vals.map((v, i) => {
        const ideal = Math.max(0, total - (total / 5) * i);
        const diff = v - ideal;
        const pct = Math.min(100, Math.round((v / total) * 100));
        return `
          <div style="display:grid;grid-template-columns:52px 1fr 170px;align-items:center;gap:10px;margin-bottom:6px;">
            <strong>${labels[i]}</strong>
            <div class="mastery-bar-wrap" style="height:12px;margin:0;"><div class="mastery-bar-fill" style="width:${pct}%;"></div></div>
            <span style="font-size:0.8rem;">Còn <strong>${v}h</strong> (Lý tưởng: ${ideal.toFixed(1)}h ${diff > 1 ? "⚠️ Trễ" : "✓"})</span>
          </div>
        `;
      }).join("");
      res.innerHTML = `<div class="info-card">${rows}<div style="margin-top:6px;color:var(--text-muted);font-size:0.8rem;">💡 Nhắc nhớ Planning Poker (Slide 31): Dùng bộ bài Fibonacci <code>0, 1, 2, 3, 5, 8, 13, 21</code>. Hai thành viên chọn số <strong>thấp nhất</strong> và <strong>cao nhất</strong> phải giải thích lý do trước khi cả nhóm ước lượng lại đến khi đồng thuận!</div></div>`;
    }
    inputs.forEach(el => el.addEventListener("input", calcBd));
    calcBd();
  }

  // ==================== 3. FLASHCARDS ====================
  function getFilteredFlashcards() {
    const allCourseFcs = activeCourse.getFlashcards();
    let cards = allCourseFcs.slice();
    if (state.fcOrder && state.fcOrder.length === cards.length) {
      const map = new Map(cards.map(c => [c.id, c]));
      const ordered = state.fcOrder.map(id => map.get(id)).filter(Boolean);
      if (ordered.length === cards.length) cards = ordered;
    }
    if (state.fcFilterChapter !== "all") {
      cards = cards.filter(c => c.chapter === state.fcFilterChapter);
    }
    if (state.fcFilterStatus === "unmastered") {
      cards = cards.filter(c => state.fcMastery[c.id] !== "mastered");
    } else if (state.fcFilterStatus === "hard") {
      cards = cards.filter(c => state.fcMastery[c.id] === "hard");
    } else if (state.fcFilterStatus === "mastered") {
      cards = cards.filter(c => state.fcMastery[c.id] === "mastered");
    }
    return cards;
  }

  function renderFlashcards(root) {
    const allFcs = activeCourse.getFlashcards();
    const theory = activeCourse.getTheory();
    const cards = getFilteredFlashcards();
    if (state.fcIndex >= cards.length) state.fcIndex = 0;
    const card = cards[state.fcIndex];

    const chChips = [{ id: "all", label: `Tất cả (${allFcs.length})` }]
      .concat(theory.map(c => ({ id: c.id, label: `${c.number} (${allFcs.filter(f => f.chapter === c.id).length})` })))
      .map(item => `<button class="chip ${state.fcFilterChapter === item.id ? "active" : ""}" data-fc-ch="${item.id}">${escapeHtml(item.label)}</button>`)
      .join("");

    const statusChips = [
      { id: "all", label: "Mọi trạng thái" },
      { id: "unmastered", label: "Chưa thuộc" },
      { id: "hard", label: "Khó / Hay quên 🔥" },
      { id: "mastered", label: "Đã thuộc ✓" }
    ].map(s => `<button class="chip ${state.fcFilterStatus === s.id ? "active" : ""}" data-fc-st="${s.id}">${s.label}</button>`).join("");

    let stageHtml = "";
    if (!card) {
      stageHtml = `<div class="card" style="text-align:center;padding:40px;">
        <h3>🎉 Không có thẻ nào trong bộ lọc này!</h3>
        <p style="color:var(--text-muted);margin-top:8px;">Bạn đã thuộc hết các thẻ trong mục này. Hãy chuyển sang bộ lọc "Mọi trạng thái" hoặc chương khác.</p>
      </div>`;
    } else {
      const mStatus = state.fcMastery[card.id];
      const statusBadge = mStatus === "mastered"
        ? `<span class="badge badge-ok">✓ Đã thuộc</span>`
        : mStatus === "hard"
        ? `<span class="badge badge-warn">🔥 Cần ôn kỹ</span>`
        : `<span class="badge">Mới / Đang học</span>`;

      stageHtml = `
        <div class="fc-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:0.86rem;color:var(--text-muted);">
            <span>Thẻ <strong>${state.fcIndex + 1} / ${cards.length}</strong> • ${card.chapter.toUpperCase()} • ${escapeHtml(card.category)}</span>
            <div style="display:flex;gap:8px;align-items:center;">
              ${statusBadge}
              <button class="btn btn-sm" id="fc-shuffle-btn">🔀 Trộn thẻ</button>
            </div>
          </div>

          <div class="fc-perspective ${state.fcFlipped ? "flipped" : ""}" id="fc-card-box">
            <div class="fc-inner">
              <div class="fc-face fc-front">
                <div style="display:flex;justify-content:space-between;">
                  <span class="badge">QUESTION / TERM</span>
                  <span style="font-size:0.78rem;color:var(--text-muted);">Click hoặc bấm Space để lật</span>
                </div>
                <div class="fc-main-text">${escapeHtml(card.front)}</div>
                <div style="text-align:center;font-size:0.8rem;color:var(--text-muted);">Hãy tự nhẩm câu trả lời trước khi lật thẻ!</div>
              </div>
              <div class="fc-face fc-back">
                <div style="display:flex;justify-content:space-between;">
                  <span class="badge badge-ok">ANSWER &amp; SLIDE REFERENCE</span>
                  <span style="font-size:0.78rem;color:var(--text-muted);">Phím 1: Khó • 2: Đang học • 3: Đã thuộc</span>
                </div>
                <div class="fc-main-text">${card.back}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);text-align:right;">Click để quay lại mặt trước</div>
              </div>
            </div>
          </div>

          <div class="fc-controls">
            <button class="btn" id="fc-prev">⬅ Trước (←)</button>
            <button class="btn btn-danger" data-fc-rate="hard">1. Khó / Quên 🔥</button>
            <button class="btn" data-fc-rate="learning">2. Tạm nhớ</button>
            <button class="btn btn-success" data-fc-rate="mastered">3. Đã thuộc lòng ✓</button>
            <button class="btn" id="fc-next">Tiếp (→) ➡</button>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="view-header">
        <h2>🗂️ Flashcards Ghi Nhớ Chủ Động — ${escapeHtml(activeCourse.titleVi)} (${allFcs.length} Thẻ)</h2>
        <p>${activeCourse.fcSubtitle}</p>
      </div>
      <div class="filter-bar">${chChips}</div>
      <div class="filter-bar">${statusChips}</div>
      ${stageHtml}
    `;

    root.querySelectorAll("[data-fc-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.fcFilterChapter = btn.dataset.fcCh;
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderFlashcards(root);
      });
    });

    root.querySelectorAll("[data-fc-st]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.fcFilterStatus = btn.dataset.fcSt;
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderFlashcards(root);
      });
    });

    const box = document.getElementById("fc-card-box");
    if (box) {
      box.addEventListener("click", () => {
        state.fcFlipped = !state.fcFlipped;
        box.classList.toggle("flipped", state.fcFlipped);
      });
    }

    const prevBtn = document.getElementById("fc-prev");
    const nextBtn = document.getElementById("fc-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.fcIndex = (state.fcIndex - 1 + cards.length) % cards.length;
        state.fcFlipped = false;
        renderFlashcards(root);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.fcIndex = (state.fcIndex + 1) % cards.length;
        state.fcFlipped = false;
        renderFlashcards(root);
      });
    }

    const shuf = document.getElementById("fc-shuffle-btn");
    if (shuf) {
      shuf.addEventListener("click", () => {
        const ids = allFcs.map(c => c.id);
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        state.fcOrder = ids;
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderFlashcards(root);
      });
    }

    root.querySelectorAll("[data-fc-rate]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!card) return;
        state.fcMastery[card.id] = btn.dataset.fcRate;
        state.fcFlipped = false;
        state.fcIndex = (state.fcIndex + 1) % Math.max(1, getFilteredFlashcards().length);
        saveState();
        renderFlashcards(root);
      });
    });
  }

  // ==================== 4. PRACTICE MCQ BANK ====================
  function renderMcq(root) {
    const allMcqs = activeCourse.getMcq();
    const theory = activeCourse.getTheory();
    let list = allMcqs.slice();
    if (state.mcqFilterChapter !== "all") {
      list = list.filter(q => q.chapter === state.mcqFilterChapter);
    }
    if (state.mcqFilterMode === "wrong") {
      list = list.filter(q => state.mcqAnswers[q.id] !== undefined && state.mcqAnswers[q.id] !== q.correct);
    } else if (state.mcqFilterMode === "bookmarked") {
      list = list.filter(q => state.mcqBookmarks[q.id]);
    } else if (state.mcqFilterMode === "unanswered") {
      list = list.filter(q => state.mcqAnswers[q.id] === undefined);
    }

    const chChips = [{ id: "all", label: `Tất cả (${allMcqs.length})` }]
      .concat(theory.map(c => ({ id: c.id, label: `${c.number} (${allMcqs.filter(q => q.chapter === c.id).length})` })))
      .map(item => `<button class="chip ${state.mcqFilterChapter === item.id ? "active" : ""}" data-mcq-ch="${item.id}">${escapeHtml(item.label)}</button>`)
      .join("");

    const modeChips = [
      { id: "all", label: "Tất cả câu" },
      { id: "unanswered", label: "Chưa làm" },
      { id: "wrong", label: "Câu làm sai 🔥" },
      { id: "bookmarked", label: "Đã đánh dấu ⭐" }
    ].map(m => `<button class="chip ${state.mcqFilterMode === m.id ? "active" : ""}" data-mcq-mode="${m.id}">${m.label}</button>`).join("");

    const cardsHtml = list.length === 0
      ? `<div class="card" style="text-align:center;padding:36px;"><h3>Không có câu hỏi nào khớp bộ lọc hiện tại!</h3></div>`
      : list.map((q, idx) => {
          const userAns = state.mcqAnswers[q.id];
          const answered = userAns !== undefined;
          const isStar = !!state.mcqBookmarks[q.id];
          const letters = ["A", "B", "C", "D"];

          return `
            <div class="card mcq-card" id="mcq-${q.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  <span class="badge">Câu ${idx + 1} • ${escapeHtml(q.chapter.toUpperCase())}</span>
                  <span class="badge badge-lo">${escapeHtml(q.lo)}</span>
                  <span class="badge ${q.difficulty === "Hard" ? "badge-warn" : ""}">${escapeHtml(q.difficulty)}</span>
                  <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(q.slideRef)}</span>
                </div>
                <div style="display:flex;gap:6px;">
                  ${answered ? `<button class="btn btn-sm" data-retry-q="${q.id}">↺ Làm lại</button>` : ""}
                  <button class="btn btn-sm" data-star-q="${q.id}">${isStar ? "⭐ Đã lưu" : "☆ Lưu câu"}</button>
                </div>
              </div>
              <div class="mcq-qtext">${escapeHtml(q.question)}</div>
              <div class="opt-list">
                ${q.options.map((opt, oIdx) => {
                  let cls = "";
                  if (answered) {
                    if (oIdx === q.correct) cls = "correct";
                    else if (oIdx === userAns) cls = "wrong";
                  }
                  return `
                    <button class="opt-btn ${cls}" data-q="${q.id}" data-opt="${oIdx}" ${answered ? "disabled" : ""}>
                      <span class="opt-letter">${letters[oIdx]}</span>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
              ${answered ? `
                <div class="mcq-exp">
                  <strong>${userAns === q.correct ? "✅ Chính xác!" : `❌ Chưa đúng — Đáp án chuẩn là ${letters[q.correct]}.`}</strong>
                  <div style="margin-top:5px;">${q.explanation}</div>
                </div>
              ` : ""}
            </div>
          `;
        }).join("");

    root.innerHTML = `
      <div class="view-header" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
        <div>
          <h2>✅ Ngân Hàng Trắc Nghiệm — ${escapeHtml(activeCourse.titleVi)} (${allMcqs.length} MCQs)</h2>
          <p>${activeCourse.mcqSubtitle}</p>
        </div>
        <button class="btn btn-sm" id="reset-filtered-mcq">↺ Reset các câu đang hiển thị</button>
      </div>
      <div class="filter-bar">${chChips}</div>
      <div class="filter-bar">${modeChips}</div>
      <div>${cardsHtml}</div>
    `;

    root.querySelectorAll("[data-mcq-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mcqFilterChapter = btn.dataset.mcqCh;
        saveState();
        renderMcq(root);
      });
    });
    root.querySelectorAll("[data-mcq-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mcqFilterMode = btn.dataset.mcqMode;
        saveState();
        renderMcq(root);
      });
    });
    root.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mcqAnswers[btn.dataset.q] = Number(btn.dataset.opt);
        saveState();
        renderMcq(root);
      });
    });
    root.querySelectorAll("[data-retry-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        delete state.mcqAnswers[btn.dataset.retryQ];
        saveState();
        renderMcq(root);
      });
    });
    root.querySelectorAll("[data-star-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.starQ;
        state.mcqBookmarks[id] = !state.mcqBookmarks[id];
        saveState();
        renderMcq(root);
      });
    });
    document.getElementById("reset-filtered-mcq").addEventListener("click", () => {
      list.forEach(q => delete state.mcqAnswers[q.id]);
      saveState();
      renderMcq(root);
    });
  }

  // ==================== 5. CASE STUDIES & ESSAY LAB ====================
  function renderCaseStudies(root) {
    const allCases = activeCourse.getCaseStudies();
    const theory = activeCourse.getTheory();
    let list = allCases.slice();
    if (state.csFilterChapter !== "all") {
      list = list.filter(cs => cs.chapter === state.csFilterChapter);
    }

    const chaptersWithCases = theory.filter(c => allCases.some(cs => cs.chapter === c.id));
    const chChips = [{ id: "all", label: `Tất cả (${allCases.length})` }]
      .concat(chaptersWithCases.map(c => ({
        id: c.id,
        label: `${c.number} (${allCases.filter(cs => cs.chapter === c.id).length})`
      })))
      .map(c => `<button class="chip ${state.csFilterChapter === c.id ? "active" : ""}" data-cs-ch="${c.id}">${escapeHtml(c.label)}</button>`)
      .join("");

    const html = list.map(cs => {
      const shown = !!state.csRevealed[cs.id];
      const draft = state.csDrafts[cs.id] || "";
      const checkedCount = cs.rubric.filter((_, i) => state.csRubrics[cs.id + "_" + i]).length;
      const pct = cs.rubric.length > 0 ? Math.round((checkedCount / cs.rubric.length) * 100) : 0;

      return `
        <div class="card" style="margin-bottom:22px;" id="${cs.id}">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
              <span class="badge">${escapeHtml(cs.chapter.toUpperCase())}</span>
              <span class="badge badge-lo">${escapeHtml(cs.lo)}</span>
              <span class="badge">⏱ ~${cs.timeMinutes} phút</span>
              <span style="font-size:0.79rem;color:var(--text-muted);">${escapeHtml(cs.slideRef)}</span>
            </div>
            <span class="badge ${pct === 100 ? "badge-ok" : ""}">Rubric đạt: ${checkedCount}/${cs.rubric.length} (${pct}%)</span>
          </div>

          <h3 style="font-size:1.16rem;margin-bottom:6px;">${escapeHtml(cs.title)}</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">💡 ${escapeHtml(cs.contextVi)}</p>

          <pre style="white-space:pre-wrap;font-family:inherit;font-size:0.92rem;background:var(--bg-input);color:var(--text);">${escapeHtml(cs.promptEn)}</pre>

          <div style="margin:14px 0;">
            <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;color:var(--primary);">✍️ Bài làm nháp / Tính toán / Dàn ý của bạn (tự động lưu):</label>
            <textarea data-cs-draft="${cs.id}" placeholder="Gõ dàn ý trả lời, phép tính nháp, sơ đồ hoặc code của bạn vào đây trước khi mở lời giải chi tiết...">${escapeHtml(draft)}</textarea>
          </div>

          <div style="margin:14px 0;">
            <div style="font-size:0.84rem;font-weight:700;margin-bottom:8px;color:var(--text-soft);">📋 Barem Tự Chấm Điểm (Rubric Checklist):</div>
            ${cs.rubric.map((r, i) => {
              const rk = cs.id + "_" + i;
              return `<label class="rubric-item">
                <input type="checkbox" data-cs-rubric="${rk}" ${state.csRubrics[rk] ? "checked" : ""} />
                <span>${escapeHtml(r)}</span>
              </label>`;
            }).join("")}
          </div>

          <button class="btn ${shown ? "" : "btn-primary"}" data-cs-reveal="${cs.id}">
            ${shown ? "🙈 Ẩn Lời giải mẫu" : "👁️ Xem Lời Giải Chi Tiết &amp; Phân Tích Chuẩn"}
          </button>

          ${shown ? `<div class="prose" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);">${cs.solutionHtml}</div>` : ""}
        </div>
      `;
    }).join("");

    root.innerHTML = `
      <div class="view-header">
        <h2>📝 ${escapeHtml(activeCourse.casestudyNavLabel || "Tự Luận & Case Study")} — ${escapeHtml(activeCourse.titleVi)} (${allCases.length} Bài)</h2>
        <p>${activeCourse.csSubtitle}</p>
      </div>
      <div class="filter-bar">${chChips}</div>
      <div>${html}</div>
    `;

    root.querySelectorAll("[data-cs-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.csFilterChapter = btn.dataset.csCh;
        saveState();
        renderCaseStudies(root);
      });
    });

    root.querySelectorAll("[data-cs-draft]").forEach(ta => {
      ta.addEventListener("input", () => {
        state.csDrafts[ta.dataset.csDraft] = ta.value;
        saveState();
      });
    });

    root.querySelectorAll("[data-cs-rubric]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.csRubrics[cb.dataset.csRubric] = cb.checked;
        saveState();
        renderCaseStudies(root);
      });
    });

    root.querySelectorAll("[data-cs-reveal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.csReveal;
        state.csRevealed[id] = !state.csRevealed[id];
        saveState();
        renderCaseStudies(root);
      });
    });
  }

  // ==================== 6. TIMED MOCK EXAM SIMULATOR ====================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startMockExamByPreset(preset) {
    if (examTimerId) clearInterval(examTimerId);
    const theory = activeCourse.getTheory();
    const allMcqs = activeCourse.getMcq();
    const allCases = activeCourse.getCaseStudies();

    const pickedMcqs = [];
    const pickedIds = new Set();
    let desiredTotal = 0;

    theory.forEach(ch => {
      const quota = preset.chapterQuota ? (preset.chapterQuota[ch.id] || 0) : (preset.perChapter || 0);
      desiredTotal += quota;
      if (quota <= 0) return;
      const pool = shuffleArray(allMcqs.filter(q => q.chapter === ch.id));
      pool.slice(0, quota).forEach(q => {
        pickedMcqs.push(q);
        pickedIds.add(q.id);
      });
    });

    // Top-up if any chapter pool had slightly fewer items than quota
    if (pickedMcqs.length < desiredTotal) {
      const remaining = shuffleArray(allMcqs.filter(q => !pickedIds.has(q.id)));
      pickedMcqs.push(...remaining.slice(0, desiredTotal - pickedMcqs.length));
    }

    const csPool = shuffleArray(allCases);
    const minutes = preset.minutes || 60;
    const csCount = preset.csCount || 0;

    examSession = {
      presetTitle: preset.title,
      mcqs: pickedMcqs,
      cases: csPool.slice(0, csCount),
      answers: {},
      flags: {},
      essayAnswers: {},
      totalSeconds: minutes * 60,
      remainingSeconds: minutes * 60,
      submitted: false
    };

    examTimerId = setInterval(() => {
      if (!examSession || examSession.submitted) {
        clearInterval(examTimerId);
        return;
      }
      examSession.remainingSeconds--;
      const tEl = document.getElementById("exam-timer-val");
      if (tEl) {
        tEl.textContent = formatTime(examSession.remainingSeconds);
        tEl.classList.toggle("urgent", examSession.remainingSeconds <= 300);
      }
      if (examSession.remainingSeconds <= 0) {
        submitMockExam();
      }
    }, 1000);

    renderActiveView();
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function submitMockExam() {
    if (!examSession || examSession.submitted) return;
    if (examTimerId) clearInterval(examTimerId);
    examSession.submitted = true;

    let score = 0;
    examSession.mcqs.forEach(q => {
      if (examSession.answers[q.id] === q.correct) score++;
    });
    const total = Math.max(1, examSession.mcqs.length);
    const pct = Math.round((score / total) * 100);
    const usedSec = examSession.totalSeconds - examSession.remainingSeconds;

    state.examHistory.push({
      date: new Date().toLocaleString("vi-VN"),
      score,
      total: examSession.mcqs.length,
      pct,
      durationUsed: formatTime(usedSec)
    });
    saveState();
    renderActiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExam(root) {
    const presets = activeCourse.examPresets || [];
    const theory = activeCourse.getTheory();

    if (!examSession) {
      root.innerHTML = `
        <div class="view-header">
          <h2>⏱️ Phòng Thi Thử Bấm Giờ — ${escapeHtml(activeCourse.titleVi)}</h2>
          <p>${activeCourse.examIntro}</p>
        </div>

        <div class="grid-3">
          ${presets.map((p, idx) => `
            <div class="card" style="${p.featured ? "border-color:var(--primary);" : ""}">
              <span class="badge ${p.badgeClass || ""}">${escapeHtml(p.badge)}</span>
              <h3 style="margin:8px 0;">${escapeHtml(p.title)}</h3>
              <p style="font-size:0.87rem;color:var(--text-muted);margin-bottom:14px;">${escapeHtml(p.desc)}</p>
              <button class="btn btn-primary" data-preset-idx="${idx}">${escapeHtml(p.btnText)}</button>
            </div>
          `).join("")}
        </div>
      `;

      root.querySelectorAll("[data-preset-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          const p = presets[Number(btn.dataset.presetIdx)];
          if (p) startMockExamByPreset(p);
        });
      });
      return;
    }

    const letters = ["A", "B", "C", "D"];
    const answeredCnt = Object.keys(examSession.answers).length;
    const totalCnt = examSession.mcqs.length;

    let resultBanner = "";
    if (examSession.submitted) {
      let score = 0;
      const byCh = {};
      theory.forEach(c => { byCh[c.id] = { ok: 0, tot: 0, title: c.number }; });
      examSession.mcqs.forEach(q => {
        if (!byCh[q.chapter]) byCh[q.chapter] = { ok: 0, tot: 0, title: q.chapter.toUpperCase() };
        byCh[q.chapter].tot++;
        if (examSession.answers[q.id] === q.correct) {
          score++;
          byCh[q.chapter].ok++;
        }
      });
      const pct = totalCnt > 0 ? Math.round((score / totalCnt) * 100) : 0;

      resultBanner = `
        <div class="card" style="border-color:var(--success);margin-bottom:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <span class="badge badge-ok">ĐÃ NỘP BÀI &amp; CHẤM ĐIỂM</span>
              <h3 style="font-size:1.45rem;margin-top:6px;">Kết quả Trắc nghiệm: ${score} / ${totalCnt} (${pct}%) — Quy đổi hệ 10: ${(totalCnt > 0 ? (score / totalCnt * 10) : 0).toFixed(2)} điểm</h3>
            </div>
            <button class="btn btn-primary" id="new-exam-btn">🔄 Chọn đề thi thử khác</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            ${Object.values(byCh).filter(x => x.tot > 0).map(x => `<span class="badge ${x.ok / x.tot >= 0.75 ? "badge-ok" : "badge-warn"}">${escapeHtml(x.title)}: ${x.ok}/${x.tot}</span>`).join("")}
          </div>
        </div>
      `;
    }

    const stickyHtml = !examSession.submitted ? `
      <div class="exam-sticky-bar">
        <div style="flex:1;">
          <div style="font-size:0.83rem;color:var(--text-muted);"><strong>${escapeHtml(examSession.presetTitle || "")}</strong> • Đã làm: <strong>${answeredCnt} / ${totalCnt}</strong> câu MCQ ${examSession.cases.length ? `+ ${examSession.cases.length} câu Tự luận` : ""}</div>
          <div class="q-dot-grid">
            ${examSession.mcqs.map((q, i) => `
              <button class="q-dot ${examSession.answers[q.id] !== undefined ? "answered" : ""} ${examSession.flags[q.id] ? "flagged" : ""}" data-jump-eq="eq-${q.id}">${i + 1}</button>
            `).join("")}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="timer-box ${examSession.remainingSeconds <= 300 ? "urgent" : ""}" id="exam-timer-val">${formatTime(examSession.remainingSeconds)}</div>
          <button class="btn btn-primary" id="submit-exam-btn">🏁 Nộp bài</button>
          <button class="btn btn-danger btn-sm" id="cancel-exam-btn">Thoát</button>
        </div>
      </div>
    ` : "";

    const mcqsHtml = examSession.mcqs.map((q, i) => {
      const uAns = examSession.answers[q.id];
      const isSub = examSession.submitted;
      return `
        <div class="card mcq-card" id="eq-${q.id}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge">Câu ${i + 1}/${totalCnt} (${escapeHtml(q.chapter.toUpperCase())} • ${escapeHtml(q.lo)})</span>
            ${!isSub ? `<button class="btn btn-sm" data-flag-eq="${q.id}">${examSession.flags[q.id] ? "🚩 Đã cắm cờ" : "🏳️ Cắm cờ xem lại"}</button>` : `<span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(q.slideRef)}</span>`}
          </div>
          <div class="mcq-qtext">${escapeHtml(q.question)}</div>
          <div class="opt-list">
            ${q.options.map((opt, oIdx) => {
              let cls = "";
              if (!isSub && uAns === oIdx) cls = "selected-exam";
              if (isSub) {
                if (oIdx === q.correct) cls = "correct";
                else if (oIdx === uAns) cls = "wrong";
              }
              return `
                <button class="opt-btn ${cls}" data-eq="${q.id}" data-eopt="${oIdx}" ${isSub ? "disabled" : ""}>
                  <span class="opt-letter">${letters[oIdx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${isSub ? `<div class="mcq-exp"><strong>${uAns === q.correct ? "✅ Đúng" : `❌ Sai (Đáp án đúng: ${letters[q.correct]})`}</strong><div style="margin-top:4px;">${q.explanation}</div></div>` : ""}
        </div>
      `;
    }).join("");

    const casesHtml = examSession.cases.length === 0 ? "" : `
      <h3 style="margin:24px 0 14px;font-size:1.22rem;">✍️ Phần II: Bài Tập Phân Tích &amp; Tự Luận (${examSession.cases.length} Câu)</h3>
      ${examSession.cases.map((cs, i) => `
        <div class="card" style="margin-bottom:18px;">
          <span class="badge">Bài ${i + 1} • ${escapeHtml(cs.chapter.toUpperCase())} • ${escapeHtml(cs.lo)}</span>
          <h4 style="font-size:1.1rem;margin:8px 0;">${escapeHtml(cs.title)}</h4>
          <pre style="white-space:pre-wrap;font-family:inherit;font-size:0.91rem;background:var(--bg-input);color:var(--text);">${escapeHtml(cs.promptEn)}</pre>
          <textarea data-exam-essay="${cs.id}" ${examSession.submitted ? "readonly" : ""} placeholder="Trình bày lời giải / phép tính của bạn...">${escapeHtml(examSession.essayAnswers[cs.id] || "")}</textarea>
          ${examSession.submitted ? `
            <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--border);" class="prose">
              <div class="badge badge-ok" style="margin-bottom:8px;">ĐÁP ÁN MẪU &amp; RUBRIC ĐỐI CHIẾU</div>
              ${cs.solutionHtml}
            </div>
          ` : ""}
        </div>
      `).join("")}
    `;

    root.innerHTML = `
      ${resultBanner}
      ${stickyHtml}
      ${mcqsHtml}
      ${casesHtml}
    `;

    root.querySelectorAll("[data-eq]").forEach(btn => {
      btn.addEventListener("click", () => {
        examSession.answers[btn.dataset.eq] = Number(btn.dataset.eopt);
        renderExam(root);
      });
    });

    root.querySelectorAll("[data-flag-eq]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.flagEq;
        examSession.flags[id] = !examSession.flags[id];
        renderExam(root);
      });
    });

    root.querySelectorAll("[data-jump-eq]").forEach(btn => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.jumpEq);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    root.querySelectorAll("[data-exam-essay]").forEach(ta => {
      ta.addEventListener("input", () => {
        examSession.essayAnswers[ta.dataset.examEssay] = ta.value;
      });
    });

    const subBtn = document.getElementById("submit-exam-btn");
    if (subBtn) {
      subBtn.addEventListener("click", () => {
        const unanswered = totalCnt - Object.keys(examSession.answers).length;
        const msg = unanswered > 0
          ? `Bạn còn ${unanswered} câu trắc nghiệm chưa chọn đáp án. Bạn vẫn muốn nộp bài ngay?`
          : "Xác nhận nộp bài và chấm điểm?";
        if (confirm(msg)) submitMockExam();
      });
    }

    const cancelBtn = document.getElementById("cancel-exam-btn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        if (confirm("Hủy lượt thi thử hiện tại?")) {
          clearInterval(examTimerId);
          examSession = null;
          renderExam(root);
        }
      });
    }

    const newBtn = document.getElementById("new-exam-btn");
    if (newBtn) {
      newBtn.addEventListener("click", () => {
        examSession = null;
        renderExam(root);
      });
    }
  }

  // ==================== 7. GLOBAL SEARCH (Ctrl+K ACROSS 3 COURSES) ====================
  function updateSearchScopeBtn() {
    const btn = document.getElementById("search-scope-btn");
    if (!btn) return;
    btn.textContent = hubState.searchScope === "all" ? "🌐 Tất cả 3 môn" : `${activeCourse.icon} Chỉ môn này`;
  }

  function openSearchModal() {
    const modal = document.getElementById("search-modal");
    const input = document.getElementById("global-search-input");
    updateSearchScopeBtn();
    modal.classList.add("open");
    input.value = "";
    renderSearchResults("");
    setTimeout(() => input.focus(), 40);
  }

  function closeSearchModal() {
    document.getElementById("search-modal").classList.remove("open");
  }

  function navigateToCourseAndItem(courseId, view, chapter, afterRender) {
    closeSearchModal();
    if (courseId !== activeCourse.id) {
      switchCourse(courseId, { view, chapter });
    } else {
      setView(view, { chapter });
    }
    if (afterRender) setTimeout(afterRender, 90);
  }

  function renderSearchResults(query) {
    const box = document.getElementById("global-search-results");
    const q = query.trim().toLowerCase();
    const examples = (activeCourse && activeCourse.searchExamples) || ["LCOM2", "QUIC", "CMMI"];
    if (!q) {
      box.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.88rem;">
        Gõ từ khóa bất kỳ (VD: ${examples.map(e => `<code>${escapeHtml(e)}</code>`).join(", ")})...
      </div>`;
      return;
    }

    const targetCourses = hubState.searchScope === "all"
      ? [activeCourse].concat(courses.filter(c => c.id !== activeCourse.id))
      : [activeCourse];

    const hits = [];

    targetCourses.forEach(course => {
      const prefix = hubState.searchScope === "all" ? `[${course.icon} ${course.shortName}] ` : "";

      course.getTheory().forEach(ch => {
        ch.sections.forEach(sec => {
          const plain = (sec.title + " " + sec.content + " " + (sec.examTrap || "")).replace(/<[^>]+>/g, " ");
          if (plain.toLowerCase().includes(q)) {
            hits.push({
              type: `${prefix}📖 Lý thuyết`,
              title: `${ch.number} • ${sec.title}`,
              sub: sec.slideRef,
              act: () => navigateToCourseAndItem(course.id, "theory", ch.id, () => {
                const el = document.getElementById(sec.id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              })
            });
          }
        });
      });

      course.getFlashcards().forEach(fc => {
        const plain = (fc.front + " " + fc.back).replace(/<[^>]+>/g, " ");
        if (plain.toLowerCase().includes(q)) {
          hits.push({
            type: `${prefix}🗂️ Flashcard`,
            title: fc.front,
            sub: `${fc.chapter.toUpperCase()} • ${fc.category}`,
            act: () => {
              closeSearchModal();
              if (course.id !== activeCourse.id) switchCourse(course.id);
              state.fcFilterChapter = "all";
              state.fcFilterStatus = "all";
              const allCards = getFilteredFlashcards();
              const idx = allCards.findIndex(x => x.id === fc.id);
              state.fcIndex = idx >= 0 ? idx : 0;
              state.fcFlipped = true;
              setView("flashcards");
            }
          });
        }
      });

      course.getMcq().forEach(m => {
        const plain = m.question + " " + m.options.join(" ") + " " + m.explanation;
        if (plain.toLowerCase().includes(q)) {
          hits.push({
            type: `${prefix}✅ Câu hỏi MCQ`,
            title: m.question.slice(0, 120) + (m.question.length > 120 ? "..." : ""),
            sub: `${m.chapter.toUpperCase()} • ${m.slideRef}`,
            act: () => {
              closeSearchModal();
              if (course.id !== activeCourse.id) switchCourse(course.id);
              state.mcqFilterMode = "all";
              setView("mcq", { chapter: m.chapter });
              setTimeout(() => {
                const el = document.getElementById("mcq-" + m.id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }, 90);
            }
          });
        }
      });

      course.getCaseStudies().forEach(cs => {
        const plain = (cs.title + " " + cs.promptEn + " " + cs.solutionHtml).replace(/<[^>]+>/g, " ");
        if (plain.toLowerCase().includes(q)) {
          hits.push({
            type: `${prefix}📝 Bài tập / Case Study`,
            title: cs.title,
            sub: cs.slideRef,
            act: () => {
              closeSearchModal();
              if (course.id !== activeCourse.id) switchCourse(course.id);
              state.csFilterChapter = "all";
              setView("casestudy");
              setTimeout(() => {
                const el = document.getElementById(cs.id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }, 90);
            }
          });
        }
      });
    });

    if (hits.length === 0) {
      box.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);">Không tìm thấy kết quả nào cho "<strong>${escapeHtml(query)}</strong>".</div>`;
      return;
    }

    box.innerHTML = hits.slice(0, 30).map((h, i) => `
      <button class="search-item" data-hit-idx="${i}">
        <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--primary);font-weight:700;margin-bottom:3px;">
          <span>${escapeHtml(h.type)}</span>
          <span style="color:var(--text-muted);">${escapeHtml(h.sub)}</span>
        </div>
        <div style="font-size:0.9rem;color:var(--text);font-weight:600;">${escapeHtml(h.title)}</div>
      </button>
    `).join("");

    box.querySelectorAll("[data-hit-idx]").forEach(btn => {
      btn.addEventListener("click", () => hits[Number(btn.dataset.hitIdx)].act());
    });
  }

  // ==================== INIT & KEYBOARD SHORTCUTS ====================
  document.addEventListener("DOMContentLoaded", () => {
    courses = getCourses();
    activeCourse = getCourseById(hubState.activeCourseId);
    state = loadCourseState(activeCourse.storageKey);

    const th = activeCourse.getTheory();
    if (th.length > 0 && !th.some(c => c.id === state.theoryChapter)) {
      state.theoryChapter = th[0].id;
    }

    applyThemeAndCourseAccent();
    renderCourseSwitcher();
    updateSidebarBrandAndStats();

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.activeView);
      btn.addEventListener("click", () => setView(btn.dataset.view));
    });

    document.getElementById("theme-btn").addEventListener("click", () => {
      hubState.theme = hubState.theme === "dark" ? "light" : "dark";
      saveHubState();
      applyThemeAndCourseAccent();
      saveState();
    });

    document.getElementById("mobile-menu-btn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("open-search-btn").addEventListener("click", openSearchModal);
    document.getElementById("close-search-btn").addEventListener("click", closeSearchModal);
    document.getElementById("search-scope-btn").addEventListener("click", () => {
      hubState.searchScope = hubState.searchScope === "all" ? "current" : "all";
      saveHubState();
      updateSearchScopeBtn();
      renderSearchResults(document.getElementById("global-search-input").value);
    });

    document.getElementById("search-modal").addEventListener("click", e => {
      if (e.target.id === "search-modal") closeSearchModal();
    });
    document.getElementById("global-search-input").addEventListener("input", e => {
      renderSearchResults(e.target.value);
    });

    document.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if (e.key === "Escape") {
        closeSearchModal();
        return;
      }
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (state.activeView === "flashcards") {
        const cards = getFilteredFlashcards();
        if (!cards.length) return;
        if (e.code === "Space") {
          e.preventDefault();
          const box = document.getElementById("fc-card-box");
          if (box) box.click();
        } else if (e.key === "ArrowRight") {
          const btn = document.getElementById("fc-next");
          if (btn) btn.click();
        } else if (e.key === "ArrowLeft") {
          const btn = document.getElementById("fc-prev");
          if (btn) btn.click();
        } else if (e.key === "1") {
          const btn = document.querySelector('[data-fc-rate="hard"]');
          if (btn) btn.click();
        } else if (e.key === "2") {
          const btn = document.querySelector('[data-fc-rate="learning"]');
          if (btn) btn.click();
        } else if (e.key === "3") {
          const btn = document.querySelector('[data-fc-rate="mastered"]');
          if (btn) btn.click();
        }
      }
    });

    renderActiveView();
  });
})();
