// 첫 화면: 로고와 선수가 한 번 자리를 잡고 멈춘다
const TITLE={start(q){const e=document.getElementById('title');e.classList.toggle('still',!!q);e.classList.remove('go');void e.offsetWidth;e.classList.add('go')},stop(){}};
