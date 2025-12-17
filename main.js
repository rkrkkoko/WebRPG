// 씬, 카메라, 렌더러
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 물리
const world = new CANNON.World();
world.gravity.set(0,-9.82,0);

// 바닥
const groundBody = new CANNON.Body({mass:0});
const groundShape = new CANNON.Plane();
groundBody.addShape(groundShape);
groundBody.quaternion.setFromEuler(-Math.PI/2,0,0);
world.addBody(groundBody);

const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(100,100), new THREE.MeshStandardMaterial({color:0x228B22}));
groundMesh.rotation.x = -Math.PI/2;
scene.add(groundMesh);

// 조명
const light = new THREE.DirectionalLight(0xffffff,1);
light.position.set(10,20,10);
scene.add(light);

// 플레이어/몬스터/NPC
const player = new Player();
const enemies = [new Enemy(5,5), new Enemy(-5,10)];
const npcs = [new NPC(3,3)];

// 게임 루프
const clock = new THREE.Clock();
function animate(){
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    world.step(delta);

    // 입력 처리
    const speed = 5;
    let vx=0,vz=0;
    if(keys['w']) vz -= speed;
    if(keys['s']) vz += speed;
    if(keys['a']) vx -= speed;
    if(keys['d']) vx += speed;
    vx += touchDirection.x*speed;
    vz += touchDirection.z*speed;
    player.body.velocity.x = vx;
    player.body.velocity.z = vz;

    // 업데이트
    player.updateMesh();
    enemies.forEach(e=>e.update());
    updateUI(player);

    camera.position.x = player.mesh.position.x + 10;
    camera.position.z = player.mesh.position.z + 10;
    camera.lookAt(player.mesh.position);

    renderer.render(scene,camera);
}
animate();

// 화면 리사이즈
window.addEventListener('resize',()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});