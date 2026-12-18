// 敵：作る・入れる・動かす・描く（足すものの形）

const MAX_ENEMIES = 5;   // 敵は、同時にこの数まで

// ① 作る：敵を1体作って返す関数（呼ぶたびに、新しい敵が1体できる）
 
function createEnemy(x, vx,type,maxX,minX) {
  return { x: x, y: floor.y - 32, w: 32, h: 32, vx: vx,vy:0, alive: true,type:type  // 敵の移動可能範囲
    ,minX: Math.min(minX, maxX),
     maxX: Math.max(minX, maxX)
  }; 
};


//7-6

function resetEnemies() {
  enemies = [];

  // 0〜9マス：敵なし

  // 10〜19マス：敵2体
enemies.push(createEnemy(12 * TILE, 80, "LoopJamp",
    10 * TILE, 20 * TILE));
enemies.push(createEnemy(17 * TILE, -80, "none",
    10 * TILE, 20 * TILE));

  // 20〜29マス：敵3体
enemies.push(createEnemy(22 * TILE, 80, "LoopJamp",
    20 * TILE, 30 * TILE));
enemies.push(createEnemy(25 * TILE, -100, "none",
    20 * TILE, 30 * TILE));
enemies.push(createEnemy(28 * TILE, 60, "LoopJamp",
    20 * TILE, 30 * TILE));

  // 30〜39マス：敵3体
enemies.push(createEnemy(32 * TILE, 100, "none",
    30 * TILE, 40 * TILE));
enemies.push(createEnemy(35 * TILE, -100, "LoopJamp",
    30 * TILE, 40 * TILE));
enemies.push(createEnemy(38 * TILE, 120, "LoopJamp",
    30 * TILE, 40 * TILE));

  spawnTimer = 0;
  nextSpawn = 2;
}



// ③ 動かす：配列の敵を1体ずつ取り出して、同じ処理をする
function updateEnemies(dt) {
  for (const enemy of enemies) {

    // 倒された敵は動かさない
    if (!enemy.alive) continue;

    // ① 敵を左右に移動
 // 移動前のX座標を保存
const oldX = enemy.x;

// 敵を横方向へ移動
enemy.x += enemy.vx * dt;

// ブロックとの横方向の衝突判定
for (const block of blocksOf()) {

    // 敵とブロックの高さが重なっているか
    const overlapY =
        enemy.y < block.y + block.h &&
        enemy.y + enemy.h > block.y;

    if (!overlapY) continue;

    // 右からではなく、左側から壁にぶつかった場合
    if (
        enemy.vx > 0 &&
        oldX + enemy.w <= block.x &&
        enemy.x + enemy.w >= block.x
    ) {
        enemy.x = block.x - enemy.w;
        enemy.vx = -Math.abs(enemy.vx);
        break;
    }

    // 右側から壁にぶつかった場合
    if (
        enemy.vx < 0 &&
        oldX >= block.x + block.w &&
        enemy.x <= block.x + block.w
    ) {
        enemy.x = block.x + block.w;
        enemy.vx = Math.abs(enemy.vx);
        break;
    }
}
    // 左端で反転
if (enemy.x <= enemy.minX) {
    enemy.x = enemy.minX;
    enemy.vx = Math.abs(enemy.vx);
}
// 右端で反転
else if (enemy.x + enemy.w >= enemy.maxX) {
    enemy.x = enemy.maxX - enemy.w;
    enemy.vx = -Math.abs(enemy.vx);
}

    // ④ ジャンプする敵
    if (enemy.type === "LoopJamp") {

  // 移動前のY座標
  const oldY = enemy.y;

  // 重力と上下移動
  enemy.vy += GRAVITY * dt;
  enemy.y += enemy.vy * dt;

  // ブロックの上に着地したか調べる
  if (enemy.vy > 0) {

    for (const block of blocksOf()) {

      const overlapX =
        enemy.x < block.x + block.w &&
        enemy.x + enemy.w > block.x;

      const landed =
        oldY + enemy.h <= block.y &&
        enemy.y + enemy.h >= block.y;

      if (overlapX && landed) {
        enemy.y = block.y - enemy.h;
        enemy.vy = -JUMP_SPEED;
        break;
      }
    }
  }

  // 通常の床でもジャンプ
  if (enemy.y + enemy.h >= floor.y) {
    enemy.y = floor.y - enemy.h;
    enemy.vy = -JUMP_SPEED;
  }
}
  }
}

// プレイヤーとぶつかったとき：上から落ちてきたときだけ、敵を倒す
function collideWithEnemies(prevBottom) {
  for (const enemy of enemies) {
    if (aabb(player, enemy) && prevBottom <= enemy.y && player.vy > 0) {
      enemy.alive = false;            // 倒した（状態を書き換える）
      player.vy = -JUMP_SPEED / 2;    // 踏んだら、少し跳ねる

      score = score + 1;              // 点数を足す（★ main.js の score を書き換える）

       } else if (aabb(player, enemy) && player.hitTimer <= 0) {
      player.hp = player.hp - 1;      // 横から当たった：HP を減らす（★ player.js の値を書き換える）
      player.hitTimer = HIT_TIME;     // しばらく当たらない
    }
    
  }
  enemies = enemies.filter((enemy) => enemy.alive);   // 生きている敵だけを残す enemies.filter((enemy) => enemy.alive);   // 生きている敵だけを残す
}


// ④ 描く：配列の敵を1体ずつ取り出して描く
function drawEnemies() {
  
  for (const enemy of enemies) {
    if(enemy.type==="LoopJamp"){
  ctx.fillStyle = "#6b97ff";}
  else{
    ctx.fillStyle = "#f2ff00";
  }
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }
  
   
}
