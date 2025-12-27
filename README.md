# Ứng dụng Quản lý Chi tiêu Cá nhân (Personal Expense Manager)

Một ứng dụng web giúp quản lý thu chi cá nhân giao diện hiện đại, dễ sử dụng, được xây dựng bài bản.

## 🚀 Công nghệ sử dụng
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Storage**: LocalStorage (Lưu trữ trình duyệt, không mất dữ liệu khi reload)

## ✨ Các tính năng đã hoàn thành
### 1. Quản lý Giao dịch (CRUD)
- **Thêm mới**: Form nhập số tiền, loại (thu/chi), danh mục, ngày tháng và ghi chú. Có validate input.
- **Hiển thị**: Danh sách giao dịch trực quan, màu sắc phân biệt thu nhập (xanh) và chi tiêu (đỏ).
- **Cập nhật**: Chỉnh sửa thông tin giao dịch trực tiếp trong danh sách.
- **Xóa**: Xóa giao dịch với xác nhận từ người dùng.

### 2. Tổng quan Tài chính
- Tự động tính toán Tổng thu nhập, Tổng chi tiêu và Số dư hiện tại dựa trên dữ liệu thực tế.

### 3. Lọc & Tìm kiếm (Option A)
- Lọc theo khoảng ngày (Từ ngày - Đến ngày).
- Lọc theo loại giao dịch (Thu/Chi).
- Lọc theo danh mục.
- Tìm kiếm theo từ khóa trong ghi chú.

### 4. Xuất dữ liệu CSV (Option C)
- Xuất toàn bộ hoặc danh sách đã lọc ra file CSV để quản lý bằng Excel/Google Sheets.
- Hỗ trợ hiển thị tiếng Việt (UTF-8).

### 5. UI/UX & Code Quality
- Giao diện Responsive (tương thích Mobile/Desktop).
- Hiệu ứng animation mượt mà bằng Framer Motion.
- Code được chia component rõ ràng (`TransactionForm`, `TransactionList`, `Summary`, `FilterBar`).
- Xử lý LocalStorage an toàn với `try-catch`.

## 🛠️ Hướng dẫn cài đặt và chạy
1. Giải nén/Clone project.
2. Mở terminal tại thư mục project.
3. Cài đặt dependencies:
   ```bash
   npm install
   ```
4. Chạy dự án ở chế độ development:
   ```bash
   npm run dev
   ```
5. Mở trình duyệt theo link hiển thị (thường là `http://localhost:5173`).


