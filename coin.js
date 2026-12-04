// 振り子のように揺れるトゲつきボール（ひもなし）

let time = 0;

// トゲつきボール
const coin = {
    x: 120,              // 揺れの中心X座標
    baseY: 200,          // 揺れの基準Y座標
    amp: Math.PI / 4,    // 左右の最大角度（45度）
    length: 100,         // 振り子の移動半径
    speed: 3,            // 揺れる速さ
    r: 12                // ボールの半径
};



// 時間の更新
function updatecoin(dt) {
    time += dt;
}

// 描画
function drawcoin() {

    // ① 振り子の角度
    const angle = Math.sin(time * coin.speed) * coin.amp;

    // ② 振り子のように弧を描く座標
    const x = coin.x + Math.sin(angle) * coin.length;
    const y = coin.baseY + coin.length * (1 - Math.cos(angle));

    // ③ トゲの描画
    ctx.fillStyle = "#888888";

    const spikeCount = 8;  // トゲの数

    for (let i = 0; i < spikeCount; i++) {

        const a = i * Math.PI * 2 / spikeCount;

        ctx.beginPath();

        // トゲの左側
        ctx.moveTo(
            x + Math.cos(a - 0.3) * coin.r,
            y + Math.sin(a - 0.3) * coin.r
        );

        // トゲの先端
        ctx.lineTo(
            x + Math.cos(a) * (coin.r + 12),
            y + Math.sin(a) * (coin.r + 12)
        );

        // トゲの右側
        ctx.lineTo(
            x + Math.cos(a + 0.3) * coin.r,
            y + Math.sin(a + 0.3) * coin.r
        );

        ctx.closePath();
        ctx.fill();
    }

    // ④ 中心の円
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(x, y, coin.r, 0, Math.PI * 2);
    ctx.fill();

    
}