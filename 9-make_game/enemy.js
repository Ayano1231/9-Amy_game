const MAX_ENEMIES = 8;   // 敵は、同時にこの数まで
 
// 敵：作る・入れる・動かす・踏まれたら倒す・描く
function createEnemy(x, vx) {
  const colors = [
    "#ff6b6b", // 赤
    "#6bf5ff", // 水色
    "#ffe66d", // 黄色
    "#a78bfa", // 紫
    "#7bed9f", // 緑
    "#ff9ff3"  // ピンク
  ];
  return { x: x, y: floor.y - 32, w: 32, h: 32, vx: vx, alive: true , color: colors[Math.floor(Math.random() * colors.length)] };
}

let enemies = [];
let spawnTimer = 0;   // 敵を出すタイマー
let nextSpawn = 2;    // 次の敵を出すまでの時間（秒）
// 最初の敵を入れ直す（★ main.js の resetGame から呼ばれる）
function resetEnemies() {
  enemies = [];
enemies.push(createEnemy(200, 80));
enemies.push(createEnemy(380, -120));
enemies.push(createEnemy(540, 60));
 spawnTimer = 0;
  nextSpawn = 2;
}
// 敵を時間で出す（タイマーの形・くり返す）
function spawnEnemies(dt) {
  spawnTimer = spawnTimer + dt;
  if (spawnTimer >= nextSpawn) {
    if (enemies.length < MAX_ENEMIES) {
      // 左の端か右の端か、くじで決める
      if (Math.random() < 0.5) {
        enemies.push(createEnemy(0, 100));                    // 左の端から、右へ
      } else {
        enemies.push(createEnemy(canvas.width - 32, -100));   // 右の端から、左へ
      }
    }
    spawnTimer = 0;
    nextSpawn = 1 + Math.random() * 2;   // 次は 1〜3 秒のどれか
  }
}
 
function updateEnemies(dt) {
  for (const enemy of enemies) {
    enemy.x = enemy.x + enemy.vx * dt;
    if (enemy.x < 0) {
      enemy.x = 0;
      enemy.vx = -enemy.vx;
    }
    if (enemy.x + enemy.w > canvas.width) {
      enemy.x = canvas.width - enemy.w;
      enemy.vx = -enemy.vx;
    }
  }
}

function collideWithEnemies(prevBottom) {
  for (const enemy of enemies) {
    if (aabb(player, enemy) && prevBottom <= enemy.y && player.vy > 0) {
      enemy.alive = false;
      player.vy = -JUMP_SPEED / 2;

      stretchTimer = 0.2; // 着地した瞬間に伸び縮み開始
       score = score + 1;              // 点数を足す（★ main.js の score を書き換える）
      } else if (aabb(player, enemy) && player.hitTimer <= 0) {
      player.hp = player.hp - 1;      // 横から当たった：HP を減らす（★ player.js の値を書き換える）
      player.hitTimer = HIT_TIME;     // しばらく当たらない 
    }
  }
  enemies = enemies.filter((enemy) => enemy.alive);
}

function drawEnemies() {
  for (const enemy of enemies) {
    ctx.fillStyle = enemy.color;
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }

  ctx.fillStyle = "#e8eeff";
  ctx.fillText("敵 = " + enemies.length, 10, 40);
}