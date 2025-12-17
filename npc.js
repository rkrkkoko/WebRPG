class NPC {
    constructor(x,z){
        this.mesh = new THREE.Mesh(new THREE.BoxGeometry(1,2,1), new THREE.MeshStandardMaterial({color:0xffff00}));
        this.mesh.position.set(x,1,z);
        scene.add(this.mesh);
    }
    interact(){
        alert("퀘스트 대화 시작!");
    }
}