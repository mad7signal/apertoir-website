/* The parent page never loads Tally until the visitor explicitly requests it. */
(() => {
  'use strict';
  const button = document.getElementById('load-feedback');
  const container = document.getElementById('feedback-frame');
  if (!button || !container) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    if (container.querySelector('iframe')) return;
    const frame = document.createElement('iframe');
    frame.title = 'Apertoir feedback form — Tally';
    frame.className = 'feedback-iframe';
    frame.referrerPolicy = 'no-referrer';
    frame.src = 'https://tally.so/embed/xVYEZr?hideTitle=1';
    container.appendChild(frame);
    button.hidden = true;
    frame.focus();
  });
})();
