const CONFIG = {
    canvas: {
        width: 800,
        height: 600
    },
    bird: {
        width: 34,
        height: 24,
        color: '#FFD700',
        jumpVelocity: -8,
        gravity: 0.5,
        maxFallSpeed: 12,
        rotationSpeed: 0.1,
        maxRotation: 0.5,
        minRotation: -0.5
    },
    pipe: {
        width: 68,
        gapHeight: 170,
        totalHeight: 680,
        speed: 2,
        spacing: 300,
        color: '#228B22',
        pipeHeadHeight: 30,
        pipeHeadWidth: 84
    },
    game: {
        frameRate: 60,
        groundHeight: 100,
        ceilingHeight: 0,
        scoreUpdateDelay: 10
    },
    physics: {
        gravity: 0.5,
        terminalVelocity: 12,
        jumpForce: -8
    }
};