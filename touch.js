let touchDirection = { x:0, z:0 };
const joystick = document.getElementById('joystick');

joystick.addEventListener('touchmove', e=>{
    e.preventDefault();
    const touch = e.touches[0];
    const rect = joystick.parentElement.getBoundingClientRect();
    touchDirection.x = (touch.clientX - rect.left - rect.width/2)/50;
    touchDirection.z = (touch.clientY - rect.top - rect.height/2)/50;
});

joystick.addEventListener('touchend', e=>{
    touchDirection.x = 0;
    touchDirection.z = 0;
});