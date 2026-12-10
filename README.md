# แสงและกระดาษ — Sony α6000 Paper-Cut Photo Book

เว็บพอร์ตโฟลิโอแสดงงานภาพถ่ายพร้อมเล่าเรื่องราว (Photo Book & Scroll-Storytelling) สไตล์ **Paper Cut / Shadow Puppet Parallax** แบบไทยร่วมสมัย พร้อมสติ๊กเกอร์กระดาษกล้อง **Sony α6000** และกล่องกล้องแบบ Interactive, ระบบสลับภาษา **TH / EN**, สไลเดอร์เทียบ **Before (Flat ARW) / After (Graded JPG)**, โหมด **High-Res 100% Zoom Lightbox (Master 4:4:4)** และหน้า **Local Studio Admin** สำหรับอัปโหลดภาพและ Deploy ขึ้น **GitHub Pages** ฟรี 100%

## การใช้งานในเครื่อง (Local Studio)

```bash
npm install
npm run dev
```

- **เปิดดูเว็บ:** `http://localhost:5173/`
- **เปิดหน้า Admin จัดการรูปและเรื่องราว:** `http://localhost:5173/#/admin`
  - ลากไฟล์ JPG ที่เกลี่ยสีแล้วจาก Sony α6000 มาวาง ระบบจะอ่านค่า **EXIF อัตโนมัติ** และแปลงภาพเป็น **Dual-Tier Sharpness** (`thumb` + `display` 2400px q95 + `master` 4:4:4 สำหรับซูม 100%) โดยรักษาสี sRGB ให้ตรงเป๊ะ
  - แนบภาพก่อนแต่ง (Flat RAW) เพื่อเปิดใช้สไลเดอร์ Before / After ได้ทุกภาพ
  - แก้ไขชื่อเว็บ, นามปากกา และรายการเลนส์ Sony α6000 ได้ทันที

## การ Deploy ขึ้น GitHub Pages

1. สร้าง Repository บน GitHub และ push โค้ดนี้ขึ้นไปที่ branch `main`
2. เข้าหน้า Repository บน GitHub → **Settings** → **Pages** → เลือก **Build and deployment Source** เป็น **GitHub Actions**
3. ทุกครั้งที่เพิ่มรูปหรือเรื่องราวใน Local Studio (`/admin`) แล้วกดบันทึก ให้รัน:

```bash
git add .
git commit -m "Add new photo story"
git push origin main
```

GitHub Actions (`.github/workflows/deploy.yml`) จะ Build เป็น Static Site และอัปเดตหน้าเว็บให้โดยอัตโนมัติ (หน้า `/admin` จะถูกปิดการใช้งานใน Production เพื่อความปลอดภัย)
