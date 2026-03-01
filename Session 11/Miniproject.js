let studentList = [];
let choice;
const createStudent = () => {
    let id;
    while (true) {
        id = prompt("Nhập ID: ");
        let studentExist = studentList.some(student => student.id === id);
        if (!studentExist) {
            break;
        }
        console.log("ID đã tồn tại! Vui lòng nhập ID khác.");
    }

    let name = prompt("Nhập tên:");
    let age = parseInt(prompt("Nhập tuổi:"));
    let gpa = parseFloat(prompt("Nhập GPA:"));
    let status;
    while (true) {
        status = prompt("Nhập trạng thái (active / inactive):").toLowerCase().trim();
        if (status === "active" || status === "inactive") {
            break;
        }
        console.log("Trạng thái không hợp lệ! Chỉ nhận 'active' hoặc 'inactive'.");
    }
    let student = { id, name, age, gpa, status };
    studentList.push(student);
    console.log("Thêm sinh viên thành công");
};

const readAll = () => {
    if (studentList.length === 0) {
        console.log("Danh sách trống");
        return;
    }
    console.log("===== DANH SÁCH SINH VIÊN =====");
    studentList.forEach(student => {
        console.log(`ID: ${student.id}, Name: ${student.name}, Age: ${student.age}, GPA: ${student.gpa}, Status: ${student.status}`);
    });
};

const filterScholarship = () => {
    let result = studentList.filter(student => student.gpa > 8.0);

    if (result.length === 0) {
        console.log("Không có sinh viên đủ điều kiện học bổng (GPA > 8.0)");
        return;
    }

    console.log("===== DANH SÁCH SINH VIÊN HỌC BỔNG =====");
    result.forEach(student => {
        console.log(`ID: ${student.id}, Name: ${student.name}, GPA: ${student.gpa}`);
    });
};

const updateProfile = () => {
    let id = prompt("Nhập ID cần cập nhật:");
    let newName = prompt("Nhập tên mới:");
    let newGpa = parseFloat(prompt("Nhập GPA mới:"));
    let found = false;

    studentList.forEach(student => {
        if (student.id === id) {
            student.name = newName;
            student.gpa = newGpa;
            found = true;
        }
    });

    console.log(found ? "Cập nhật thành công" : "Không tìm thấy ID");
};

const deleteRecord = () => {
    let id = prompt("Nhập ID cần xóa:");
    let index = studentList.findIndex(student => student.id === id);

    if (index !== -1) {
        studentList.splice(index, 1);
        console.log("Xóa thành công");
    } else {
        console.log("Không tìm thấy ID");
    }
};

const complianceVerify = () => {
    let ageNot18 = studentList.some(student => student.age < 18);
    let allActive = studentList.every(student => student.status === "active");

    console.log("===== KIỂM TRA TUÂN THỦ =====");
    console.log(`1. Tồn tại sinh viên < 18 tuổi: ${ageNot18 ? "Đúng" : "Sai"}`);
    console.log(`2. Tất cả sinh viên đều active: ${allActive ? "Đúng" : "Sai"}`);
};

const academicStats = () => {
    if (studentList.length === 0) {
        console.log("Danh sách trống");
        return;
    }

    let totalGpa = studentList.reduce((sum, student) => sum + student.gpa, 0);
    console.log(`GPA trung bình: ${(totalGpa / studentList.length).toFixed(2)}`);
};

const dataNormalization = () => {
    if (studentList.length === 0) {
        console.log("Danh sách trống");
        return;
    }

    let nameList = studentList.map(student => student.name.toUpperCase());

    console.log("===== DANH SÁCH TÊN IN HOA =====");
    nameList.forEach(name => console.log(name));
};

do {
    choose = Number(prompt(`Chọn chức năng:
1. Tạo student
2. Đọc danh sách học sinh
3. Lọc ứng viên nhận học bổng
4. Cập nhật hồ sơ sinh viên
5. Xóa bản lưu trữ
6. Xác minh tuân thủ
7. Thống kê học thuật
8. Chuẩn hóa dữ liệu
0. End program`));

    switch (choose) {
        case 0:
            console.log("Thoát chương trình");
            break;
        case 1:
            createStudent();
            break;
        case 2:
            readAll();
            break;
        case 3:
            filterScholarship();
            break;
        case 4:
            updateProfile();
            break;
        case 5:
            deleteRecord();
            break;
        case 6:
            complianceVerify();
            break;
        case 7:
            academicStats();
            break;
        case 8:
            dataNormalization();
            break;
        default:
            console.log("Lựa chọn không hợp lệ");
    }
} while (choose !== 0);