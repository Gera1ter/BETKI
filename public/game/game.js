const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreElement =
    document.getElementById("score");
const controlButton =
    document.getElementById("controlButton");
const modeText =
    document.getElementById("modeText");
const footerMode =
    document.getElementById("footerMode");
const controlHint =
    document.getElementById("controlHint");
const status =
    document.getElementById("status");
// ==============================
// CANVAS
// ==============================
function resizeCanvas() {
    const rect =
        canvas.getBoundingClientRect();
    canvas.width =
        rect.width * devicePixelRatio;
    canvas.height =
        rect.height * devicePixelRatio;
    ctx.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0
    );
}
resizeCanvas();
window.addEventListener(
    "resize",
    resizeCanvas
);
let width = 0;
let height = 0;
function updateSize() {
    const rect =
        canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
}
updateSize();
window.addEventListener(
    "resize",
    updateSize
);
// ==============================
// GAME STATE
// ==============================
let score = 0;
let gameSpeed = 3;
let frame = 0;
let gameOver = false;
let restartTimer = 0;
// ==============================
// CONTROL MODE
// ==============================
// true  = AI
// false = PLAYER
let autoPlay = true;
// ==============================
// PLAYER
// ==============================
const player = {
    x: 0,
    y: 0,
    size: 14,
    targetX: 0,
    speed: 0.12
};
function resetPlayer() {
    player.x =
        width / 2;
    player.y =
        height - 45;
    player.targetX =
        player.x;
}
resetPlayer();
// ==============================
// PLAYER CONTROL
// ==============================
function setPlayerTarget(clientX) {
    const rect =
        canvas.getBoundingClientRect();
    player.targetX =
        clientX - rect.left;
    player.targetX =
        Math.max(
            player.size,
            Math.min(
                width - player.size,
                player.targetX
            )
        );
}
// Mouse
canvas.addEventListener(
    "mousemove",
    (event) => {
        if (!autoPlay) {
            setPlayerTarget(
                event.clientX
            );
        }
    }
);
// Touch
canvas.addEventListener(
    "touchmove",
    (event) => {
        if (!autoPlay) {
            event.preventDefault();
            setPlayerTarget(
                event.touches[0].clientX
            );
        }
    },
    { passive: false }
);
// ==============================
// TAKE CONTROL
// ==============================
function takeControl() {
    if (!autoPlay) {
        return;
    }
    autoPlay = false;
    player.targetX =
        player.x;
    updateControlUI();
}
// ==============================
// RETURN TO AUTO
// ==============================
function returnToAuto() {
    if (autoPlay) {
        return;
    }
    autoPlay = true;
    player.targetX =
        player.x;
    updateControlUI();
}
// ==============================
// TOGGLE CONTROL
// ==============================
function toggleControl() {
    if (autoPlay) {
        takeControl();
    } else {
        returnToAuto();
    }
}
// ==============================
// CONTROL BUTTON
// ==============================
controlButton.addEventListener(
    "click",
    toggleControl
);
// ==============================
// CLICK GAME TO TAKE CONTROL
// ==============================
canvas.addEventListener(
    "click",
    () => {
        if (autoPlay) {
            takeControl();
        }
    }
);
// ==============================
// UI
// ==============================
function updateControlUI() {
    if (autoPlay) {
        // STATUS
        modeText.textContent =
            "AUTOPLAY";
        status.classList.remove(
            "player"
        );
        // BUTTON
        controlButton.textContent =
            "🎮 TAKE CONTROL";
        controlButton.classList.remove(
            "player-mode"
        );
        // FOOTER
        footerMode.textContent =
            "AUTONOMOUS MODE";
        // HINT
        controlHint.textContent =
            "CLICK THE BUTTON OR GAME FIELD TO TAKE CONTROL";
        canvas.style.cursor =
            "default";
    }
    else {
        // STATUS
        modeText.textContent =
            "PLAYER CONTROL";
        status.classList.add(
            "player"
        );
        // BUTTON
        controlButton.textContent =
            "🤖 RETURN TO AUTO";
        controlButton.classList.add(
            "player-mode"
        );
        // FOOTER
        footerMode.textContent =
            "PLAYER MODE";
        // HINT
        controlHint.textContent =
            "MOVE YOUR MOUSE OR FINGER TO DODGE";
        canvas.style.cursor =
            "crosshair";
    }
}
updateControlUI();
// ==============================
// OBSTACLES
// ==============================
let obstacles = [];
function createObstacle() {
    const size =
        Math.random() * 18 + 12;
    obstacles.push({
        x:
            Math.random() *
            (width - size),
        y:
            -size,
        size:
            size,
        speed:
            gameSpeed +
            Math.random() * 2,
        color:
            Math.random() > 0.5
                ? "#a855f7"
                : "#ec4899"
    });
}
// ==============================
// AI AUTOPLAY
// ==============================
function updateAI() {
    const dangerDistance =
        120;
    let danger =
        obstacles.find(
            obstacle =>
                obstacle.y >
                    player.y -
                    dangerDistance &&
                obstacle.y <
                    player.y +
                    player.size &&
                obstacle.x <
                    player.x +
                    player.size +
                    30 &&
                obstacle.x +
                    obstacle.size >
                    player.x -
                    30
        );
    if (danger) {
        if (
            danger.x <
            player.x
        ) {
            player.targetX =
                Math.min(
                    width -
                    player.size,
                    player.x +
                    100 +
                    Math.random() *
                    80
                );
        }
        else {
            player.targetX =
                Math.max(
                    player.size,
                    player.x -
                    100 -
                    Math.random() *
                    80
                );
        }
    }
    else if (
        Math.random() <
        0.015
    ) {
        player.targetX =
            width * 0.2 +
            Math.random() *
            width * 0.6;
    }
}
// ==============================
// UPDATE
// ==============================
function update() {
    if (gameOver) {
        restartTimer--;
        if (
            restartTimer <= 0
        ) {
            restartGame();
        }
        return;
    }
    frame++;
    score += 0.1;
    gameSpeed +=
        0.0005;
    // ==========================
    // SPAWN
    // ==========================
    const spawnRate =
        Math.max(
            18,
            55 -
            Math.floor(
                score / 20
            )
        );
    if (
        frame %
        spawnRate === 0
    ) {
        createObstacle();
    }
    // ==========================
    // CONTROL
    // ==========================
    if (autoPlay) {
        updateAI();
    }
    player.x +=
        (
            player.targetX -
            player.x
        ) *
        player.speed;
    // ==========================
    // KEEP PLAYER INSIDE
    // ==========================
    player.x =
        Math.max(
            player.size,
            Math.min(
                width -
                player.size,
                player.x
            )
        );
    // ==========================
    // OBSTACLES
    // ==========================
    obstacles.forEach(
        obstacle => {
            obstacle.y +=
                obstacle.speed;
        }
    );
    obstacles =
        obstacles.filter(
            obstacle =>
                obstacle.y <
                height + 40
        );
    // ==========================
    // COLLISION
    // ==========================
    for (
        const obstacle
        of obstacles
    ) {
        const padding = 3;
        if (
            player.x -
            player.size / 2
            <
            obstacle.x +
            obstacle.size -
            padding &&
            player.x +
            player.size / 2
            >
            obstacle.x +
            padding &&
            player.y -
            player.size / 2
            <
            obstacle.y +
            obstacle.size -
            padding &&
            player.y +
            player.size / 2
            >
            obstacle.y +
            padding
        ) {
            gameOver = true;
            restartTimer = 90;
        }
    }
    // ==========================
    // SCORE
    // ==========================
    scoreElement.textContent =
        Math.floor(score)
            .toString()
            .padStart(
                4,
                "0"
            );
}
// ==============================
// DRAW PLAYER
// ==============================
function drawPlayer() {
    ctx.save();
    ctx.translate(
        player.x,
        player.y
    );
    ctx.rotate(
        Math.PI
    );
    ctx.shadowBlur = 20;
    ctx.shadowColor =
        "#22d3ee";
    ctx.fillStyle =
        "#22d3ee";
    ctx.beginPath();
    ctx.moveTo(
        0,
        -player.size
    );
    ctx.lineTo(
        player.size / 1.5,
        player.size
    );
    ctx.lineTo(
        -player.size / 1.5,
        player.size
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}
// ==============================
// DRAW OBSTACLE
// ==============================
function drawObstacle(
    obstacle
) {
    ctx.save();
    ctx.shadowBlur = 14;
    ctx.shadowColor =
        obstacle.color;
    ctx.fillStyle =
        obstacle.color;
    ctx.fillRect(
        obstacle.x,
        obstacle.y,
        obstacle.size,
        obstacle.size
    );
    ctx.restore();
}
// ==============================
// DRAW
// ==============================
function draw() {
    ctx.clearRect(
        0,
        0,
        width,
        height
    );
    obstacles.forEach(
        drawObstacle
    );
    drawPlayer();
    // ==========================
    // GAME OVER FLASH
    // ==========================
    if (gameOver) {
        ctx.fillStyle =
            "rgba(236, 72, 153, 0.12)";
        ctx.fillRect(
            0,
            0,
            width,
            height
        );
    }
}
// ==============================
// RESTART
// ==============================
function restartGame() {
    obstacles = [];
    score = 0;
    gameSpeed = 3;
    frame = 0;
    gameOver = false;
    resetPlayer();
}
// ==============================
// GAME LOOP
// ==============================
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(
        gameLoop
    );
}
gameLoop();
