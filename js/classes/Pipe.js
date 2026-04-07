class Pipe {
    constructor(x) {
        this.x = x;
        this.width = CONFIG.pipe.width;
        this.gapHeight = CONFIG.pipe.gapHeight;
        this.color = CONFIG.pipe.color;
        this.passed = false;


        const minGap = 80;
        const maxGap = CONFIG.canvas.height - CONFIG.game.groundHeight - this.gapHeight - 80;
        this.gapStart = Math.random() * (maxGap - minGap) + minGap;
        this.gapEnd = this.gapStart + this.gapHeight;

        console.log('Труба создана:', 'x=', this.x, 'gapStart=', this.gapStart);
    }

    update() {
        this.x -= CONFIG.pipe.speed;
    }

    isOffScreen() {
        return this.x + this.width < 0;
    }

    getTopPipeRect() {
        return {
            x: this.x,
            y: 0,
            width: this.width,
            height: this.gapStart
        };
    }

    getBottomPipeRect() {
        return {
        x: this.x,
        y: this.gapEnd,
        width: this.width,
        height: CONFIG.canvas.height - CONFIG.game.groundHeight - this.gapEnd
    };
}

checkScore(birdX) {
    if (!this.passed && birdX > this.x + this.width) {
        this.passed = true;
        console.log('Очки начислены!');
        return true;
    }
    return false
}
}
