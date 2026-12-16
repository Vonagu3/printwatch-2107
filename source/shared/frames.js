// Занятие 02. Наблюдения по фото и отчёт о работе с кодом — разные черновики.
(() => {
  'use strict';
  const lab = document.getElementById('frame-practice');
  if (!lab) return;

  const key = 'project2107:printwatch:observations-2';
  const fields = [...lab.querySelectorAll('[required]')];
  const cards = [...lab.querySelectorAll('[data-frame]')];
  const back = document.getElementById('frame-back');
  const next = document.getElementById('frame-next');
  const answer = document.getElementById('frame-answer');
  const copy = lab.querySelector('[data-copy="frame-answer"]');
  const progress = document.getElementById('frame-progress');
  const save = document.getElementById('frame-save');
  const instructions = save.textContent;
  let storage = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    for (const field of fields) {
      if (typeof saved?.[field.id] === 'string') field.value = saved[field.id];
    }
  } catch { storage = false; }

  function render() {
    const observations = [], missing = [];
    for (const card of cards) {
      const id = card.dataset.frame;
      const mark = card.querySelector('select').value;
      const reason = card.querySelector('textarea').value.trim().replace(/\s+/g,' ');
      card.classList.toggle('filled', Boolean(mark && reason));
      if (!mark) missing.push('Выбери метку для ' + id);
      else if (!reason) missing.push('Объясни выбор для ' + id);
      else observations.push(id + ' · ' + mark + ' — ' + reason);
    }
    if (!back.value) missing.push('Выбери кадр после нажатия «Назад»');
    if (!next.value) missing.push('Выбери кадр после нажатия «Вперёд»');
    const moves = Number(!!back.value) + Number(!!next.value);
    const ready = missing.length === 0;
    const hint = ready ? 'Сообщение готово.' : missing[0] + '.';
    const text = 'Оценено ' + observations.length + ' из 3 кадров. Переходов выбрано ' + moves + ' из 2. ' + hint;
    if (progress.textContent !== text) progress.textContent = text;
    answer.value = ready ? [
      'Видеоконтроль · наблюдения по кадрам', ...observations,
      'A01 → «Назад» → ' + back.value, 'B10 → «Вперёд» → ' + next.value
    ].join('\n') : '';
    document.getElementById('frame-ready').hidden = !ready;
    copy.disabled = !ready;
    save.textContent = (storage ? 'Черновик сохраняется в этом браузере. ' :
      'Не получилось сохранить черновик. До обновления страницы скопируй ответ. ') + instructions;
  }
  lab.addEventListener('input', event => {
    if (!fields.includes(event.target)) return;
    try {
      localStorage.setItem(key, JSON.stringify(Object.fromEntries(fields.map(f => [f.id, f.value]))));
      storage = true;
    } catch { storage = false; }
    render();
  });
  render();
})();
