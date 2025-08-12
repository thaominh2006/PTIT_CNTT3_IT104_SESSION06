class Animal {
    constructor(name, age, category) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound() {
        return ``;
    }
    getDetail() {
        return ``;
    }
    move() {
        return ``;
    }
    feed() {
        return ``;
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
    move() {
        return `phuong thuc di chuyen cua ${this.name} la bay`;
    }
}
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;
    }
    move() {
        return `phuong thuc di chuyen cua ${this.name} la chay`;
    }
    setFurColor(new_furColor) {
        this.furColor = new_furColor;
    }
    getFurColor() {
        return `Mau cua dong vat co vu la ${this.furColor}`;
    }
}
class Reptile extends Animal {
    constructor(name, age, venoMous) {
        super(name, age, venoMous);
        this.name = name;
        this.age = age;
        this.venoMous = venoMous;
    }
    move() {
        return `phuong thuc di chuyen cua ${this.name} la bo`;
    }
}
let animals = [new Bird("Chim se", 2, 10),
    new Mammal("Dog", 10, "shit color"),
    new Reptile("Snake", 2, true)
];
animals.forEach(value => console.log(value.move()));
