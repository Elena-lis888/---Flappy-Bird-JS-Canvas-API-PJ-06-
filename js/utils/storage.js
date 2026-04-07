class Storage {
    static getBestScore() {
        const bestScore = localStorage.getItem('flappyBirdBestScore');
        return bestScore ? parseInt(bestScore) : 0;
    }

    static setBestScore(score) {
        const currentBest = this.getBestScore();
        if (score > currentBest) {
            localStorage.setItem('flappyBirdBestScore', score.toString());
            return true;
        }
        return false;
    }
};