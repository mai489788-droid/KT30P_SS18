let students = [];
let viTriSua = -1; // Dùng -1 để đánh dấu là đang thêm mới (chưa sửa ai)

const form = document.getElementById("student-form");
const tbody = document.getElementById("student-tbody");
const btn = form.querySelector("button");

// ================= HIỂN THỊ =================
function hienThi() {
  tbody.innerHTML = "";

  students.forEach((sv, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${sv.ten}</td>
      <td>${sv.maSV}</td>
      <td>${sv.email}</td>
      <td>
        <button onclick="sua(${index})">Sửa</button>
        <button onclick="xoa(${index})">Xóa</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// ================= KIỂM TRA (VALIDATE) =================
function kiemTra(ten, maSV, email) {
  if (ten === "") {
    alert("Tên không được để trống!");
    return false;
  }

  if (ten.length < 2) {
    alert("Tên phải >= 2 ký tự!");
    return false;
  }

  if (maSV === "") {
    alert("Mã SV không được để trống!");
    return false;
  }

  if (email === "") {
    alert("Email không được để trống!");
    return false;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    alert("Email không hợp lệ!");
    return false;
  }

  // check trùng email khi đang thêm mới
  if (viTriSua === -1) {
    const daTonTai = students.some(sv => sv.email === email);
    if (daTonTai) {
      alert("Email đã tồn tại!");
      return false;
    }
  }

  return true;
}

// ================= THÊM / LƯU =================
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const ten = document.getElementById("student-name").value.trim();
  const maSV = document.getElementById("student-id").value.trim();
  const email = document.getElementById("student-email").value.trim();

  // Gọi hàm kiểm tra, nếu sai thì dừng luôn
  if (!kiemTra(ten, maSV, email)) return;

  // Nếu viTriSua là -1 thì thêm mới
  if (viTriSua === -1) {
    students.push({ ten: ten, maSV: maSV, email: email });
    alert("Thêm sinh viên thành công!");
  } else {
    // Ngược lại là đang sửa
    students[viTriSua] = { ten: ten, maSV: maSV, email: email };
    viTriSua = -1; // Reset lại vị trí
    btn.textContent = "Thêm";
    alert("Cập nhật thành công!");
  }

  form.reset();
  hienThi();
});

// ================= SỬA =================
function sua(index) {
  const sv = students[index];

  document.getElementById("student-name").value = sv.ten;
  document.getElementById("student-id").value = sv.maSV;
  document.getElementById("student-email").value = sv.email;

  viTriSua = index;
  btn.textContent = "Cập nhật";
}

// ================= XÓA =================
function xoa(index) {
  if (confirm("Bạn có chắc muốn xóa?")) {
    students.splice(index, 1);
    hienThi();
    alert("Xóa thành công!");
  }
}