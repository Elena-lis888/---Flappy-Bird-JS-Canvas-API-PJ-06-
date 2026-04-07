document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM загружен');
    let game = null;

    function initGame() {
    game = new Game('gameCanvas');
    console.log('Игра создана');
    }
    initGame();
});