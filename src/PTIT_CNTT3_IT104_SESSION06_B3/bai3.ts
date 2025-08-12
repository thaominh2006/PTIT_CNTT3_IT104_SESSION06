// lớp trừu tượng (abstract class) - không thể tạo đối tượng trực tiếp
abstract class myVehicle {
    // abstract method: chỉ khai báo, không có nội dung
    // -> bắt buộc lớp con phải viết lại (override)
    abstract move(): void;

    // method thường: có nội dung sẵn
    // -> lớp con có thể dùng ngay hoặc override nếu muốn
    start(): void {
        console.log("Khởi động phương tiện...");
    }
}

// lớp con Car kế thừa Vehicle và bắt buộc phải viết lại move()
class Car extends myVehicle {
    move(): void {
        console.log("Ô tô đang di chuyển trên đường");
    }
}

// lớp con Boat kế thừa Vehicle và bắt buộc phải viết lại move()
class Boat extends myVehicle {
    move(): void {
        console.log("Thuyền đang di chuyển trên sông");
    }
}

let myCars = new Car();
myCars.start();  
myCars.move();  

let myBoat = new Boat();
myBoat.start();
myBoat.move();
