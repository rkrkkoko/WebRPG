const keys = {};
window.addEventListener('keydown', e => keys[e.key.toLowerCase()]=true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()]=false);

// 스킬 버튼은 나중에 HTML로 추가 가능, 예: <button id="skill1">스킬1</button>