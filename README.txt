3P MANAGER - PWA / PWABUILDER PACKAGE

Cấu trúc:
- index.html: website đã bổ sung liên kết icon PWA; giữ nguyên ứng dụng hiện tại.
- manifest.webmanifest: thông tin PWA, tên, mô tả, màu sắc, biểu tượng.
- sw.js: Service Worker; cache trang vỏ khi tải thành công, không cache API/dữ liệu nghiệp vụ.
- icon.svg, icon.png, icons/: biểu tượng ứng dụng.

CÁCH ĐƯA LÊN NETLIFY
1. Giải nén ZIP.
2. Đưa các file và thư mục bên trong vào thư mục publish/root của website (cùng cấp với index.html hiện tại).
3. Deploy lại Netlify.
4. Mở các URL sau để kiểm tra:
   /manifest.webmanifest
   /sw.js
   /icons/icon-192.png
   /icons/icon-512.png
5. Quay lại PWABuilder, nhập URL website và nhấn Start/Test lại.

LƯU Ý
- index.html gốc đã liên kết /manifest.webmanifest và trong mã ứng dụng đã có đoạn đăng ký /sw.js; gói này bổ sung đúng các file còn thiếu.
- Service Worker không cache API hoặc dữ liệu báo cáo để hạn chế hiển thị dữ liệu cũ.
- Đây là gói PWA source để đưa lên hosting, không phải APK đã build.
