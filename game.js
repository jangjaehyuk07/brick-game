const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;

// 패들
let paddleX = canvas.width / 2 - 40;
let paddleY = canvas.height - 20;
const paddleWidth = 80;
const paddleHeight = 15;

// 방향키
let keyLeft = false;
let keyRight = false;
let keyUp = false;
let keyDown = false;

// 랜덤 이동속도
let horizontalSpeed = 5;
let verticalSpeed = 2;

// 공


let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballDX = 3;
let ballDY = -3;
const ballRadius = 7;

// 벽돌
let bricks = [];
const brickRowCount = 6;
const brickColumnCount = 7;
const brickWidth = 55;
const brickHeight = 25;
const brickPadding = 5;
const brickOffsetTop = 60;
const brickOffsetLeft = 10;

// 랜덤 벽돌 초기화
function initBricks() {
    bricks = [];
    for (let c = 0; c < brickColumnCount; c++) {
        bricks[c] = [];
        for (let r = 0; r < brickRowCount; r++) {

            let type = "normal";

            if (Math.random() < 0.06) type = "pink"; // 공 두배
            if (Math.random() < 0.08) type = "black"; // 안깨짐

            bricks[c][r] = { x: 0, y: 0, status: 1, type: type };
        }
    }
}
initBricks();

// 방향키 입력
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") keyLeft = true;
    if (e.key === "ArrowRight") keyRight = true;
    if (e.key === "ArrowUp") keyUp = true;
    if (e.key === "ArrowDown") keyDown = true;
});

document.addEventListener("keyup", e => {
    if (e.key === "ArrowLeft") keyLeft = false;
    if (e.key === "ArrowRight") keyRight = false;
    if (e.key === "ArrowUp") keyUp = false;
    if (e.key === "ArrowDown") keyDown = false;
});

// 일정 주기마다 속도 랜덤 변경
setInterval(() => {
    horizontalSpeed = 2 + Math.random() * 6; // 2~8
    verticalSpeed = 1 + Math.random() * 3;   // 1~4
}, 500);

function movePaddle() {
    if (keyLeft) paddleX -= horizontalSpeed;
    if (keyRight) paddleX += horizontalSpeed;
    if (keyUp) paddleY -= verticalSpeed;
    if (keyDown) paddleY += verticalSpeed;

    // 경계
    if (paddleX < 0) paddleX = 0;
    if (paddleX + paddleWidth > canvas.width)
        paddleX = canvas.width - paddleWidth;

    if (paddleY < 0) paddleY = 0;
    if (paddleY + paddleHeight > canvas.height)
        paddleY = canvas.height - paddleHeight;
}

function drawPaddle() {
    ctx.fillStyle = "#00ffee";
    ctx.fillRect(paddleX, paddleY, paddleWidth, paddleHeight);
}

function drawBall() {
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#890d9f";
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            const b = bricks[c][r];
            if (b.status === 1) {

                if (b.type === "pink") ctx.fillStyle = "#ff66cc";
                else if (b.type === "black") ctx.fillStyle = "#222222";
                else ctx.fillStyle = "#00aaff";

                const brickX = (c * (brickWidth + brickPadding)) + brickOffsetLeft;
                const brickY = (r * (brickHeight + brickPadding)) + brickOffsetTop;

                b.x = brickX;
                b.y = brickY;

                ctx.fillRect(brickX, brickY, brickWidth, brickHeight);
            }
        }
    }
}

function collision() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            let b = bricks[c][r];

            if (b.status === 1) {
                if (
                    ballX > b.x &&
                    ballX < b.x + brickWidth &&
                    ballY > b.y &&
                    ballY < b.y + brickHeight
                ) {
                    if (b.type === "black") {
                        ballDY = -ballDY;
                        return;
                    }

                    if (b.type === "pink") {
                        ballDX *= 1.3;
                        ballDY *= 1.3;
                    }

                    ballDY = -ballDY;
                    b.status = 0;
                    score += 10;
                    document.getElementById("score").innerText = score;
                }
            }
        }
    }
}

function moveBall() {
    ballX += ballDX;
    ballY += ballDY;

    if (ballX + ballRadius > canvas.width || ballX - ballRadius < 0)
        ballDX = -ballDX;

    if (ballY - ballRadius < 0)
        ballDY = -ballDY;

    if (
        ballX > paddleX &&
        ballX < paddleX + paddleWidth &&
        ballY + ballRadius > paddleY
    ) {
        ballDY = -ballDY;
    }

    if (ballY + ballRadius > canvas.height) {
        alert("게임 오버!\n점수: " + score);
        document.location.reload();
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBricks();
    drawPaddle();
    drawBall();
    collision();
    movePaddle();
    moveBall();

    requestAnimationFrame(draw);
}

draw();
