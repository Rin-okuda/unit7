// 敵を倒したときの爆発エフェクト

let effects = [];

// エフェクトを作る
function createEffect(x, y) {
  const particles = [];

  for (let i = 0; i < 12; i++) {
    const angle = Math.PI * 2 * i / 12;
    const speed = 60 + Math.random() * 100;

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.4
    });
  }

  effects.push(...particles);
}

// エフェクトを動かす
function updateEffects(dt) {
  for (const p of effects) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
  }

  effects = effects.filter(p => p.life > 0);
}

// エフェクトを描く
function drawEffects() {
  for (const p of effects) {
    ctx.fillStyle = "#ffb347";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// リセット
function resetEffects() {
  effects = [];
}