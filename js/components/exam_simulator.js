/* Тесты в формате ГЭЦ (DİM) и самопроверка (24 вопроса) */
window.EduApp = window.EduApp || {};
window.EduApp.Components = window.EduApp.Components || {};

window.EduApp.Components.exam = function () {
  const { Data, Icons, state, saveExamScore, markComplete } = window.EduApp;
  const isDone = state.completed.includes("exam");

  let phase = "setup"; // setup | active | result
  let useTimer = true;
  let instantExp = true;
  let answers = {};
  let filterMistakes = false;
  let remainingSec = 25 * 60;
  let timerHandle = null;

  const letters = ["A", "B", "C", "D"];

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function computeScore() {
    let correct = 0;
    Data.questions.forEach((q) => {
      if (answers[q.id] === q.ans) correct++;
    });
    return correct;
  }

  function renderSetup() {
    return `
      <div class="card" style="max-width:680px; margin:0 auto;">
        <div class="card-title">${Icons.checkSquare} Пробный экзамен формата ГЭЦ (DİM)</div>
        <p style="color:var(--text-muted); margin-bottom:18px;">
          24 вопроса по программе 11-го класса ГЭЦ (классификация ПО, трансляторы, файловая система, элементы окон Windows, горячие клавиши). Для каждого вопроса предусмотрено подробное пояснение.
        </p>

        <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:22px;">
          <label style="display:flex; align-items:center; gap:10px; font-weight:600; cursor:pointer;">
            <input type="checkbox" id="opt-timer" ${useTimer ? "checked" : ""} />
            Включить таймер (25 минут)
          </label>
          <label style="display:flex; align-items:center; gap:10px; font-weight:600; cursor:pointer;">
            <input type="checkbox" id="opt-instant" ${instantExp ? "checked" : ""} />
            Показывать пояснение сразу после ответа
          </label>
        </div>

        <button type="button" id="start-exam-btn" class="btn btn-primary" style="width:100%; padding:12px;">
          Начать экзамен (${Data.questions.length} вопросов)
        </button>
      </div>
    `;
  }

  function renderQuestionCard(q, idx, showResultMode) {
    const picked = answers[q.id];
    const hasPicked = picked !== undefined;
    const showFeedback = showResultMode || (instantExp && hasPicked);

    return `
      <div class="card" id="q-card-${q.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="badge badge-primary">Вопрос ${idx + 1} / ${Data.questions.length}</span>
          ${
            showFeedback
              ? picked === q.ans
                ? `<span class="badge badge-success">✓ Верно</span>`
                : `<span class="badge badge-danger">✕ Неверно</span>`
              : ""
          }
        </div>
        <h3 style="font-size:1.05rem; margin-bottom:14px;">${q.q}</h3>

        <div>
          ${q.opts
            .map((opt, oIdx) => {
              let cls = "quiz-option";
              if (showFeedback) {
                if (oIdx === q.ans) cls += " correct";
                else if (picked === oIdx) cls += " wrong";
              } else if (picked === oIdx) {
                cls += " selected";
              }
              return `
                <button type="button" class="${cls}" data-qid="${q.id}" data-oidx="${oIdx}" ${
                showResultMode || (instantExp && hasPicked) ? "disabled" : ""
              }>
                  <span class="opt-letter">${letters[oIdx]}</span>
                  <span>${opt}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          showFeedback
            ? `<div class="callout ${picked === q.ans ? "success" : "warning"}" style="margin-top:12px;">
                <strong>Пояснение:</strong> ${q.exp}
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderActive() {
    const answeredCount = Object.keys(answers).length;
    return `
      <div class="card" style="position:sticky; top:76px; z-index:20; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding:14px 18px;">
        <div style="font-weight:700;">
          Отвечено: ${answeredCount} / ${Data.questions.length}
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          ${
            useTimer
              ? `<span id="exam-timer-badge" class="badge badge-warning" style="font-size:0.9rem;">
                  ${Icons.clock} <span id="exam-timer-val">${formatTime(remainingSec)}</span>
                </span>`
              : ""
          }
          <button type="button" id="finish-exam-btn" class="btn btn-success">Завершить экзамен</button>
        </div>
      </div>

      ${Data.questions.map((q, idx) => renderQuestionCard(q, idx, false)).join("")}
    `;
  }

  function renderResult() {
    const score = computeScore();
    const total = Data.questions.length;
    const pct = Math.round((score / total) * 100);
    const list = filterMistakes
      ? Data.questions.filter((q) => answers[q.id] !== q.ans)
      : Data.questions;

    return `
      <div class="card" style="text-align:center;">
        <h2 style="font-size:1.6rem; margin-bottom:6px;">
          Результат экзамена: ${score} / ${total} (${pct}%)
        </h2>
        <p style="color:var(--text-muted); margin-bottom:18px;">
          ${
            pct >= 80
              ? "Отличный результат! Вы уверенно готовы к экзамену ГЭЦ (DİM)."
              : "Хорошая попытка! Изучите пояснения к вопросам, в которых были допущены ошибки."
          }
        </p>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;">
          <button type="button" id="toggle-mistakes-btn" class="btn btn-outline">
            ${filterMistakes ? "Показать все вопросы" : "Посмотреть ошибки"}
          </button>
          <button type="button" id="restart-exam-btn" class="btn btn-primary">Пройти экзамен заново</button>
        </div>
      </div>

      ${
        list.length === 0
          ? `<div class="callout success" style="text-align:center;">Поздравляем! У вас нет ни одной ошибки.</div>`
          : list.map((q) => renderQuestionCard(q, Data.questions.indexOf(q), true)).join("")
      }
    `;
  }

  function renderPhase() {
    if (phase === "setup") return renderSetup();
    if (phase === "active") return renderActive();
    return renderResult();
  }

  const html = `
    <div class="section-header">
      <div>
        <h2 class="section-title">Тесты в формате ГЭЦ (DİM) и самопроверка</h2>
        <p class="section-subtitle">Проверьте свои знания по всем разделам темы «Программное обеспечение и ОС Windows».</p>
      </div>
      <button id="complete-exam-btn" class="btn ${isDone ? "btn-success" : "btn-outline"}">
        ${isDone ? "✓ Изучено" : "Отметить тему как изученную"}
      </button>
    </div>
    <div id="exam-mount">${renderPhase()}</div>
  `;

  return {
    html,
    cleanup: () => stopTimer(),
    bind: (root) => {
      const mount = root.querySelector("#exam-mount");

      function finishExam() {
        stopTimer();
        phase = "result";
        const score = computeScore();
        saveExamScore(score, Data.questions.length);
        if (!state.completed.includes("exam")) {
          markComplete("exam", true);
        }
        rebind();
      }

      function rebind() {
        mount.innerHTML = renderPhase();

        if (phase === "setup") {
          mount.querySelector("#opt-timer").addEventListener("change", (e) => {
            useTimer = e.target.checked;
          });
          mount.querySelector("#opt-instant").addEventListener("change", (e) => {
            instantExp = e.target.checked;
          });
          mount.querySelector("#start-exam-btn").addEventListener("click", () => {
            answers = {};
            filterMistakes = false;
            remainingSec = 25 * 60;
            phase = "active";
            if (useTimer) {
              stopTimer();
              timerHandle = setInterval(() => {
                remainingSec--;
                const el = mount.querySelector("#exam-timer-val");
                if (el) el.textContent = formatTime(Math.max(0, remainingSec));
                if (remainingSec <= 0) finishExam();
              }, 1000);
            }
            rebind();
          });
        } else if (phase === "active") {
          mount.querySelectorAll(".quiz-option").forEach((btn) => {
            btn.addEventListener("click", () => {
              const qid = Number(btn.getAttribute("data-qid"));
              const oidx = Number(btn.getAttribute("data-oidx"));
              answers[qid] = oidx;
              rebind();
            });
          });
          mount.querySelector("#finish-exam-btn").addEventListener("click", finishExam);
        } else if (phase === "result") {
          mount.querySelector("#toggle-mistakes-btn").addEventListener("click", () => {
            filterMistakes = !filterMistakes;
            rebind();
          });
          mount.querySelector("#restart-exam-btn").addEventListener("click", () => {
            phase = "setup";
            rebind();
          });
        }
      }

      rebind();
      root.querySelector("#complete-exam-btn").addEventListener("click", () => markComplete("exam"));
    }
  };
};
