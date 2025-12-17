const bgm = new Audio('assets/sounds/bgm.mp3');
bgm.loop = true;
bgm.volume = 0.5;
bgm.play();

function playEffect(name){
    const sfx = new Audio(`assets/sounds/${name}.mp3`);
    sfx.play();
}