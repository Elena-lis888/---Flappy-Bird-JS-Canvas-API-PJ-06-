class Game {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.canvas.width = CONFIG.canvas.width;
        this.canvas.height = CONFIG.canvas.height;
        
        this.physics = new Physics();
        this.renderer = new Renderer(this.canvas);  
        this.bird = new Bird(100, CONFIG.canvas.height / 2, this.physics);
        this.pipes = [];
        this.score = 0;
        this.bestScore = Storage.getBestScore();
        this.isGameActive = false;
        this.isGameOver = false;
        this.frameCount = 0;
        this.lastPipeTime = 0;
        
        this.init();
    }

    init() {
        this.renderer.updateScore(this.score, this.bestScore);
        this.setupEventListeners();
        this.gameLoop();
        console.log('Игра инициализирована');
    }

    setupEventListeners() {
        this.canvas.addEventListener('click', () => {
            console.log('Клик по canvas');
            this.handleClick();
        });
        
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                console.log('Клик по кнопке');
                this.restart();
            });
        }
        
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.handleClick();
            }
        });
    }

    handleClick() {
        console.log('handleClick, isGameActive:', this.isGameActive);
        if (!this.isGameActive && !this.isGameOver) {
            this.startGame();
        } else if (this.isGameActive) {
            this.bird.jump();
        }
    }

    startGame() {
        console.log('startGame вызван');
        this.isGameActive = true;
        this.isGameOver = false;
        this.bird.reset();
        this.pipes = [];
        this.score = 0;
        this.frameCount = 0;
        this.lastPipeTime = 0;
        
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.classList.add('hidden');
        }
        this.renderer.updateScore(this.score, this.bestScore);
    }

    restart() {
        console.log('restart вызван');
        this.startGame();
    }

    gameLoop() {
        try {
        if (this.isGameActive && !this.isGameOver) {
            this.update();
        }
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    } catch(error) {
        console.error(error);
    }
    }

    update() {
        if (!this.isGameActive || this.isGameOver) return;
        if (!this.pipes) {
            this.pipes = [];
        }

        this.bird.update();

        if (!this.bird.isAlive) {
            this.gameOver();
            return;
        }

       
        this.frameCount++;
        if (this.frameCount - this.lastPipeTime >= 100) {
            this.pipes.push(new Pipe(CONFIG.canvas.width));
            this.lastPipeTime = this.frameCount;
            console.log('Создана новая труба, всего труб:', this.pipes.length)
        }

     
        for (let i = this.pipes.length - 1; i>=0; i--) {
            const pipe = this.pipes[i];
            if (!pipe) continue;
            pipe.update();

            if (this.checkPipeCollision(pipe)) {
                this.gameOver();
                return;
            }

            if (pipe.checkScore(this.bird.x)) {
                this.score++;
                if (this.score > this.bestScore) {
                    this.bestScore = this.score;
                    Storage.setBestScore(this.bestScore);
                }
                this.renderer.updateScore(this.score, this.bestScore);
                console.log('Счет:', this.score);
            }

            if (pipe.isOffScreen()) {
                this.pipes.splice(i, 1);
                i--;
            }
        }
    }

    checkPipeCollision(pipe) {
        const birdRect = this.bird.getRect();
        const topPipe = pipe.getTopPipeRect();
        const bottomPipe = pipe.getBottomPipeRect();
        const collisionTop = this.physics.checkCollision(birdRect, topPipe);
        const collisionBottom = this.physics.checkCollision(birdRect, bottomPipe);

        if (collisionTop || collisionBottom) {
            console.log ('Коллизия:', {collisionTop, collisionBottom});
        }

        return collisionTop || collisionBottom;
    }

    gameOver() {
        this.isGameActive = false;
        this.isGameOver = true;
        this.bird.isAlive = false;
        
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.classList.remove('hidden');
            restartBtn.textContent = 'Играть снова';
        }
        console.log('Game Over! Счет:', this.score);
    }

    render() {
        if (!this.renderer) return;
        this.renderer.clear();
        this.renderer.drawBackground();

        if (this.pipes && this.pipes.length > 0) {
        this.pipes.forEach(pipe => {
            if (pipe) this.renderer.drawPipe(pipe)
        });
        }

        if (this.bird) {
        this.renderer.drawBird(this.bird);
        }
        this.renderer.drawGround();
    }
}

