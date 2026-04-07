class Bird {
    constructor(x, y, physics) {
        this.x = x;
        this.y = y;
        this.width = CONFIG.bird.width;
        this.height = CONFIG.bird.height;
        this.velocity = 0;
        this.rotation = 0;
        this.color = CONFIG.bird.color;
        this.physics = physics;
        this.isAlive = true; 
    }

    update() {
        if (!this.isAlive) return;

        this.velocity = this.physics.updateVelocity(this.velocity);
        this.y = this.physics.updatePosition(this.y, this.velocity);

        this.updateRotation();
        this.checkBoundaries();
    }

    jump() {
        if (!this.isAlive) return;
        this.velocity = this.physics.jump();
        this.rotation = CONFIG.bird.maxRotation;
    }

    updateRotation() {
        if (this.velocity < 0) {
            this.rotation = Math.max(this.rotation - CONFIG.bird.rotationSpeed, CONFIG.bird.maxRotation);
        } else if (this.velocity > 0) {
            this.rotation = Math.min(this.rotation + CONFIG.bird.rotationSpeed, CONFIG.bird.minRotation);
        }
    }

    checkBoundaries() {
        const groundY = CONFIG.canvas.height - CONFIG.game.groundHeight - this.height;

        if (this.y >= groundY) {
            this.y = groundY;
            this.isAlive = false;
        }

        if (this.y <= CONFIG.game.ceilingHeight) {
            this.y = CONFIG.game.ceilingHeight;
            this.velocity = 0;
        }
    }

    getRect() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    reset() {
        this.y = CONFIG.canvas.height / 2;
        this.velocity = 0;
        this.rotation = 0;
        this.isAlive = true;
    }
};