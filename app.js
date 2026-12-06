(() => {
  const form = document.getElementById('command-form');
  const input = document.getElementById('command-input');
  const output = document.getElementById('terminal-output');
  const commandButtons = document.querySelectorAll('[data-command]');

  if (!form || !input || !output) return;

  const responses = {
    help: [
      'Các lệnh có sẵn:',
      '  about     — xem hồ sơ MinhNeko',
      '  journey   — xem ba cột mốc',
      '  projects  — xem dự án được nhắc đến',
      '  whoami    — bạn đang ở đâu?',
      '  clear     — dọn màn hình terminal'
    ],
    about: ['MinhNeko — Vibecoder.', 'Thích biến ý tưởng thành thứ có thể chạy được.'],
    journey: ['Năm 1  → Làm ra repository đầu tiên', 'Năm 2  → Có một chút kinh nghiệm với Python', 'Năm 3  → Tạo ra PlatinumCloud'],
    projects: ['PlatinumCloud — dự án được tạo ra ở Năm 3.'],
    whoami: ['minhneko@profile:~ — Vibecoder, đang trên hành trình của mình.']
  };

  function addLine(className, text) {
    const line = document.createElement('p');
    line.className = className;
    line.textContent = text;
    output.appendChild(line);
  }

  function runCommand(rawCommand) {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === 'clear') {
      output.replaceChildren();
      addLine('console-hint', 'Terminal đã được dọn. Gõ help để xem lệnh.');
      input.value = '';
      input.focus();
      return;
    }

    addLine('console-command', command);
    const result = responses[command] || [`Không tìm thấy lệnh: ${command}`, 'Gõ help để xem danh sách lệnh.'];
    result.forEach((line) => addLine('console-response', line));
    output.scrollTop = output.scrollHeight;
    input.value = '';
    input.focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runCommand(input.value);
  });

  commandButtons.forEach((button) => {
    button.addEventListener('click', () => runCommand(button.dataset.command || ''));
  });
})();
