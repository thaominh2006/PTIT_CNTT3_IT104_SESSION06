class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return `Day la tam giac ${this.name}`;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        return this.width * this.height;
    }
}
const rect = new Rectangle("Vuong", 90, 50);
console.log(rect.getName());
console.log(rect.getSize());
