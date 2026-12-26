/* Главный контроллер приложения: состояние, LocalStorage, навигация и тема */
(function () {
  const STORAGE_KEY = "dim_inf11_windows_ru_state_v1";
  const App = window.EduApp;

  const defaultState = {
    theme: "light",
    activeModule: "dashboard",
    completed: [],
    bestScore: null // { score, total }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(App.state));
    } catch (_) {}
  }

  App.state = loadState();
  let activeCleanup = null;

  App.getProgressStats = function () {
    const trackable = App.Data.modules.filter((m) => m.trackable);
    const doneCount = trackable.filter((m) => App.state.completed.includes(m.id)).length;
    const totalCount = trackable.length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    return { doneCount, totalCount, pct };
  };

  App.markComplete = function (moduleId, silent) {
    const idx = App.state.completed.indexOf(moduleId);
    if (idx === -1) {
      App.state.completed.push(moduleId);
    } else if (!silent) {
      App.state.completed.splice(idx, 1);
    }
    saveState();
    renderAll();
  };

  App.saveExamScore = function (score, total) {
    if (!App.state.bestScore || score > App.state.bestScore.score) {
      App.state.bestScore = { score, total };
      saveState();
      updateChrome();
    }
  };

  App.navigate = function (moduleId) {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    App.state.activeModule = moduleId;
    saveState();
    closeMobileMenu();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  function updateChrome() {
    const stats = App.getProgressStats();
    document.getElementById("sidebar-progress-pct").textContent = stats.pct + "%";
    document.getElementById("sidebar-progress-fill").style.width = stats.pct + "%";
    document.getElementById("top-progress-count").textContent = `${stats.doneCount}/${stats.totalCount}`;
    document.getElementById("top-progress-fill").style.width = stats.pct + "%";

    const bestEl = document.getElementById("sidebar-exam-best");
    if (App.state.bestScore) {
      bestEl.textContent = `Лучший результат ГЭЦ: ${App.state.bestScore.score}/${App.state.bestScore.total}`;
    } else {
      bestEl.textContent = "Тест ещё не пройден";
    }

    const activeMod = App.Data.modules.find((m) => m.id === App.state.activeModule) || App.Data.modules[0];
    document.getElementById("header-page-title").textContent = activeMod.title;

    document.documentElement.setAttribute("data-theme", App.state.theme);
    document.getElementById("theme-icon").innerHTML =
      App.state.theme === "dark" ? App.Icons.sun : App.Icons.moon;
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    nav.innerHTML = App.Data.modules
      .map((m) => {
        const isActive = App.state.activeModule === m.id;
        const isDone = App.state.completed.includes(m.id);
        return `
          <button type="button" class="nav-item ${isActive ? "active" : ""}" data-route="${m.id}">
            <span class="nav-icon">${App.Icons[m.icon] || ""}</span>
            <span class="nav-label">${m.title}</span>
            ${isDone ? `<span class="nav-check">✓</span>` : ""}
          </button>
        `;
      })
      .join("");

    nav.querySelectorAll("[data-route]").forEach((btn) => {
      btn.addEventListener("click", () => App.navigate(btn.getAttribute("data-route")));
    });
  }

  function renderModule() {
    const mount = document.getElementById("app-content");
    const compFn = App.Components[App.state.activeModule] || App.Components.dashboard;
    const view = compFn();
    mount.innerHTML = view.html;
    if (typeof view.bind === "function") view.bind(mount);
    activeCleanup = typeof view.cleanup === "function" ? view.cleanup : null;
  }

  function renderAll() {
    updateChrome();
    renderSidebar();
    renderModule();
  }

  function openMobileMenu() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-overlay").classList.add("open");
  }

  function closeMobileMenu() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-overlay").classList.remove("open");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("brand-icon").innerHTML = App.Icons.cpu;

    document.getElementById("theme-toggle").addEventListener("click", () => {
      App.state.theme = App.state.theme === "light" ? "dark" : "light";
      saveState();
      updateChrome();
    });

    document.getElementById("reset-progress-btn").addEventListener("click", () => {
      if (confirm("Сбросить весь прогресс по темам и результаты тестов?")) {
        App.state.completed = [];
        App.state.bestScore = null;
        saveState();
        renderAll();
      }
    });

    document.getElementById("mobile-menu-btn").addEventListener("click", openMobileMenu);
    document.getElementById("sidebar-close").addEventListener("click", closeMobileMenu);
    document.getElementById("sidebar-overlay").addEventListener("click", closeMobileMenu);

    renderAll();
  });
})();
