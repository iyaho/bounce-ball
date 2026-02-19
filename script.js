const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let ball = {
    x: 100,
    y: 100,
    radius: 20,
    dx: 3,
    dy: 2
};

let paddle = {
    width: 100,
    height: 15,
    x: canvas.width / 2 - 50,
    y: canvas.height - 30
}

function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.closePath();

};

//마우스
canvas.addEventListener("mousemove", function (e) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    paddle.x = mouseX - paddle.width / 2;

    if (paddle.x < 0) paddle.x = 0;
    if (paddle.x + paddle.width > canvas.width) paddle.x = canvas.width - paddle.width;
});


function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.closePath();
}
const m = 0;

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBall();
    drawPaddle();

    ball.x += ball.dx;
    ball.y += ball.dy;

    // 벽 충돌 감지
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.dx *= -1;
    }

    if ( ball.y - ball.radius < 0) {
        ball.dy *= -1;
    }
    
    if (ball.x > paddle.x && ball.x < paddle.x + paddle.width){
        if (ball.y + ball.radius > paddle.y) 
            ball.dy *= -1;
    }

    if(ball.y + ball.radius > canvas.height){
        alert("Game Over!");
    }
    requestAnimationFrame(update);
};

update();

//키보드 좌우
document.addEventListener("keydown", (e) => {
    if (e.key == "ArrowRight") rightPressed = true;
    if (e.key == "ArrowRight") leftPressed = true;
})