class Physics {
    constructor() {
        this.gravity = CONFIG.physics.gravity;
        this.terminalVelocity = CONFIG.physics.terminalVelocity;
    }

    updatePosition(y, velocity) {
        return y + velocity;
    }

    updateVelocity(velocity) {
        let newVelocity = velocity + this.gravity;
        return Math.min(newVelocity, this.terminalVelocity);
    }

    jump() {
        return CONFIG.physics.jumpForce;
    }

    checkCollision(rect1, rect2) {
        if (!rect1 || !rect2) return false;
        return !(rect1.x + rect1.width < rect2.x || rect1.x > rect2.x + rect2.width || rect1.y + rect1.height < rect2.y || rect1.y > rect2.y + rect2.height);
    }
}