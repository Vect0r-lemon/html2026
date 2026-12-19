// ========== 1. banner 自动轮播 + 圆点切换 ==========
var slides = document.querySelectorAll(".banner .slide");
var dots = document.querySelectorAll(".dots li");
var idx = 0, timer = null;

function show(n) {
  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    dots[i].classList.remove("active");
  }
  slides[n].classList.add("active");
  dots[n].classList.add("active");
  idx = n;
}
function next() { show((idx + 1) % slides.length); }
function start() { timer = setInterval(next, 3000); }

for (var i = 0; i < dots.length; i++) {
  dots[i].index = i;
  dots[i].onclick = function () {
    show(this.index);
    clearInterval(timer);
    start();
  };
}
start();

// ========== 2. 通告栏文字轮播 ==========
var roll = document.querySelector(".roll");
if (roll) {
  setInterval(function () {
    var first = roll.firstElementChild;
    if (!first) return;
    roll.removeChild(first);
    roll.appendChild(first);
  }, 2000);
}

// ========== 3. 导航点击提示 ==========
var navItems = document.querySelectorAll(".nav a");
for (var j = 0; j < navItems.length; j++) {
  navItems[j].onclick = function (e) {
    e.preventDefault();
    alert("即将进入：" + this.innerText);
  };
}

// ========== 4. 视频随机播放 + 自动播放 + 声音处理 ==========
var heroVideo = document.getElementById("heroVideo");
var soundTip = document.getElementById("soundTip");
var vList = ["video/5t5.mp4", "video/dank1ng.mp4"];
var vIndex = Math.floor(Math.random() * vList.length);

function playHero(i) {
  vIndex = i;
  heroVideo.src = vList[i];
  heroVideo.muted = false;
  var p = heroVideo.play();
  if (p && p.catch) {
    p.catch(function () {
      heroVideo.muted = true;
      heroVideo.play();
      soundTip.style.display = "block";
    });
  }
}

if (heroVideo) {
  playHero(vIndex);

  heroVideo.addEventListener("ended", function () {
    playHero((vIndex + 1) % vList.length);
  });

  document.addEventListener("click", function () {
    if (heroVideo.muted) {
      heroVideo.muted = false;
      soundTip.style.display = "none";
    }
  });
}