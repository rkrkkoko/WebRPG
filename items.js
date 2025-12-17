class Item {
    constructor(name){
        this.name = name;
    }
}
let inventory = [];
function pickItem(item){
    inventory.push(item);
    console.log("아이템 획득:", item.name);
}