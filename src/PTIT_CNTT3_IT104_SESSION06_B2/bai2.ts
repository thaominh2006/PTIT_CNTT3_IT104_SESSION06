abstract class Job {
    type: string;
    constructor(type: string) {
        this.type = type;
    }
    printType(): string {
        return `Loai cong viec: ${this.type}`;
    }
    abstract calculateSalary(): number;
}
class ParttimeJob extends Job {
    workingHours: number;
    constructor(type: string, workingHours: number) {
        super(type);
        this.workingHours = workingHours;
    }
    calculateSalary(): number {
        return 30000 * this.workingHours;
    }
}
class FulltimeJob extends Job {
    constructor(type: string) {
        super(type);
    }
    calculateSalary(): number {
        return 10000000;
    }
}
const partTime = new ParttimeJob("Part-time", 70);
const fullTime = new FulltimeJob("Full-time");
partTime.printType();
console.log(`Luong cua cong viec part-time la : ${partTime.calculateSalary()}`);
fullTime.printType();
console.log(`Luong cua cong viec full-time la: ${fullTime.calculateSalary()}`);