let timerInterval;
let startTime;
let targetTime; // 動態生成目標時間
const tolerance = 0.1; // 誤差範圍 +-0.1

const timerDisplay = document.getElementById("timer");
const targetDisplay = document.getElementById("targetTime");
const resultDisplay = document.getElementById("result");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const steak = document.getElementById("steak");

// 一開始牛排顯示全生
steak.style.background = "#ED7668";

// modal 控制
const introModal = document.getElementById("introModal");
const closeIntro = document.getElementById("closeIntro");
closeIntro.addEventListener("click", () => {
  introModal.style.display = "none";
});

startBtn.addEventListener("click", startGame);
stopBtn.addEventListener("click", stopGame);

function startGame() {
  resultDisplay.textContent = "";

  // 隨機生成目標時間 5~15 秒
  targetTime = Math.random() * 10 + 5;  // 先存數字
  targetDisplay.textContent = targetTime.toFixed(2); // 顯示

  startTime = Date.now();
  startBtn.disabled = true;
  stopBtn.disabled = false;

  // 遊戲剛開始牛排全生
  steak.style.background = "#ED7668";

  // 碼表開始
  timerInterval = setInterval(() => {
    const elapsed = (Date.now() - startTime) / 1000;
    timerDisplay.textContent = elapsed.toFixed(2);

    // 牛排顏色判斷
    if (elapsed < targetTime / 2) {
      // 全生到半熟前
      steak.style.background = "#ED7668";
    } else if (elapsed < targetTime - tolerance) {
      // 半熟
      steak.style.background = "#D23E19";
    } else if (elapsed <= targetTime + tolerance) {
      // 完美
      steak.style.background = "#9B2012";
    } else {
      // 燒焦
      steak.style.background = "#370606";
    }

  }, 10);
}

function stopGame() {
  clearInterval(timerInterval);
  stopBtn.disabled = true;
  startBtn.disabled = false;

  // 直接使用碼表顯示的時間
  const elapsed = parseFloat(timerDisplay.textContent);

  const diff = Math.abs(elapsed - targetTime);

  if (diff <= tolerance) {
    resultDisplay.textContent = `🎉 完美！你的牛排煎得剛剛好 (${elapsed.toFixed(2)}s)`;
    resultDisplay.style.color = "green";
  } else if (elapsed < targetTime) {
    resultDisplay.textContent = `🥩 太生了！ (${elapsed.toFixed(2)}s)`;
    resultDisplay.style.color = "orange";
  } else {
    resultDisplay.textContent = `🔥 燒焦了！ (${elapsed.toFixed(2)}s)`;
    resultDisplay.style.color = "red";
  }
}
