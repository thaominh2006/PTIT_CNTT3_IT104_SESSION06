class StudentModel {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
}
let studentPool = [];
class ClassroomManager {
    constructor() {
        this.students = [];
    }
    showStudents() {
        console.log("Danh sách học sinh trong lớp:");
        if (this.students.length === 0) {
            console.log("Không có học sinh nào");
        }
        else {
            this.students.forEach(std => {
                console.log(`ID: ${std.getId()}, Name: ${std.getName()}`);
            });
        }
    }
    addStudent(student) {
        this.students.push(student);
        console.log(`Đã thêm HS ID ${student.getId()} vào lớp.`);
    }
    findStudentInClass(id) {
        return this.students.find(std => std.getId() === id);
    }
    addStudentToClass(id) {
        const idx = studentPool.findIndex(s => s.getId() === id);
        if (idx !== -1) {
            const s = studentPool[idx];
            this.students.push(s);
            studentPool.splice(idx, 1);
            console.log(`Đã chuyển HS ID ${id} từ pool vào lớp.`);
        }
        else {
            console.log(`Không tìm thấy HS ID ${id} trong studentPool.`);
        }
    }
    removeStudentFromClass(id) {
        const idx = this.students.findIndex(s => s.getId() === id);
        if (idx !== -1) {
            const removed = this.students[idx];
            this.students.splice(idx, 1);
            studentPool.push(removed);
            console.log(`Đã xóa HS ID ${id} khỏi lớp và thêm lại vào studentPool.`);
        }
        else {
            console.log(`Không tìm thấy HS ID ${id} trong lớp.`);
        }
    }
    editStudentInClass(id, newName) {
        const student = this.findStudentInClass(id);
        if (student) {
            student.setName(newName);
            console.log(`Đã cập nhật tên HS ID ${id} -> ${newName}`);
        }
        else {
            console.log(`Không tìm thấy HS ID ${id} trong lớp để sửa.`);
        }
    }
}
studentPool.push(new StudentModel(1, "An"), new StudentModel(2, "Bình"), new StudentModel(3, "Châu"), new StudentModel(4, "Dũng"), new StudentModel(5, "Hà"), new StudentModel(6, "Khánh"));
let classAlpha = new ClassroomManager();
let classBeta = new ClassroomManager();
classAlpha.addStudentToClass(1);
classAlpha.addStudentToClass(2);
classAlpha.addStudentToClass(3);
classBeta.addStudentToClass(4);
classBeta.addStudentToClass(5);
classBeta.addStudentToClass(6);
console.log("Lớp Alpha");
classAlpha.showStudents();
console.log("Lớp Beta");
classBeta.showStudents();
console.log("Sửa tên HS ID 2 trong lớp Alpha");
classAlpha.editStudentInClass(2, "BinhUpdated");
classAlpha.showStudents();
console.log("Xóa HS ID 3 khỏi lớp Alpha");
classAlpha.removeStudentFromClass(3);
classAlpha.showStudents();
console.log("studentPool hiện tại");
console.log(studentPool.map(s => `ID:${s.getId()} Name:${s.getName()}`).join("\n"));
