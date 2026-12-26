/* Структура и элементы окон Windows (Интерактивный симулятор) */
window.EduApp = window.EduApp || {};
window.EduApp.Components = window.EduApp.Components || {};

window.EduApp.Components.window_simulator = function () {
  const { Data, state, markComplete } = window.EduApp;
  const isDone = state.completed.includes("window_simulator");

  let activeZone = "titlebar";

  function getZone(id) {
    return Data.windowZones.find((z) => z.id === id) || Data.windowZones[0];
  }

  const html = `
    <div class="section-header">
      <div>
        <h2 class="section-title">Структура и элементы окон Windows</h2>
        <p class="section-subtitle">Нажмите или наведите курсор на любую область окна Проводника (File Explorer), чтобы увидеть её официальное название и функцию.</p>
      </div>
      <button id="complete-ws-btn" class="btn ${isDone ? "btn-success" : "btn-outline"}">
        ${isDone ? "✓ Изучено" : "Отметить тему как изученную"}
      </button>
    </div>

    <div class="card">
      <div id="sim-inspector" class="callout" style="margin-top:0; margin-bottom:16px;">
        <div style="font-size:0.78rem; text-transform:uppercase; font-weight:700; color:var(--accent);">Выбранный элемент окна:</div>
        <strong id="sim-zone-title" style="font-size:1.05rem;">${getZone(activeZone).title}</strong>
        <p id="sim-zone-desc" style="margin:6px 0 0;">${getZone(activeZone).desc}</p>
      </div>

      <!-- Interactive Mock File Explorer -->
      <div class="explorer-sim">
        <div class="sim-titlebar">
          <div class="sim-qat sim-zone" data-zone="qat" title="Панель быстрого доступа">
            <span>💾</span><span>↩️</span><span>📁+</span>
          </div>
          <div class="sim-zone active" data-zone="titlebar" style="flex:1; text-align:center; font-weight:700; padding:4px 8px;">
            📁 Информатика_11 — Проводник
          </div>
          <div class="sim-win-btns sim-zone" data-zone="controls">
            <span class="sim-win-btn">—</span>
            <span class="sim-win-btn">▢</span>
            <span class="sim-win-btn close">✕</span>
          </div>
        </div>

        <div class="sim-ribbon sim-zone" data-zone="ribbon">
          <span class="sim-ribbon-item"><strong>Файл</strong></span>
          <span class="sim-ribbon-item">Главная (Копировать / Вырезать / Вставить)</span>
          <span class="sim-ribbon-item">Поделиться</span>
          <span class="sim-ribbon-item">Вид</span>
        </div>

        <div class="sim-nav-row">
          <div class="sim-address sim-zone" data-zone="address">
            💻 &gt; C:\ &gt; ГЭЦ_Подготовка &gt; Информатика_11
          </div>
          <div class="sim-search sim-zone" data-zone="search">
            🔍 Поиск: Информатика_11
          </div>
        </div>

        <div class="sim-body">
          <div class="sim-navpane sim-zone" data-zone="navpane">
            <div style="font-weight:700; margin-bottom:8px;">Навигация</div>
            <div>▾ 🖥️ Этот компьютер</div>
            <div style="padding-left:14px;">▸ 💿 Локальный диск (C:)</div>
            <div style="padding-left:14px;">▾ 📁 ГЭЦ_Подготовка</div>
            <div style="padding-left:26px; font-weight:700; color:var(--accent);">📂 Информатика_11</div>
            <div style="padding-left:14px;">▸ 💿 Локальный диск (D:)</div>
          </div>

          <div class="sim-workarea sim-zone" data-zone="workarea">
            <div class="sim-file-tile">📁<br/>Теория</div>
            <div class="sim-file-tile">📄<br/>Программа.docx</div>
            <div class="sim-file-tile">📊<br/>Баллы.xlsx</div>
            <div class="sim-file-tile">📑<br/>Пробник_1.pdf</div>
            <div class="sim-file-tile">🗜️<br/>Архив.rar</div>
          </div>

          <div class="sim-scrollbar sim-zone" data-zone="scrollbar">
            <span style="font-size:10px;">▲</span>
            <div class="sim-scroll-thumb"></div>
            <span style="font-size:10px;">▼</span>
          </div>
        </div>

        <div class="sim-statusbar sim-zone" data-zone="statusbar">
          <span>Элементов: 5</span>
          <span>Выбрано: 1 элемент (1.4 МБ)</span>
        </div>
      </div>

      <!-- Quick Zone Pills -->
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:14px;">
        ${Data.windowZones
          .map(
            (z) =>
              `<button type="button" class="tab-btn ${z.id === activeZone ? "active" : ""}" data-zone-btn="${z.id}" style="font-size:0.78rem; padding:5px 10px;">${
                z.title.split("(")[0].trim()
              }</button>`
          )
          .join("")}
      </div>
    </div>

    <!-- Classification of Windows & Interactive Dialog Elements -->
    <div class="card">
      <div class="card-title">Классификация окон: Окна папок / приложений vs Диалоговые окна</div>
      <div class="grid-2">
        <div>
          <div class="tree-subbox" style="margin-bottom:10px;">
            <strong>1. Окна папок и приложений</strong>
            <span>Имеют кнопки изменения размера (Свернуть, Развернуть / Восстановить, Закрыть), строку меню / ленту и рабочую область.</span>
          </div>
          <div class="tree-subbox">
            <strong>2. Диалоговые окна (Dialog Boxes)</strong>
            <span>Открываются для запроса параметров или подтверждения действий у пользователя. Размер обычно не изменяется (в заголовке есть только кнопка «Закрыть» ✕ и иногда «?»), а внутри размещаются специальные элементы управления.</span>
          </div>
        </div>

        <div style="background:var(--bg-body); border:1px solid var(--border-strong); border-radius:var(--radius-sm); padding:16px;">
          <div style="font-weight:700; margin-bottom:10px; border-bottom:1px solid var(--border); padding-bottom:6px;">
            Компоненты диалогового окна (Интерактивный пример)
          </div>
          <div style="font-size:0.88rem; display:flex; flex-direction:column; gap:10px;">
            <div>
              <strong>Переключатель (Radio button) — только 1 вариант:</strong><br/>
              <label><input type="radio" name="demo_r" checked /> Все страницы</label> &nbsp;
              <label><input type="radio" name="demo_r" /> Текущая страница</label>
            </div>
            <div>
              <strong>Флажок (Checkbox) — несколько вариантов:</strong><br/>
              <label><input type="checkbox" checked /> Полужирный</label> &nbsp;
              <label><input type="checkbox" /> Курсив</label>
            </div>
            <div>
              <strong>Раскрывающийся список (Dropdown):</strong><br/>
              <select class="text-input" style="padding:5px 10px; margin-top:4px;">
                <option>A4 (210 × 297 мм)</option>
                <option>A3 (297 × 420 мм)</option>
              </select>
            </div>
            <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:4px;">
              <button type="button" class="btn btn-primary" style="padding:6px 14px; font-size:0.82rem;">ОК</button>
              <button type="button" class="btn btn-outline" style="padding:6px 14px; font-size:0.82rem;">Отмена</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  return {
    html,
    bind: (root) => {
      function selectZone(id) {
        activeZone = id;
        const z = getZone(id);
        root.querySelector("#sim-zone-title").textContent = z.title;
        root.querySelector("#sim-zone-desc").textContent = z.desc;

        root.querySelectorAll(".sim-zone").forEach((el) => {
          el.classList.toggle("active", el.getAttribute("data-zone") === id);
        });
        root.querySelectorAll("[data-zone-btn]").forEach((btn) => {
          btn.classList.toggle("active", btn.getAttribute("data-zone-btn") === id);
        });
      }

      root.querySelectorAll(".sim-zone").forEach((el) => {
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          selectZone(el.getAttribute("data-zone"));
        });
        el.addEventListener("mouseenter", () => {
          selectZone(el.getAttribute("data-zone"));
        });
      });

      root.querySelectorAll("[data-zone-btn]").forEach((btn) => {
        btn.addEventListener("click", () => selectZone(btn.getAttribute("data-zone-btn")));
      });

      root.querySelector("#complete-ws-btn").addEventListener("click", () => markComplete("window_simulator"));
    }
  };
};
