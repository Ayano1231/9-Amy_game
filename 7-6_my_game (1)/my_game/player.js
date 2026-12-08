
// プレイヤー：7-2の四角と状態ごとの色を使用（7-3・7-4の画像アニメは省略）
const GRAVITY = 2000;
const JUMP_SPEED = 700;
const MOVE_SPEED = 240;
const MAX_JUMPS = 2;
const FALL_GRAVITY_RATE = 2;
const MAX_HP = 4;             // HP の最大
const HIT_TIME = 1;           // 当たってから、当たらない時間（秒）

const player = { x: 80, y: 20, w: 32, h: 32, vx: 0, vy: 0, isGrounded: false, jumpsLeft: MAX_JUMPS, state: "idle", hp: MAX_HP, hitTimer: 0  };
// 最初の値に戻す（★ main.js の resetGame から呼ばれる）

function resetPlayer() {
  player.x = 80;
  player.y = 20;
  player.vx = 0;
  player.vy = 0;
  player.jumpsLeft = MAX_JUMPS;
  player.hp = MAX_HP;
  player.hitTimer = 0;
}
const STATE_COLORS = {
  idle: "#7ef5e1",
  run: "#6dd3ff",
  jump: "#ffd166",
  fall: "#ff9999"
};

const keys = {};
document.addEventListener("keydown", (e) => {
  keys[e.code] = true;
  if (e.code === "Space" && player.jumpsLeft > 0) {
    player.vy = -JUMP_SPEED;
    player.jumpsLeft = player.jumpsLeft - 1;
  }
});
document.addEventListener("keyup", (e) => {
  keys[e.code] = false;
});

function collideWithFloor() {
  if (player.y + player.h > floor.y) {
    player.y = floor.y - player.h;
    player.vy = 0;
    player.isGrounded = true;
    player.jumpsLeft = MAX_JUMPS;
  } else {
    player.isGrounded = false;
  }
}

function decideState() {
  if (!player.isGrounded) {
    if (player.vy < 0) {
      return "jump";
    }
    return "fall";
  }
  if (player.vx !== 0) {
    return "run";
  }
  return "idle";
}

function updatePlayer(dt) {
  player.vx = 0;
  if (keys["ArrowRight"]) {
    player.vx = MOVE_SPEED;
  }
  if (keys["ArrowLeft"]) {
    player.vx = -MOVE_SPEED;
  }
  player.x = player.x + player.vx * dt;
 // 当たらない時間（タイマーの形・続ける）：残っている間は、dt だけ減らす
  if (player.hitTimer > 0) {
    player.hitTimer = player.hitTimer - dt;
  }
    // 照準の向き：プレイヤーの中心から見たマウスの角度（９-６）
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;
  player.aim = Math.atan2(mouse.y - pcy, mouse.x - pcx);   // y の差が先
  const g = player.vy > 0 ? GRAVITY * FALL_GRAVITY_RATE : GRAVITY;
  player.vy = player.vy + g * dt;
  player.y = player.y + player.vy * dt;
  collideWithFloor();
  player.state = decideState();
}

function drawPlayer() {
  if (player.hitTimer > 0) {
    ctx.globalAlpha = 0.4;   // 当たらない時間は、半透明で描く
  }
  // 画像から1コマを切り出して描く（段は、今の状態で決まる）
  ctx.fillStyle = STATE_COLORS[player.state];
  ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.globalAlpha = 1;       // 半透明を元に戻す
  ctx.fillStyle = "#e8eeff";
  ctx.font = "14px monospace";
  ctx.fillText("vy = " + player.vy.toFixed(0) + "   jumpsLeft = " + player.jumpsLeft + "  hp = " + player.hp, 10, 20);
  ctx.fillText("aim = " + Math.round(player.aim * 180 / Math.PI), 10, 80);   // 照準の向き（度）（９-６
}
// 砲身を描く：照準の向きに回して描く（９-６）（★ main.js の draw から呼ばれる）
function drawCannon() {
  ctx.save();                                                       // 道具の今の状態を覚えておく
  ctx.translate(player.x + player.w / 2, player.y + player.h / 2);  // 原点をキャラの中心へ移す
  ctx.rotate(player.aim);                                           // 照準の向きだけ回す
  ctx.fillStyle = "#ffd166";
  ctx.fillRect(0, -3, 28, 6);                                       // 右向き（角度 0）に描く
  ctx.restore();                                                    // 道具の状態を元に戻す
}
