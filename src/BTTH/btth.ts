interface IAnimal {
    name: string;
    age: number;
    category: string|number|boolean;
    sound(): string;
    getDetail(): string;
    move(): string;
    feed(): string;
}
abstract class Animal implements IAnimal {
    name: string;
    age: number;
    category: string|number|boolean;
    constructor (name: string, age: number, category: string|number|boolean) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound(): string {
        return ``
    }
    getDetail(): string {
        return ``
    }
    move(): string {
        return ``
    }
    feed(): string {
        return ``
    }
}
class Bird extends Animal {
    private wingSpan: number|string;
    constructor(name: string, age: number, wingSpan: number|string) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
    move(): string {
        return `phuong thuc di chuyen cua ${this.name} la bay`;
    }
}
class Mammal extends Animal {
    private furColor: string;
    constructor(name: string, age: number, furColor: string) {
        super (name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;
    }
    move(): string {
        return `phuong thuc di chuyen cua ${this.name} la chay`
    }
    setFurColor(new_furColor: string) {
        this.furColor = new_furColor;
    }
    getFurColor(): string {
        return `Mau cua dong vat co vu la ${this.furColor}`; 
    }
}
class Reptile extends Animal {
    private venoMous: boolean;
    constructor(name: string, age: number, venoMous: boolean) {
        super (name, age, venoMous);
        this.name = name;
        this.age = age;
        this.venoMous = venoMous;
    }
    move(): string {
        return `phuong thuc di chuyen cua ${this.name} la bo`;
    }
}
let animals = [new Bird("Chim se", 2, 10), 
    new Mammal("Dog", 10, "shit color"), 
    new Reptile("Snake", 2, true)
];
animals.forEach(value => 
    console.log(value.move())
);