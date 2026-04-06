let img_navbar;
let img_adBanner;
let img_product;
let img_gnb;
let img_aiIcon;

// 상태값 (0 = 메인, 1 = AI 화면)
let state = 0;

function preload() {
  img_navbar = loadImage("01_NavBar.png");
  img_adBanner = loadImage("02_AdBanner.png");
  img_product = loadImage("03_Product.png");
  img_gnb = loadImage("04_GNB.png");
  img_aiIcon = loadImage("05_ai_icon.png");
}

function setup() {
  createCanvas(393, 852);
}

function draw() {
  background(255);

  // 공통 UI (항상 그림)
  image(img_navbar, 0, 0, 393, 128);
  image(img_adBanner, 0, 128, 393, 284);
  image(img_product, 0, 412, 393, 440);
  image(img_gnb, 0, 792, 393, 60);

  // 상태에 따라 화면 다르게 표현
  if (state == 1) {
    // (초록 오버레이)
    fill(0, 255, 0, 80);
    rect(0, 412, 393, 440);
  }

  // AI 버튼
  image(img_aiIcon, 320, 688, 60, 60);
}

// 클릭 이벤트
function mouseClicked() {

  // AI 아이콘 클릭 영역
  if (mouseX >= 320 && mouseX <= 380) {
    if (mouseY >= 688 && mouseY <= 748) {

      // 상태 토글
      if (state == 0) {
        state = 1;
      } else {
        state = 0;
      }

    }
  }

}