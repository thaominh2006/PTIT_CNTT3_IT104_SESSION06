// lớp trừu tượng (abstract class) - không thể tạo đối tượng trực tiếp
class myVehicle {
    // method thường: có nội dung sẵn
    // -> lớp con có thể dùng ngay hoặc override nếu muốn
    start() {
        console.log("Khởi động phương tiện...");
    }
}
// lớp con Car kế thừa Vehicle và bắt buộc phải viết lại move()
class Car extends myVehicle {
    move() {
        console.log("Ô tô đang di chuyển trên đường");
    }
}
// lớp con Boat kế thừa Vehicle và bắt buộc phải viết lại move()
class Boat extends myVehicle {
    move() {
        console.log("Thuyền đang di chuyển trên sông");
    }
}
let myCars = new Car();
myCars.start();
myCars.move();
let myBoat = new Boat();
myBoat.start();
myBoat.move();
