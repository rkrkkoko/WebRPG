class Player {
    constructor(){
        const shape = new CANNON.Sphere(1);
        this.body = new CANNON.Body({mass:1});
        this.body.addShape(shape);
        this.body.position.set(0,1,0);
        world.addBody(this.body);

        const geo = new THREE.SphereGeometry(1,32,32);
        const mat = new THREE.MeshStandardMaterial({color:0x0000ff});
        this.mesh = new THREE.Mesh(geo,mat);
        scene.add(this.mesh);

        this.hp = 100;
        this.mp = 50;
    }
    updateMesh(){
        this.mesh.position.copy(this.body.position);
    }
    attack(){
        // 기본 공격
    }
    useSkill(){
        // 스킬 사용
    }
}