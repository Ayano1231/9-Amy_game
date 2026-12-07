
// 盾：プレイヤーの周りを回転する

const SHIELD_RADIUS = 48;  // プレイヤーから盾までの距離
const SHIELD_SIZE = 20;    // 盾の大きさ
const SHIELD_SPEED = 3;    // 回転する速さ（ラジアン/秒）

let shieldAngle = 0;

// ゲーム開始時に盾の角度をリセット
function resetShield() {
  shieldAngle = 0;
}

// 盾を回転させる
function updateShield(dt) {
  shieldAngle += SHIELD_SPEED * dt;
}

// 盾の位置と大きさを取得
function getShieldRect() {
  const cx = player.x + player.w / 2;
  const cy = player.y + player.h / 2;

  const x = cx + Math.cos(shieldAngle) * SHIELD_RADIUS;
  const y = cy + Math.sin(shieldAngle) * SHIELD_RADIUS;

  return {
    x: x - SHIELD_SIZE / 2,
    y: y - SHIELD_SIZE / 2,
    w: SHIELD_SIZE,
    h: SHIELD_SIZE
  };
}

// 盾と敵の当たり判定
function collideWithShield() {
  const shield = getShieldRect();

  for (const enemy of enemies) {
    if (enemy.alive && aabb(shield, enemy)) {
      enemy.alive = false;
      score += 1;
    }
  }

  // 倒された敵を配列から取り除く
  enemies = enemies.filter(enemy => enemy.alive);
}

// 盾を描く
function drawShield() {
  const shield = getShieldRect();

  ctx.save();
  ctx.translate(
    shield.x + SHIELD_SIZE / 2,
    shield.y + SHIELD_SIZE / 2
  );
  ctx.rotate(shieldAngle);

  ctx.fillStyle = "#7ef5e1";
  ctx.fillRect(
    -SHIELD_SIZE / 2,
    -SHIELD_SIZE / 2,
    SHIELD_SIZE,
    SHIELD_SIZE
  );

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.strokeRect(
    -SHIELD_SIZE / 2,
    -SHIELD_SIZE / 2,
    SHIELD_SIZE,
    SHIELD_SIZE
  );

  ctx.restore();
}
