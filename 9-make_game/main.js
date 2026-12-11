let gameState = "title";   // ゲーム全体の状態
let score = 0;             // 点数

// ゲームを最初の値に戻す
function resetGame() {
  resetPlayer();
  resetEnemies();
  resetBars();             // 9-5
  resetBullets();            // １０-５
   resetChasers();            // １０-６
  resetShield();  // ← 追加
  score = 0;
}

// 始める：最初の値に戻してから、プレイ中にする
function startGame() {
  console.log("開始");
  resetGame();
  console.log("終了");
  gameState = "play";
  console.log(gameState);
}

// ゲーム全体のキーボードイベント処理
document.addEventListener("keydown", (e) => {
  if (e.code === "Enter" && (gameState === "title" || gameState === "gameover")) {
    startGame();
  }

  if (e.code === "KeyP") {
    if (gameState === "play") {
      gameState = "pause";
    } else if (gameState === "pause") {
      gameState = "play";
    }
  }
});

// タイトルとゲームオーバーでは、クリックでも始められる
canvas.addEventListener("pointerdown", () => {
  if (gameState === "title" || gameState === "gameover") {
    startGame();
  }
});

// 全体の流れ：動かす → 当たり判定 → 描く
function update(dt) {
  if (gameState !== "play") {
    return;
  }

  const prevBottom = player.y + player.h;
  updatePlayer(dt);
  spawnEnemies(dt);
  updateEnemies(dt);
  collideWithEnemies(prevBottom);
  updateBars(dt);           // 9-5
  updateShield(dt);       // 盾を回転
  collideWithShield();    // 盾と敵の当たり判定
  collideWithBars();  
  updateBullets(dt);        // １０-５ 
  updateChasers(dt);        // １０-６
  collideBullets();         // １０-５
  collideWithChasers();     // １０-６
  if (player.hp <= 0) {
    gameState = "gameover";
  }
}

// 画面のまん中に文字を書く
function drawMessage(text, sub) {
  ctx.fillStyle = "#E8EEFF";
  ctx.textAlign = "center";
  ctx.font = "32px sans-serif";
  ctx.fillText(text, canvas.width / 2, 150);
  ctx.font = "16px sans-serif";
  ctx.fillText(sub, canvas.width / 2, 190);
  ctx.textAlign = "left";
  ctx.font = "14px monospace";
}

// 点数とHP（HUD）
function drawHud() {
  ctx.fillStyle = "#E8EEFF";
  ctx.fillText("SCORE " + score, 500, 20);
  ctx.strokeStyle = "#E8EEFF";
  ctx.strokeRect(500, 30, 120, 12);
  ctx.fillStyle = "#7EF5E1";
  ctx.fillRect(500, 30, 120 * player.hp / MAX_HP, 12);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawStage();

  if (gameState === "title") {
    drawMessage("hopping box", "Enter で始める");
    drawAim();
    return;
  }

  drawEnemies();
  drawPlayer();
  drawShield();           // 盾を描画
  drawCannon();             // 9-6
  drawBullets();            // １０-５
  drawChasers();            // １０-６
  drawHud();
  drawBars();               // 9-5
  

  if (gameState === "pause") {
    drawMessage("PAUSE", "P でつづける");
  }

  if (gameState === "gameover") {
    drawMessage("GAME OVER", "Enter でもう一度");
  }

  drawAim();
}

let last = performance.now();

function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.033);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);