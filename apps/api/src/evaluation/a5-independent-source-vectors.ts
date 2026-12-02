/**
 * A5 / #444 — spec-only oracle inputs, independent of production rule arrays.
 * Source: Hiệp Kỷ Biện Phương Thư I exact scan SHA
 * 60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d
 * and Kanripo WYG Q10/Q11 pinned archive; see A5 dossier for provenance.
 *
 * UNKNOWN is intentional: the book passages prove propositions, not an
 * independent day-level balancing result. No test/build/verify was run.
 */
export const VUNG_IANA_A5 = [
  'Asia/Ho_Chi_Minh',
  'Asia/Tokyo',
  'America/Los_Angeles',
] as const;

export const MA_TRAN_BON_TIET_A5 = [
  { tiet: 'LAP_XUAN', dau: '2026-02-02', giua: '2026-02-04', cuoi: '2026-02-06' },
  { tiet: 'LAP_HA', dau: '2026-05-03', giua: '2026-05-05', cuoi: '2026-05-08' },
  { tiet: 'LAP_THU', dau: '2026-08-05', giua: '2026-08-07', cuoi: '2026-08-10' },
  { tiet: 'LAP_DONG', dau: '2026-11-05', giua: '2026-11-07', cuoi: '2026-11-10' },
] as const;
// These are SEARCH WINDOWS: dau/giua/cuoi are NOT certified Jie offsets.
export const NGAY_THUONG_VA_NHUAN_A5 = [
  '2026-01-15', '2026-05-20', '2026-08-20', '2026-11-29', '2028-02-29',
] as const;

export const MA_TRAN_YEU_CAU_A5 = MA_TRAN_BON_TIET_A5.flatMap((tiet) =>
  VUNG_IANA_A5.flatMap((muiGio) =>
    [tiet.dau, tiet.giua, tiet.cuoi].map((ngayDanSu) => ({
      tiet: tiet.tiet,
      muiGio,
      ngayDanSu,
      phanLoaiSoVoiTiet: 'CHUA_XAC_MINH_MOC_TIET' as const,
      trangThaiKyQ11: 'CHUA_DU_CHUNG_CU' as const,
      duocKetLuanNgay: false as const,
    })),
  ),
);

export const CHUNG_CU_CASE_A5 = [
  {
    id: 'A5-A1-55',
    maMucNguon: 'Q11:SECTION_55',
    vi: { tap: 1, trangIn: 858, trangPdf: 865, cau: 'sau Thổ vượng dụng sự' },
    han: { quyen: 11, folio: 'WYG_011-21b', cau: '土王用事後' },
    loai: 'THO_VUONG_SAU_KHAC_DANG_TRONG',
    expected: 'CHUA_DU_CHUNG_CU',
    viSao: 'Q1 trước 4 Lập ×18 ngày không chứng minh ngay phạm vi 後',
    phanViDu: 'Lấy dangThoVuong=true hoặc false làm Kị Q11 đã chứng',
  },
  {
    id: 'A5-A1-68',
    maMucNguon: 'Q11:SECTION_68',
    vi: { tap: 1, trangIn: 861, trangPdf: 868, cau: 'sau Thổ vượng dụng sự' },
    han: { quyen: 11, folio: 'WYG_011-24a', cau: '土王用事後' },
    loai: 'THO_VUONG_SAU_KHAC_DANG_TRONG',
    expected: 'CHUA_DU_CHUNG_CU',
    viSao: 'chưa có oracle ngày sau Thổ vượng theo ranh riêng từng mùa',
    phanViDu: 'Một cờ Q1 DURING áp cho mọi việc xây/trồng',
  },
  {
    id: 'A5-A2-02',
    maMucNguon: 'Q11:SECTION_02',
    vi: { tap: 1, trangIn: 844, trangPdf: 851, cau: 'Lộc không sớm ngày Thượng sóc xem ở điều về lệ phụ chú' },
    han: { quyen: 11, folio: 'WYG_011-6b', cau: '又忌禄空上朔等日/見鋪註條例餘倣此' },
    loai: 'PHU_CHU_DAN_CHIEU_Q10_KHONG_PHAI_NGUYEN_TO',
    expected: 'CHUA_DU_CHUNG_CU',
    viSao: '等日/Q10 và ngoại lệ/biên năm chưa có proof trọn câu',
    phanViDu: 'Bỏ 等日 khi hai toán hạng đầu đã có giá trị',
  },
  {
    id: 'A5-A3-36-LUNAR-15',
    maMucNguon: 'Q11:SECTION_36',
    vi: { tap: 1, trangIn: 853, trangPdf: 860, cau: 'Mỗi tháng ngày 15, ngày Sóc, Huyền, Vọng' },
    han: { quyen: 11, folio: 'WYG_011-16b', cau: '未日每月十五日朔弦望日' },
    loai: 'NGAY_AM_15_DOC_LAP_PHA_TRANG',
    expected: 'CHUA_DU_CHUNG_CU',
    viSao: 'chưa có oracle đầy đủ lịch âm/pha theo ngày dân sự và zone',
    phanViDu: 'ngày âm 15 suy thành Vọng hoặc Vọng suy thành âm 15',
  },
] as const;

export const MA_TRAN_Q10_BA_NHANH_A5 = [
  {
    id: 'A5-Q10-CHI-NGHI',
    dauVaoGiaDinh: { coNghi: true, coKi: false, canCatHung: 'CHUA_KHOA' },
    expectedDay: 'CHUA_DU_CHUNG_CU',
    kyCuoi: false,
    duocKetLuanNgay: false,
    phanViDu: 'raw Nghi thành ngày Nên ngay',
  },
  {
    id: 'A5-Q10-NGHI-VA-KI',
    dauVaoGiaDinh: { coNghi: true, coKi: true, canCatHung: 'CAN_BANG_GIA_DINH' },
    expectedDay: 'CHUA_DU_CHUNG_CU',
    kyCuoi: false,
    duocKetLuanNgay: false,
    phanViDu: 'bỏ Kị mà chưa kiểm ngoại lệ 遇徳猶忌',
  },
  {
    id: 'A5-Q10-CHUYEN-KI',
    dauVaoGiaDinh: { coNghi: true, coKi: true, canCatHung: 'CAT_THANG_GIA_DINH' },
    expectedDay: 'CHUA_DU_CHUNG_CU',
    kyCuoi: false,
    duocKetLuanNgay: false,
    phanViDu: 'Kị riêng một việc biến thành toàn ngày xấu',
  },
] as const;
