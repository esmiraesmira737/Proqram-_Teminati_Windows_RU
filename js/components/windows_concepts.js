/* ОС Windows: основные понятия и объекты */
window.EduApp = window.EduApp || {};
window.EduApp.Components = window.EduApp.Components || {};

window.EduApp.Components.windows_concepts = function () {
  const { Data, Icons, state, markComplete } = window.EduApp;
  const isDone = state.completed.includes("windows_concepts");

  let selectedDeskId = "desktop";

  function getDeskInfo(id) {
    return Data.desktopItems.find((x) => x.id === id) || Data.desktopItems[0];
  }

  const html = `
    <div class="section-header">
      <div>
        <h2 class="section-title">ОС Windows: основные понятия и объекты</h2>
        <p class="section-subtitle">Основные элементы графического интерфейса Windows, файловая система, полный путь к файлу и правила ГЭЦ (DİM) для объектов (файл, папка, ярлык).</p>
      </div>
      <button id="complete-wc-btn" class="btn ${isDone ? "btn-success" : "btn-outline"}">
        ${isDone ? "✓ Изучено" : "Отметить тему как изученную"}
      </button>
    </div>

    <!-- Interactive Desktop Mockup -->
    <div class="card">
      <div class="card-title">Рабочий стол и Панель задач Windows (Интерактивный макет)</div>
      <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:12px;">Нажмите на элементы макета, чтобы прочитать определение по программе ГЭЦ:</p>
      <div class="win-desktop-mock">
        <div class="win-wallpaper" id="desk-surface" data-desk="desktop">
          <div class="win-icons-col">
            <div class="win-desktop-icon" data-desk="recycle">
              <div class="win-icon-glyph">🗑️</div>
              <div>Корзина</div>
            </div>
            <div class="win-desktop-icon" data-desk="shortcut">
              <div class="win-icon-glyph">
                📄
                <span class="shortcut-arrow">↗</span>
              </div>
              <div>Тест_ГЭЦ.docx</div>
            </div>
            <div class="win-desktop-icon" data-desk="desktop">
              <div class="win-icon-glyph">📁</div>
              <div>Информатика</div>
            </div>
          </div>
          <div style="font-size:0.78rem; opacity:0.8;">
            Область Рабочего стола (нажмите для описания)
          </div>
        </div>
        <div class="win-taskbar">
          <div class="win-taskbar-group">
            <button type="button" class="win-pill-btn" data-desk="start">⊞ Пуск</button>
            <button type="button" class="win-pill-btn" data-desk="taskbar">Панель задач (Открытые окна)</button>
          </div>
          <div class="win-taskbar-group">
            <button type="button" class="win-pill-btn" data-desk="tray">🔊 🌐 RU 00:00</button>
          </div>
        </div>
      </div>

      <div id="desk-info-box" class="callout" style="margin-top:14px;">
        <strong id="desk-info-title">${getDeskInfo(selectedDeskId).name}</strong>
        <p id="desk-info-desc" style="margin:6px 0 0;">${getDeskInfo(selectedDeskId).desc}</p>
      </div>
    </div>

    <!-- Interactive Full Path Builder -->
    <div class="card">
      <div class="card-title">${Icons.folder} Файловая система и конструктор полного пути (Full Path)</div>
      <div class="grid-4" style="margin-bottom:14px;">
        <div>
          <label style="font-size:0.8rem; font-weight:600;">Логический диск</label>
          <select id="path-drive" class="text-input">
            <option value="C:">C:\</option>
            <option value="D:">D:\</option>
            <option value="E:">E:\</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:600;">Основная папка</label>
          <input id="path-folder" class="text-input" value="ГЭЦ_2026" />
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:600;">Подпапка</label>
          <input id="path-sub" class="text-input" value="Информатика" />
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:600;">Имя файла и расширение</label>
          <input id="path-file" class="text-input" value="Пробник.docx" />
        </div>
      </div>

      <div class="path-visualizer" id="path-visualizer"></div>
      <div id="path-validation" style="margin-top:10px; font-size:0.86rem;"></div>
      <div class="callout warning" style="margin-top:12px;">
        <strong>Правило ГЭЦ (DİM):</strong> В имени файла и папки ЗАПРЕЩЕНО использовать 9 символов: <span class="mono">\ / : * ? " &lt; &gt; |</span>
        <br/>
        <small>Максимальная длина полного пути: 255–260 символов. Регистр букв в именах файлов Windows не различается (case-insensitive).</small>
      </div>
    </div>

    <!-- File, Folder, Shortcut Rules -->
    <div class="card">
      <div class="card-title">Основные объекты: Файл, Папка и Ярлык (Shortcut)</div>
      <div class="grid-3">
        <div class="tree-subbox">
          <strong>Файл (File)</strong>
          <span>Именованная совокупность данных на внешнем носителе. Состоит из двух частей, разделённых точкой: имя и расширение (тип файла).</span>
        </div>
        <div class="tree-subbox">
          <strong>Папка / Каталог (Folder)</strong>
          <span>Контейнер для группировки и упорядочивания файлов и подпапок. Папка, как правило, не имеет расширения.</span>
        </div>
        <div class="tree-subbox">
          <strong>Ярлык (Shortcut)</strong>
          <span>Ссылка на объект (отличается значком стрелки в левом нижнем углу). При удалении ярлыка сам исходный файл не удаляется; при удалении файла ярлык перестаёт работать.</span>
        </div>
      </div>
    </div>

    <!-- Extensions Table -->
    <div class="card">
      <div class="card-title">Самые частые расширения файлов на экзамене ГЭЦ (DİM)</div>
      <div class="table-wrap">
        <table class="edu-table">
          <thead>
            <tr>
              <th>Расширение</th>
              <th>Тип файла и программа</th>
            </tr>
          </thead>
          <tbody>
            ${Data.extensions
              .map((e) => `<tr><td class="mono" style="font-weight:700; color:var(--primary);">${e.ext}</td><td>${e.desc}</td></tr>`)
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  return {
    html,
    bind: (root) => {
      const deskClickables = root.querySelectorAll("[data-desk]");
      deskClickables.forEach((el) => {
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          selectedDeskId = el.getAttribute("data-desk");
          deskClickables.forEach((x) => x.classList.remove("active"));
          el.classList.add("active");
          const info = getDeskInfo(selectedDeskId);
          root.querySelector("#desk-info-title").textContent = info.name;
          root.querySelector("#desk-info-desc").textContent = info.desc;
        });
      });

      const dEl = root.querySelector("#path-drive");
      const fEl = root.querySelector("#path-folder");
      const sEl = root.querySelector("#path-sub");
      const fileEl = root.querySelector("#path-file");
      const visEl = root.querySelector("#path-visualizer");
      const valEl = root.querySelector("#path-validation");

      function updatePath() {
        const d = dEl.value;
        const f = fEl.value.trim() || "Папка";
        const s = sEl.value.trim();
        const fullFile = fileEl.value.trim() || "file.txt";
        const dotIdx = fullFile.lastIndexOf(".");
        const fname = dotIdx > 0 ? fullFile.slice(0, dotIdx) : fullFile;
        const fext = dotIdx > 0 ? fullFile.slice(dotIdx) : "";

        let segs = `<span class="path-seg drive">${d}\\</span>`;
        segs += `<span>→</span><span class="path-seg folder">${f}</span>`;
        if (s) segs += `<span>→</span><span class="path-seg folder">${s}</span>`;
        segs += `<span>→</span><span class="path-seg file">${fname}</span>`;
        if (fext) segs += `<span class="path-seg ext">${fext}</span>`;
        visEl.innerHTML = segs;

        const forbidden = /[\\/:*?"<>|]/;
        const bad = [f, s, fullFile].some((part) => forbidden.test(part));
        if (bad) {
          valEl.innerHTML = `<span class="badge badge-danger">Ошибка: обнаружен запрещённый символ (\\ / : * ? " &lt; &gt; |)!</span>`;
        } else {
          const fullStr = `${d}\\${f}${s ? "\\" + s : ""}\\${fullFile}`;
          valEl.innerHTML = `<span class="badge badge-success">Полный путь корректен: <span class="mono">${fullStr}</span> (${fullStr.length} симв.)</span>`;
        }
      }

      [dEl, fEl, sEl, fileEl].forEach((inp) => inp.addEventListener("input", updatePath));
      updatePath();

      root.querySelector("#complete-wc-btn").addEventListener("click", () => markComplete("windows_concepts"));
    }
  };
};
