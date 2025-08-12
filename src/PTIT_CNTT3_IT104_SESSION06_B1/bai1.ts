abstract class Shape {
    name: string;
    constructor(name: string){
        this.name = name;
    }
    getName(): string {
        return `Day la tam giac ${this.name}`;
    }
    abstract getSize(): number;
}
class Rectangle extends Shape {
    width: number;
    height: number;
    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize(): number {
        return this.width * this.height;
    }
}
const rect = new Rectangle("Vuong", 90, 50);
console.log(rect.getName());
console.log(rect.getSize());

