class Enemy {
    constructor(x,z){
        const shape = new CANNON.Sphere(1);
        this.body = new CANNON.Body({mass:1});
        this.body.addShape(shape);
        this.body.position.set(x,1,z);
        world.addBody(this.body);

        const geo = new THREE.SphereGeometry(1,32,32);
        const mat = new THREE.MeshStandardMaterial({color:0xff0000});
        this.mesh = new THREE.Mesh(geo,mat);
        scene.add(this.mesh);

        this.speed = 2;
    }
    update(){
        const dir = new CANNON.Vec3(player.body.position.x - this.body.position.x,0,player.body.position.z - this.body.position.z);
        dir.normalize();
        this.body.velocity.x = dir.x * this.speed;
        this.body.velocity.z = dir.z * this.speed;
        this.mesh.position.copy(this.body.position);
    }
}