class Renderer {
    constructor(canvas) {  
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
    }

    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }

    drawBackground() {
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.7, '#98FB98');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
    
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        this.drawCloud(100, 100, 60);
        this.drawCloud(400, 150, 80);
        this.drawCloud(650, 80, 50);
    }
    
    drawCloud(x, y, size) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
        this.ctx.arc(x + size * 0.3, y - size * 0.2, size * 0.4, 0, Math.PI * 2);
        this.ctx.arc(x + size * 0.6, y, size * 0.5, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawBird(bird) {
        this.ctx.save();
        this.ctx.translate(bird.x + bird.width / 2, bird.y + bird.height / 2);
        this.ctx.rotate(bird.rotation);
        
        this.ctx.fillStyle = bird.color;
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, bird.width / 2, bird.height / 2, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
       
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.beginPath();
        this.ctx.arc(bird.width / 4, -bird.height / 6, bird.width / 8, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.fillStyle = '#000000';
        this.ctx.beginPath();
        this.ctx.arc(bird.width / 4 + 2, -bird.height / 6 - 1, bird.width / 16, 0, Math.PI * 2);
        this.ctx.fill();
        
        
        this.ctx.fillStyle = '#FFA500';
        this.ctx.beginPath();
        this.ctx.moveTo(bird.width / 2, -2);
        this.ctx.lineTo(bird.width / 2 + 10, 0);
        this.ctx.lineTo(bird.width / 2, 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }

    drawPipe(pipe) {
       
        this.ctx.fillStyle = pipe.color;
        this.ctx.fillRect(pipe.x, 0, pipe.width, pipe.gapStart);
        
      
        this.ctx.fillRect(pipe.x, pipe.gapEnd, pipe.width, 
            this.height - CONFIG.game.groundHeight - pipe.gapEnd);
        
       
        this.ctx.fillStyle = '#2E7D32';
        const headWidth = pipe.width + 16;
        const headOffset = 8;
        
        this.ctx.fillRect(pipe.x - headOffset, pipe.gapStart - 30, headWidth, 30);
        this.ctx.fillRect(pipe.x - headOffset, pipe.gapEnd, headWidth, 30);
    }

    drawGround() {
        const groundY = this.height - CONFIG.game.groundHeight;
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(0, groundY, this.width, CONFIG.game.groundHeight);
        
        this.ctx.strokeStyle = '#654321';
        this.ctx.lineWidth = 2;
        for (let i = 0; i < this.width; i += 20) {
            this.ctx.beginPath();
            this.ctx.moveTo(i, groundY);
            this.ctx.lineTo(i + 10, groundY - 5);
            this.ctx.stroke();
        }
    }
    
    updateScore(score, bestScore) {
        document.getElementById('currentScore').textContent = score;
        document.getElementById('bestScore').textContent = bestScore;
    }
}