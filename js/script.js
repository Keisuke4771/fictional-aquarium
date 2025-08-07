const loading = document.querySelector('#loading');

window.addEventListener('load', () => {
  loading.classList.add('loaded');
});

$(function(){
  const $slides = $(".slideshow li");
  let timer;

  $slides.hide().css({position: "absolute", top: 0, left: 0});
  $slides.first().addClass("fade").show();

  function nextSlide() {
    const $now = $(".slideshow li.fade");
    const $next = $now.next().length ? $now.next() : $slides.first();
    $now.fadeOut(1000).removeClass("fade");
    $next.fadeIn(1000).addClass("fade");
  }
  function startTimer() {
    timer = setInterval(nextSlide, 4000);
  }
  startTimer();
  $slides.on("click", function(){
    nextSlide();
    clearInterval(timer);
    startTimer();
  });
});

const goodsList = document.querySelector("#goodsList");

const goodsData = [
  {
    img: "img/誕生日記念ストラップ.png",
    alt: "コウタ君ストラップ",
    name: "コウタ君記念ストラップ※期間限定",
    price: "¥500"
  },
  {
    img: "img/10枚入り.png",
    alt: "ナンヨウハギステッカー",
    name: "ナンヨウハギステッカー(10枚入り)",
    price: "¥300"
  },
  {
    img: "img/カクレクマノミバッジ.png",
    alt: "カクレクマノミバッジ",
    name: "カクレクマノミバッジ",
    price: "¥450"
  },
  {
    img: "img/お魚メモ帳.png",
    alt: "お魚メモ帳",
    name: "お魚メモ帳",
    price: "¥650"
  }
];

goodsData.forEach(item => {
  const li = document.createElement("li");
  li.innerHTML = `<div class="goods-card">
      <img src="${item.img}" alt="${item.alt}">
      <p class="goods-name">${item.name}</p>
      <p class="goods-price">${item.price}</p>
    </div>`;
  goodsList.appendChild(li);
});

const tel = document.querySelector(".number");
tel.addEventListener("click", (event) => {
  const callcheck = confirm("本当に電話をかけますか？");
  if (!callcheck) {
    event.preventDefault();
  }
});

const form = document.querySelector(".number");
form.addEventListener("click", () => {
  const complete = confirm("本当に電話をかけますか？");
});