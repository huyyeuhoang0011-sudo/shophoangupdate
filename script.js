(function(){
  const products = {
    standard: [
      { id: 1, name: "HeadShot", effect: "Hỗ trợ bám đầu 30%", price: "20k", desc: "1ob", videoSrc: "video/1.mp4" },
      { id: 2, name: "AimLock v1", effect: "Hỗ trợ bám đầu 40%", price: "50k", desc: "1ob", videoSrc: "video/2.mp4" },
      { id: 9, name: "HeadLock", effect: "tăng nhẹ tâm êm tâm mọi khoảng cách", price: "50k", desc: "1ob", videoSrc: "video/3.mp4" },
      { id: 10, name: "ShotBot", effect: "Tăng bắn dính + lia cho khẩu shotgun", price: "70k", desc: "1ob", videoSrc: "video/4.mp4" }
    ],
    vip: [
      { id: 1, name: "ShotLock", effect: "tăng êm tâm đầm tâm nhẹ tâm bám đầu mọi khoảng cách", price: "100k", desc: "1ob", videoSrc: "video/5.mp4" },
      { id: 2, name: "AimLock V2", effect: "Bắn là đỏ", price: "150k", desc: "1ob", videoSrc: "video/6.mp4" },
      { id: 3, name: "AimHead V3", effect: "tăng fps , nhẹ tâm bám đầu , chức năng khác", price: "150k", desc: "1ob", videoSrc: "video/7.mp4" },
      { id: 4, name: "AimShot", effect: "tăng 120hz , bám đầu êm tâm đầm tâm mọi khoảng cách bắn là dính", price: "170k", desc: "1ob", videoSrc: "video/8.mp4" },
      { id: 5, name: "RegeditLock", effect: "Băn là đỏ Vuốt là dính", price: "200k", desc: "1ob", videoSrc: "video/9.mp4" },
      { id: 6, name: "Regeditlock V2", effect: "Tăng 120hz , boster mạng , Vuốt là đỏ mọi khoảng cách", price: "250k", desc: "1ob", videoSrc: "video/10.mp4" }
    ],
    premium: [
      { id: 1, name: "ReGedit Vip", effect: "Tăng All Tác dụng , chức năng ae mong muốn", price: "300k", desc: "1ob", videoSrc: "video/11.mp4" },
      { id: 2, name: "AimLock Pro Vip", effect: "Make theo Thiết bị Code Chức năng ae mong muốn", price: "400k", desc: "1ob", videoSrc: "video/12.mp4" },
      { id: 3, name: "10 tệp file hỗ trợ + 5 dpi tiền", effect: "Cho ae tất cả dpi mà có all chức năng", price: "500k", desc: "1ob", videoSrc: "video/13.mp4" },
      { id: 4, name: "Nova App", effect: "sự kết hợp của 4 admin tdung cao", price: "Bảng giá key ib chi tiết", desc: "1ob", videoSrc: "video/14.mp4" }
    ]
  };

  const sCanvas = document.getElementById('sakuraCanvas');
  const sCtx = sCanvas.getContext('2d');
  let petals = [];

  class Petal {
    constructor() {
      this.x = Math.random() * sCanvas.width;
      this.y = Math.random() * sCanvas.height - sCanvas.height;
      this.w = Math.random() * 10 + 5;
      this.opacity = Math.random() * 0.6 + 0.3;
      this.speedX = Math.random() * 1 + 0.5;
      this.speedY = Math.random() * 1 + 1;
    }
    draw() {
      if (this.y > sCanvas.height || this.x > sCanvas.width) {
        this.y = -10;
        this.x = Math.random() * sCanvas.width;
      }
      sCtx.fillStyle = `rgba(255, 183, 197, ${this.opacity})`;
      sCtx.beginPath();
      sCtx.arc(this.x, this.y, this.w / 2, 0, Math.PI);
      sCtx.fill();
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
    }
  }

  function initSakura() {
    sCanvas.width = window.innerWidth;
    sCanvas.height = window.innerHeight;
    petals = Array.from({ length: 30 }, () => new Petal());
  }

  function animateSakura() {
    sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
    petals.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateSakura);
  }

  const nCanvas = document.getElementById('notifyCanvas');
  const nCtx = nCanvas.getContext('2d');
  let dots = [];

  function initDots() {
    nCanvas.width = window.innerWidth;
    nCanvas.height = window.innerHeight;
    dots = Array.from({ length: 50 }, () => ({
      x: Math.random() * nCanvas.width,
      y: Math.random() * nCanvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5
    }));
  }

  function drawDots() {
    nCtx.clearRect(0, 0, nCanvas.width, nCanvas.height);
    const primaryRgb = getComputedStyle(document.documentElement).getPropertyValue('--primary-rgb').trim();
    dots.forEach((d, i) => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > nCanvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > nCanvas.height) d.vy *= -1;
      nCtx.fillStyle = `rgba(${primaryRgb}, 0.6)`;
      nCtx.beginPath();
      nCtx.arc(d.x, d.y, 2, 0, Math.PI * 2);
      nCtx.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const d2 = dots[j];
        const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
        if (dist < 100) {
          nCtx.strokeStyle = `rgba(${primaryRgb}, ${1 - dist / 100})`;
          nCtx.beginPath();
          nCtx.moveTo(d.x, d.y);
          nCtx.lineTo(d2.x, d2.y);
          nCtx.stroke();
        }
      }
    });
    requestAnimationFrame(drawDots);
  }

  window.showPanel = (type) => {
    const container = document.getElementById('product-container');
    document.querySelectorAll('.tab-btn').forEach(b => {
      const text = b.innerText.toLowerCase();
      b.classList.toggle('active',
        (type === 'standard' && text.includes('thường')) ||
        (type === 'vip' && text.includes('vip')) ||
        (type === 'premium' && text.includes('premium'))
      );
    });

    container.innerHTML = products[type].map(p => `
      <div class="prod-card">
        <div class="prod-info">
          <div class="prod-name">${p.name}</div>
          <div class="prod-effect">${p.effect}</div>
          <div class="price">${p.price} <span class="price-desc">/ ${p.desc}</span></div>
        </div>
        <button class="buy-btn" onclick="openDetailPopup('${type}', ${p.id})">XEM CHI TIẾT SẢN PHẨM</button>
      </div>
    `).join('');
  };

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }

  window.openDetailPopup = (type, id) => {
    const product = products[type].find(p => p.id === id);
    if (!product) return;

    document.getElementById('detailTitle').innerHTML = 
      `${product.name} <small style="font-size:15px;color:#aaa;display:block;margin-top:4px;">${product.price}</small>`;

    const videoEl = document.getElementById('detailVideo');
    videoEl.src = product.videoSrc;
    videoEl.load();

    document.getElementById('detailPopup').classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeDetailPopup = () => {
    const popup = document.getElementById('detailPopup');
    popup.classList.remove('active');
    const videoEl = document.getElementById('detailVideo');
    videoEl.pause();
    videoEl.src = '';
    document.body.style.overflow = '';
  };

  window.buyFromDetail = () => {
    closeDetailPopup();
    openAdminPopup();
  };

  window.openBankPopup = () => {
    const popup = document.getElementById('bankPopup');
    if (popup) popup.classList.add('active');
  };

  window.closeBankPopup = () => {
    const popup = document.getElementById('bankPopup');
    if (popup) popup.classList.remove('active');
  };

  window.openAdminPopup = () => {
    const popup = document.getElementById('adminPopup');
    const loading = document.getElementById('adminLoadingBox');
    const box = document.getElementById('adminInfoBox');
    popup.classList.remove('hidden');
    loading.style.display = 'block';
    box.style.display = 'none';
    setTimeout(() => {
      loading.style.display = 'none';
      box.style.display = 'block';
    }, 1500);
  };

  window.closeAdminPopup = () => {
    const popup = document.getElementById('adminPopup');
    popup.classList.add('hidden');
    document.getElementById('adminLoadingBox').style.display = 'block';
    document.getElementById('adminInfoBox').style.display = 'none';
  };

  window.copyBankInfo = () => {
    const bankNumber = '19244941';
    navigator.clipboard.writeText(bankNumber).then(() => {
      showToast('Sao chép thành công!');
    }).catch(() => {
      const textarea = document.createElement('textarea');
      textarea.value = bankNumber;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('Sao chép thành công!');
    });
  };

  const themeColors = [ 
    { name: 'Hồng', h: 335, s: 100, l: 55, rgb: '255, 45, 135' },
    { name: 'Đỏ', h: 0, s: 100, l: 55, rgb: '255, 0, 0' },
    { name: 'Cam', h: 30, s: 100, l: 55, rgb: '255, 128, 0' },
    { name: 'Vàng', h: 60, s: 100, l: 55, rgb: '255, 255, 0' },
    { name: 'Lục', h: 120, s: 100, l: 55, rgb: '0, 255, 0' },
    { name: 'Lam', h: 200, s: 100, l: 55, rgb: '0, 128, 255' },
    { name: 'Tím', h: 280, s: 100, l: 55, rgb: '128, 0, 255' }
  ];

  let themeIndex = 0;

  function hslToRgb(h, s, l) {
    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }

  window.cycleTheme = () => {
    themeIndex = (themeIndex + 1) % themeColors.length;
    const color = themeColors[themeIndex];
    const root = document.documentElement;

    root.style.setProperty('--primary-h', color.h);
    root.style.setProperty('--primary-s', color.s + '%');
    root.style.setProperty('--primary-l', color.l + '%');
    root.style.setProperty('--primary', `hsl(${color.h}, ${color.s}%, ${color.l}%)`);
    root.style.setProperty('--primary-rgb', color.rgb);
    root.style.setProperty('--primary-dark', `hsl(${color.h}, 80%, 40%)`);

    const neonH = (color.h + 180) % 360;
    root.style.setProperty('--neon-h', neonH);
    root.style.setProperty('--neon', `hsl(${neonH}, 100%, 60%)`);
    
    const neonRgbArr = hslToRgb(neonH / 360, 1, 0.6);
    root.style.setProperty('--neon-rgb', `${neonRgbArr[0]}, ${neonRgbArr[1]}, ${neonRgbArr[2]}`);

    document.getElementById('themeStatus').innerText = color.name;
  };

  const playlist = [
    { title: "Trước Khi Tuổi Trẻ Này Đóng Lối ( Ngắn - Dick - Xám )", src: "music/1.mp3" },
    { title: "Ghé Qua ( Pc - Dick - Tofutns )", src: "music/2.mp3" },
    { title: "Khi Cơn Mưa Dần Phai ( Tez - Myra )", src: "music/3.mp3" },
    { title: "Mưa Cứ Rơi ( Mr.A - Wxrdie )", src: "music/4.mp3" },
    { title: "Ở Lại ( Dick )", src: "music/5.mp3" }
  ];

  let currentTrack = 0;
  let isPlaying = false;
  const audio = new Audio();
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const songTitle = document.getElementById('songTitle');

  function loadTrack(index) {
    if (playlist.length === 0) return;
    const track = playlist[index];
    audio.src = track.src;
    songTitle.textContent = `🎵 ${track.title}`;
    audio.load();
    if (isPlaying) audio.play().catch(() => {});
  }

  function togglePlay() {
    if (!audio.src) loadTrack(currentTrack);
    isPlaying ? audio.pause() : audio.play().catch(() => {});
    isPlaying = !isPlaying;
    playPauseBtn.innerHTML = isPlaying ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
  }

  function nextTrack() { currentTrack = (currentTrack + 1) % playlist.length; loadTrack(currentTrack); }
  function prevTrack() { currentTrack = (currentTrack - 1 + playlist.length) % playlist.length; loadTrack(currentTrack); }

  playPauseBtn.addEventListener('click', togglePlay);
  nextBtn.addEventListener('click', nextTrack);
  prevBtn.addEventListener('click', prevTrack);
  audio.addEventListener('ended', nextTrack);

  if (playlist.length > 0) loadTrack(0);

  document.addEventListener('DOMContentLoaded', () => {
    const detailPopup = document.getElementById('detailPopup');
    const bankPopup = document.getElementById('bankPopup');

    if (detailPopup) detailPopup.addEventListener('click', e => { if (e.target === detailPopup) closeDetailPopup(); });
    if (bankPopup) bankPopup.addEventListener('click', e => { if (e.target === bankPopup) closeBankPopup(); });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDetailPopup();
        closeBankPopup();
      }
    });
  });

  window.onload = () => {
    initDots();
    drawDots();
    initSakura();
    animateSakura();

    document.getElementById('progressBar').style.width = '100%';

    setTimeout(() => {
      document.getElementById('notifyOverlay').classList.add('hidden');
      document.getElementById('shopContent').classList.remove('hidden');
      showPanel('standard');
    }, 3000);
  };

  window.onresize = () => {
    initDots();
    initSakura();
  };
})();