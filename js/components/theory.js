/* Классификация программного обеспечения (Теория) */
window.EduApp = window.EduApp || {};
window.EduApp.Components = window.EduApp.Components || {};

window.EduApp.Components.theory = function () {
  const { Data, Icons, state, markComplete } = window.EduApp;
  const isDone = state.completed.includes("theory");

  let activeTab = "driverVsUtilit";

  function renderTable(key) {
    const tbl = Data.comparisons[key];
    return `
      <div class="table-wrap">
        <table class="edu-table">
          <thead>
            <tr>${tbl.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${tbl.rows
              .map((r) => `<tr>${r.map((c, idx) => `<td style="${idx === 0 ? "font-weight:600;" : ""}">${c}</td>`).join("")}</tr>`)
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  const html = `
    <div class="section-header">
      <div>
        <h2 class="section-title">Классификация программного обеспечения (ПО)</h2>
        <p class="section-subtitle">Совокупность программ, управляющих аппаратной частью (Hardware) компьютера и решающих задачи пользователя, называется программным обеспечением (Software).</p>
      </div>
      <button id="complete-theory-btn" class="btn ${isDone ? "btn-success" : "btn-outline"}">
        ${isDone ? "✓ Изучено" : "Отметить тему как изученную"}
      </button>
    </div>

    <div class="card">
      <div class="card-title">${Icons.layers} Иерархическая схема классификации ПО</div>
      <div class="tree-root">
        <div class="tree-node-main">ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ (SOFTWARE)</div>
        <div class="tree-branches">
          <div class="tree-branch sys">
            <div class="tree-branch-title">1. Системное ПО</div>
            <div class="tree-subbox">
              <strong>Базовое ПО</strong>
              <span>Операционные системы (Windows, Linux, macOS, Android), операционные оболочки (Norton Commander, FAR Manager, Total Commander), сетевые ОС.</span>
            </div>
            <div class="tree-subbox">
              <strong>Сервисное (служебное) ПО</strong>
              <span>Утилиты (антивирусы: Kaspersky, Avast; архиваторы: WinRAR, 7-Zip; дефрагментация диска, ScanDisk, CCleaner), драйверы, программы резервного копирования (Backup).</span>
            </div>
          </div>

          <div class="tree-branch app">
            <div class="tree-branch-title">2. Прикладное ПО</div>
            <div class="tree-subbox">
              <strong>ПО общего назначения</strong>
              <span>Текстовые редакторы/процессоры (MS Word, Блокнот), табличные процессоры (MS Excel), презентации (PowerPoint), СУБД (MS Access), графические редакторы (Photoshop, Paint, CorelDraw).</span>
            </div>
            <div class="tree-subbox">
              <strong>Специализированное и сетевое</strong>
              <span>Методо-ориентированное (MathCAD, MATLAB), проблемно-ориентированное (1С:Бухгалтерия), ПО глобальных компьютерных сетей (браузеры: Chrome, Edge, Firefox).</span>
            </div>
          </div>

          <div class="tree-branch inst">
            <div class="tree-branch-title">3. Инструментальное ПО (Системы программирования)</div>
            <div class="tree-subbox">
              <strong>Языки программирования</strong>
              <span>Низкого уровня (Машинный код, Ассемблер) и Высокого уровня (Python, C++, Pascal, Java, C#).</span>
            </div>
            <div class="tree-subbox">
              <strong>Трансляторы</strong>
              <span>Программы, переводящие исходный код в машинный код: Компилятор и Интерпретатор.</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Интерактивные карточки сравнения</div>
      <div class="tabs">
        <button class="tab-btn active" data-tab="driverVsUtilit">Драйвер vs Утилита</button>
        <button class="tab-btn" data-tab="osVsShell">ОС vs Операционная оболочка</button>
        <button class="tab-btn" data-tab="compilerVsInterpreter">Компилятор vs Интерпретатор</button>
      </div>
      <div id="theory-comp-mount">${renderTable(activeTab)}</div>
    </div>

    <div class="card">
      <div class="card-title">Визуальная схема работы трансляторов</div>
      <div class="grid-2" style="margin-top:10px;">
        <div class="card" style="margin:0; border-top:4px solid #2563eb;">
          <h4 style="margin-bottom:8px;">Компилятор (Compiler)</h4>
          <svg viewBox="0 0 360 90" width="100%" style="max-height:90px;">
            <rect x="4" y="20" width="90" height="46" rx="8" fill="#dbeafe" stroke="#2563eb"/>
            <text x="49" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Исходный код</text>
            <text x="49" y="55" text-anchor="middle" font-size="10" fill="#1e40af">(Весь сразу)</text>
            <path d="M98 43 L126 43" stroke="#2563eb" stroke-width="2"/>
            <rect x="130" y="20" width="98" height="46" rx="8" fill="#eef2ff" stroke="#4f46e5"/>
            <text x="179" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">Компилятор</text>
            <path d="M232 43 L260 43" stroke="#2563eb" stroke-width="2"/>
            <rect x="264" y="20" width="92" height="46" rx="8" fill="#d1fae5" stroke="#10b981"/>
            <text x="310" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Готовый .exe</text>
            <text x="310" y="55" text-anchor="middle" font-size="10" fill="#047857">(Машинный код)</text>
          </svg>
        </div>
        <div class="card" style="margin:0; border-top:4px solid #8b5cf6;">
          <h4 style="margin-bottom:8px;">Интерпретатор (Interpreter)</h4>
          <svg viewBox="0 0 360 90" width="100%" style="max-height:90px;">
            <rect x="4" y="20" width="90" height="46" rx="8" fill="#ede9fe" stroke="#8b5cf6"/>
            <text x="49" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">1-я строка</text>
            <text x="49" y="55" text-anchor="middle" font-size="10" fill="#6d28d9">2-я строка...</text>
            <path d="M98 43 L126 43" stroke="#8b5cf6" stroke-width="2"/>
            <rect x="130" y="20" width="98" height="46" rx="8" fill="#f3e8ff" stroke="#7c3aed"/>
            <text x="179" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Интерпретатор</text>
            <path d="M232 43 L260 43" stroke="#8b5cf6" stroke-width="2"/>
            <rect x="264" y="20" width="92" height="46" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
            <text x="310" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Сразу запуск</text>
            <text x="310" y="55" text-anchor="middle" font-size="10" fill="#b45309">(Без .exe)</text>
          </svg>
        </div>
      </div>

      <div class="callout warning" style="margin-top:16px;">
        <strong>Важно для экзамена ГЭЦ (DİM):</strong>
        BIOS (Basic Input/Output System) — базовая системная программа, хранящаяся в постоянной памяти (ПЗУ / ROM), которая проверяет аппаратную часть (POST) при включении компьютера и запускает загрузку ОС.
      </div>
    </div>
  `;

  return {
    html,
    bind: (root) => {
      root.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          root.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          activeTab = btn.getAttribute("data-tab");
          root.querySelector("#theory-comp-mount").innerHTML = renderTable(activeTab);
        });
      });

      root.querySelector("#complete-theory-btn").addEventListener("click", () => markComplete("theory"));
    }
  };
};
