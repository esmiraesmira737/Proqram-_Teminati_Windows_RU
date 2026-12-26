/* Интерактивная практическая лаборатория (Drag & Drop + Проверка имени файла) */
window.EduApp = window.EduApp || {};
window.EduApp.Components = window.EduApp.Components || {};

window.EduApp.Components.lab = function () {
  const { Data, state, markComplete } = window.EduApp;
  const isDone = state.completed.includes("lab");

  let placements = {};
  Data.labItems.forEach((it) => {
    placements[it.id] = "pool";
  });

  let selectedChipId = null;
  let checked = false;

  const buckets = [
    { id: "sys_base", title: "Системное ПО (Базовое)" },
    { id: "sys_serv", title: "Системное ПО (Сервисное / Утилиты и Драйверы)" },
    { id: "app", title: "Прикладное ПО" },
    { id: "inst", title: "Инструментальное ПО" }
  ];

  function renderChips(bucketId) {
    return Data.labItems
      .filter((it) => placements[it.id] === bucketId)
      .map((it) => {
        let cls = "lab-chip";
        if (selectedChipId === it.id) cls += " selected";
        if (checked && bucketId !== "pool") {
          cls += it.bucket === bucketId ? " correct" : " wrong";
        }
        return `<div class="${cls}" draggable="true" data-chip="${it.id}">${it.name}</div>`;
      })
      .join("");
  }

  function validateFileName(name) {
    if (!name.trim()) {
      return { ok: false, msg: "Имя файла не может быть пустым." };
    }
    if (name.length > 255) {
      return { ok: false, msg: "Имя файла не может превышать 255 символов." };
    }
    const forbiddenMatches = name.match(/[\\/:*?"<>|]/g);
    if (forbiddenMatches) {
      const uniq = Array.from(new Set(forbiddenMatches)).join(" ");
      return { ok: false, msg: "Обнаружены запрещённые символы: " + uniq };
    }
    const baseName = name.split(".")[0].toUpperCase();
    const reserved = [
      "CON", "PRN", "AUX", "NUL",
      "COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8", "COM9",
      "LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9"
    ];
    if (reserved.includes(baseName)) {
      return { ok: false, msg: "Зарезервированное системное имя Windows запрещено: " + baseName };
    }
    if (name.endsWith(".") || name.endsWith(" ")) {
      return { ok: false, msg: "В Windows имя файла не может заканчиваться точкой или пробелом." };
    }
    return { ok: true, msg: "Отлично! Это имя файла полностью соответствует правилам Windows." };
  }

  const html = `
    <div class="section-header">
      <div>
        <h2 class="section-title">Интерактивная практическая лаборатория</h2>
        <p class="section-subtitle">Тренируйтесь распределять программы по категориям методом Drag & Drop и проверяйте имена файлов на соответствие правилам Windows.</p>
      </div>
      <button id="complete-lab-btn" class="btn ${isDone ? "btn-success" : "btn-outline"}">
        ${isDone ? "✓ Изучено" : "Отметить тему как изученную"}
      </button>
    </div>

    <!-- Task 1: Drag and Drop -->
    <div class="card">
      <div class="card-title">Задание 1: Классификация программного обеспечения (Drag & Drop)</div>
      <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:12px;">
        Перетащите каждую карточку программы в соответствующую корзину (на мобильном устройстве нажмите на карточку, затем нажмите на нужную корзину).
      </p>

      <div id="lab-pool" class="lab-pool" data-bucket="pool"></div>

      <div class="grid-2" style="margin-top:16px;">
        ${buckets
          .map(
            (b) => `
          <div class="lab-bucket" data-bucket="${b.id}">
            <div style="font-weight:700; font-size:0.95rem; color:var(--primary);">${b.title}</div>
            <div class="lab-bucket-items" id="bucket-${b.id}"></div>
          </div>
        `
          )
          .join("")}
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:16px;">
        <button type="button" id="lab-check-btn" class="btn btn-primary">Проверить результат</button>
        <button type="button" id="lab-reset-btn" class="btn btn-outline">Начать заново</button>
        <span id="lab-score-text" style="font-weight:700; font-size:0.92rem;"></span>
      </div>
    </div>

    <!-- Task 2: Filename Validator -->
    <div class="card">
      <div class="card-title">Задание 2: Проверка имени файла Windows</div>
      <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:12px;">
        Введите имя файла для проверки запрещённых символов (<span class="mono">\ / : * ? " &lt; &gt; |</span>), зарезервированных системных имён (CON, PRN, AUX, NUL и др.) и длины.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
        <input id="fn-input" class="text-input" style="max-width:420px;" placeholder="Например: Тест_2026.docx или CON.txt" value="Информатика_11.docx" />
      </div>
      <div id="fn-result" style="margin-top:12px;"></div>
      <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:8px;">
        <button type="button" class="tab-btn fn-sample" data-fn="Вопрос*1.docx">Вопрос*1.docx</button>
        <button type="button" class="tab-btn fn-sample" data-fn="CON.pdf">CON.pdf</button>
        <button type="button" class="tab-btn fn-sample" data-fn="Урок:2.txt">Урок:2.txt</button>
        <button type="button" class="tab-btn fn-sample" data-fn="ГЭЦ_Подготовка_2026.xlsx">ГЭЦ_Подготовка_2026.xlsx</button>
      </div>
    </div>
  `;

  return {
    html,
    bind: (root) => {
      function refreshLab() {
        root.querySelector("#lab-pool").innerHTML = renderChips("pool");
        buckets.forEach((b) => {
          root.querySelector(`#bucket-${b.id}`).innerHTML = renderChips(b.id);
        });

        root.querySelectorAll("[data-chip]").forEach((chip) => {
          chip.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("text/plain", chip.getAttribute("data-chip"));
          });
          chip.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = chip.getAttribute("data-chip");
            selectedChipId = selectedChipId === id ? null : id;
            refreshLab();
          });
        });

        if (checked) {
          let correctCount = 0;
          Data.labItems.forEach((it) => {
            if (placements[it.id] === it.bucket) correctCount++;
          });
          root.querySelector("#lab-score-text").textContent =
            `Результат: ${correctCount} / ${Data.labItems.length}`;
        } else {
          root.querySelector("#lab-score-text").textContent = "";
        }
      }

      root.querySelectorAll("[data-bucket]").forEach((zone) => {
        zone.addEventListener("dragover", (e) => {
          e.preventDefault();
          zone.classList.add("drag-over");
        });
        zone.addEventListener("dragleave", () => {
          zone.classList.remove("drag-over");
        });
        zone.addEventListener("drop", (e) => {
          e.preventDefault();
          zone.classList.remove("drag-over");
          const id = e.dataTransfer.getData("text/plain");
          if (id && placements[id] !== undefined) {
            placements[id] = zone.getAttribute("data-bucket");
            checked = false;
            selectedChipId = null;
            refreshLab();
          }
        });
        zone.addEventListener("click", () => {
          if (selectedChipId) {
            placements[selectedChipId] = zone.getAttribute("data-bucket");
            selectedChipId = null;
            checked = false;
            refreshLab();
          }
        });
      });

      root.querySelector("#lab-check-btn").addEventListener("click", () => {
        checked = true;
        refreshLab();
      });

      root.querySelector("#lab-reset-btn").addEventListener("click", () => {
        Data.labItems.forEach((it) => (placements[it.id] = "pool"));
        checked = false;
        selectedChipId = null;
        refreshLab();
      });

      refreshLab();

      const fnInput = root.querySelector("#fn-input");
      const fnResult = root.querySelector("#fn-result");
      function updateFn() {
        const res = validateFileName(fnInput.value);
        fnResult.innerHTML = `<div class="callout ${res.ok ? "success" : "danger"}" style="margin:0;">${res.msg}</div>`;
      }
      fnInput.addEventListener("input", updateFn);
      root.querySelectorAll(".fn-sample").forEach((btn) => {
        btn.addEventListener("click", () => {
          fnInput.value = btn.getAttribute("data-fn");
          updateFn();
        });
      });
      updateFn();

      root.querySelector("#complete-lab-btn").addEventListener("click", () => markComplete("lab"));
    }
  };
};
