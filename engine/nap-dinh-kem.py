#!/usr/bin/env python3
"""Nạp gói tài nguyên đính kèm (Bom 2027-01-02 09:31).

Gói zip chứa manifest.json + file tài nguyên. Tài nguyên đính kèm là nguồn
sự thật nguyên trạng: engine dùng đúng file này, không vẽ lại/thay nhân vật
khác; thiếu/không đọc được/sai checksum thì DỪNG dựng, không fallback generic.
Đồng thời ghi tài nguyên vào thu-vien/tai-nguyen/<MA>/<phienBan>/ và cập nhật
thu-vien/thu-vien.json để dùng lại bằng mã, không cần đính kèm lại.
Trùng mã+checksum: không nhân bản. Trùng mã khác checksum mà cùng phiên bản:
chặn xung đột (phải tăng phiên bản), không ghi đè bản chuẩn.
File .js chỉ lưu vào thư viện, KHÔNG tự chạy: mã vẽ nhân vật chỉ được nạp
qua cơ chế họ cảnh (scene-family) đã có trong engine, do trưởng nhóm duyệt.
"""
import hashlib, json, os, re, sys, zipfile

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DUOI_CHO_PHEP = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".json", ".js", ".txt", ".md"}
LOAI = {"nhan-vat", "boi-canh", "dao-cu", "trang-phuc", "bieu-cam", "hanh-dong", "anh-canh", "khac"}
TOI_DA_TEP, TOI_DA_TONG, TOI_DA_SO_TEP = 15 * 1024 * 1024, 40 * 1024 * 1024, 400

def loi(msg):
    print(f"LỖI GÓI ĐÍNH KÈM: {msg}", file=sys.stderr); sys.exit(1)

def sach(s, mau):
    return bool(re.fullmatch(mau, str(s or "")))

def main():
    if len(sys.argv) < 2: loi("thiếu đường dẫn gói zip")
    goi = sys.argv[1]
    if not os.path.isfile(goi): loi(f"không thấy gói {goi}")
    sha_goi = hashlib.sha256(open(goi, "rb").read()).hexdigest()
    try: z = zipfile.ZipFile(goi)
    except Exception as e: loi(f"zip không đọc được: {e}")
    ten_tep = [n for n in z.namelist() if not n.endswith("/")]
    if len(ten_tep) > TOI_DA_SO_TEP: loi(f"quá {TOI_DA_SO_TEP} tệp")
    tong = 0
    for n in ten_tep:
        if n.startswith("/") or ".." in n.split("/") or "\\" in n: loi(f"đường dẫn nguy hiểm: {n}")
        if os.path.splitext(n)[1].lower() not in DUOI_CHO_PHEP: loi(f"loại tệp không cho phép: {n}")
        info = z.getinfo(n); tong += info.file_size
        if info.file_size > TOI_DA_TEP: loi(f"tệp quá lớn: {n}")
    if tong > TOI_DA_TONG: loi("gói giải nén quá 40MB")
    if "manifest.json" not in ten_tep: loi("thiếu manifest.json ở gốc gói")
    try: mf = json.loads(z.read("manifest.json").decode("utf-8"))
    except Exception as e: loi(f"manifest.json hỏng: {e}")
    muc = mf.get("taiNguyen") or mf.get("muc") or []
    # Tương thích manifest Cooper: {packages:[{id,name,type,version,files:"x/01-47.webp",checksum_file,preview,script_ref}]}
    if not muc and isinstance(mf.get("packages"), list):
        loai_map = {"background": "boi-canh", "character": "nhan-vat", "prop": "dao-cu",
                    "costume": "trang-phuc", "expression": "bieu-cam", "action": "hanh-dong", "scene-image": "anh-canh"}
        sha_tu_file = {}
        for pkg in mf["packages"]:
            cf = pkg.get("checksum_file")
            if cf and cf in ten_tep:
                for dong in z.read(cf).decode("utf-8", "ignore").splitlines():
                    phan = dong.split()
                    if len(phan) >= 2 and re.fullmatch(r"[a-f0-9]{64}", phan[0].lower()):
                        sha_tu_file[phan[-1].lstrip("*")] = phan[0].lower()
            files = pkg.get("files") or []
            if isinstance(files, str):
                m_range = re.match(r"^(.*/)(\d+)-(\d+)(\.[a-z0-9]+)$", files)
                if m_range:
                    dau, a, b, duoi = m_range.groups(); rong = len(a)
                    files = [f"{dau}{i:0{rong}d}{duoi}" for i in range(int(a), int(b) + 1)]
                else: files = [files]
            muc.append({"ma": pkg.get("id"), "ten": pkg.get("name"),
                        "loai": loai_map.get(pkg.get("type"), pkg.get("type")),
                        "phienBan": "v" + str(pkg.get("version")) if str(pkg.get("version", "")).isdigit() else pkg.get("version"),
                        "xemTruoc": pkg.get("preview"), "cachDung": pkg.get("script_ref") or "",
                        "tep": [{"duongDan": f, "sha256": sha_tu_file.get(f, "")} for f in files]})
    if not isinstance(muc, list) or not muc: loi("manifest thiếu danh sách taiNguyen")
    ket_qua = []
    thu_vien_path = os.path.join(GOC, "thu-vien/thu-vien.json")
    tv = json.load(open(thu_vien_path, encoding="utf-8"))
    theo_ma = {m.get("ma"): m for m in tv.get("muc", [])}
    for m in muc:
        ma, ten, loai, pb = m.get("ma"), m.get("ten"), m.get("loai"), str(m.get("phienBan") or "")
        if not sach(ma, r"[A-Z0-9][A-Z0-9-]{2,60}"): loi(f"mã không hợp lệ: {ma}")
        if not ten or loai not in LOAI or not sach(pb, r"[A-Za-z0-9][A-Za-z0-9._-]{0,40}"):
            loi(f"{ma}: thiếu tên/loại/phiên bản hợp lệ")
        tep = m.get("tep") or []
        if not tep: loi(f"{ma}: không khai tệp nào")
        du_lieu = {}
        for t in tep:
            duong = t.get("duongDan") if isinstance(t, dict) else t
            sha_khai = (t.get("sha256") or "").lower() if isinstance(t, dict) else ""
            if duong not in ten_tep: loi(f"{ma}: thiếu tệp {duong} trong gói")
            data = z.read(duong); sha = hashlib.sha256(data).hexdigest()
            if sha_khai and sha_khai != sha: loi(f"{ma}: checksum sai ở {duong}")
            du_lieu[duong] = (data, sha)
        sha_muc = hashlib.sha256("".join(sorted(s for _, s in du_lieu.values())).encode()).hexdigest()
        cu = theo_ma.get(ma)
        if cu and cu.get("checksumSha256") == sha_muc:
            dich_cu = os.path.join(GOC, "thu-vien/tai-nguyen", ma, str(cu.get("phienBan") or pb))
            os.makedirs(dich_cu, exist_ok=True)
            for duong, (data, sha) in du_lieu.items():
                open(os.path.join(dich_cu, os.path.basename(duong)), "wb").write(data)
            ket_qua.append({"ma": ma, "trangThai": "da-co-trung-checksum", "phienBan": cu.get("phienBan")})
            continue
        if cu and str(cu.get("phienBan")) == pb:
            loi(f"{ma} phiên bản {pb} đã có trong thư viện nhưng checksum khác — tăng phiên bản, không ghi đè bản chuẩn")
        dich = os.path.join(GOC, "thu-vien/tai-nguyen", ma, pb)
        os.makedirs(dich, exist_ok=True)
        duong_dan = []
        for duong, (data, sha) in du_lieu.items():
            ten_tep_dich = os.path.basename(duong)
            open(os.path.join(dich, ten_tep_dich), "wb").write(data)
            duong_dan.append(f"thu-vien/tai-nguyen/{ma}/{pb}/{ten_tep_dich}")
        xem_truoc = ""
        pv = m.get("xemTruoc")
        if pv and pv in du_lieu:
            xem_truoc = f"thu-vien/tai-nguyen/{ma}/{pb}/{os.path.basename(pv)}"
        ban = {
            "ma": ma, "ten": ten, "loai": loai, "phienBan": pb, "trangThai": "chuan",
            "nguonMay": mf.get("nguonMay") or m.get("nguonMay") or "dinh-kem-web",
            "ghiChu": (m.get("cachDung") or m.get("ghiChu") or "Tài nguyên đính kèm nguyên trạng, dùng lại bằng mã."),
            "checksumSha256": sha_muc, "anhXemTruoc": xem_truoc,
            "fileChuan": duong_dan[0], "danhMuc": loai, "soLuong": len(duong_dan),
            "moTa": m.get("moTa") or ten, "diemYeu": m.get("diemYeu") or "Chưa ghi điểm yếu; cần chấm trên video thật.",
            "mucDoUuTien": 4, "tepTaiNguyen": duong_dan, "goiDinhKemSha256": sha_goi,
        }
        if cu: tv["muc"][tv["muc"].index(cu)] = ban
        else: tv["muc"].append(ban)
        theo_ma[ma] = ban
        ket_qua.append({"ma": ma, "trangThai": "da-cap-nhat-thu-vien", "phienBan": pb,
                        "checksumSha256": sha_muc, "tep": duong_dan})
    tv["tongSo"] = len(tv["muc"])
    json.dump(tv, open(thu_vien_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    ra = {"goi": goi, "sha256Goi": sha_goi, "taiNguyen": ket_qua}
    os.makedirs(os.path.join(GOC, "ra"), exist_ok=True)
    json.dump(ra, open(os.path.join(GOC, "ra/dinh-kem.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(json.dumps(ra, ensure_ascii=False))

if __name__ == "__main__":
    main()
