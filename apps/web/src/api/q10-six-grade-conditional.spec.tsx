import type { DongKyQ11SauMotNgoaiLeQ10Api } from './q10-effective-ji-after-kiep-sat';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  kiemTraPhepCanSauDangGiaDinhQ10TheoViec,
  type PhepCanSauDangGiaDinhQ10Api,
} from './q10-six-grade-conditional';
import { ChungCuPhepCanSauDangQ10TheoViec } from '../components/q11-day-source-explorer';

const labels = [
  ['THUONG_GI_THANG_HUNG', '其上吉足勝凶從宜不從忌', 'TU_NEN_KHONG_TU_KY', 'TU_NEN_KHONG_TU_KY'],
  [
    'THUONG_THU_GI_DU_SUC_CHONG_HUNG',
    '上次吉足抵凶遇德從宜不從忌不遇從宜亦從忌',
    'TU_NEN_KHONG_TU_KY',
    'TU_NEN_LAN_TU_KY',
  ],
  [
    'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG',
    '中等吉不抵凶遇德則吉勝從宜不從忌不遇從忌不從宜',
    'TU_NEN_KHONG_TU_KY',
    'TU_KY_KHONG_TU_NEN',
  ],
  [
    'TRUNG_THU_HUNG_THANG_GI',
    '中次凶勝於吉遇德始相抵從宜亦從忌不遇從忌不從宜',
    'TU_NEN_LAN_TU_KY',
    'TU_KY_KHONG_TU_NEN',
  ],
  [
    'HA_HUNG_LAI_GAP_HUNG',
    '其下凶又逢凶遇德從忌不從宜不遇諸事皆忌',
    'TU_KY_KHONG_TU_NEN',
    'MOI_VIEC_DEU_KY',
  ],
  [
    'HA_NHAT_HUNG_CHONG_DAI_HUNG',
    '最下凶叠大凶遇德仍諸事皆忌',
    'MOI_VIEC_DEU_KY',
    'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC',
  ],
] as const;
const translate: Readonly<Record<string, string>> = {
  TU_NEN_KHONG_TU_KY: 'THEO_NEN_BO_KY',
  TU_NEN_LAN_TU_KY: 'THEO_CA_NEN_VA_KY',
  TU_KY_KHONG_TU_NEN: 'THEO_KY_BO_NEN',
  MOI_VIEC_DEU_KY: 'MOI_VIEC_DEU_KY',
  CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC: 'KHONG_CO_MENH_DE_KHONG_DUC',
};
const day = '2026-11-29',
  zone = 'Asia/Ho_Chi_Minh',
  id = 'Q11:SECTION_51';
const valid: PhepCanSauDangGiaDinhQ10Api = {
  ngayDanSu: day,
  muiGio: zone,
  maMucNguonQ11: id,
  maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a',
  trangViet: [793, 794],
  trangHan: ['33b', '34a'],
  soMenhDeNenNguonKhop: 1,
  soMenhDeKyNguonKhop: 2,
  soMenhDeChuaDinhNguon: 0,
  trangThaiNguonQ11: 'DA_CHUNG_MINH_TOAN_BO_MENH_DE_NGUON_THEO_NGAY',
  loaiTru: {
    maNguon: 'Q10:WYG_010-33b..34a+62a..64a',
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    lyDoLoTrinhSauDangBiChan: [],
    nhanToKyChuyenBietTrungNgay: [],
    chuyenKyChiViecCon: [],
    trangThai: 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG',
    duocPhepDungSauDang: false,
    duocPhepBoKyChuyenBiet: false,
    duocKetLuanNgay: false,
  },
  thuNhatChuDaoTheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-34b..36a',
    trangViet: [794, 795, 796],
    trangHan: ['34b', '35a', '35b', '36a'],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThai: 'KHONG_PHAI_NGAY_THU',
    nhanToChuDao: null,
    ketQuaNhanToTheoViec: 'KHONG_DU_DIEU_KIEN_XET_NHAN_TO',
    soLanNhanToTrongKyGocQ11: 0,
    ducNguonQ5: null,
    duocKichHoatQuyTacThuKhongDongChuNenKy: false,
    daXacDinhHangSauDang: false,
    daKhoaNgoaiLeDuc: false,
    duocPhepGhiNenKy: false,
    duocKetLuanNgay: false,
  },
  manNhatChuDaoTheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-36b..37a',
    trangViet: [796, 797],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThai: 'KHONG_PHAI_NGAY_MAN',
    nhanToCanXet: null,
    ketQuaNguonTheoViec: 'KHONG_CO_NHAN_TO_DIEU_KIEN',
    kyTeTuThienCauGapDucVanKy: false,
    chungCuThienCauQ11: 'KHONG_THUOC_VIEC_TE_TU_HOAC_KHONG_PHAI_MAN_THAN',
    duocPhepBoKyTeTu: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  beNhatChuDaoTheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-37a..38a',
    trangViet: [797, 798],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThai: 'KHONG_PHAI_NGAY_BE',
    nhanToCanXet: null,
    ketQuaNguonTheoViec: 'KHONG_CO_NHAN_TO_DIEU_KIEN',
    kyHuyetChiChuyenKham: false,
    chungCuHuyetChiQ11: 'KHONG_THUOC_CHAM_CUU_HOAC_KHONG_PHAI_BE',
    duocPhepBoKyHuyetChi: false,
    daKhoaDucNgoaiLe: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeKyKiepSatThuQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-39a..40a',
    trangViet: [798, 799],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThaiNgay: 'KHONG_THUOC_THU_THANG_DAN_THAN',
    ketQuaKyKiepSatNguonQ11: 'MUC_KHONG_CO_KY_KIEP_SAT',
    ketQuaKyThuNhatNguonQ11: 'MUC_KHONG_CO_KY_THU',
    duocBoRiengKyThuNhatQ11: false,
    phepDieuChinh: 'CHUA_CO_DIEU_KIEN_XET_NGOAI_LE',
    duocBoRiengKyKiepSatQ11: false,
    kyKiepSatVanGiuTheoQ10: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeTaiSatDucQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-40b..41b',
    trangViet: [800, 801],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThaiNgay: 'KHAI_THANG_DAN_THAN_TI_HOI',
    ducNguonQ5: [
      { chuHanQ11: '天徳', maYeuToQ5: 'THIEN_DUC', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '月徳', maYeuToQ5: 'NGUYET_DUC', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '天徳合', maYeuToQ5: 'THIEN_DUC_HOP', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '月徳合', maYeuToQ5: 'NGUYET_DUC_HOP', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
    ],
    coDucKhopNguonTrongNgay: false,
    ketQuaKyTaiSatQ11: 'TAI_SAT_KHONG_KHOP',
    phepDieuChinh: 'KHONG_DU_CAN_CU_DE_BO_KY',
    duocBoRiengKyTaiSatQ11: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-41b..42b',
    trangViet: [801],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThaiNgay: 'KHONG_THUOC_MAO_DAU_NGUY',
    nguyetDucQ5: 'KHONG_KHOP_DIEU_KIEN',
    thienNguyenQ5: 'KHONG_KHOP_DIEU_KIEN',
    coDucHoacNguyenNguonKhop: false,
    ketQuaKyNguyetSatQ11: 'NGUYET_SAT_KHONG_KHOP',
    phepDieuChinh: 'CHUA_CO_CAN_CU_BO_KY',
    duocBoRiengKyNguyetSatQ11: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-43b..44b',
    trangViet: [802, 803],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThaiNgay: 'KHONG_PHAI_BINH_THANG_TI',
    nguyetDucQ5: 'KHONG_KHOP_DIEU_KIEN',
    thienDucHopQ5: 'KHONG_KHOP_DIEU_KIEN',
    thienNguyenQ5: 'KHONG_KHOP_DIEU_KIEN',
    coDucNguyenKhop: false,
    ketQuaKyNguyetHinhQ11: 'NGUYET_HINH_KHONG_KHOP',
    phepDieuChinh: 'KHONG_DU_CAN_CU_BO_KY',
    duocBoRiengKyNguyetHinhQ11: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-45b..46a',
    trangViet: [804, 805],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    trangThaiNgay: 'NGOAI_NHOM_TRU_CHAP',
    thienDucQ5: 'KHONG_KHOP_DIEU_KIEN',
    nguyetDucQ5: 'KHONG_KHOP_DIEU_KIEN',
    coMotTrongHaiDucKhop: false,
    ketQuaThuNhatQ5: 'KHONG_KHOP_DIEU_KIEN',
    ketQuaDaiThoiQ11: 'KHONG_KHOP_DIEU_KIEN',
    ketQuaKyNguyetHaiQ11: 'NGUYET_HAI_KHONG_KHOP',
    phepDieuChinh: 'KHONG_DU_CAN_CU_BO_KY',
    duocBoRiengKyNguyetHaiQ11: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeYemDoiChieuDieuQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-51b..52a',
    trangViet: [811],
    chiThangTheoTiet: 'HOI',
    chuHanKyNguon: null,
    maYeuToKyNguon: null,
    ducNguonQ5: [
      { chuHanQ11: '天徳', maYeuToQ5: 'THIEN_DUC', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '月徳', maYeuToQ5: 'NGUYET_DUC', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '天徳合', maYeuToQ5: 'THIEN_DUC_HOP', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '月徳合', maYeuToQ5: 'NGUYET_DUC_HOP', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '天赦', maYeuToQ5: 'THIEN_XA', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
    ],
    ketQuaThienNguyenQ5: 'KHONG_KHOP_DIEU_KIEN',
    coDucHoacXaNguonKhop: false,
    ketQuaKyNguyetPhaQ11: 'KHONG_KHOP_DIEU_KIEN',
    trangThaiGioiHan: 'KHONG_PHAI_BA_VIEC_NGUON',
    ketQuaLaKyQ11: 'KHONG_CO_LA_KY_NAY',
    phepDieuChinh: 'KHONG_DU_CAN_CU_BO_KY',
    duocBoRiengKyYemDoiChieuDieuQ11: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeDaiThoiHamTriQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-52a..53b',
    trangViet: [811, 812],
    chiThangTheoTiet: 'HOI',
    trucTaiGiuaNgay: 'KHAI',
    chuHanKyNguon: null,
    maYeuToKyNguon: null,
    ketQuaQuanNhatQ5: 'KHONG_KHOP_DIEU_KIEN',
    ketQuaLucHopQ4Q11: 'KHONG_KHOP_DIEU_KIEN',
    ketQuaLucHaiQ4Q11: 'KHONG_KHOP_DIEU_KIEN',
    thienDucQ5: 'KHONG_KHOP_DIEU_KIEN',
    nguyetDucQ5: 'KHONG_KHOP_DIEU_KIEN',
    coMotTrongHaiDucQ5Khop: false,
    trangThaiNguon: 'KHONG_THUOC_NHOM_GIAM_KY_THEO_Q10',
    maNgoaiLePhoChu29Q10: 'Q10:PHO_CHU_29',
    baNgoaiLeTuBaiQ5Q4: [],
    ketQuaNguonNgayPC29: 'KHONG_KHOP_DIEU_KIEN',
    duocBoDaiThoiKhiGapPC29: false,
    ketQuaKyGocQ11: 'KHONG_CO_LA_KY_DAI_THOI',
    phepDieuChinh: 'KHONG_DU_DIEU_KIEN_BO_KY',
    duocBoRiengKyDaiThoiHamTriQ11: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-55a..56a',
    trangViet: [814],
    chiThangTheoTiet: 'HOI',
    ducQ5: [
      { chuHanQ11: '天徳', maYeuToQ5: 'THIEN_DUC', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '月徳', maYeuToQ5: 'NGUYET_DUC', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '天徳合', maYeuToQ5: 'THIEN_DUC_HOP', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
      { chuHanQ11: '月徳合', maYeuToQ5: 'NGUYET_DUC_HOP', ketQuaNguon: 'KHONG_KHOP_DIEU_KIEN' },
    ],
    coBonDucNguonKhop: false,
    ketQuaNguyetYemQ11: 'KHONG_KHOP_DIEU_KIEN',
    trangThaiNgoaiLe: 'KHONG_PHAM_NGUYET_YEM_THEO_Q10',
    ketQuaKyTuKhiQ11: 'MUC_KHONG_CO_KY_TU_KHI',
    phepDieuChinh: 'KHONG_DU_CAN_CU_BO_KY',
    duocBoRiengKyTuKhiQ11: false,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  bangKyQ11SauNgoaiLeKiepSatQ10: {
    ngayDanSu: day,
    muiGio: zone,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-39a..56a+Q11:ORIGINAL_JI',
    soMenhDeKyGocQ11: 3,
    cacKyNguonQ11DaKhop: [
      { thuTuMenhDeKyQ11: 0, chuHan: '劫煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'KIEP_SAT' },
      { thuTuMenhDeKyQ11: 1, chuHan: '月煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'NGUYET_SAT' },
    ],
    cacKyBoRiengTheoQ10: [],
    cacKyConSauRiengNgoaiLeKiepSat: [
      { thuTuMenhDeKyQ11: 0, chuHan: '劫煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'KIEP_SAT' },
      { thuTuMenhDeKyQ11: 1, chuHan: '月煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'NGUYET_SAT' },
    ],
    cacKyChuaKhoaNguonQ11: [],
    soKyKhopGocQ11: 2,
    soKyDaBoRiengTheoQ10: 0,
    soKyKhopConSauRiengNgoaiLeKiepSat: 2,
    daCanHetNgoaiLeKyQ10: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  },
  trangThaiPhepCan: 'CHI_MO_PHONG_DIEU_KIEN_DO_CHUA_XAC_DINH_DANG_VA_DUC',
  cacNhanhGiaDinh: labels.flatMap(([bac, han, a, b]) =>
    [a, b].map((meaning, i) => ({
      bac,
      hanNguon: han,
      giaDinhGapDuc: i === 0,
      nghiaQ10: meaning,
      thaoTacNeuDuDuKien: translate[meaning] as 'THEO_NEN_BO_KY',
      soMenhDeNenGocKhop: 1,
      soMenhDeKyGocKhop: 2,
      duocChonNhanhChoNgay: false as const,
      duocPhepPhoChu: false as const,
    })),
  ),
  daXacDinhDangThucTe: false,
  daXacDinhDucApDung: false,
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
};
const check = (x: PhepCanSauDangGiaDinhQ10Api) =>
  kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, day, zone, id);

describe('Q10 6×2 conditional original interpretation on real day and Q11 source', () => {
  it('renders all six semantic cases without claiming actual grade, auspicious date, or final calendar', () => {
    expect(check(valid)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={valid} />);
    expect(html).toContain('Thượng: cát thắng hung');
    expect(html).toContain('Tối hạ: hung chồng đại hung');
    expect(html).toContain('Giả định gặp Đức');
    expect(html).toContain('Theo cả Nên và Kị');
    expect(html).toContain('Sách không nêu nhánh không gặp Đức');
    expect(html).toContain('Chưa có chứng thư xác định ngày thuộc bậc nào');
    expect(html).not.toContain('Đã chọn ngày');
  });
  it('a Kiến/Phá source exclusion suppresses 12 hypothetical outputs without a day-level veto', () => {
    const excluded: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      loaiTru: {
        ...valid.loaiTru,
        lyDoLoTrinhSauDangBiChan: ['NGAY_KIEN_PHA_NGOAI_SAU_DANG'],
        trangThai: 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG',
      },
      trangThaiPhepCan: 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON',
      cacNhanhGiaDinh: [],
    };
    expect(check(excluded)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={excluded} />);
    expect(html).toContain('thuộc diện loại trừ');
    expect(html).not.toContain('Giả định gặp Đức');
  });
  it('actual Thu day month-priority picks Kiếp Sát rather than generic six-grade scoring', () => {
    const thu: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      thuNhatChuDaoTheoViec: {
        ...valid.thuNhatChuDaoTheoViec,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
        trangThai: 'THU_THEO_KIEP_SAT',
        nhanToChuDao: '劫煞',
        soLanNhanToTrongKyGocQ11: 1,
        ketQuaNhanToTheoViec: 'NHAN_TO_Q11_KHOP_KY_GOC',
      },
    };
    expect(check(thu)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={thu} />);
    expect(html).toContain('Q10 Thu nhật');
    expect(html).toContain('劫煞');
    expect(html).toContain('mệnh đề Kị Q11 của đúng việc đã khớp');
    expect(html).toContain('không phải kết luận Nên/Kị toàn ngày');
    expect(
      check({
        ...thu,
        thuNhatChuDaoTheoViec: {
          ...thu.thuNhatChuDaoTheoViec,
          chiThangTheoTiet: 'MAO',
        },
      }),
    ).toBe(false);
    expect(
      check({
        ...thu,
        thuNhatChuDaoTheoViec: {
          ...thu.thuNhatChuDaoTheoViec,
          daKhoaNgoaiLeDuc: true as false,
        },
      }),
    ).toBe(false);
  });

  it('Q10 Thu month-Ngọ Q5 certified 月德合 activates ONLY the scoped no-double-annotation source rule', () => {
    const proof: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      ngayDanSu: '2028-07-05',
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...valid.bangKyQ11SauNgoaiLeKiepSatQ10,
        ngayDanSu: '2028-07-05',
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...valid.ngoaiLeTaiSatDucQ10TheoViec,
        ngayDanSu: '2028-07-05',
        maMucNguonQ11: id,
        chiThangTheoTiet: 'NGO',
        trucTaiGiuaNgay: 'THU',
        trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
      },
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...valid.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        ngayDanSu: '2028-07-05',
        maMucNguonQ11: id,
        chiThangTheoTiet: 'NGO',
        trucTaiGiuaNgay: 'THU',
      },
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...valid.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        ngayDanSu: '2028-07-05',
        maMucNguonQ11: id,
        chiThangTheoTiet: 'NGO',
        trucTaiGiuaNgay: 'THU',
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...valid.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        ngayDanSu: '2028-07-05',
        maMucNguonQ11: id,
        chiThangTheoTiet: 'NGO',
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...valid.ngoaiLeDaiThoiHamTriQ10TheoViec,
        ngayDanSu: '2028-07-05',
        maMucNguonQ11: id,
        chiThangTheoTiet: 'NGO',
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...valid.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        ngayDanSu: '2028-07-05',
        maMucNguonQ11: id,
        chiThangTheoTiet: 'NGO',
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...valid.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        ngayDanSu: '2028-07-05',
        maMucNguonQ11: id,
        chiThangTheoTiet: 'NGO',
        trucTaiGiuaNgay: 'THU',
      },
      loaiTru: { ...valid.loaiTru, ngayDanSu: '2028-07-05' },
      manNhatChuDaoTheoViec: { ...valid.manNhatChuDaoTheoViec, ngayDanSu: '2028-07-05' },
      beNhatChuDaoTheoViec: { ...valid.beNhatChuDaoTheoViec, ngayDanSu: '2028-07-05' },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...valid.ngoaiLeKyKiepSatThuQ10TheoViec,
        ngayDanSu: '2028-07-05',
        chiThangTheoTiet: 'NGO',
        trucTaiGiuaNgay: 'THU',
      },
      thuNhatChuDaoTheoViec: {
        ...valid.thuNhatChuDaoTheoViec,
        ngayDanSu: '2028-07-05',
        chiThangTheoTiet: 'NGO',
        trucTaiGiuaNgay: 'THU',
        trangThai: 'THU_CO_DAI_THOI_CON_DUC_NGOAI_LE',
        nhanToChuDao: '大時',
        ketQuaNhanToTheoViec: 'NHAN_TO_Q11_KHOP_KY_GOC',
        soLanNhanToTrongKyGocQ11: 1,
        ducNguonQ5: {
          chuHanQ11: '月徳合',
          trangVietQ5: 400,
          maYeuToQ5: 'NGUYET_DUC_HOP',
          ketQuaMenhDeQ5: 'KHOP_DIEU_KIEN',
          nhanDinhQ10: 'DA_KHOA_GAP_DUC_CHO_QUY_TAC_THU_KHONG_DONG_CHU_NEN_KY',
          duocPhepGhiNenKy: false,
        },
        duocKichHoatQuyTacThuKhongDongChuNenKy: true,
      },
    };
    const checkYear = kiemTraPhepCanSauDangGiaDinhQ10TheoViec;
    expect(checkYear(proof, '2028-07-05', zone, id)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={proof} />);
    expect(html).toContain('Đức Q5');
    expect(html).toContain('月徳合');
    expect(html).toContain('đã khớp ngày này');
    expect(html).toContain('Chưa xác định công việc cuối cùng thuộc phía Nên hay Kị');
    expect(html).toContain('không phải kết luận Nên/Kị toàn ngày');
    for (const fake of [
      { ...proof.thuNhatChuDaoTheoViec, duocKichHoatQuyTacThuKhongDongChuNenKy: false },
      {
        ...proof.thuNhatChuDaoTheoViec,
        ducNguonQ5: {
          ...proof.thuNhatChuDaoTheoViec.ducNguonQ5!,
          maYeuToQ5: 'NGUYET_DUC' as 'NGUYET_DUC_HOP',
        },
      },
      {
        ...proof.thuNhatChuDaoTheoViec,
        ducNguonQ5: { ...proof.thuNhatChuDaoTheoViec.ducNguonQ5!, duocPhepGhiNenKy: true as false },
      },
    ]) {
      expect(checkYear({ ...proof, thuNhatChuDaoTheoViec: fake }, '2028-07-05', zone, id)).toBe(
        false,
      );
    }
  });

  it('Shen Mãn 2026-08-16 has nonwaivable TianGou ONLY for ritual §1, no six-grade cancellation', () => {
    const ritDay = '2026-08-16',
      ritId = 'Q11:SECTION_01';
    const ritual: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      ngayDanSu: ritDay,
      maMucNguonQ11: ritId,
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...valid.bangKyQ11SauNgoaiLeKiepSatQ10,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...valid.ngoaiLeTaiSatDucQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
        trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
      },
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...valid.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
      },
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...valid.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...valid.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...valid.ngoaiLeDaiThoiHamTriQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...valid.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...valid.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
      },
      loaiTru: {
        ...valid.loaiTru,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        nhanToKyChuyenBietTrungNgay: ['天狗'],
        lyDoLoTrinhSauDangBiChan: ['KY_CHUYEN_BIET_GAP_DUC_VAN_KY'],
        trangThai: 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG',
      },
      thuNhatChuDaoTheoViec: {
        ...valid.thuNhatChuDaoTheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
      },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...valid.ngoaiLeKyKiepSatThuQ10TheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
      },
      beNhatChuDaoTheoViec: {
        ...valid.beNhatChuDaoTheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
      },
      manNhatChuDaoTheoViec: {
        ...valid.manNhatChuDaoTheoViec,
        ngayDanSu: ritDay,
        maMucNguonQ11: ritId,
        chiThangTheoTiet: 'THAN',
        trucTaiGiuaNgay: 'MAN',
        trangThai: 'MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU',
        nhanToCanXet: '守日',
        ketQuaNguonTheoViec: 'CHUA_CO_ORACLE_NEN_GOC_DU_THANG',
        kyTeTuThienCauGapDucVanKy: true,
        chungCuThienCauQ11: 'KHOP_KY_GOC',
      },
      trangThaiPhepCan: 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON',
      cacNhanhGiaDinh: [],
    };
    expect(kiemTraPhepCanSauDangGiaDinhQ10TheoViec(ritual, ritDay, zone, ritId)).toBe(true);
    expect(
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
        {
          ...ritual,
          loaiTru: { ...ritual.loaiTru, nhanToKyChuyenBietTrungNgay: [] },
        },
        ritDay,
        zone,
        ritId,
      ),
    ).toBe(false);
    expect(
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
        {
          ...ritual,
          manNhatChuDaoTheoViec: {
            ...ritual.manNhatChuDaoTheoViec,
            kyTeTuThienCauGapDucVanKy: false,
          },
        },
        ritDay,
        zone,
        ritId,
      ),
    ).toBe(false);
    expect(
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
        {
          ...ritual,
          maMucNguonQ11: id,
        },
        ritDay,
        zone,
        id,
      ),
    ).toBe(false);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={ritual} />);
    expect(html).toContain('Mãn nhật');
    expect(html).toContain('天狗');
    expect(html).toContain('cúng tế');
    expect(html).toContain('Không thể dùng phép cân chung');
  });

  it('Bế day 2026-03-17 §38 血支 original special Ji blocks generic Q10 grades only for acupuncture', () => {
    const bloodDate = '2026-03-17',
      bloodUse = 'Q11:SECTION_38';
    const bleeding: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      ngayDanSu: bloodDate,
      maMucNguonQ11: bloodUse,
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...valid.bangKyQ11SauNgoaiLeKiepSatQ10,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...valid.ngoaiLeTaiSatDucQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
        trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
      },
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...valid.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
      },
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...valid.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...valid.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...valid.ngoaiLeDaiThoiHamTriQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...valid.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...valid.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
      },
      loaiTru: {
        ...valid.loaiTru,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        nhanToKyChuyenBietTrungNgay: ['血支'],
        lyDoLoTrinhSauDangBiChan: ['KY_CHUYEN_BIET_GAP_DUC_VAN_KY'],
        trangThai: 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG',
      },
      thuNhatChuDaoTheoViec: {
        ...valid.thuNhatChuDaoTheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
      },
      manNhatChuDaoTheoViec: {
        ...valid.manNhatChuDaoTheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
      },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...valid.ngoaiLeKyKiepSatThuQ10TheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
      },
      beNhatChuDaoTheoViec: {
        ...valid.beNhatChuDaoTheoViec,
        ngayDanSu: bloodDate,
        maMucNguonQ11: bloodUse,
        chiThangTheoTiet: 'MAO',
        trucTaiGiuaNgay: 'BE',
        trangThai: 'BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC',
        nhanToCanXet: '王日',
        ketQuaNguonTheoViec: 'CHUA_CO_ORACLE_DUC_GHEP_NEN_KY',
        kyHuyetChiChuyenKham: true,
        chungCuHuyetChiQ11: 'KHOP_KY_GOC',
      },
      trangThaiPhepCan: 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON',
      cacNhanhGiaDinh: [],
    };
    const checkBlood = (x: PhepCanSauDangGiaDinhQ10Api) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, bloodDate, zone, bloodUse);
    expect(checkBlood(bleeding)).toBe(true);
    expect(
      checkBlood({
        ...bleeding,
        loaiTru: {
          ...bleeding.loaiTru,
          nhanToKyChuyenBietTrungNgay: [],
        },
      }),
    ).toBe(false);
    expect(
      checkBlood({
        ...bleeding,
        beNhatChuDaoTheoViec: {
          ...bleeding.beNhatChuDaoTheoViec,
          duocPhepBoKyHuyetChi: true as false,
        },
      }),
    ).toBe(false);
    expect(
      checkBlood({
        ...bleeding,
        beNhatChuDaoTheoViec: {
          ...bleeding.beNhatChuDaoTheoViec,
          maMucNguonQ11: 'Q11:SECTION_51',
        },
      }),
    ).toBe(false);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={bleeding} />);
    expect(html).toContain('Bế nhật');
    expect(html).toContain('血支');
    expect(html).toContain('châm cứu');
  });

  it('06/02/2026 Q10 removes both 收日 and 劫煞 for §51, keeps military Kiếp Sát', () => {
    const iso = '2026-02-06',
      use = 'Q11:SECTION_51';
    const trade: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      ngayDanSu: iso,
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...valid.bangKyQ11SauNgoaiLeKiepSatQ10,
        ngayDanSu: iso,
        cacKyNguonQ11DaKhop: [
          { thuTuMenhDeKyQ11: 0, chuHan: '收日', loaiNguonQ11: 'TRUC', maYeuToQ11: null },
          { thuTuMenhDeKyQ11: 1, chuHan: '劫煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'KIEP_SAT' },
        ],
        cacKyBoRiengTheoQ10: [
          { thuTuMenhDeKyQ11: 0, chuHan: '收日', loaiNguonQ11: 'TRUC', maYeuToQ11: null },
          { thuTuMenhDeKyQ11: 1, chuHan: '劫煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'KIEP_SAT' },
        ],
        cacKyConSauRiengNgoaiLeKiepSat: [],
        soKyDaBoRiengTheoQ10: 2,
        soKyKhopConSauRiengNgoaiLeKiepSat: 0,
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...valid.ngoaiLeTaiSatDucQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: use,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
        trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
      },
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...valid.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: use,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
      },
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...valid.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: use,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...valid.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: use,
        chiThangTheoTiet: 'DAN',
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...valid.ngoaiLeDaiThoiHamTriQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: use,
        chiThangTheoTiet: 'DAN',
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...valid.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: use,
        chiThangTheoTiet: 'DAN',
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...valid.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: use,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
      },
      loaiTru: { ...valid.loaiTru, ngayDanSu: iso },
      thuNhatChuDaoTheoViec: {
        ...valid.thuNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
        trangThai: 'THU_THEO_KIEP_SAT',
        nhanToChuDao: '劫煞',
        ketQuaNhanToTheoViec: 'NHAN_TO_Q11_KHOP_KY_GOC',
        soLanNhanToTrongKyGocQ11: 1,
      },
      manNhatChuDaoTheoViec: {
        ...valid.manNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
      },
      beNhatChuDaoTheoViec: {
        ...valid.beNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
      },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...valid.ngoaiLeKyKiepSatThuQ10TheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'THU',
        trangThaiNgay: 'DA_CHUNG_MINH_THU_THANG_DAN_THAN_LUC_HOP',
        ketQuaKyKiepSatNguonQ11: 'KY_KIEP_SAT_KHOP_GOC',
        ketQuaKyThuNhatNguonQ11: 'KY_THU_KHOP_GOC',
        duocBoRiengKyThuNhatQ11: true,
        phepDieuChinh: 'KHONG_CON_KY_BOI_RIENG_KIEP_SAT_CHO_VIEC_NAY',
        duocBoRiengKyKiepSatQ11: true,
      },
    };
    const checkTrade = (x: PhepCanSauDangGiaDinhQ10Api) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, iso, zone, use);
    expect(checkTrade(trade)).toBe(true);
    expect(
      checkTrade({
        ...trade,
        ngoaiLeKyKiepSatThuQ10TheoViec: {
          ...trade.ngoaiLeKyKiepSatThuQ10TheoViec,
          duocPhepBoKyKhac: true as false,
        },
      }),
    ).toBe(false);
    expect(
      checkTrade({
        ...trade,
        thuNhatChuDaoTheoViec: {
          ...trade.thuNhatChuDaoTheoViec,
          nhanToChuDao: '月刑',
        },
      }),
    ).toBe(false);
    const militaryUse = 'Q11:SECTION_20';
    const military: PhepCanSauDangGiaDinhQ10Api = {
      ...trade,
      maMucNguonQ11: militaryUse,
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...trade.bangKyQ11SauNgoaiLeKiepSatQ10,
        maMucNguonQ11: militaryUse,
        cacKyBoRiengTheoQ10: [trade.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop[0]!],
        cacKyConSauRiengNgoaiLeKiepSat: [
          trade.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop[1]!,
        ],
        soKyDaBoRiengTheoQ10: 1,
        soKyKhopConSauRiengNgoaiLeKiepSat: 1,
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...trade.ngoaiLeTaiSatDucQ10TheoViec,
        maMucNguonQ11: militaryUse,
      },
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...trade.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        maMucNguonQ11: militaryUse,
      },
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...trade.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        maMucNguonQ11: militaryUse,
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...trade.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        maMucNguonQ11: militaryUse,
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...trade.ngoaiLeDaiThoiHamTriQ10TheoViec,
        maMucNguonQ11: militaryUse,
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...trade.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        maMucNguonQ11: militaryUse,
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...trade.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        maMucNguonQ11: militaryUse,
      },
      loaiTru: { ...trade.loaiTru, maMucNguonQ11: militaryUse },
      thuNhatChuDaoTheoViec: { ...trade.thuNhatChuDaoTheoViec, maMucNguonQ11: militaryUse },
      manNhatChuDaoTheoViec: { ...trade.manNhatChuDaoTheoViec, maMucNguonQ11: militaryUse },
      beNhatChuDaoTheoViec: { ...trade.beNhatChuDaoTheoViec, maMucNguonQ11: militaryUse },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...trade.ngoaiLeKyKiepSatThuQ10TheoViec,
        maMucNguonQ11: militaryUse,
        phepDieuChinh: 'GIU_NGUYEN_KY_KIEP_SAT_CHO_QUAN_SU_Y_TE',
        duocBoRiengKyKiepSatQ11: false,
        kyKiepSatVanGiuTheoQ10: true,
      },
    };
    expect(kiemTraPhepCanSauDangGiaDinhQ10TheoViec(military, iso, zone, militaryUse)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={trade} />);
    expect(html).toContain('Kiếp Sát');
    expect(html).toContain('không còn Kị bởi riêng Kiếp Sát');
    expect(html).toContain('Không xóa Kị ngoài hai lá đã chứng minh');
    expect(html).toContain('Danh sách Kị nguồn sau các điều khoản Q10 đã chứng minh');
    expect(html).toContain('收日');
    expect(html).toContain('còn');
    expect(html).toContain('chưa xử lý hết các ngoại lệ Q10');
    const wrongDrop = structuredClone(trade);
    wrongDrop.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10[0]!.chuHan = '月煞';
    expect(checkTrade(wrongDrop)).toBe(false);
    const wrongOther = structuredClone(trade);
    (
      wrongOther.bangKyQ11SauNgoaiLeKiepSatQ10
        .cacKyConSauRiengNgoaiLeKiepSat as DongKyQ11SauMotNgoaiLeQ10Api[]
    ).push({
      thuTuMenhDeKyQ11: 0,
      chuHan: '收日',
      loaiNguonQ11: 'TRUC',
      maYeuToQ11: null,
    });
    expect(checkTrade(wrongOther)).toBe(false);
  });

  it('07/02/2026 Q10 Đức Q5 waives ONLY 災煞 for §51; 四耗 survives; §20 military keeps 災煞', () => {
    const iso = '2026-02-07';
    const trade: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      ngayDanSu: iso,
      soMenhDeKyNguonKhop: 2,
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...valid.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
      },
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...valid.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...valid.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAN',
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...valid.ngoaiLeDaiThoiHamTriQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAN',
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...valid.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAN',
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...valid.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
      },
      loaiTru: { ...valid.loaiTru, ngayDanSu: iso },
      thuNhatChuDaoTheoViec: {
        ...valid.thuNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
      },
      manNhatChuDaoTheoViec: {
        ...valid.manNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
      },
      beNhatChuDaoTheoViec: {
        ...valid.beNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
      },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...valid.ngoaiLeKyKiepSatThuQ10TheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...valid.ngoaiLeTaiSatDucQ10TheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'KHAI',
        ducNguonQ5: valid.ngoaiLeTaiSatDucQ10TheoViec.ducNguonQ5.map((x) => ({
          ...x,
          ketQuaNguon: x.chuHanQ11 === '天徳合' ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        })),
        coDucKhopNguonTrongNgay: true,
        ketQuaKyTaiSatQ11: 'TAI_SAT_KHOP_GOC',
        phepDieuChinh: 'BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC',
        duocBoRiengKyTaiSatQ11: true,
      },
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...valid.bangKyQ11SauNgoaiLeKiepSatQ10,
        ngayDanSu: iso,
        cacKyNguonQ11DaKhop: [
          { thuTuMenhDeKyQ11: 0, chuHan: '災煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'TAI_SAT' },
          { thuTuMenhDeKyQ11: 1, chuHan: '四耗', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'TU_HAO' },
        ],
        cacKyBoRiengTheoQ10: [
          { thuTuMenhDeKyQ11: 0, chuHan: '災煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'TAI_SAT' },
        ],
        cacKyConSauRiengNgoaiLeKiepSat: [
          { thuTuMenhDeKyQ11: 1, chuHan: '四耗', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'TU_HAO' },
        ],
        soKyDaBoRiengTheoQ10: 1,
        soKyKhopConSauRiengNgoaiLeKiepSat: 1,
      },
    };
    const checkDay = (x: PhepCanSauDangGiaDinhQ10Api) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, iso, zone, id);
    expect(checkDay(trade)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={trade} />);
    expect(html).toContain('Tai Sát');
    expect(html).toContain('天徳合');
    expect(html).toContain('四耗');
    expect(html).toContain('không');
    const forged = structuredClone(trade);
    forged.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10[0]!.chuHan = '四耗';
    expect(checkDay(forged)).toBe(false);
    const forgedQ5 = structuredClone(trade);
    forgedQ5.ngoaiLeTaiSatDucQ10TheoViec.coDucKhopNguonTrongNgay = false;
    expect(checkDay(forgedQ5)).toBe(false);
    const armyUse = 'Q11:SECTION_20';
    const military: PhepCanSauDangGiaDinhQ10Api = {
      ...trade,
      maMucNguonQ11: armyUse,
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...trade.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...trade.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...trade.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...trade.ngoaiLeDaiThoiHamTriQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...trade.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...trade.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      loaiTru: { ...trade.loaiTru, maMucNguonQ11: armyUse },
      thuNhatChuDaoTheoViec: { ...trade.thuNhatChuDaoTheoViec, maMucNguonQ11: armyUse },
      manNhatChuDaoTheoViec: { ...trade.manNhatChuDaoTheoViec, maMucNguonQ11: armyUse },
      beNhatChuDaoTheoViec: { ...trade.beNhatChuDaoTheoViec, maMucNguonQ11: armyUse },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...trade.ngoaiLeKyKiepSatThuQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...trade.ngoaiLeTaiSatDucQ10TheoViec,
        maMucNguonQ11: armyUse,
        phepDieuChinh: 'GIU_KY_QUAN_SU_Y_TE',
        duocBoRiengKyTaiSatQ11: false,
      },
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...trade.bangKyQ11SauNgoaiLeKiepSatQ10,
        maMucNguonQ11: armyUse,
        cacKyBoRiengTheoQ10: [],
        cacKyConSauRiengNgoaiLeKiepSat: trade.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop,
        soKyDaBoRiengTheoQ10: 0,
        soKyKhopConSauRiengNgoaiLeKiepSat: 2,
      },
    };
    expect(kiemTraPhepCanSauDangGiaDinhQ10TheoViec(military, iso, zone, armyUse)).toBe(true);
  });

  it('28/09/2028 月煞: true Q5 天願, Q10 waives only 月煞 of §51 and military §20 retains it', () => {
    const iso = '2028-09-28',
      armyUse = 'Q11:SECTION_20';
    const row = {
      thuTuMenhDeKyQ11: 0,
      chuHan: '月煞',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'NGUYET_SAT',
    };
    const q: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      ngayDanSu: iso,
      soMenhDeKyNguonKhop: 1,
      cacNhanhGiaDinh: valid.cacNhanhGiaDinh.map((x) => ({ ...x, soMenhDeKyGocKhop: 1 })),
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...valid.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...valid.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAU',
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...valid.ngoaiLeDaiThoiHamTriQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAU',
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...valid.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAU',
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...valid.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        ngayDanSu: iso,
        maMucNguonQ11: id,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
      },
      loaiTru: { ...valid.loaiTru, ngayDanSu: iso },
      thuNhatChuDaoTheoViec: {
        ...valid.thuNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
      },
      manNhatChuDaoTheoViec: {
        ...valid.manNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
      },
      beNhatChuDaoTheoViec: {
        ...valid.beNhatChuDaoTheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
      },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...valid.ngoaiLeKyKiepSatThuQ10TheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
      },
      ngoaiLeTaiSatDucQ10TheoViec: {
        ...valid.ngoaiLeTaiSatDucQ10TheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
        trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
      },
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...valid.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        ngayDanSu: iso,
        chiThangTheoTiet: 'DAU',
        trucTaiGiuaNgay: 'NGUY',
        trangThaiNgay: 'MAO_DAU_NGUY_LUC_HOP',
        thienNguyenQ5: 'KHOP_DIEU_KIEN',
        coDucHoacNguyenNguonKhop: true,
        ketQuaKyNguyetSatQ11: 'NGUYET_SAT_KHOP_GOC',
        phepDieuChinh: 'BO_RIENG_KY_NGUYET_SAT',
        duocBoRiengKyNguyetSatQ11: true,
      },
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...valid.bangKyQ11SauNgoaiLeKiepSatQ10,
        ngayDanSu: iso,
        cacKyNguonQ11DaKhop: [row],
        cacKyBoRiengTheoQ10: [row],
        cacKyConSauRiengNgoaiLeKiepSat: [],
        soKyKhopGocQ11: 1,
        soKyDaBoRiengTheoQ10: 1,
        soKyKhopConSauRiengNgoaiLeKiepSat: 0,
      },
    };
    const check = (x: PhepCanSauDangGiaDinhQ10Api, use = id) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, iso, zone, use);
    expect(check(q)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={q} />);
    expect(html).toContain('Nguyệt Sát');
    expect(html).toContain('天願');
    expect(html).toContain('月煞');
    const fake = structuredClone(q);
    fake.ngoaiLeNguyetSatDucNguyenQ10TheoViec.coDucHoacNguyenNguonKhop = false;
    expect(check(fake)).toBe(false);
    const fakeJi = structuredClone(q);
    fakeJi.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10[0]!.chuHan = '四耗';
    expect(check(fakeJi)).toBe(false);
    const army: PhepCanSauDangGiaDinhQ10Api = {
      ...q,
      maMucNguonQ11: armyUse,
      ngoaiLeNguyetHinhTiBinhQ10TheoViec: {
        ...q.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: {
        ...q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeDaiThoiHamTriQ10TheoViec: {
        ...q.ngoaiLeDaiThoiHamTriQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeYemDoiChieuDieuQ10TheoViec: {
        ...q.ngoaiLeYemDoiChieuDieuQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeNguyetHaiHaiDucQ10TheoViec: {
        ...q.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      loaiTru: { ...q.loaiTru, maMucNguonQ11: armyUse },
      thuNhatChuDaoTheoViec: { ...q.thuNhatChuDaoTheoViec, maMucNguonQ11: armyUse },
      manNhatChuDaoTheoViec: { ...q.manNhatChuDaoTheoViec, maMucNguonQ11: armyUse },
      beNhatChuDaoTheoViec: { ...q.beNhatChuDaoTheoViec, maMucNguonQ11: armyUse },
      ngoaiLeKyKiepSatThuQ10TheoViec: {
        ...q.ngoaiLeKyKiepSatThuQ10TheoViec,
        maMucNguonQ11: armyUse,
      },
      ngoaiLeTaiSatDucQ10TheoViec: { ...q.ngoaiLeTaiSatDucQ10TheoViec, maMucNguonQ11: armyUse },
      ngoaiLeNguyetSatDucNguyenQ10TheoViec: {
        ...q.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
        maMucNguonQ11: armyUse,
        phepDieuChinh: 'GIU_KY_QUAN_SU_Y_TE',
        duocBoRiengKyNguyetSatQ11: false,
      },
      bangKyQ11SauNgoaiLeKiepSatQ10: {
        ...q.bangKyQ11SauNgoaiLeKiepSatQ10,
        maMucNguonQ11: armyUse,
        cacKyBoRiengTheoQ10: [],
        cacKyConSauRiengNgoaiLeKiepSat: [row],
        soKyDaBoRiengTheoQ10: 0,
        soKyKhopConSauRiengNgoaiLeKiepSat: 1,
      },
    };
    expect(check(army, armyUse)).toBe(true);
  });

  it('31/03/2026 Q10 月害: Q5 守日+月徳 permit exactly one §51 Ji deletion, §20 stays Ji', () => {
    const iso = '2026-03-31',
      armyUse = 'Q11:SECTION_20';
    const q = structuredClone(valid);
    const row: DongKyQ11SauMotNgoaiLeQ10Api = {
      thuTuMenhDeKyQ11: 0,
      chuHan: '月害',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'NGUYET_HAI',
    };
    Object.assign(q, { ngayDanSu: iso, soMenhDeKyNguonKhop: 1 });
    Object.assign(q.loaiTru, { ngayDanSu: iso });
    for (const x of q.cacNhanhGiaDinh) Object.assign(x, { soMenhDeKyGocKhop: 1 });
    for (const x of [
      q.thuNhatChuDaoTheoViec,
      q.manNhatChuDaoTheoViec,
      q.beNhatChuDaoTheoViec,
      q.ngoaiLeKyKiepSatThuQ10TheoViec,
      q.ngoaiLeTaiSatDucQ10TheoViec,
      q.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      q.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      q.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      q.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      q.ngoaiLeDaiThoiHamTriQ10TheoViec,
      q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
    ])
      Object.assign(x, { ngayDanSu: iso, chiThangTheoTiet: 'MAO', trucTaiGiuaNgay: 'TRU' });
    Object.assign(q.ngoaiLeTaiSatDucQ10TheoViec, {
      trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
    });
    Object.assign(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec, {
      trangThaiNgay: 'MAO_DAU_TRU_THU_NHAT',
      ketQuaThuNhatQ5: 'KHOP_DIEU_KIEN',
      ketQuaDaiThoiQ11: 'KHONG_KHOP_DIEU_KIEN',
      thienDucQ5: 'KHONG_KHOP_DIEU_KIEN',
      nguyetDucQ5: 'KHOP_DIEU_KIEN',
      coMotTrongHaiDucKhop: true,
      ketQuaKyNguyetHaiQ11: 'NGUYET_HAI_KHOP_GOC',
      phepDieuChinh: 'BO_RIENG_KY_NGUYET_HAI',
      duocBoRiengKyNguyetHaiQ11: true,
    });
    Object.assign(q.bangKyQ11SauNgoaiLeKiepSatQ10, {
      ngayDanSu: iso,
      cacKyNguonQ11DaKhop: [row],
      cacKyBoRiengTheoQ10: [row],
      cacKyConSauRiengNgoaiLeKiepSat: [],
      soKyKhopGocQ11: 1,
      soKyDaBoRiengTheoQ10: 1,
      soKyKhopConSauRiengNgoaiLeKiepSat: 0,
    });
    const check = (x: PhepCanSauDangGiaDinhQ10Api, use = id) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, iso, zone, use);
    expect(check(q)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={q} />);
    expect(html).toContain('Nguyệt Hại');
    expect(html).toContain('月害');
    expect(html).toContain('月徳');
    const bogus = structuredClone(q);
    bogus.ngoaiLeNguyetHaiHaiDucQ10TheoViec.ketQuaThuNhatQ5 = 'KHONG_KHOP_DIEU_KIEN';
    expect(check(bogus)).toBe(false);
    const other = structuredClone(q);
    other.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10[0]!.maYeuToQ11 = 'NGUYET_SAT';
    expect(check(other)).toBe(false);
    const military = structuredClone(q);
    Object.assign(military, { maMucNguonQ11: armyUse });
    for (const x of [
      military.loaiTru,
      military.thuNhatChuDaoTheoViec,
      military.manNhatChuDaoTheoViec,
      military.beNhatChuDaoTheoViec,
      military.ngoaiLeKyKiepSatThuQ10TheoViec,
      military.ngoaiLeTaiSatDucQ10TheoViec,
      military.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      military.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      military.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      military.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      military.ngoaiLeDaiThoiHamTriQ10TheoViec,
      military.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
      military.bangKyQ11SauNgoaiLeKiepSatQ10,
    ])
      Object.assign(x, { maMucNguonQ11: armyUse });
    Object.assign(military.ngoaiLeNguyetHaiHaiDucQ10TheoViec, {
      phepDieuChinh: 'GIU_KY_QUAN_SU_Y_TE',
      duocBoRiengKyNguyetHaiQ11: false,
    });
    Object.assign(military.bangKyQ11SauNgoaiLeKiepSatQ10, {
      cacKyBoRiengTheoQ10: [],
      cacKyConSauRiengNgoaiLeKiepSat: [row],
      soKyDaBoRiengTheoQ10: 0,
      soKyKhopConSauRiengNgoaiLeKiepSat: 1,
    });
    expect(check(military, armyUse)).toBe(true);
  });

  it('06/03/2026 §27 厭對 / §66 招搖: remove only proven source Ji, keep fishing 月徳合 Ji', () => {
    const date = '2026-03-06',
      marriageUse = 'Q11:SECTION_27',
      fishId = 'Q11:SECTION_66';
    const q = structuredClone(valid);
    const marriage = {
      thuTuMenhDeKyQ11: 0,
      chuHan: '厭對',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'YEM_DOI',
    };
    Object.assign(q, { ngayDanSu: date, maMucNguonQ11: marriageUse, soMenhDeKyNguonKhop: 1 });
    Object.assign(q.loaiTru, { ngayDanSu: date, maMucNguonQ11: marriageUse });
    for (const branch of q.cacNhanhGiaDinh) Object.assign(branch, { soMenhDeKyGocKhop: 1 });
    for (const cert of [
      q.thuNhatChuDaoTheoViec,
      q.manNhatChuDaoTheoViec,
      q.beNhatChuDaoTheoViec,
      q.ngoaiLeKyKiepSatThuQ10TheoViec,
      q.ngoaiLeTaiSatDucQ10TheoViec,
      q.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      q.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      q.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      q.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      q.ngoaiLeDaiThoiHamTriQ10TheoViec,
      q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
    ])
      Object.assign(cert, { ngayDanSu: date, maMucNguonQ11: marriageUse, chiThangTheoTiet: 'MAO' });
    Object.assign(q.ngoaiLeTaiSatDucQ10TheoViec, {
      trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
    });
    Object.assign(q.ngoaiLeYemDoiChieuDieuQ10TheoViec, {
      chuHanKyNguon: '厭對',
      maYeuToKyNguon: 'YEM_DOI',
      ketQuaLaKyQ11: 'KY_GOC_KHOP',
      ketQuaKyNguyetPhaQ11: 'KHONG_KHOP_DIEU_KIEN',
      trangThaiGioiHan: 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY',
      ducNguonQ5: q.ngoaiLeYemDoiChieuDieuQ10TheoViec.ducNguonQ5.map((x) => ({
        ...x,
        ketQuaNguon: x.chuHanQ11 === '月徳合' ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      })),
      coDucHoacXaNguonKhop: true,
      phepDieuChinh: 'BO_RIENG_YEM_DOI_HOAC_CHIEU_DIEU',
      duocBoRiengKyYemDoiChieuDieuQ11: true,
    });
    Object.assign(q.bangKyQ11SauNgoaiLeKiepSatQ10, {
      ngayDanSu: date,
      maMucNguonQ11: marriageUse,
      cacKyNguonQ11DaKhop: [marriage],
      cacKyBoRiengTheoQ10: [marriage],
      cacKyConSauRiengNgoaiLeKiepSat: [],
      soKyKhopGocQ11: 1,
      soKyDaBoRiengTheoQ10: 1,
      soKyKhopConSauRiengNgoaiLeKiepSat: 0,
    });
    const check = (x: PhepCanSauDangGiaDinhQ10Api, use = marriageUse) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, date, zone, use);
    expect(check(q)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={q} />);
    expect(html).toContain('Yếm Đối / Chiêu Dao');
    expect(html).toContain('厭對');
    expect(html).toContain('月徳合');
    const forged = structuredClone(q);
    forged.ngoaiLeYemDoiChieuDieuQ10TheoViec.coDucHoacXaNguonKhop = false;
    expect(check(forged)).toBe(false);
    const badJi = structuredClone(q);
    badJi.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10[0]!.chuHan = '招搖';
    expect(check(badJi)).toBe(false);

    const fish = structuredClone(q);
    Object.assign(fish, { maMucNguonQ11: fishId, soMenhDeKyNguonKhop: 2 });
    for (const branch of fish.cacNhanhGiaDinh) Object.assign(branch, { soMenhDeKyGocKhop: 2 });
    for (const cert of [
      fish.loaiTru,
      fish.thuNhatChuDaoTheoViec,
      fish.manNhatChuDaoTheoViec,
      fish.beNhatChuDaoTheoViec,
      fish.ngoaiLeKyKiepSatThuQ10TheoViec,
      fish.ngoaiLeTaiSatDucQ10TheoViec,
      fish.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      fish.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      fish.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      fish.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      fish.ngoaiLeDaiThoiHamTriQ10TheoViec,
      fish.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
      fish.bangKyQ11SauNgoaiLeKiepSatQ10,
    ])
      Object.assign(cert, { maMucNguonQ11: fishId });
    Object.assign(fish.ngoaiLeYemDoiChieuDieuQ10TheoViec, {
      chuHanKyNguon: '招搖',
      maYeuToKyNguon: 'CHIEU_DIEU',
    });
    const q5Ji = {
      thuTuMenhDeKyQ11: 0,
      chuHan: '月徳合',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'NGUYET_DUC_HOP',
    };
    const waterJi = {
      thuTuMenhDeKyQ11: 1,
      chuHan: '招搖',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'CHIEU_DIEU',
    };
    Object.assign(fish.bangKyQ11SauNgoaiLeKiepSatQ10, {
      cacKyNguonQ11DaKhop: [q5Ji, waterJi],
      cacKyBoRiengTheoQ10: [waterJi],
      cacKyConSauRiengNgoaiLeKiepSat: [q5Ji],
      soKyKhopGocQ11: 2,
      soKyDaBoRiengTheoQ10: 1,
      soKyKhopConSauRiengNgoaiLeKiepSat: 1,
    });
    expect(check(fish, fishId)).toBe(true);
    const fishHtml = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={fish} />);
    expect(fishHtml).toContain('招搖');
    expect(fishHtml).toContain('月徳合');
  });

  it('10/02/2026 Q10 Đại Thời/咸池: real Quan Nhật Q5 waives only those source Ji without Đức', () => {
    const date = '2026-02-10',
      marriageUse = 'Q11:SECTION_27',
      fishUse = 'Q11:SECTION_66';
    const q = structuredClone(valid);
    const row = {
      thuTuMenhDeKyQ11: 0,
      chuHan: '大時',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'DAI_THOI',
    };
    Object.assign(q, { ngayDanSu: date, maMucNguonQ11: marriageUse, soMenhDeKyNguonKhop: 1 });
    for (const branch of q.cacNhanhGiaDinh) Object.assign(branch, { soMenhDeKyGocKhop: 1 });
    for (const cert of [
      q.loaiTru,
      q.thuNhatChuDaoTheoViec,
      q.manNhatChuDaoTheoViec,
      q.beNhatChuDaoTheoViec,
      q.ngoaiLeKyKiepSatThuQ10TheoViec,
      q.ngoaiLeTaiSatDucQ10TheoViec,
      q.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      q.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      q.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      q.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      q.ngoaiLeDaiThoiHamTriQ10TheoViec,
      q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
      q.bangKyQ11SauNgoaiLeKiepSatQ10,
    ])
      Object.assign(cert, {
        ngayDanSu: date,
        maMucNguonQ11: marriageUse,
        chiThangTheoTiet: 'DAN',
        trucTaiGiuaNgay: 'TRU',
      });
    Object.assign(q.ngoaiLeTaiSatDucQ10TheoViec, {
      trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
    });
    Object.assign(q.ngoaiLeYemDoiChieuDieuQ10TheoViec, {
      chuHanKyNguon: '厭對',
      maYeuToKyNguon: 'YEM_DOI',
      trangThaiGioiHan: 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY',
      ketQuaLaKyQ11: 'KY_GOC_KHONG_KHOP',
    });
    Object.assign(q.ngoaiLeDaiThoiHamTriQ10TheoViec, {
      chuHanKyNguon: '大時',
      maYeuToKyNguon: 'DAI_THOI',
      trangThaiNguon: 'TRU_NGAY_QUAN_NHAT_BON_THANG_MANH',
      ketQuaQuanNhatQ5: 'KHOP_DIEU_KIEN',
      ketQuaKyGocQ11: 'DONG_YEU_TO_KY_KHOP',
      phepDieuChinh: 'BO_RIENG_DAI_THOI_HAM_TRI',
      duocBoRiengKyDaiThoiHamTriQ11: true,
    });
    Object.assign(q.bangKyQ11SauNgoaiLeKiepSatQ10, {
      cacKyNguonQ11DaKhop: [row],
      cacKyBoRiengTheoQ10: [row],
      cacKyConSauRiengNgoaiLeKiepSat: [],
      soKyKhopGocQ11: 1,
      soKyDaBoRiengTheoQ10: 1,
      soKyKhopConSauRiengNgoaiLeKiepSat: 0,
    });
    const check = (x: PhepCanSauDangGiaDinhQ10Api, id = marriageUse) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(x, date, zone, id);
    expect(check(q)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={q} />);
    expect(html).toContain('Đại Thời / Hàm Trì');
    expect(html).toContain('大時');
    // Hostile / stale source payload: never delete DaiThoi when Q10 PC29 has
    // source-certified 四廢 or 嵗薄. The original source ledger must agree too.
    const forgedPC29 = structuredClone(q);
    Object.assign(forgedPC29.ngoaiLeDaiThoiHamTriQ10TheoViec, {
      baNgoaiLeTuBaiQ5Q4: ['四廢'],
      ketQuaNguonNgayPC29: 'KHOP_DIEU_KIEN',
    });
    expect(check(forgedPC29)).toBe(false);
    const mismatchedPC29 = structuredClone(q);
    Object.assign(mismatchedPC29.ngoaiLeDaiThoiHamTriQ10TheoViec, {
      baNgoaiLeTuBaiQ5Q4: ['嵗薄'],
      ketQuaNguonNgayPC29: 'KHONG_KHOP_DIEU_KIEN',
    });
    expect(check(mismatchedPC29)).toBe(false);
    const wrongQuan = structuredClone(q);
    wrongQuan.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaQuanNhatQ5 = 'KHONG_KHOP_DIEU_KIEN';
    expect(check(wrongQuan)).toBe(false);
    const fish = structuredClone(q);
    Object.assign(fish, { maMucNguonQ11: fishUse });
    for (const cert of [
      fish.loaiTru,
      fish.thuNhatChuDaoTheoViec,
      fish.manNhatChuDaoTheoViec,
      fish.beNhatChuDaoTheoViec,
      fish.ngoaiLeKyKiepSatThuQ10TheoViec,
      fish.ngoaiLeTaiSatDucQ10TheoViec,
      fish.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      fish.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      fish.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      fish.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      fish.ngoaiLeDaiThoiHamTriQ10TheoViec,
      fish.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
      fish.bangKyQ11SauNgoaiLeKiepSatQ10,
    ])
      Object.assign(cert, { maMucNguonQ11: fishUse });
    Object.assign(fish.ngoaiLeYemDoiChieuDieuQ10TheoViec, {
      chuHanKyNguon: '招搖',
      maYeuToKyNguon: 'CHIEU_DIEU',
    });
    Object.assign(fish.ngoaiLeDaiThoiHamTriQ10TheoViec, {
      chuHanKyNguon: '咸池',
    });
    const water = {
      thuTuMenhDeKyQ11: 0,
      chuHan: '咸池',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'DAI_THOI',
    };
    Object.assign(fish.bangKyQ11SauNgoaiLeKiepSatQ10, {
      cacKyNguonQ11DaKhop: [water],
      cacKyBoRiengTheoQ10: [water],
      cacKyConSauRiengNgoaiLeKiepSat: [],
    });
    expect(check(fish, fishUse)).toBe(true);
  });

  it('31/01/2026 §32 Q10 死氣: source Q5 two Đức Hợp waive only original Death Qi Ji', () => {
    const iso = '2026-01-31',
      use = 'Q11:SECTION_32';
    const q = structuredClone(valid);
    Object.assign(q, { ngayDanSu: iso, maMucNguonQ11: use, soMenhDeKyNguonKhop: 1 });
    for (const branch of q.cacNhanhGiaDinh) Object.assign(branch, { soMenhDeKyGocKhop: 1 });
    for (const source of [
      q.loaiTru,
      q.thuNhatChuDaoTheoViec,
      q.manNhatChuDaoTheoViec,
      q.beNhatChuDaoTheoViec,
      q.ngoaiLeKyKiepSatThuQ10TheoViec,
      q.ngoaiLeTaiSatDucQ10TheoViec,
      q.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      q.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      q.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      q.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      q.ngoaiLeDaiThoiHamTriQ10TheoViec,
      q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
      q.bangKyQ11SauNgoaiLeKiepSatQ10,
    ])
      Object.assign(source, { ngayDanSu: iso, maMucNguonQ11: use, chiThangTheoTiet: 'SUU' });
    Object.assign(q.ngoaiLeTaiSatDucQ10TheoViec, {
      trangThaiNgay: 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
    });
    Object.assign(q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec, {
      ducQ5: q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.ducQ5.map((x) => ({
        ...x,
        ketQuaNguon: ['天徳合', '月徳合'].includes(x.chuHanQ11)
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN',
      })),
      coBonDucNguonKhop: true,
      ketQuaKyTuKhiQ11: 'TU_KHI_KHOP_GOC',
      phepDieuChinh: 'BO_RIENG_KY_TU_KHI',
      duocBoRiengKyTuKhiQ11: true,
    });
    const ji = {
      thuTuMenhDeKyQ11: 0,
      chuHan: '死氣',
      loaiNguonQ11: 'YEU_TO',
      maYeuToQ11: 'TU_KHI',
    };
    Object.assign(q.bangKyQ11SauNgoaiLeKiepSatQ10, {
      cacKyNguonQ11DaKhop: [ji],
      cacKyBoRiengTheoQ10: [ji],
      cacKyConSauRiengNgoaiLeKiepSat: [],
      soKyKhopGocQ11: 1,
      soKyDaBoRiengTheoQ10: 1,
      soKyKhopConSauRiengNgoaiLeKiepSat: 0,
    });
    const check = (row: PhepCanSauDangGiaDinhQ10Api) =>
      kiemTraPhepCanSauDangGiaDinhQ10TheoViec(row, iso, zone, use);
    expect(check(q)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={q} />);
    expect(html).toContain('Tử Khí');
    expect(html).toContain('死氣');
    expect(html).toContain('天徳合');
    const forged = structuredClone(q);
    forged.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.coBonDucNguonKhop = false;
    expect(check(forged)).toBe(false);
    const falseJi = structuredClone(q);
    falseJi.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10[0]!.maYeuToQ11 = 'NGUYET_YEM';
    expect(check(falseJi)).toBe(false);
  });

  it('source UNKNOWN still remains unknown; no branch can be announced as the actual grade', () => {
    const unknown: PhepCanSauDangGiaDinhQ10Api = {
      ...valid,
      soMenhDeChuaDinhNguon: 3,
      trangThaiNguonQ11: 'CHUA_DU_CHUNG_CU_TOAN_BO_MENH_DE_Q11',
    };
    expect(check(unknown)).toBe(true);
    expect(renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={unknown} />)).toContain(
      'chưa xác minh: 3',
    );
  });
  it('rejects fake source text, swapped grade, forged reality, changed day/use/zone and truncated branches', () => {
    for (const fake of [
      { ...valid, daXacDinhDangThucTe: true as false },
      { ...valid, daXacDinhDucApDung: true as false },
      { ...valid, duocPhepPhoChu: true as false },
      { ...valid, duocKetLuanNgay: true as false },
      { ...valid, maMucNguonQ11: 'Q11:SECTION_19' },
      {
        ...valid,
        thuNhatChuDaoTheoViec: { ...valid.thuNhatChuDaoTheoViec, duocPhepGhiNenKy: true as false },
      },
      {
        ...valid,
        thuNhatChuDaoTheoViec: {
          ...valid.thuNhatChuDaoTheoViec,
          trangThai: 'THU_THEO_KIEP_SAT' as const,
        },
      },

      { ...valid, trangHan: ['34a', '33b'] as unknown as readonly ['33b', '34a'] },
      { ...valid, cacNhanhGiaDinh: valid.cacNhanhGiaDinh.slice(0, 10) },
      {
        ...valid,
        cacNhanhGiaDinh: valid.cacNhanhGiaDinh.map((x, i) =>
          i === 11 ? { ...x, nghiaQ10: 'TU_NEN_KHONG_TU_KY' as const } : x,
        ),
      },
      {
        ...valid,
        cacNhanhGiaDinh: valid.cacNhanhGiaDinh.map((x, i) =>
          i === 0 ? { ...x, duocPhepPhoChu: true as false } : x,
        ),
      },
    ]) {
      expect(check(fake)).toBe(false);
      expect(renderToStaticMarkup(<ChungCuPhepCanSauDangQ10TheoViec chungCu={fake} />)).toContain(
        'giả quyền phô chú',
      );
    }
  });
});
