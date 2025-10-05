const heartBtn = document.getElementById('heart');
const music = document.getElementById('music');

// Tim bay nền nhẹ ngay khi mở
let baseHearts = null;
function startBaseHearts() {
  if (baseHearts) return;
  baseHearts = setInterval(() => spawnHeart(0.35), 650); // đều, nhẹ
}
function stopBaseHearts() { if (baseHearts) clearInterval(baseHearts); }

// Khi bấm ❤️ → phát nhạc + bắn tim mạnh
let burstTimer = null;
heartBtn.addEventListener('click', async () => {
  try { await music.play(); } catch(e) { console.log('Audio blocked', e); }
  // burst mạnh trong vài giây
  if (burstTimer) clearInterval(burstTimer);
  let count = 0;
  burstTimer = setInterval(() => {
    for (let i = 0; i < 3; i++) spawnHeart(1); // dày & sáng
    count++;
    if (count > 25) clearInterval(burstTimer); // ~8-10s
  }, 350);
});

// Hàm sinh tim
function spawnHeart(intensity=0.6) {
  const h = document.createElement('div');
  h.className = 'float-heart';
  h.textContent = '💖';
  const colors = ['#ff6699','#ffcc33','#cc33ff'];
  h.style.color = colors[Math.floor(Math.random()*colors.length)];
  h.style.left = Math.random() * 100 + 'vw';
  const dur = 3 + Math.random()*3*(2-intensity); // bấm tim thì bay nhanh hơn
  h.style.animationDuration = dur + 's';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), dur*1000 + 500);
}

// Khởi động tim nền sau khi DOM sẵn sàng
document.addEventListener('DOMContentLoaded', startBaseHearts);
