class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        return `Loai cong viec: ${this.type}`;
    }
}
class ParttimeJob extends Job {
    constructor(type, workingHours) {
        super(type);
        this.workingHours = workingHours;
    }
    calculateSalary() {
        return 30000 * this.workingHours;
    }
}
class FulltimeJob extends Job {
    constructor(type) {
        super(type);
    }
    calculateSalary() {
        return 10000000;
    }
}
const partTime = new ParttimeJob("Part-time", 70);
const fullTime = new FulltimeJob("Full-time");
partTime.printType();
console.log(`Luong cua cong viec part-time la : ${partTime.calculateSalary()}`);
fullTime.printType();
console.log(`Luong cua cong viec full-time la: ${fullTime.calculateSalary()}`);
