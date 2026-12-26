/* Главная страница (Обзор / Дашборд) */
window.EduApp = window.EduApp || {};
window.EduApp.Components = window.EduApp.Components || {};

window.EduApp.Components.dashboard = function () {
  const { Data, Icons, state, getProgressStats, navigate } = window.EduApp;
  const stats = getProgressStats();

  const quickCards = [
    {
      id: "theory",
      icon: Icons.layers,
      title: "Теория и схемы ПО",
      desc: "Системное, прикладное и инструментальное ПО, таблицы сравнения."
    },
    {
      id: "window_simulator",
      icon: Icons.layout,
      title: "Симулятор окна Windows",
      desc: "Все элементы окна Проводника и компоненты диалоговых окон."
    },
    {
      id: "shortcuts",
      icon: Icons.keyboard,
      title: "Тренажёр клавиш",
      desc: "Самые частые комбинации клавиш на экзамене ГЭЦ (DİM)."
    },
    {
      id: "exam",
      icon: Icons.checkSquare,
      title: "Тесты формата ГЭЦ",
      desc: "24 вопроса с подробными пояснениями, таймером и разбором ошибок."
    }
  ];

  const trackableModules = Data.modules.filter((m) => m.trackable);

  const html = `
    <div class="hero-banner">
      <div>
        <span class="badge badge-primary" style="background: rgba(255,255,255,0.2); color: #fff; margin-bottom: 10px;">
          11-й класс • Программа ГЭЦ (DİM)
        </span>
        <h2>Программное обеспечение (ПО) и операционная система Windows</h2>
        <p>Интерактивная учебная платформа для абитуриентов русского сектора Азербайджана. Полностью соответствует программе Министерства образования и учебникам информатики для подготовки к экзамену ГЭЦ.</p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button class="btn btn-success" data-nav="theory">Начать обучение</button>
          <button class="btn btn-outline" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.35);" data-nav="exam">
            Перейти к тесту ГЭЦ
          </button>
        </div>
      </div>
      <div class="hero-ring-card">
        <div class="hero-ring-pct">${stats.pct}%</div>
        <div style="font-size:0.85rem; opacity:0.9; margin-top:4px;">Общая готовность</div>
        <div style="font-size:0.78rem; opacity:0.8; margin-top:6px;">
          ${stats.doneCount} / ${stats.totalCount} тем изучено
        </div>
      </div>
    </div>

    <h3 class="card-title" style="margin-bottom:14px;">Быстрый доступ к разделам</h3>
    <div class="grid-4" style="margin-bottom:26px;">
      ${quickCards
        .map(
          (c) => `
        <div class="quick-card" data-nav="${c.id}">
          <div class="quick-card-icon">${c.icon}</div>
          <div style="font-weight:700; font-size:0.98rem;">${c.title}</div>
          <div style="font-size:0.84rem; color:var(--text-muted);">${c.desc}</div>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="card">
      <div class="card-title">${Icons.award} Дорожная карта обучения</div>
      <div class="roadmap-list">
        ${trackableModules
          .map((m, idx) => {
            const isDone = state.completed.includes(m.id);
            return `
            <div class="roadmap-item" data-nav="${m.id}">
              <div class="roadmap-step ${isDone ? "done" : ""}">
                ${isDone ? "✓" : idx + 1}
              </div>
              <div style="flex:1;">
                <div style="font-weight:700; font-size:0.96rem;">${m.title}</div>
              </div>
              ${
                isDone
                  ? `<span class="badge badge-success">Изучено</span>`
                  : `<span class="badge badge-primary">Перейти →</span>`
              }
            </div>
          `;
          })
          .join("")}
      </div>
    </div>
  `;

  return {
    html,
    bind: (root) => {
      root.querySelectorAll("[data-nav]").forEach((el) => {
        el.addEventListener("click", () => navigate(el.getAttribute("data-nav")));
      });
    }
  };
};
