/* Тренажёр горячих клавиш Windows (Справочник, Карточки, Виртуальная клавиатура) */
window.EduApp = window.EduApp || {};
window.EduApp.Components = window.EduApp.Components || {};

window.EduApp.Components.shortcuts = function () {
  const { Data, state, markComplete } = window.EduApp;
  const isDone = state.completed.includes("shortcuts");

  let mode = "ref"; // ref | flash | quiz
  let flashIdx = 0;
  let flashFlipped = false;

  let quizIdx = 0;
  let selectedKeys = [];
  let quizFeedback = null;

  const allKeys = [
    "Ctrl", "Shift", "Alt", "Win", "Delete", "Enter", "Tab", "Esc", "F2", "F4",
    "A", "C", "D", "E", "F", "L", "N", "P", "R", "S", "V", "X", "Y", "Z"
  ];

  function catLabel(cat) {
    if (cat === "general") return "Общие команды";
    if (cat === "file") return "Работа с файлами и объектами";
    return "Окна и система";
  }

  function renderRef() {
    const cats = ["general", "file", "system"];
    return cats
      .map((cat) => {
        const rows = Data.shortcuts.filter((s) => s.cat === cat);
        return `
        <div class="card">
          <div class="card-title">${catLabel(cat)}</div>
          <div class="table-wrap">
            <table class="edu-table">
              <thead>
                <tr>
                  <th style="width:230px;">Комбинация</th>
                  <th>Назначение (функция)</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (r) => `
                  <tr>
                    <td>${r.keys.map((k) => `<span class="kbd-key">${k}</span>`).join(" + ")}</td>
                    <td>${r.desc}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderFlash() {
    const item = Data.shortcuts[flashIdx];
    return `
      <div class="card" style="text-align:center; padding:32px 24px;">
        <div style="font-size:0.85rem; color:var(--text-light); margin-bottom:10px;">
          ${flashIdx + 1} / ${Data.shortcuts.length} • ${catLabel(item.cat)}
        </div>
        <h3 style="font-size:1.25rem; margin-bottom:20px;">${item.desc}</h3>
        <div id="flash-reveal" style="min-height:64px; display:flex; align-items:center; justify-content:center; margin-bottom:20px;">
          ${
            flashFlipped
              ? `<div>${item.keys.map((k) => `<span class="kbd-key selected" style="font-size:1.05rem;">${k}</span>`).join(" + ")}</div>`
              : `<button type="button" id="flip-card-btn" class="btn btn-primary">Показать ответ</button>`
          }
        </div>
        <div style="display:flex; justify-content:center; gap:12px;">
          <button type="button" id="prev-flash-btn" class="btn btn-outline">← Назад</button>
          <button type="button" id="next-flash-btn" class="btn btn-outline">Далее →</button>
        </div>
      </div>
    `;
  }

  function renderQuiz() {
    const item = Data.shortcuts[quizIdx];
    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="badge badge-primary">${quizIdx + 1} / ${Data.shortcuts.length}</span>
          <span style="font-size:0.84rem; color:var(--text-light);">${catLabel(item.cat)}</span>
        </div>
        <h3 style="font-size:1.15rem; margin-bottom:14px;">Задание: ${item.desc}</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:12px;">
          Выберите нужные клавиши на виртуальной клавиатуре и нажмите «Проверить»:
        </p>

        <div class="virtual-kb" id="virtual-kb">
          ${allKeys
            .map((k) => {
              const isSel = selectedKeys.includes(k);
              return `<button type="button" class="kbd-key interactive ${isSel ? "selected" : ""}" data-key="${k}">${k}</button>`;
            })
            .join("")}
        </div>

        <div style="margin-top:14px; display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
          <span style="font-size:0.88rem; color:var(--text-muted);">
            Выбрано: <strong>${selectedKeys.length ? selectedKeys.join(" + ") : "—"}</strong>
          </span>
          <button type="button" id="check-kbd-btn" class="btn btn-primary">Проверить</button>
          <button type="button" id="clear-kbd-btn" class="btn btn-outline">Очистить</button>
          <button type="button" id="next-kbd-btn" class="btn btn-outline">Следующий вопрос →</button>
        </div>

        ${
          quizFeedback
            ? `<div class="callout ${quizFeedback.ok ? "success" : "danger"}" style="margin-top:14px;">
                ${quizFeedback.msg}
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderBody() {
    if (mode === "ref") return renderRef();
    if (mode === "flash") return renderFlash();
    return renderQuiz();
  }

  const html = `
    <div class="section-header">
      <div>
        <h2 class="section-title">Тренажёр горячих клавиш Windows</h2>
        <p class="section-subtitle">Изучите комбинации клавиш, которые чаще всего встречаются на экзамене ГЭЦ (DİM), и закрепите их на виртуальной клавиатуре.</p>
      </div>
      <button id="complete-sc-btn" class="btn ${isDone ? "btn-success" : "btn-outline"}">
        ${isDone ? "✓ Изучено" : "Отметить тему как изученную"}
      </button>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn active" data-sc-mode="ref">Справочная таблица</button>
      <button type="button" class="tab-btn" data-sc-mode="flash">Карточки (Flashcards)</button>
      <button type="button" class="tab-btn" data-sc-mode="quiz">Тренажёр клавиатуры</button>
    </div>

    <div id="sc-mount">${renderBody()}</div>
  `;

  return {
    html,
    bind: (root) => {
      const mount = root.querySelector("#sc-mount");

      function rebindInner() {
        mount.innerHTML = renderBody();
        if (mode === "flash") {
          const flipBtn = mount.querySelector("#flip-card-btn");
          if (flipBtn) {
            flipBtn.addEventListener("click", () => {
              flashFlipped = true;
              rebindInner();
            });
          }
          mount.querySelector("#prev-flash-btn").addEventListener("click", () => {
            flashIdx = (flashIdx - 1 + Data.shortcuts.length) % Data.shortcuts.length;
            flashFlipped = false;
            rebindInner();
          });
          mount.querySelector("#next-flash-btn").addEventListener("click", () => {
            flashIdx = (flashIdx + 1) % Data.shortcuts.length;
            flashFlipped = false;
            rebindInner();
          });
        } else if (mode === "quiz") {
          mount.querySelectorAll("[data-key]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const k = btn.getAttribute("data-key");
              if (selectedKeys.includes(k)) {
                selectedKeys = selectedKeys.filter((x) => x !== k);
              } else {
                selectedKeys.push(k);
              }
              quizFeedback = null;
              rebindInner();
            });
          });

          mount.querySelector("#clear-kbd-btn").addEventListener("click", () => {
            selectedKeys = [];
            quizFeedback = null;
            rebindInner();
          });

          mount.querySelector("#check-kbd-btn").addEventListener("click", () => {
            const expected = Data.shortcuts[quizIdx].keys.slice().sort().join("+");
            const actual = selectedKeys.slice().sort().join("+");
            if (expected === actual) {
              quizFeedback = { ok: true, msg: "Правильно! Отличный результат." };
            } else {
              quizFeedback = {
                ok: false,
                msg: "Неверно. Правильная комбинация: " + Data.shortcuts[quizIdx].keys.join(" + ")
              };
            }
            rebindInner();
          });

          mount.querySelector("#next-kbd-btn").addEventListener("click", () => {
            quizIdx = (quizIdx + 1) % Data.shortcuts.length;
            selectedKeys = [];
            quizFeedback = null;
            rebindInner();
          });
        }
      }

      root.querySelectorAll("[data-sc-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          root.querySelectorAll("[data-sc-mode]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          mode = btn.getAttribute("data-sc-mode");
          rebindInner();
        });
      });

      root.querySelector("#complete-sc-btn").addEventListener("click", () => markComplete("shortcuts"));
    }
  };
};
