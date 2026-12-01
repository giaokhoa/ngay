import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import {
  kiemTraKhoangTietNguonQ11,
  kiemTraPhuDinhNghiMuaVuQ11,
  kiemTraChungNhanTronNguonQ11,
  layChungCuNguonQ11TheoNgay,
} from '../api/book';
import type {
  CauGhepNguonQ11Api,
  ChungNhanTronMenhDeNguonQ11Api,
  KhoangTietNguonQ11Api,
  PhuDinhNghiMuaVuQ11Api,
} from '../api/book';
import {
  TraChungCuNguonQ11TheoNgay,
  ChungCuCauNguonCoPhamViQ11,
  ChungCuCauGhepNguonQ11,
  ChungCuKhoangTietNguonQ11,
  ChungCuPhuDinhNghiMuaVuQ11,
  ChungCuLienHePhamViQ10Q11,
  ChungCuQuanHePC09PC11Q10Q11,
  ChungNhanNguonTronMucQ11,
  giaiThichLyDoChanNguonQ11,
} from './q11-day-source-explorer';

const TOM_TAT_CAU_GHEP = [
  {
    maMucNguon: 'Q11:SECTION_06',
    tenHan: '頒詔',
    soCauGhep: 1,
    trangThai: 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU',
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_09',
    tenHan: '詔命公卿招賢',
    soCauGhep: 1,
    trangThai: 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU',
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_12',
    tenHan: '宣政事',
    soCauGhep: 1,
    trangThai: 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU',
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_46',
    tenHan: '修倉庫',
    soCauGhep: 1,
    trangThai: 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU',
    duocKetLuanNgay: false,
  },
] as const;

const PHU_DINH_NGHI_63: PhuDinhNghiMuaVuQ11Api = {
  maMucNguon: 'Q11:SECTION_63',
  chuHanNghiNguon: '宜立冬後立春前危日午日申日',
  dieuKienKhoang: 'KHOP_DIEU_KIEN',
  dieuKienNgay: 'KHONG_KHOP_DIEU_KIEN',
  ketQuaToanMenhDe: 'KHONG_KHOP_DIEU_KIEN',
  phamVi: 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU',
  duocKetLuanNgay: false,
};

const TOM_TAT_KHOANG_TIET = [
  {
    maMucNguon: 'Q11:SECTION_63',
    tenHan: '伐木',
    ketQuaKhoang: 'KHOP_DIEU_KIEN',
    trangThai: 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE',
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_65',
    tenHan: '畋獵',
    ketQuaKhoang: 'KHOP_DIEU_KIEN',
    trangThai: 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE',
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_66',
    tenHan: '取魚',
    ketQuaKhoang: 'KHONG_KHOP_DIEU_KIEN',
    trangThai: 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE',
    duocKetLuanNgay: false,
  },
] as const;

const KHOANG_63: KhoangTietNguonQ11Api = {
  maMucNguon: 'Q11:SECTION_63',
  tenHan: '伐木',
  trangViet: 860,
  trangHanMoDau: '23b',
  phiaVanBanHan: 'YI',
  chuHanKhoang: '立冬後立春前',
  viTriTrongDoanNen: 1,
  sauTiet: 'LAP_DONG',
  truocTiet: 'LAP_XUAN',
  cacNgayNguonHan: ['危日', '午日', '申日'],
  cuaSoTheoMuiGio: [
    { namMocDau: 2025, ngayDau: '2025-11-07', ngayCuoi: '2026-02-04' },
    { namMocDau: 2026, ngayDau: '2026-11-07', ngayCuoi: '2027-02-04' },
  ],
  ketQuaKhoang: 'KHOP_DIEU_KIEN',
  ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU',
  phamVi: 'CHUNG_CU_KHOANG_TIET_KHI_Q11_CHUA_KHOA_DIEU_KIEN_NGAY',
  duocKetLuanNgay: false,
};

const CAU_GHEP_12: CauGhepNguonQ11Api = {
  maMucNguon: 'Q11:SECTION_12',
  tenHan: '宣政事',
  trangViet: 847,
  trangHanMoDau: '9a',
  phiaVanBanHan: 'YI',
  chuHanNguon: '又天恩與驛馬天馬建日併者',
  viTriTrongDoanNen: 19,
  nhomTruoc: { chuHan: '天恩', cacThanhPhanHan: ['天恩'], viTriTrongDoanNen: 20 },
  nhomSau: {
    chuHan: '驛馬天馬建日',
    cacThanhPhanHan: ['驛馬', '天馬', '建日'],
    viTriTrongDoanNen: 23,
  },
  dauHieuGhep: '又_與_併者',
  dieuKien: {
    loai: 'VA',
    cac: [
      { loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SECTION_12:NHOM_TRUOC' },
      { loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SECTION_12:NHOM_SAU' },
    ],
  },
  ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
  phamVi: 'CU_PHAP_GHEP_HAN_CHUA_KHOA_TOAN_TU_TRONG_NHOM',
  duocKetLuanNgay: false,
};

// Source-locked Hán Q10/Q11 PC09/PC11 mock payload. These are NOT
// proposed selected-day annotations, only original Can/Chi propositions.
const q11SourceJi19 = '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日';
const q11SourceJi34 = '忌月建月破劫煞災煞月煞月刑月厭丁日每月十二日十五日';
const pc09Base = {
  maKhoanQ10: 'Q10:PHO_CHU_09',
  maMucKyNguonQ11: 'Q11:SECTION_19',
  maMucDichQ11: 'Q11:SECTION_22',
  viecConKyHan: '出行',
  viecConDichKhongChuNenHan: '出師',
  chuThaoTacQ10Han: '巳日忌出行不註宜出師遣使',
  viTriThaoTacTrongKhoanQ10: 1,
  chuDieuKienKyQ11Han: '巳日',
  viTriTrongDoanKyQ11: q11SourceJi19.lastIndexOf('巳日'),
  dieuKien: { loai: 'CHI_NGAY', chi: 'TI' },
  ketQuaDieuKienNgayNguon: 'KHONG_KHOP_DIEU_KIEN',
  trangHanQ10: '74a',
  trangHanQ11: '11a',
  trangVietQ10: 835,
  phamVi: 'PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU',
  duocPhepBoChuNen: false,
  duocKetLuanNgay: false,
} as const;
const pc10Base = {
  maKhoanQ10: 'Q10:PHO_CHU_10',
  maMucKyNguonQ11: 'Q11:SECTION_16',
  maMucDichQ11: 'Q11:SECTION_15',
  viecConKyHan: '宴㑹',
  viecConDichKhongChuNenHan: '慶賜賞賀',
  chuThaoTacQ10Han: '酉日忌宴㑹亦不註宜慶賜賞賀',
  viTriThaoTacTrongKhoanQ10: 1,
  chuDieuKienKyQ11Han: '酉日',
  viTriTrongDoanKyQ11: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日'.lastIndexOf('酉日'),
  dieuKien: { loai: 'CHI_NGAY', chi: 'DAU' },
  ketQuaDieuKienNgayNguon: 'KHONG_KHOP_DIEU_KIEN',
  trangHanQ10: '74b',
  trangHanQ11: '10b',
  trangVietQ10: 835,
  phamVi: 'PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU',
  duocPhepBoChuNen: false,
  duocKetLuanNgay: false,
} as const;
const pc11Base = {
  maKhoanQ10: 'Q10:PHO_CHU_11',
  maMucKyNguonQ11: 'Q11:SECTION_34',
  maMucDichQ11: 'Q11:SECTION_34',
  viecConKyHan: '剃頭',
  viecConDichKhongChuNenHan: '整容',
  chuThaoTacQ10Han: '丁日忌剃頭亦不註宜整容',
  viTriThaoTacTrongKhoanQ10: 1,
  chuDieuKienKyQ11Han: '丁日',
  viTriTrongDoanKyQ11: q11SourceJi34.lastIndexOf('丁日'),
  dieuKien: { loai: 'CAN_NGAY', can: 'DINH' },
  ketQuaDieuKienNgayNguon: 'KHONG_KHOP_DIEU_KIEN',
  trangHanQ10: '74b',
  trangHanQ11: '15b',
  trangVietQ10: 835,
  phamVi: 'PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU',
  duocPhepBoChuNen: false,
  duocKetLuanNgay: false,
} as const;
const pc09Pc11RootLinks = [
  pc09Base,
  {
    ...pc09Base,
    maMucDichQ11: 'Q11:SECTION_19' as const,
    viecConDichKhongChuNenHan: '遣使' as const,
  },
  pc10Base,
  pc11Base,
] as const;

describe('D8 Q11 one-day book source explorer never represents raw Yi as selected day', () => {
  it('renders source-specific blocker reasons in Vietnamese without falsely choosing a day', () => {
    const groups = [
      ['Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA', 'Mẫu Thương'],
      ['Q5_Q10_VO_LOC_THIEU_NGOAI_LE_NAM_THANG', 'Vô Lộc'],
      ['Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM', 'Thượng Sóc'],
      ['Q12_PHUC_XA_HAI_XA_CHUA_GIAI_NGAY_TIE', 'Phục/Xã'],
      ['Q10_SOC_HUYEN_VONG_CHUA_ORACLE_PHA_NGAY', 'Sóc–Huyền–Vọng'],
    ] as const;
    for (const [code, human] of groups) {
      const label = giaiThichLyDoChanNguonQ11(code);
      expect(label).toContain(human);
      expect(label).not.toContain('ngày tốt');
      expect(label).not.toContain('khuyên chọn');
      expect(label).not.toBe(code);
    }
    expect(giaiThichLyDoChanNguonQ11('Q11_CHUA_CO_CROSSWALK')).toContain('chưa có liên kết');
    expect(giaiThichLyDoChanNguonQ11('UNKNOWN_NEW_SOURCE_CODE')).toBe('UNKNOWN_NEW_SOURCE_CODE');
  });

  it('§12 source-only grouped 又/與/併 preserves two groups and rejects forged Yi/group/summary', async () => {
    const html = renderToStaticMarkup(<ChungCuCauGhepNguonQ11 menhDe={[CAU_GHEP_12]} />);
    expect(html).toContain('lại… với… gộp vào');
    expect(html).toContain('又天恩與驛馬天馬建日併者');
    expect(html).toContain('天恩');
    expect(html).toContain('驛馬、天馬、建日');
    expect(html).toContain('Việt Tập I tr. 847');
    expect(html).toContain('Hán WYG_011-9a');
    expect(html).toContain('không thể coi một tên thần sát riêng');
    expect(html).not.toContain('Ngày Nên để');
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_12',
        tenHan: '宣政事',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        menhDeCoPhamVi: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [CAU_GHEP_12],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: null,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
          'Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const validated = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_12');
    expect(validated.chiTietMucDaChon?.menhDeToHop[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(validated.chiTietMucDaChon?.soDieuKienNenNguon).toBe(0);
    for (const modified of [
      { ...payload, mucCoCauGhep: TOM_TAT_CAU_GHEP.slice(1) },
      { ...payload, mucCoCauGhep: TOM_TAT_CAU_GHEP.map((x) => ({ ...x, soCauGhep: 2 })) },
      { ...payload, chiTietMucDaChon: { ...payload.chiTietMucDaChon, menhDeToHop: [] } },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          menhDeToHop: [
            {
              ...CAU_GHEP_12,
              nhomSau: { ...CAU_GHEP_12.nhomSau, cacThanhPhanHan: ['驛馬', '建日'] },
            },
          ],
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          menhDeToHop: [{ ...CAU_GHEP_12, viTriTrongDoanNen: 0 }],
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          menhDeToHop: [{ ...CAU_GHEP_12, dieuKien: { loai: 'HOAC', cac: [] } }],
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          menhDeToHop: [{ ...CAU_GHEP_12, ketQuaDieuKien: 'KHOP_DIEU_KIEN' }],
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          menhDeToHop: [{ ...CAU_GHEP_12, duocKetLuanNgay: true }],
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      },
    ]) {
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => modified });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_12')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
  });

  it('§63 seasonal evidence renders only window status and rejects forged source/day verdict', async () => {
    expect(kiemTraKhoangTietNguonQ11('Q11:SECTION_63', '2026-11-29', KHOANG_63)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuKhoangTietNguonQ11 chungCu={KHOANG_63} />);
    expect(html).toContain('立冬後立春前');
    expect(html).toContain('Việt Tập I tr. 860');
    expect(html).toContain('Hán WYG_011-23b');
    expect(html).toContain('Ngày nằm trong khoảng tiết khí gốc (chưa phải Nên)');
    expect(html).toContain('危日、午日、申日');
    expect(html).toContain('2026-11-07');
    expect(html).toContain('chưa đủ phép cân Quyển 10');
    expect(html).not.toContain('Nên chọn ngày');
    expect(kiemTraKhoangTietNguonQ11('Q11:SECTION_12', '2026-11-29', null)).toBe(true);

    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      mucDaKhoaTronNguonQ11: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_63',
        tenHan: '伐木',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        menhDeCoPhamVi: [],
        menhDeToHop: [],
        khoangTietNguonQ11: KHOANG_63,
        phuDinhNghiMuaVuQ11: PHU_DINH_NGHI_63,
        lienHeNguonQ10TheoViecCon: [],
        lienHeKhongChuNenPC09PC11: [],
        chungNhanTronMenhDeNguon: null,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
          'Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const result = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_63');
    expect(result.chiTietMucDaChon?.khoangTietNguonQ11?.ketQuaKhoang).toBe('KHOP_DIEU_KIEN');
    expect(result.chiTietMucDaChon?.phuDinhNghiMuaVuQ11?.duocKetLuanNgay).toBe(false);
    expect(result.duocKetLuanNgay).toBe(false);

    const fakes = [
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          phuDinhNghiMuaVuQ11: { ...PHU_DINH_NGHI_63, ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU' },
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          phuDinhNghiMuaVuQ11: { ...PHU_DINH_NGHI_63, duocKetLuanNgay: true },
        },
      },
      { ...payload, mucCoKhoangTiet: TOM_TAT_KHOANG_TIET.slice(1) },
      {
        ...payload,
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET.map((row) => ({ ...row, duocKetLuanNgay: true })),
      },
      { ...payload, chiTietMucDaChon: { ...payload.chiTietMucDaChon, khoangTietNguonQ11: null } },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          khoangTietNguonQ11: { ...KHOANG_63, chuHanKhoang: '霜降後立春前' },
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          khoangTietNguonQ11: { ...KHOANG_63, ketQuaKhoang: 'KHONG_KHOP_DIEU_KIEN' },
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          khoangTietNguonQ11: { ...KHOANG_63, cacNgayNguonHan: ['危日'] },
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          khoangTietNguonQ11: { ...KHOANG_63, cuaSoTheoMuiGio: [] },
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          khoangTietNguonQ11: { ...KHOANG_63, duocKetLuanNgay: true },
        },
      },
      {
        ...payload,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      },
    ];
    for (const fake of fakes) {
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => fake });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_63')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const boundary = {
      ...KHOANG_63,
      ketQuaKhoang: 'CHUA_DU_CHUNG_CU' as const,
    };
    expect(kiemTraKhoangTietNguonQ11('Q11:SECTION_63', '2026-11-07', boundary)).toBe(true);
    expect(kiemTraKhoangTietNguonQ11('Q11:SECTION_63', '2026-11-07', KHOANG_63)).toBe(false);
  });

  it('renders one neutral source-lookup form with explicit caution before any date is entered', () => {
    const markup = renderToStaticMarkup(
      <TraChungCuNguonQ11TheoNgay
        muc={[
          { maMucNguon: 'Q11:SECTION_12', tieuDeHan: '宣政事' },
          { maMucNguon: 'Q11:SECTION_33', tieuDeHan: '沐浴' },
        ]}
      />,
    );
    expect(markup).toContain('Xem chứng cứ gốc theo một ngày');
    expect(markup).toContain('chưa cân và phô chú');
    expect(markup).toContain('không có nghĩa ngày tốt');
    expect(markup).toContain('không có nghĩa ngày xấu');
    expect(markup).toContain('type="date"');
    expect(markup).toContain('Q11:SECTION_12');
    expect(markup).toContain('沐浴');
    expect(markup).not.toContain('Chọn ngày tốt');
    expect(markup).not.toContain('Gợi ý ngày');
  });

  it('accepts explicit source-only day without a good/bad date verdict', async () => {
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: {
        chungNhanTronMenhDeNguon: null,
        maMucNguon: 'Q11:SECTION_12',
        tenHan: '宣政事',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [CAU_GHEP_12],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_CO_CROSSWALK',
          'Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
    };
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetchMock);
    const result = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_12');
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(fetchMock.mock.calls[0]?.[0]).toContain('/book/volumes/11/day-source-evidence?');
    expect(fetchMock.mock.calls[0]?.[0]).toContain('maMucNguon=Q11%3ASECTION_12');
  });

  it('Q10 PC08 original cross-usage source renders distinct from final Yi/Ji', () => {
    const html = renderToStaticMarkup(
      <ChungCuLienHePhamViQ10Q11
        lienHe={[
          {
            maKhoanQ10: 'Q10:PHO_CHU_08',
            maMucNguonQ11: 'Q11:SECTION_56',
            chuHanKhoanQ10: '夘日忌穿井不註宜開渠',
            viTriTrongKhoanQ10: 1,
            chuHanMucQ11: '卯日止忌穿井',
            viTriTrongDoanKyQ11: 59,
            viecConNguonKyHan: '穿井',
            viecConDichKhongChuNenHan: '開渠',
            ketQuaDieuKienNguon: 'KHOP_DIEU_KIEN',
            duocPhepBoChuNen: false,
            duocKetLuanNgay: false,
            phamVi: 'Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU',
          },
        ]}
      />,
    );
    expect(html).toContain('Quyển 10, khoản 08');
    expect(html).toContain('夘日忌穿井不註宜開渠');
    expect(html).toContain('卯日止忌穿井');
    expect(html).toContain('chưa đủ chứng cứ Kị');
    expect(html).toContain('không được xóa chú Nên');
    expect(html).toContain('Chưa được phép phô chú');
    expect(html).not.toContain('Nên chọn ngày');
    expect(html).not.toContain('Ngày tốt để');
  });

  it('renders separately scoped Hán source predicate without calling it a Ji verdict', () => {
    const markup = renderToStaticMarkup(
      <ChungCuCauNguonCoPhamViQ11
        menhDe={[
          {
            maMucNguon: 'Q11:SECTION_56',
            tenViecConHan: '開渠',
            phiaVanBanHan: 'JI',
            chuHanNguon: '壬日止忌開渠',
            viTriTrongDoan: 47,
            dauHieuPhamVi: '止忌',
            dieuKien: { loai: 'CAN_NGAY', can: 'NHAM' },
            ketQuaDieuKien: 'KHOP_DIEU_KIEN',
            phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
            duocKetLuanNgay: false,
          },
          {
            maMucNguon: 'Q11:SECTION_56',
            tenViecConHan: '穿井',
            phiaVanBanHan: 'JI',
            chuHanNguon: '卯日止忌穿井',
            viTriTrongDoan: 53,
            dauHieuPhamVi: '止忌',
            dieuKien: { loai: 'CHI_NGAY', chi: 'MAO' },
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
            phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
            duocKetLuanNgay: false,
          },
        ]}
      />,
    );
    expect(markup).toContain('壬日止忌開渠');
    expect(markup).toContain('卯日止忌穿井');
    expect(markup).toContain('Việc con');
    expect(markup).toContain('Có khớp điều kiện ngày của câu Hán');
    expect(markup).toContain('Không khớp điều kiện ngày của câu Hán');
    expect(markup).toContain('Chưa phải kết luận');
    expect(markup).toContain('ngoại lệ Quyển 10');
    expect(markup).not.toContain('Nên làm ngay');
    expect(markup).not.toContain('Ngày tốt để');
    const scopeOnly = renderToStaticMarkup(
      <ChungCuCauNguonCoPhamViQ11
        menhDe={[
          {
            maMucNguon: 'Q11:SECTION_08',
            tenViecConHan: '襲爵受封',
            phiaVanBanHan: 'YI',
            chuHanNguon: '止宜襲爵受封',
            viTriTrongDoan: 3,
            dauHieuPhamVi: '止宜',
            dieuKien: { loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SECTION_08:襲爵受封' },
            ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
            phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
            duocKetLuanNgay: false,
          },
        ]}
      />,
    );
    expect(scopeOnly).toContain('止宜襲爵受封');
    expect(scopeOnly).toContain('Chưa đủ chứng cứ cho điều kiện ngày');
    expect(scopeOnly).not.toContain('Ngày Nên');
  });

  it('shows a source-COMPLETE §17 bilingual clause but never a day recommendation', async () => {
    const certificate = {
      maMucNguon: 'Q11:SECTION_17',
      tenHan: '入學',
      trangHanMoDau: '10b',
      trangViet: 848,
      chuHanNen: '宜成日開日',
      chuHanKy: '忌無',
      cacMenhDeNen: [
        { chuHan: '成日', loai: 'TRUC', truc: 'THANH', ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' },
        { chuHan: '開日', loai: 'TRUC', truc: 'KHAI', ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' },
      ],
      cacMenhDeKy: [],
      soMenhDeKyGoc: 0,
      daKhoaVanBanHaiChungBan: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    } as const;
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={certificate} />);
    expect(html).toContain('Đã đối chiếu trọn mệnh đề nguyên văn');
    expect(html).toContain('宜成日開日');
    expect(html).toContain('忌無');
    expect(html).toContain('Việt Tập I tr. 848');
    expect(html).toContain('Hán WYG_011-10b');
    expect(html).toContain('không được kết luận ngày tốt');
    expect(html).toContain('Quyển 10');
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_17',
          tenHan: '入學',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_17',
        tenHan: '入學',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: certificate,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          'Q11_NGUON_KHONG_CO_DONG_KI_RIENG_KHONG_PHAI_NGAY_TOT',
        ],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const checked = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_17');
    expect(checked.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.chuHanKy).toBe('忌無');
    expect(checked.duocKetLuanNgay).toBe(false);
    expect(checked.chiTietMucDaChon?.lyDoChuaDuKetLuan).not.toContain(
      'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
    );
    const bad = [
      { root: payload.mucDaKhoaTronNguonQ11.slice(0, 0) },
      { cert: null },
      { cert: { ...certificate, daKhoaToanBoMucQ11TrongNgay: false } },
      { cert: { ...certificate, duocKetLuanNgay: true } },
      { cert: { ...certificate, chuHanKy: '忌月破' } },
      { cert: { ...certificate, chuHanNen: '宜成日' } },
      { cert: { ...certificate, soMenhDeKyGoc: 1 } },
      { cert: { ...certificate, cacMenhDeNen: certificate.cacMenhDeNen.slice(0, 1) } },
      {
        cert: {
          ...certificate,
          cacMenhDeNen: certificate.cacMenhDeNen.map((x) => ({
            ...x,
            ketQuaDieuKien: 'KHOP_DIEU_KIEN',
          })),
        },
      },
    ];
    for (const attack of bad) {
      const changed = {
        ...payload,
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : certificate,
        },
      };
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => changed });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_17')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    // Structural source verification remains useful even on a Jie transition.
    const transition = {
      ...certificate,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      daKhoaToanBoMucQ11TrongNgay: false,
      cacMenhDeNen: certificate.cacMenhDeNen.map((x) => ({
        ...x,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' as const,
      })),
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: transition,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
          ],
        },
      }),
    });
    const incomplete = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_17');
    expect(incomplete.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
    expect(incomplete.duocKetLuanNgay).toBe(false);
  });

  it('renders §59 除神 and §64 往亡 as separate original Yi / Ji predicates, NEVER as final chosen-day verdict', async () => {
    const subjects = [
      {
        id: 'Q11:SECTION_59',
        han: '掃舍宇',
        hanPage: '22b',
        viet: 859,
        nen: '宜除日除神',
        ky: '忌無',
        yi: [
          {
            chuHan: '除日',
            loai: 'TRUC' as const,
            truc: 'TRU',
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          },
          {
            chuHan: '除神',
            loai: 'YEU_TO' as const,
            maYeuTo: 'NGU_LY',
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          },
        ],
        ji: [],
      },
      {
        id: 'Q11:SECTION_64',
        han: '捕捉',
        hanPage: '23b',
        viet: 860,
        nen: '宜執日收日',
        ky: '忌往亡',
        yi: [
          {
            chuHan: '執日',
            loai: 'TRUC' as const,
            truc: 'CHAP',
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          },
          {
            chuHan: '收日',
            loai: 'TRUC' as const,
            truc: 'THU',
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          },
        ],
        ji: [
          {
            chuHan: '往亡',
            loai: 'YEU_TO' as const,
            maYeuTo: 'VANG_VONG',
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          },
        ],
      },
    ];
    for (const subject of subjects) {
      const certificate: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: subject.id,
        tenHan: subject.han,
        trangHanMoDau: subject.hanPage,
        trangViet: subject.viet,
        chuHanNen: subject.nen,
        chuHanKy: subject.ky,
        cacMenhDeNen: subject.yi,
        cacMenhDeKy: subject.ji,
        soMenhDeKyGoc: subject.ji.length,
        daKhoaVanBanHaiChungBan: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        daKhoaToanBoMucQ11TrongNgay: true,
        duocKetLuanNgay: false,
      };
      const markup = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={certificate} />);
      expect(markup).toContain(subject.nen);
      expect(markup).toContain(subject.ky);
      expect(markup).toContain('Điều kiện Nên gốc Quyển 11');
      expect(markup).toContain('Điều kiện Kị gốc Quyển 11');
      expect(markup).toContain('Quyển 10');
      expect(markup).toContain('không được kết luận ngày tốt');
      expect(markup).not.toContain('Nên chọn ngày');
      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [
          {
            maMucNguon: subject.id,
            tenHan: subject.han,
            daKhoaTronNguonQ11: true,
            duocKetLuanNgay: false,
          },
        ],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: subject.id,
          tenHan: subject.han,
          nenNguonTungRule: [],
          kyNguonTungRule: [],
          soDieuKienNenNguon: 0,
          soDieuKienKyNguon: 0,
          duocKetLuanNgay: false,
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: certificate,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const valid = await layChungCuNguonQ11TheoNgay('2026-11-29', subject.id);
      expect(valid.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.chuHanKy).toBe(subject.ky);
      expect(valid.duocKetLuanNgay).toBe(false);
      const attacks = [
        { cert: { ...certificate, chuHanNen: '宜偽' } },
        { cert: { ...certificate, chuHanKy: '忌月破' } },
        { cert: { ...certificate, soMenhDeKyGoc: 7 } },
        { cert: { ...certificate, duocKetLuanNgay: true } },
        { cert: { ...certificate, cacMenhDeNen: certificate.cacMenhDeNen.slice(0, 1) } },
        {
          cert: {
            ...certificate,
            cacMenhDeKy: [
              ...certificate.cacMenhDeKy,
              {
                chuHan: '偽',
                loai: 'YEU_TO',
                maYeuTo: 'VANG_VONG',
                ketQuaDieuKien: 'KHOP_DIEU_KIEN',
              },
            ],
          },
        },
        { root: [] },
      ];
      for (const attack of attacks) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
            mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : certificate,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', subject.id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
      // Month-changing Jie: Q11 source text stays verified, but the whole
      // day certificate is UNKNOWN and must not appear in complete index.
      const uncertain = {
        ...certificate,
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
        daKhoaToanBoMucQ11TrongNgay: false,
        cacMenhDeNen: certificate.cacMenhDeNen.map((c) => ({
          ...c,
          ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        })),
        cacMenhDeKy: certificate.cacMenhDeKy.map((c) => ({
          ...c,
          ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        })),
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
          mucDaKhoaTronNguonQ11: [],
          chiTietMucDaChon: { ...payload.chiTietMucDaChon, chungNhanTronMenhDeNguon: uncertain },
        }),
      });
      const result = await layChungCuNguonQ11TheoNgay('2026-11-29', subject.id);
      expect(result.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
        false,
      );
    }
  });

  it('§30 遠迴: two certified month-based Ji with NO legacy vertical or invented Yi, final Hán note preserved', async () => {
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_30',
      tenHan: '遠迴',
      trangHanMoDau: '15a',
      trangViet: 852,
      chuHanNen: null,
      chuHanKy: '忌月厭歸忌',
      cacMenhDeNen: [],
      cacMenhDeKy: [
        {
          chuHan: '月厭',
          loai: 'YEU_TO',
          maYeuTo: 'NGUYET_YEM',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        },
        {
          chuHan: '歸忌',
          loai: 'YEU_TO',
          maYeuTo: 'QUY_KY',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        },
      ],
      soMenhDeKyGoc: 2,
      daKhoaVanBanHaiChungBan: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    };
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain('Không có dòng Nên riêng trong Quyển 11');
    expect(html).toContain('遠迴乘船渡水無宜日');
    expect(html).toContain('除所忌之外無日不宜也');
    expect(html).toContain('tr. 852');
    expect(html).toContain('WYG_011-15a');
    expect(html).toContain('月厭');
    expect(html).toContain('歸忌');
    expect(html).toContain('chưa cân Phô chú');
    expect(html).not.toContain('Nên chọn ngày');

    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_30',
          tenHan: '遠迴',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_30',
        tenHan: '遠迴',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_CO_CROSSWALK',
          'Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const result = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_30');
    expect(result.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
      true,
    );
    expect(result.chiTietMucDaChon?.nenNguonTungRule).toEqual([]);
    expect(result.duocKetLuanNgay).toBe(false);

    const fakes = [
      { cert: { ...cert, chuHanNen: '宜開日' } },
      { cert: { ...cert, chuHanKy: '忌月厭' } },
      { cert: { ...cert, soMenhDeKyGoc: 1 } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 1) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [{ ...cert.cacMenhDeKy[0]!, maYeuTo: 'HUYET_CHI' }, cert.cacMenhDeKy[1]],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [cert.cacMenhDeKy[0], { ...cert.cacMenhDeKy[1]!, chuHan: '往亡' }],
        },
      },
      { cert: { ...cert, trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO' } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FAKE_YI' }] } },
    ];
    for (const attack of fakes) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in attack ? attack.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_30')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      daKhoaToanBoMucQ11TrongNgay: false,
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({
        ...x,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      })),
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q11_CHUA_CO_CROSSWALK',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const unresolved = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_30');
    expect(unresolved.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
  });

  it('§67 source-complete boat crossing keeps five exact Ji and Q11 last note, never a Q10 date verdict', async () => {
    const ji = [
      ['招搖', 'CHIEU_DIEU'],
      ['咸池', 'DAI_THOI'],
      ['八風', 'BAT_PHONG'],
      ['九坎', 'CUU_KHAM'],
      ['觸水龍', 'XUC_THUY_LONG'],
    ] as const;
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_67',
      tenHan: '乘船渡水',
      trangHanMoDau: '24a',
      trangViet: 861,
      chuHanNen: null,
      chuHanKy: '忌招搖咸池八風九坎觸水龍',
      cacMenhDeNen: [],
      cacMenhDeKy: ji.map(([han, code]) => ({
        chuHan: han,
        loai: 'YEU_TO',
        maYeuTo: code,
        ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
      })),
      soMenhDeKyGoc: 5,
      daKhoaVanBanHaiChungBan: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    };
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain('Không có dòng Nên riêng trong Quyển 11');
    expect(html).toContain('遠迴乘船渡水無宜日');
    expect(html).toContain('除所忌之外無日不宜也');
    expect(html).toContain('Quyển 11');
    expect(html).toContain('tr. 861');
    expect(html).toContain('WYG_011-24a');
    for (const [han] of ji) expect(html).toContain(han);
    expect(html).not.toContain('Nên chọn ngày');

    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_67',
          tenHan: '乘船渡水',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_67',
        tenHan: '乘船渡水',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const good = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_67');
    expect(good.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy).toHaveLength(5);
    expect(good.duocKetLuanNgay).toBe(false);
    for (const forged of [
      { cert: { ...cert, chuHanNen: '宜開日' } },
      { cert: { ...cert, chuHanKy: '忌招搖大時八風九坎觸水龍' } },
      { cert: { ...cert, soMenhDeKyGoc: 4 } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 4) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            cert.cacMenhDeKy[0],
            { ...cert.cacMenhDeKy[1]!, maYeuTo: 'NGUYET_YEM' },
            ...cert.cacMenhDeKy.slice(2),
          ],
        },
      },
      { cert: { ...cert, trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO' } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FAKE_YI' }] } },
      { detail: { kyNguonTungRule: [{ maRule: 'FAKE_JI' }] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in forged ? forged.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in forged ? forged.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in forged ? forged.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_67')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
  });

  it('§4/§5 bilingual presentation: 9/11 Yi, 15 Ji, independent 臨日 always UNKNOWN', async () => {
    const nine = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['臨日', 'CHUA_KHOA', 'Q11:SOURCE:臨日'],
      ['福徳', 'YEU_TO', 'PHUC_DUC'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const ji = [
      ['月建', 'TRUC', 'KIEN'],
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月害', 'YEU_TO', 'NGUYET_HAI'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['大時', 'YEU_TO', 'DAI_THOI'],
      ['天吏', 'YEU_TO', 'THIEN_LAI'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['往亡', 'YEU_TO', 'VANG_VONG'],
    ] as const;
    const clause = ([han, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: han,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : type === 'CHUA_KHOA'
          ? {
              chuHan: han,
              loai: 'CHUA_KHOA' as const,
              maDieuKienNguon: code,
              ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' as const,
            }
          : {
              chuHan: han,
              loai: 'YEU_TO' as const,
              maYeuTo: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            };
    const examples = [
      {
        id: 'Q11:SECTION_04',
        name: '上冊進表章',
        page: '6b',
        unknown: 6,
        nen: '宜天徳月徳天徳合月徳合天赦天願臨日福徳開日',
        extra: false,
      },
      {
        id: 'Q11:SECTION_05',
        name: '上表章',
        page: '7a',
        unknown: 7,
        nen: '宜天徳月徳天徳合月徳合月空天赦天願臨日福徳開日解神',
        extra: true,
      },
    ] as const;
    for (const h of examples) {
      const cert: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: 845,
        chuHanNen: h.nen,
        chuHanKy: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
        cacMenhDeNen: h.extra
          ? [
              ...nine.slice(0, 4).map(clause),
              clause(['月空', 'YEU_TO', 'NGUYET_KHONG']),
              ...nine.slice(4).map(clause),
              clause(['解神', 'YEU_TO', 'GIAI_THAN']),
            ]
          : nine.map(clause),
        cacMenhDeKy: ji.map(clause),
        soMenhDeKyGoc: 15,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
        duocKetLuanNgay: false,
      };
      expect(kiemTraChungNhanTronNguonQ11(h.id, cert)).toBe(true);
      const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
      expect(html).toContain(h.nen);
      expect(html).toContain(cert.chuHanKy);
      expect(html).toContain('WYG_011-' + h.page);
      expect(html).toContain('tr. 845');
      expect(html).toContain('Q11:SOURCE:臨日');
      expect(html).not.toContain('Nên chọn ngày');

      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: h.id,
          tenHan: h.name,
          soDieuKienNenNguon: 0,
          soDieuKienKyNguon: 0,
          nenNguonTungRule: [],
          kyNguonTungRule: [],
          duocKetLuanNgay: false,
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: cert,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const ok = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(ok.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan).toBe(true);
      expect(ok.duocKetLuanNgay).toBe(false);
      for (const attack of [
        {
          cert: {
            ...cert,
            tenHan: h.name === '上冊進表章' ? '上冊進表章(上冊受封同/)' : '偽上表章',
          },
        },
        { cert: { ...cert, chuHanNen: '宜天徳月徳' } },
        { cert: { ...cert, chuHanKy: '忌月建月破' } },
        { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
        { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 14) } },
        {
          cert: {
            ...cert,
            cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
              i === h.unknown ? { ...x, ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' } : x,
            ),
          },
        },
        {
          cert: {
            ...cert,
            cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
              i === h.unknown ? { ...x, maDieuKienNguon: 'Q11:SOURCE:王日' } : x,
            ),
          },
        },
        { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: true } },
        { cert: { ...cert, duocKetLuanNgay: true } },
        {
          root: [
            { maMucNguon: h.id, tenHan: h.name, daKhoaTronNguonQ11: true, duocKetLuanNgay: false },
          ],
        },
        { detail: { nenNguonTungRule: [{ maRule: 'FAKE_MEMORIAL_YI' }] } },
        { detail: { lyDoChuaDuKetLuan: [] } },
      ]) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              ...('detail' in attack ? attack.detail : {}),
              chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', h.id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
      const directional: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
          i === 0 || i === 2 ? { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' } : x,
        ),
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: directional,
          },
        }),
      });
      const trigram = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(
        trigram.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen[2]?.ketQuaDieuKien,
      ).toBe('CHUA_DU_CHUNG_CU');
      const boundary: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
        cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: boundary,
            lyDoChuaDuKetLuan: [
              'Q11_CHUA_CO_CROSSWALK',
              'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
              'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
              'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            ],
          },
        }),
      });
      const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(
        atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
          (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(atJie.duocKetLuanNgay).toBe(false);
    }
  });

  it('§39 裁製 original 14 Yi/9 Ji: long heading, independent 復日, and no day verdict', async () => {
    const yi = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['月恩', 'YEU_TO', 'NGUYET_AN'],
      ['四相', 'YEU_TO', 'TU_TUONG'],
      ['時徳', 'YEU_TO', 'THOI_DUC'],
      ['王日', 'YEU_TO', 'VUONG_NHAT'],
      ['三合', 'YEU_TO', 'TAM_HOP'],
      ['滿日', 'TRUC', 'MAN'],
      ['開日', 'TRUC', 'KHAI'],
      ['復日', 'YEU_TO', 'PHUC_NHAT'],
    ] as const;
    const ji = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
    ] as const;
    const clause = ([han, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: han,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: han,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_39',
      tenHan: '裁製',
      trangHanMoDau: '17a',
      trangViet: 854,
      chuHanNen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日三合滿日開日復日',
      chuHanKy: '忌月破平日收日劫煞災煞月煞月刑月厭四廢',
      cacMenhDeNen: yi.map(clause),
      cacMenhDeKy: ji.map(clause),
      soMenhDeKyGoc: 9,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    expect(kiemTraChungNhanTronNguonQ11('Q11:SECTION_39', cert)).toBe(true);
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain(cert.chuHanNen!);
    expect(html).toContain(cert.chuHanKy);
    expect(html).toContain('WYG_011-17a');
    expect(html).toContain('tr. 854');
    expect(html).not.toContain('Nên chọn ngày');

    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_39',
          tenHan: '裁製',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_39',
        tenHan: '裁製',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const ok = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_39');
    expect(ok.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
    expect(ok.duocKetLuanNgay).toBe(false);
    for (const attack of [
      { cert: { ...cert, tenHan: '裁製(裁衣同/)' } },
      { cert: { ...cert, chuHanNen: '宜天徳月徳' } },
      { cert: { ...cert, chuHanKy: '忌月破' } },
      { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 8) } },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            ...cert.cacMenhDeNen.slice(0, 13),
            { ...cert.cacMenhDeNen[13]!, maYeuTo: 'TU_HAO' },
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeNen: cert.cacMenhDeNen.map((x) =>
            x.chuHan === '滿日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
          ),
          cacMenhDeKy: cert.cacMenhDeKy.map((x) =>
            x.chuHan === '平日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
          ),
        },
      },
      { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FAKE_TAILOR_YI' }] } },
      { detail: { lyDoChuaDuKetLuan: [] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in attack ? attack.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_39')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const trigram: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
        i === 0 || i === 2 ? { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' } : x,
      ),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: trigram,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const u = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_39');
    expect(u.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen[2]?.ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const jie = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_39');
    expect(
      jie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(jie.duocKetLuanNgay).toBe(false);
  });

  it('§45 豎柱上梁: 11 Yi/14 Ji, Q5 trigram unknown, web forbids Q10 day verdict', async () => {
    const yi = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['月恩', 'YEU_TO', 'NGUYET_AN'],
      ['四相', 'YEU_TO', 'TU_TUONG'],
      ['時徳', 'YEU_TO', 'THOI_DUC'],
      ['三合', 'YEU_TO', 'TAM_HOP'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const ji = [
      ['月建', 'TRUC', 'KIEN'],
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['大時', 'YEU_TO', 'DAI_THOI'],
      ['天吏', 'YEU_TO', 'THIEN_LAI'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['五墓', 'YEU_TO', 'NGU_MO'],
    ] as const;
    const clause = ([name, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: name,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: name,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_45',
      tenHan: '豎柱上梁',
      trangHanMoDau: '18b',
      trangViet: 855,
      chuHanNen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日',
      chuHanKy: '忌月建月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓',
      cacMenhDeNen: yi.map(clause),
      cacMenhDeKy: ji.map(clause),
      soMenhDeKyGoc: 14,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain(cert.chuHanNen!);
    expect(html).toContain(cert.chuHanKy);
    expect(html).toContain('WYG_011-18b');
    expect(html).toContain('tr. 855');
    expect(html).not.toContain('Nên chọn ngày');
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_45',
          tenHan: '豎柱上梁',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_45',
        tenHan: '豎柱上梁',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    expect(
      (await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_45')).chiTietMucDaChon
        ?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay,
    ).toBe(true);
    for (const attack of [
      { cert: { ...cert, chuHanNen: '宜天徳月徳' } },
      { cert: { ...cert, chuHanKy: '忌月建月破' } },
      { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 13) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 13),
            { ...cert.cacMenhDeKy[13]!, maYeuTo: 'TU_PHE' },
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            { ...cert.cacMenhDeNen[0]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
            ...cert.cacMenhDeNen.slice(1),
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeNen: cert.cacMenhDeNen.map((x) =>
            x.chuHan === '開日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
          ),
          cacMenhDeKy: cert.cacMenhDeKy.map((x) =>
            x.chuHan === '平日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
          ),
        },
      },
      { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FAKE_BEAM_YI' }] } },
      { detail: { lyDoChuaDuKetLuan: [] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in attack ? attack.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_45')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const trigram: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
        i === 0 || i === 2 ? { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' } : x,
      ),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: trigram,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const unknown = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_45');
    expect(
      unknown.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen[2]?.ketQuaDieuKien,
    ).toBe('CHUA_DU_CHUNG_CU');
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_45');
    expect(
      atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(atJie.duocKetLuanNgay).toBe(false);
  });

  it('§28 進人口: 7 Yi/17 Ji source-only, 死神 distinct from 平日; all unknown at Jie', async () => {
    const yi = [
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['民日', 'YEU_TO', 'DAN_NHAT'],
      ['三合', 'YEU_TO', 'TAM_HOP'],
      ['滿日', 'TRUC', 'MAN'],
      ['收日', 'TRUC', 'THU'],
      ['六合', 'YEU_TO', 'LUC_HOP'],
      ['天倉', 'YEU_TO', 'THIEN_THUONG'],
    ] as const;
    const ji = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['死神', 'YEU_TO', 'TU_THAN'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月害', 'YEU_TO', 'NGUYET_HAI'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['大時', 'YEU_TO', 'DAI_THOI'],
      ['天吏', 'YEU_TO', 'THIEN_LAI'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['四窮', 'YEU_TO', 'TU_CUNG'],
      ['五墓', 'YEU_TO', 'NGU_MO'],
      ['九空', 'YEU_TO', 'CUU_KHONG'],
      ['往亡', 'YEU_TO', 'VANG_VONG'],
    ] as const;
    const clause = ([han, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: han,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: han,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_28',
      tenHan: '進人口',
      trangHanMoDau: '14a',
      trangViet: 851,
      chuHanNen: '宜天願民日三合滿日收日六合天倉',
      chuHanKy: '忌月破平日死神閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四窮五墓九空往亡',
      cacMenhDeNen: yi.map(clause),
      cacMenhDeKy: ji.map(clause),
      soMenhDeKyGoc: 17,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain(cert.chuHanNen!);
    expect(html).toContain(cert.chuHanKy);
    expect(html).toContain('WYG_011-14a');
    expect(html).toContain('tr. 851');
    expect(html).toContain('Yếu tố CUU_KHONG');
    expect(html).not.toContain('Nên chọn ngày');
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_28',
          tenHan: '進人口',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_28',
        tenHan: '進人口',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    expect(
      (await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_28')).chiTietMucDaChon
        ?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay,
    ).toBe(true);
    for (const attack of [
      { cert: { ...cert, chuHanNen: '宜天願民日' } },
      { cert: { ...cert, chuHanKy: '忌月破平日' } },
      { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 16) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 2),
            { ...cert.cacMenhDeKy[2]!, maYeuTo: 'TU_KHI' },
            ...cert.cacMenhDeKy.slice(3),
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 16),
            { ...cert.cacMenhDeKy[16]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeNen: cert.cacMenhDeNen.map((x) =>
            x.chuHan === '滿日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
          ),
          cacMenhDeKy: cert.cacMenhDeKy.map((x) =>
            x.chuHan === '平日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
          ),
        },
      },
      { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FAKE_POPULATION_YI' }] } },
      { detail: { lyDoChuaDuKetLuan: [] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in attack ? attack.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_28')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_28');
    expect(
      atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(atJie.duocKetLuanNgay).toBe(false);
  });

  it('§25/§26 marriage: 14/12 Yi, 20 Ji, fixed 五合/五離/八專 readable across Jie; no day selection', async () => {
    const yi = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['月恩', 'YEU_TO', 'NGUYET_AN'],
      ['四相', 'YEU_TO', 'TU_TUONG'],
      ['時徳', 'YEU_TO', 'THOI_DUC'],
      ['民日', 'YEU_TO', 'DAN_NHAT'],
      ['三合', 'YEU_TO', 'TAM_HOP'],
      ['天喜', 'YEU_TO', 'THIEN_HY'],
    ] as const;
    const ji = [
      ['月建', 'TRUC', 'KIEN'],
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['滿日', 'TRUC', 'MAN'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月害', 'YEU_TO', 'NGUYET_HAI'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['大時', 'YEU_TO', 'DAI_THOI'],
      ['天吏', 'YEU_TO', 'THIEN_LAI'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['四忌', 'YEU_TO', 'TU_KY'],
      ['四窮', 'YEU_TO', 'TU_CUNG'],
      ['五墓', 'YEU_TO', 'NGU_MO'],
      ['五離', 'YEU_TO', 'NGU_LY'],
      ['八專', 'YEU_TO', 'BAT_CHUYEN'],
    ] as const;
    const source = ([han, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: han,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: han,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    for (const h of [
      {
        id: 'Q11:SECTION_25',
        name: '結婚姻',
        page: '13a',
        viet: 850,
        extra: true,
        nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜六合五合',
      },
      {
        id: 'Q11:SECTION_26',
        name: '納采問名',
        page: '13b',
        viet: 851,
        extra: false,
        nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜',
      },
    ] as const) {
      const ky =
        '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專';
      const cert: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: h.viet,
        chuHanNen: h.nen,
        chuHanKy: ky,
        cacMenhDeNen: [
          ...yi.map(source),
          ...(h.extra
            ? [source(['六合', 'YEU_TO', 'LUC_HOP']), source(['五合', 'YEU_TO', 'NGU_HOP'])]
            : []),
        ],
        cacMenhDeKy: ji.map(source),
        soMenhDeKyGoc: 20,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      };
      const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
      expect(html).toContain(h.nen);
      expect(html).toContain(ky);
      expect(html).toContain('WYG_011-' + h.page);
      expect(html).toContain('tr. ' + h.viet);
      expect(html).not.toContain('Nên chọn ngày');
      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [
          { maMucNguon: h.id, tenHan: h.name, daKhoaTronNguonQ11: true, duocKetLuanNgay: false },
        ],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: h.id,
          tenHan: h.name,
          soDieuKienNenNguon: 0,
          soDieuKienKyNguon: 0,
          nenNguonTungRule: [],
          kyNguonTungRule: [],
          duocKetLuanNgay: false,
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: cert,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const checked = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(checked.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan).toBe(
        true,
      );
      expect(checked.duocKetLuanNgay).toBe(false);
      for (const attack of [
        { cert: { ...cert, chuHanNen: '宜天徳月徳' } },
        { cert: { ...cert, chuHanKy: '忌月建月破' } },
        { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
        { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 19) } },
        {
          cert: {
            ...cert,
            cacMenhDeKy: [
              ...cert.cacMenhDeKy.slice(0, 18),
              { ...cert.cacMenhDeKy[18]!, maYeuTo: 'TU_KY' },
              ...cert.cacMenhDeKy.slice(19),
            ],
          },
        },
        {
          cert: {
            ...cert,
            cacMenhDeKy: [
              ...cert.cacMenhDeKy.slice(0, 19),
              { ...cert.cacMenhDeKy[19]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
            ],
          },
        },
        { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
        { cert: { ...cert, duocKetLuanNgay: true } },
        { root: [] },
        { detail: { nenNguonTungRule: [{ maRule: 'FAKE_WEDDING_YI' }] } },
        { detail: { lyDoChuaDuKetLuan: [] } },
        {
          cert: {
            ...cert,
            cacMenhDeKy: cert.cacMenhDeKy.map((x, i) =>
              i === 0 || i === 2 ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
            ),
          },
        },
      ]) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              ...('detail' in attack ? attack.detail : {}),
              chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', h.id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
      const trigram: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
          i === 0 || i === 2 ? { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' } : x,
        ),
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: [],
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: trigram,
            lyDoChuaDuKetLuan: [
              'Q11_CHUA_CO_CROSSWALK',
              'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
              'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            ],
          },
        }),
      });
      const partly = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(partly.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
        false,
      );
      const boundary: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
          h.extra && i === 13 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        cacMenhDeKy: cert.cacMenhDeKy.map((x, i) =>
          i === 18 || i === 19 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: [],
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: boundary,
            lyDoChuaDuKetLuan: [
              'Q11_CHUA_CO_CROSSWALK',
              'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
              'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
              'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            ],
          },
        }),
      });
      const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(
        atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[19]?.ketQuaDieuKien,
      ).not.toBe('CHUA_DU_CHUNG_CU');
      expect(atJie.duocKetLuanNgay).toBe(false);
    }
  });

  it('§23/§24 official posts: 18/19 original Yi, 15 Ji, and four distinct unproven Yi never become a day verdict', async () => {
    const yi10 = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['月恩', 'YEU_TO', 'NGUYET_AN'],
      ['四相', 'YEU_TO', 'TU_TUONG'],
      ['時徳', 'YEU_TO', 'THOI_DUC'],
      ['王日', 'YEU_TO', 'VUONG_NHAT'],
      ['建日', 'TRUC', 'KIEN'],
      ['吉期', 'YEU_TO', 'CAT_KY'],
      ['天喜', 'YEU_TO', 'THIEN_HY'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const unknown = [
      ['官日', 'CHUA_KHOA', 'Q11:SOURCE:官日'],
      ['守日', 'CHUA_KHOA', 'Q11:SOURCE:守日'],
      ['相日', 'CHUA_KHOA', 'Q11:SOURCE:相日'],
      ['臨日', 'CHUA_KHOA', 'Q11:SOURCE:臨日'],
    ] as const;
    const ky = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['滿日', 'TRUC', 'MAN'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['大時', 'YEU_TO', 'DAI_THOI'],
      ['天吏', 'YEU_TO', 'THIEN_LAI'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['五墓', 'YEU_TO', 'NGU_MO'],
      ['往亡', 'YEU_TO', 'VANG_VONG'],
    ] as const;
    const term = ([chuHan, ty, code]: readonly [string, string, string]) =>
      ty === 'TRUC'
        ? {
            chuHan,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : ty === 'CHUA_KHOA'
          ? {
              chuHan,
              loai: 'CHUA_KHOA' as const,
              maDieuKienNguon: code,
              ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' as const,
            }
          : {
              chuHan,
              loai: 'YEU_TO' as const,
              maYeuTo: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            };
    const rows = [
      {
        id: 'Q11:SECTION_23',
        name: '上官赴任',
        nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日',
        extra: false,
      },
      {
        id: 'Q11:SECTION_24',
        name: '臨政親民',
        nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日六儀',
        extra: true,
      },
    ] as const;
    for (const h of rows) {
      const cert: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: '12b',
        trangViet: 850,
        chuHanNen: h.nen,
        chuHanKy: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
        cacMenhDeNen: [
          ...yi10.slice(0, 10).map(term),
          ...unknown.map(term),
          ...yi10.slice(10).map(term),
          ...(h.extra ? [term(['六儀', 'YEU_TO', 'LUC_NGHI'])] : []),
        ],
        cacMenhDeKy: ky.map(term),
        soMenhDeKyGoc: 15,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
        duocKetLuanNgay: false,
      };
      const markup = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
      expect(markup).toContain(h.nen);
      expect(markup).toContain(cert.chuHanKy);
      expect(markup).toContain('WYG_011-12b');
      expect(markup).toContain('tr. 850');
      // Original Q5 Official Day now has a real source positioning oracle,
      // but it remains UNKNOWN without a date and never grants a Q10 Yi.
      expect(markup).toContain('Quan Nhật Q5 gốc Xuân Mão/Hạ Ngọ/Thu Dậu/Đông Tý');
      expect(markup).toContain('Thủ Nhật Q5 hiệu đính');
      expect(markup).toContain('Tướng Nhật Q5: Xuân Tỵ/Hạ Thân/Thu Hợi/Đông Dần');
      expect(markup).not.toContain('Chưa có oracle ngày Q11:SOURCE:相日');
      expect(markup).not.toContain('Chưa có oracle ngày Q11:SOURCE:官日');
      expect(markup).toContain('Q11:SOURCE:臨日');
      expect(markup).not.toContain('Nên chọn ngày');
      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: h.id,
          tenHan: h.name,
          soDieuKienNenNguon: 0,
          soDieuKienKyNguon: 0,
          nenNguonTungRule: [],
          kyNguonTungRule: [],
          duocKetLuanNgay: false,
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: cert,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const valid = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(valid.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan).toBe(true);
      expect(valid.duocKetLuanNgay).toBe(false);
      for (const fake of [
        { cert: { ...cert, chuHanNen: '宜天徳月徳' } },
        { cert: { ...cert, chuHanKy: '忌月破平日' } },
        { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
        { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 14) } },
        {
          cert: {
            ...cert,
            cacMenhDeNen: [
              ...cert.cacMenhDeNen.slice(0, 10),
              { ...cert.cacMenhDeNen[10]!, ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' },
              ...cert.cacMenhDeNen.slice(11),
            ],
          },
        },
        {
          cert: {
            ...cert,
            cacMenhDeNen: [
              ...cert.cacMenhDeNen.slice(0, 13),
              { ...cert.cacMenhDeNen[13]!, maDieuKienNguon: 'Q11:SOURCE:王日' },
              ...cert.cacMenhDeNen.slice(14),
            ],
          },
        },
        { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: true } },
        { cert: { ...cert, duocKetLuanNgay: true } },
        {
          root: [
            { maMucNguon: h.id, tenHan: h.name, daKhoaTronNguonQ11: true, duocKetLuanNgay: false },
          ],
        },
        { detail: { nenNguonTungRule: [{ maRule: 'FORGED_YI' }] } },
        { detail: { lyDoChuaDuKetLuan: [] } },
      ]) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            mucDaKhoaTronNguonQ11: 'root' in fake ? fake.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              ...('detail' in fake ? fake.detail : {}),
              chungNhanTronMenhDeNguon: 'cert' in fake ? fake.cert : cert,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', h.id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
      const directional: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
          [0, 2].includes(i) ? { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' } : x,
        ),
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: directional,
          },
        }),
      });
      expect(
        (await layChungCuNguonQ11TheoNgay('2026-11-29', h.id)).chiTietMucDaChon
          ?.chungNhanTronMenhDeNguon?.cacMenhDeNen[0]?.ketQuaDieuKien,
      ).toBe('CHUA_DU_CHUNG_CU');
      const boundary: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
        cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: boundary,
            lyDoChuaDuKetLuan: [
              'Q11_CHUA_CO_CROSSWALK',
              'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
              'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
              'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            ],
          },
        }),
      });
      const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(
        atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
          (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(atJie.duocKetLuanNgay).toBe(false);
    }
  });

  it('§10 舉正直: 14 original Yi and 13 Ji; four Q5 directional-trigram months still UNKNOWN', async () => {
    const yi = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['月恩', 'YEU_TO', 'NGUYET_AN'],
      ['四相', 'YEU_TO', 'TU_TUONG'],
      ['時徳', 'YEU_TO', 'THOI_DUC'],
      ['王日', 'YEU_TO', 'VUONG_NHAT'],
      ['建日', 'TRUC', 'KIEN'],
      ['吉期', 'YEU_TO', 'CAT_KY'],
      ['天喜', 'YEU_TO', 'THIEN_HY'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const ji = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['滿日', 'TRUC', 'MAN'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['大時', 'YEU_TO', 'DAI_THOI'],
      ['天吏', 'YEU_TO', 'THIEN_LAI'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
    ] as const;
    const clause = ([name, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: name,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: name,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_10',
      tenHan: '舉正直',
      trangHanMoDau: '8b',
      trangViet: 846,
      chuHanNen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日',
      chuHanKy: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢',
      cacMenhDeNen: yi.map(clause),
      cacMenhDeKy: ji.map(clause),
      soMenhDeKyGoc: 13,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain(cert.chuHanNen!);
    expect(html).toContain(cert.chuHanKy);
    expect(html).toContain('tr. 846');
    expect(html).toContain('WYG_011-8b');
    expect(html).toContain('Yếu tố NGUYET_AN');
    expect(html).not.toContain('Nên chọn ngày');
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_10',
          tenHan: '舉正直',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_10',
        tenHan: '舉正直',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const accepted = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_10');
    expect(accepted.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
      true,
    );
    expect(accepted.duocKetLuanNgay).toBe(false);
    for (const attack of [
      { cert: { ...cert, chuHanNen: '宜天徳月徳' } },
      { cert: { ...cert, chuHanKy: '忌月破平日' } },
      { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 12) } },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            ...cert.cacMenhDeNen.slice(0, 6),
            { ...cert.cacMenhDeNen[6]!, maYeuTo: 'THIEN_AN' },
            ...cert.cacMenhDeNen.slice(7),
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            { ...cert.cacMenhDeNen[0]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
            ...cert.cacMenhDeNen.slice(1),
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            ...cert.cacMenhDeNen.slice(0, 10),
            { ...cert.cacMenhDeNen[10]!, ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
            ...cert.cacMenhDeNen.slice(11),
          ],
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 1),
            { ...cert.cacMenhDeKy[1]!, ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
            ...cert.cacMenhDeKy.slice(2),
          ],
        },
      },
      { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FORGED_YI' }] } },
      { detail: { lyDoChuaDuKetLuan: [] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in attack ? attack.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_10')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }

    const trigram: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
        [0, 2].includes(i) ? { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' } : x,
      ),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: trigram,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const onTrigram = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_10');
    expect(
      onTrigram.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen[2]?.ketQuaDieuKien,
    ).toBe('CHUA_DU_CHUNG_CU');
    expect(onTrigram.duocKetLuanNgay).toBe(false);
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_10');
    expect(
      atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(atJie.duocKetLuanNgay).toBe(false);
  });

  it('§49/§50 source-only 5/4 Yi, eleven Ji with genuine CAN_NGAY 庚/辛; no invented date verdict', async () => {
    const cases = [
      [
        'Q11:SECTION_49',
        '經絡',
        '19b',
        856,
        '宜天願三合滿日六合五富',
        '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢庚日',
        '庚日',
        'CANH',
        true,
      ],
      [
        'Q11:SECTION_50',
        '醞釀',
        '20a',
        857,
        '宜天願三合六合五富',
        '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢辛日',
        '辛日',
        'TAN',
        false,
      ],
    ] as const;
    const ji = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月害', 'YEU_TO', 'NGUYET_HAI'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
    ] as const;
    const yi = [
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['三合', 'YEU_TO', 'TAM_HOP'],
      ['滿日', 'TRUC', 'MAN'],
      ['六合', 'YEU_TO', 'LUC_HOP'],
      ['五富', 'YEU_TO', 'NGU_PHU'],
    ] as const;
    const predicate = ([han, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: han,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: han,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    for (const [id, name, hanPage, vietPage, nen, ky, last, can, hasMan] of cases) {
      const cert: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: id,
        tenHan: name,
        trangHanMoDau: hanPage,
        trangViet: vietPage,
        chuHanNen: nen,
        chuHanKy: ky,
        cacMenhDeNen: yi.filter((x) => hasMan || x[0] !== '滿日').map(predicate),
        cacMenhDeKy: [
          ...ji.map(predicate),
          { chuHan: last, loai: 'CAN_NGAY', can, ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' },
        ],
        soMenhDeKyGoc: 11,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      };
      const markup = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
      expect(markup).toContain(nen);
      expect(markup).toContain(ky);
      expect(markup).toContain('Can ngày ' + can);
      expect(markup).toContain('WYG_011-' + hanPage);
      expect(markup).toContain('tr. ' + vietPage);
      expect(markup).not.toContain('Nên chọn ngày');

      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [
          { maMucNguon: id, tenHan: name, daKhoaTronNguonQ11: true, duocKetLuanNgay: false },
        ],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: id,
          tenHan: name,
          soDieuKienNenNguon: 0,
          soDieuKienKyNguon: 0,
          duocKetLuanNgay: false,
          nenNguonTungRule: [],
          kyNguonTungRule: [],
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: cert,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const accepted = await layChungCuNguonQ11TheoNgay('2026-11-29', id);
      expect(accepted.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan).toBe(
        true,
      );
      expect(accepted.duocKetLuanNgay).toBe(false);
      for (const attack of [
        { cert: { ...cert, chuHanKy: '忌月破平日收日' } },
        { cert: { ...cert, chuHanNen: '宜天願三合滿日' } },
        { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(1) } },
        { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 10) } },
        {
          cert: {
            ...cert,
            cacMenhDeKy: [
              ...cert.cacMenhDeKy.slice(0, 10),
              { ...cert.cacMenhDeKy[10]!, can: 'GIAP' },
            ],
          },
        },
        {
          cert: {
            ...cert,
            cacMenhDeKy: [
              ...cert.cacMenhDeKy.slice(0, 10),
              { ...cert.cacMenhDeKy[10]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
            ],
          },
        },
        { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
        { cert: { ...cert, duocKetLuanNgay: true } },
        { root: [] },
        { detail: { nenNguonTungRule: [{ maRule: 'FORGED_YI' }] } },
        { detail: { lyDoChuaDuKetLuan: [] } },
        ...(hasMan
          ? [
              {
                cert: {
                  ...cert,
                  cacMenhDeNen: cert.cacMenhDeNen.map((x) =>
                    x.chuHan === '滿日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
                  ),
                  cacMenhDeKy: cert.cacMenhDeKy.map((x) =>
                    x.chuHan === '平日' ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' } : x,
                  ),
                },
              },
            ]
          : []),
      ]) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              ...('detail' in attack ? attack.detail : {}),
              chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }

      const boundary: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({
          ...x,
          ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        })),
        cacMenhDeKy: cert.cacMenhDeKy.map((x, i) =>
          i === 10 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: [],
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: boundary,
            lyDoChuaDuKetLuan: [
              'Q11_CHUA_CO_CROSSWALK',
              'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
              'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
              'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            ],
          },
        }),
      });
      const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', id);
      expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[10]?.loai).toBe(
        'CAN_NGAY',
      );
      expect(
        atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[10]?.ketQuaDieuKien,
      ).not.toBe('CHUA_DU_CHUNG_CU');
      expect(atJie.duocKetLuanNgay).toBe(false);
    }
  });

  it('§15/§16 celebration: 15/18 Yi, 12/13 Ji, Q5 fixed grace and exact literal 酉日 survive Jie', async () => {
    const yi15 = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天恩', 'YEU_TO', 'THIEN_AN'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['月恩', 'YEU_TO', 'NGUYET_AN'],
      ['四相', 'YEU_TO', 'TU_TUONG'],
      ['時徳', 'YEU_TO', 'THOI_DUC'],
      ['王日', 'YEU_TO', 'VUONG_NHAT'],
      ['三合', 'YEU_TO', 'TAM_HOP'],
      ['福徳', 'YEU_TO', 'PHUC_DUC'],
      ['天喜', 'YEU_TO', 'THIEN_HY'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const ji15 = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月害', 'YEU_TO', 'NGUYET_HAI'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['五離', 'YEU_TO', 'NGU_LY'],
    ] as const;
    const clause = ([name, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: name,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : type === 'CHI_NGAY'
          ? {
              chuHan: name,
              loai: 'CHI_NGAY' as const,
              chi: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            }
          : {
              chuHan: name,
              loai: 'YEU_TO' as const,
              maYeuTo: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            };
    for (const h of [
      {
        id: 'Q11:SECTION_15',
        name: '慶賜賞賀',
        page: '10a',
        nen: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日三合福徳天喜開日',
        ky: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離',
        extra: false,
        posit: { side: 'KY', token: '五離', code: 'NGU_LY', index: 11 },
      },
      {
        id: 'Q11:SECTION_16',
        name: '宴會',
        page: '10b',
        nen: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日民日三合福徳天喜開日六合五合',
        ky: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
        extra: true,
        posit: { side: 'NEN', token: '五合', code: 'NGU_HOP', index: 17 },
      },
    ] as const) {
      const yiTokens: readonly (readonly [string, string, string])[] = h.extra
        ? [
            ...yi15.slice(0, 11),
            ['民日', 'YEU_TO', 'DAN_NHAT'],
            ...yi15.slice(11),
            ['六合', 'YEU_TO', 'LUC_HOP'],
            ['五合', 'YEU_TO', 'NGU_HOP'],
          ]
        : yi15;
      const jiTokens: readonly (readonly [string, string, string])[] = h.extra
        ? [...ji15, ['酉日', 'CHI_NGAY', 'DAU']]
        : ji15;
      const yi = yiTokens
        .map(clause)
        .map((x, i) =>
          h.posit.side === 'NEN' && i === h.posit.index
            ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' as const }
            : x,
        );
      const ji = jiTokens
        .map(clause)
        .map((x, i) =>
          h.posit.side === 'KY' && i === h.posit.index
            ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' as const }
            : x,
        );
      const cert: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: 848,
        chuHanNen: h.nen,
        chuHanKy: h.ky,
        cacMenhDeNen: yi,
        cacMenhDeKy: ji,
        soMenhDeKyGoc: ji.length,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      };
      const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
      expect(html).toContain(h.nen);
      expect(html).toContain(h.ky);
      expect(html).toContain('WYG_011-' + h.page);
      expect(html).toContain('tr. 848');
      expect(html).not.toContain('Nên chọn ngày');
      const raw = {
        maRule: 'CELEBRATION_' + h.posit.side + '_' + h.posit.code,
        loaiDieuKien: 'YEU_TO',
        maYeuTo: h.posit.code,
        tacDong: h.posit.side,
        chuHanCuaDieuKien: {
          maMucNguon: h.id,
          tacDong: h.posit.side,
          chuNguonHan: h.posit.token,
          viTriTrongDoan: 8,
          hinhThuc: 'TEN_GOC',
          phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN',
        },
        nguonQ11: [
          { loaiNguon: 'BAN_VIET', quyen: 11, trang: 848, daXacMinh: true },
          { loaiNguon: 'HAN_BAN', quyen: 11, ghiChu: 'WYG_011-' + h.page, daXacMinh: true },
        ],
        nguonYeuTo: [],
        nguonLich: [],
      };
      const rawYi = h.posit.side === 'NEN' ? [raw] : [];
      const rawJi = h.posit.side === 'KY' ? [raw] : [];
      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [
          {
            maMucNguon: h.id,
            tenHan: h.name,
            daKhoaTronNguonQ11: true,
            duocKetLuanNgay: false,
          },
        ],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: h.id,
          tenHan: h.name,
          soDieuKienNenNguon: rawYi.length,
          soDieuKienKyNguon: rawJi.length,
          nenNguonTungRule: rawYi,
          kyNguonTungRule: rawJi,
          duocKetLuanNgay: false,
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: pc09Pc11RootLinks.filter((r) => r.maMucDichQ11 === h.id),
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: cert,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const good = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(good.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
        true,
      );
      expect(good.duocKetLuanNgay).toBe(false);
      for (const attack of [
        { cert: { ...cert, chuHanNen: '宜天徳月徳' } },
        { cert: { ...cert, chuHanKy: '忌月破' } },
        { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(0, -1) } },
        { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(1) } },
        {
          cert: {
            ...cert,
            cacMenhDeKy: [
              ...cert.cacMenhDeKy.slice(0, 11),
              { ...cert.cacMenhDeKy[11]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
              ...cert.cacMenhDeKy.slice(12),
            ],
          },
        },
        { cert: { ...cert, duocKetLuanNgay: true } },
        { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
        { root: [] },
        { detail: { soDieuKienNenNguon: rawYi.length + 1 } },
        { detail: { soDieuKienKyNguon: rawJi.length + 1 } },
        { detail: { lyDoChuaDuKetLuan: [] } },
        {
          detail: {
            [h.extra ? 'nenNguonTungRule' : 'kyNguonTungRule']: [
              {
                ...raw,
                nguonQ11: [raw.nguonQ11[0], { ...raw.nguonQ11[1], ghiChu: 'WYG_011-BAD' }],
              },
            ],
          },
        },
      ]) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              ...('detail' in attack ? attack.detail : {}),
              chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', h.id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
      const fixedYi = h.extra ? [4, 17] : [4];
      const fixedJi = h.extra ? [11, 12] : [11];
      const boundary: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
          fixedYi.includes(i) ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        cacMenhDeKy: cert.cacMenhDeKy.map((x, i) =>
          fixedJi.includes(i) ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      };
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: [],
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: boundary,
            lyDoChuaDuKetLuan: [
              'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
              'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
              'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            ],
          },
        }),
      });
      const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
        false,
      );
      expect(atJie.duocKetLuanNgay).toBe(false);
    }
  });

  it('§51/§52 commerce source: 6/7 Yi 19 Ji, real raw legacy witnesses, and fixed 五合/五離 across Jie', async () => {
    const sections = [
      {
        id: 'Q11:SECTION_51',
        name: '開市',
        page: '20a',
        yi: '宜天願民日滿日成日開日五富',
        ji: '忌月破大耗平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空',
        yiTokens: [
          ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
          ['民日', 'YEU_TO', 'DAN_NHAT'],
          ['滿日', 'TRUC', 'MAN'],
          ['成日', 'TRUC', 'THANH'],
          ['開日', 'TRUC', 'KHAI'],
          ['五富', 'YEU_TO', 'NGU_PHU'],
        ],
        jiTokens: [
          ['月破', 'YEU_TO', 'NGUYET_PHA'],
          ['大耗', 'YEU_TO', 'DAI_HAO'],
          ['平日', 'TRUC', 'BINH'],
          ['收日', 'TRUC', 'THU'],
          ['閉日', 'TRUC', 'BE'],
          ['劫煞', 'YEU_TO', 'KIEP_SAT'],
          ['災煞', 'YEU_TO', 'TAI_SAT'],
          ['月煞', 'YEU_TO', 'NGUYET_SAT'],
          ['月刑', 'YEU_TO', 'NGUYET_HINH'],
          ['月害', 'YEU_TO', 'NGUYET_HAI'],
          ['月厭', 'YEU_TO', 'NGUYET_YEM'],
          ['大時', 'YEU_TO', 'DAI_THOI'],
          ['天吏', 'YEU_TO', 'THIEN_LAI'],
          ['小耗', 'YEU_TO', 'TIEU_HAO'],
          ['四耗', 'YEU_TO', 'TU_HAO'],
          ['四廢', 'YEU_TO', 'TU_PHE'],
          ['四窮', 'YEU_TO', 'TU_CUNG'],
          ['五墓', 'YEU_TO', 'NGU_MO'],
          ['九空', 'YEU_TO', 'CUU_KHONG'],
        ],
        positive: { side: 'KY', han: '大耗', code: 'DAI_HAO', index: 1 },
        fixed: false,
      },
      {
        id: 'Q11:SECTION_52',
        name: '立劵交易',
        page: '20b',
        yi: '宜天願民日三合滿日六合五富五合',
        ji: '忌月破大耗平日收日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空五離',
        yiTokens: [
          ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
          ['民日', 'YEU_TO', 'DAN_NHAT'],
          ['三合', 'YEU_TO', 'TAM_HOP'],
          ['滿日', 'TRUC', 'MAN'],
          ['六合', 'YEU_TO', 'LUC_HOP'],
          ['五富', 'YEU_TO', 'NGU_PHU'],
          ['五合', 'YEU_TO', 'NGU_HOP'],
        ],
        jiTokens: [
          ['月破', 'YEU_TO', 'NGUYET_PHA'],
          ['大耗', 'YEU_TO', 'DAI_HAO'],
          ['平日', 'TRUC', 'BINH'],
          ['收日', 'TRUC', 'THU'],
          ['劫煞', 'YEU_TO', 'KIEP_SAT'],
          ['災煞', 'YEU_TO', 'TAI_SAT'],
          ['月煞', 'YEU_TO', 'NGUYET_SAT'],
          ['月刑', 'YEU_TO', 'NGUYET_HINH'],
          ['月害', 'YEU_TO', 'NGUYET_HAI'],
          ['月厭', 'YEU_TO', 'NGUYET_YEM'],
          ['大時', 'YEU_TO', 'DAI_THOI'],
          ['天吏', 'YEU_TO', 'THIEN_LAI'],
          ['小耗', 'YEU_TO', 'TIEU_HAO'],
          ['四耗', 'YEU_TO', 'TU_HAO'],
          ['四廢', 'YEU_TO', 'TU_PHE'],
          ['四窮', 'YEU_TO', 'TU_CUNG'],
          ['五墓', 'YEU_TO', 'NGU_MO'],
          ['九空', 'YEU_TO', 'CUU_KHONG'],
          ['五離', 'YEU_TO', 'NGU_LY'],
        ],
        positive: { side: 'NEN', han: '五合', code: 'NGU_HOP', index: 6 },
        fixed: true,
      },
    ] as const;
    const clause = ([han, type, code]: readonly [string, string, string]) =>
      type === 'TRUC'
        ? {
            chuHan: han,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: han,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    for (const h of sections) {
      const baseYi = h.yiTokens.map(clause),
        baseJi = h.jiTokens.map(clause);
      const yi =
        h.positive.side === 'NEN'
          ? baseYi.map((x, i) =>
              i === h.positive.index ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' as const } : x,
            )
          : baseYi;
      const ji =
        h.positive.side === 'KY'
          ? baseJi.map((x, i) =>
              i === h.positive.index ? { ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' as const } : x,
            )
          : baseJi;
      const cert: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: 857,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        cacMenhDeNen: yi,
        cacMenhDeKy: ji,
        soMenhDeKyGoc: 19,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      };
      const markup = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
      expect(markup).toContain(h.yi);
      expect(markup).toContain(h.ji);
      expect(markup).toContain('WYG_011-' + h.page);
      expect(markup).toContain('tr. 857');
      expect(markup).not.toContain('Nên chọn ngày');

      const raw = {
        maRule: 'COMMERCE_' + h.positive.side + '_' + h.positive.code,
        loaiDieuKien: 'YEU_TO',
        maYeuTo: h.positive.code,
        tacDong: h.positive.side,
        chuHanCuaDieuKien: {
          maMucNguon: h.id,
          tacDong: h.positive.side,
          chuNguonHan: h.positive.han,
          viTriTrongDoan: 3,
          hinhThuc: 'CHU_NGUON_NGAY',
          phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN',
        },
        nguonQ11: [
          { loaiNguon: 'BAN_VIET', quyen: 11, trang: 857, daXacMinh: true },
          { loaiNguon: 'HAN_BAN', quyen: 11, ghiChu: 'WYG_011-' + h.page, daXacMinh: true },
        ],
        nguonYeuTo: [],
        nguonLich: [],
      };
      const rawYi = h.positive.side === 'NEN' ? [raw] : [];
      const rawJi = h.positive.side === 'KY' ? [raw] : [];
      const root = {
        maMucNguon: h.id,
        tenHan: h.name,
        daKhoaTronNguonQ11: true,
        duocKetLuanNgay: false,
      };
      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [root],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: h.id,
          tenHan: h.name,
          soDieuKienNenNguon: rawYi.length,
          soDieuKienKyNguon: rawJi.length,
          nenNguonTungRule: rawYi,
          kyNguonTungRule: rawJi,
          duocKetLuanNgay: false,
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: cert,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const accepted = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(accepted.duocKetLuanNgay).toBe(false);
      expect(accepted.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
        true,
      );
      for (const attack of [
        { cert: { ...cert, chuHanNen: '宜天願' } },
        { cert: { ...cert, chuHanKy: '忌月破' } },
        { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(0, -1) } },
        { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(1) } },
        { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
        { cert: { ...cert, duocKetLuanNgay: true } },
        { root: [] },
        { detail: { nenNguonTungRule: h.fixed ? [] : [{ maRule: 'FAKE_YI' }] } },
        { detail: { kyNguonTungRule: h.fixed ? [{ maRule: 'FAKE_JI' }] : [] } },
        { detail: { lyDoChuaDuKetLuan: [] } },
        { detail: { soDieuKienNenNguon: rawYi.length + 1 } },
        { detail: { soDieuKienKyNguon: rawJi.length + 1 } },
        {
          detail: {
            [h.fixed ? 'nenNguonTungRule' : 'kyNguonTungRule']: [
              {
                ...raw,
                nguonQ11: [raw.nguonQ11[0], { ...raw.nguonQ11[1], ghiChu: 'WYG_011-OTHER' }],
              },
            ],
          },
        },
      ]) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              ...('detail' in attack ? attack.detail : {}),
              chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', h.id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
      const boundary: ChungNhanTronMenhDeNguonQ11Api = {
        ...cert,
        cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
          h.fixed && i === 6 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        cacMenhDeKy: cert.cacMenhDeKy.map((x, i) =>
          h.fixed && i === 18 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      };
      const atBoundary = {
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          nenNguonTungRule: h.fixed ? rawYi : [],
          kyNguonTungRule: [],
          soDieuKienNenNguon: h.fixed ? rawYi.length : 0,
          soDieuKienKyNguon: 0,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      };
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => atBoundary });
      const jie = await layChungCuNguonQ11TheoNgay('2026-11-29', h.id);
      expect(jie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
        false,
      );
      expect(jie.duocKetLuanNgay).toBe(false);
      if (h.fixed) {
        expect(
          jie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen[6]?.ketQuaDieuKien,
        ).toBe('KHOP_DIEU_KIEN');
        expect(
          jie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[18]?.ketQuaDieuKien,
        ).toBe('KHONG_KHOP_DIEU_KIEN');
      } else {
        expect(
          jie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
            (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
      }
    }
  });

  it('§31 安牀: original 危日 Yi and 14 Ji including a real CHI_NGAY 申日 legacy witness; no verdict', async () => {
    const ji = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['大時', 'YEU_TO', 'DAI_THOI'],
      ['天吏', 'YEU_TO', 'THIEN_LAI'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['五墓', 'YEU_TO', 'NGU_MO'],
      ['申日', 'CHI_NGAY', 'THAN'],
    ] as const;
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_31',
      tenHan: '安牀',
      trangHanMoDau: '15a',
      trangViet: 852,
      chuHanNen: '宜危日',
      chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日',
      cacMenhDeNen: [
        {
          chuHan: '危日',
          loai: 'TRUC',
          truc: 'NGUY',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        },
      ],
      cacMenhDeKy: ji.map(([han, loai, code]) =>
        loai === 'TRUC'
          ? {
              chuHan: han,
              loai: 'TRUC' as const,
              truc: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            }
          : loai === 'CHI_NGAY'
            ? {
                chuHan: han,
                loai: 'CHI_NGAY' as const,
                chi: code,
                ketQuaDieuKien: 'KHOP_DIEU_KIEN' as const,
              }
            : {
                chuHan: han,
                loai: 'YEU_TO' as const,
                maYeuTo: code,
                ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
              },
      ),
      soMenhDeKyGoc: 14,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    const markup = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(markup).toContain('宜危日');
    expect(markup).toContain('忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日');
    expect(markup).toContain('tr. 852');
    expect(markup).toContain('WYG_011-15a');
    expect(markup).toContain('Chi ngày THAN');
    expect(markup).not.toContain('Nên chọn ngày');

    const rawMonkey = {
      maRule: 'AN_GIUONG_KY_NGAY_THAN',
      loaiDieuKien: 'CHI_NGAY',
      maChiNgay: 'THAN',
      tacDong: 'KY',
      chuHanCuaDieuKien: {
        maMucNguon: 'Q11:SECTION_31',
        tacDong: 'KY',
        chuNguonHan: '申日',
        viTriTrongDoan: 31,
        hinhThuc: 'CU_PHAP_NGAY_TRUC',
        phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN',
      },
      nguonQ11: [
        { loaiNguon: 'BAN_VIET', quyen: 11, trang: 852, daXacMinh: true },
        { loaiNguon: 'HAN_BAN', quyen: 11, ghiChu: 'WYG_011-15a: 申日', daXacMinh: true },
      ],
      nguonYeuTo: [],
      nguonLich: ['LICH:CAN_CHI_NGAY_DAN_SU'],
    };
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_31',
          tenHan: '安牀',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_31',
        tenHan: '安牀',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 1,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [rawMonkey],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const response = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_31');
    expect(response.chiTietMucDaChon?.kyNguonTungRule).toContainEqual(
      expect.objectContaining({ maChiNgay: 'THAN', loaiDieuKien: 'CHI_NGAY' }),
    );
    expect(response.duocKetLuanNgay).toBe(false);
    for (const attack of [
      { cert: { ...cert, chuHanNen: '宜開日' } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 13) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [...cert.cacMenhDeKy.slice(0, 13), { ...cert.cacMenhDeKy[13]!, chi: 'MAO' }],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 2),
            { ...cert.cacMenhDeKy[2]!, ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
            { ...cert.cacMenhDeKy[3]!, ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
            ...cert.cacMenhDeKy.slice(4),
          ],
        },
      },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { kyNguonTungRule: [{ ...rawMonkey, maChiNgay: 'MAO' }] } },
      { detail: { nenNguonTungRule: [{ maRule: 'FORGED_YI' }] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in attack ? attack.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_31')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      cacMenhDeKy: cert.cacMenhDeKy.map((x, i) =>
        i === 13 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
      ),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_31');
    expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[13]?.ketQuaDieuKien).toBe(
      'KHOP_DIEU_KIEN',
    );
    expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
      false,
    );
  });

  it('§7 覃恩肆赦: nine verified Q11 source Yi, 忌無, no Q10 day-selection verdict', async () => {
    const clauses = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天恩', 'YEU_TO', 'THIEN_AN'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['王日', 'YEU_TO', 'VUONG_NHAT'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_07',
      tenHan: '覃恩肆赦',
      trangHanMoDau: '7b',
      trangViet: 845,
      chuHanNen: '宜天徳月徳天徳合月徳合天恩天赦天願王日開日',
      chuHanKy: '忌無',
      cacMenhDeNen: clauses.map(([han, type, code], i) => {
        const ketQuaDieuKien =
          i === 4
            ? ('KHOP_DIEU_KIEN' as const)
            : i === 8
              ? ('KHONG_KHOP_DIEU_KIEN' as const)
              : ('CHUA_DU_CHUNG_CU' as const);
        return type === 'TRUC'
          ? { chuHan: han, loai: 'TRUC' as const, truc: code, ketQuaDieuKien }
          : { chuHan: han, loai: 'YEU_TO' as const, maYeuTo: code, ketQuaDieuKien };
      }),
      cacMenhDeKy: [],
      soMenhDeKyGoc: 0,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    // Certified normal-day source: all nine Q11 Yi predicates have Q5/Q4
    // calendar oracles in the eight non-trigram months.
    Object.assign(cert, {
      cacMenhDeNen: cert.cacMenhDeNen.map((x, i) => ({
        ...x,
        ketQuaDieuKien: i === 4 ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      })),
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      daKhoaToanBoMucQ11TrongNgay: true,
    });
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain('宜天徳月徳天徳合月徳合天恩天赦天願王日開日');
    expect(html).toContain('忌無');
    expect(html).toContain('không chứng nhận bất kỳ ngày nào là Nên');
    expect(html).toContain('WYG_011-7b');
    expect(html).toContain('tr. 845');
    expect(html).toContain('Yếu tố THIEN_AN');
    expect(html).not.toContain('Q11:SOURCE:陽徳');
    expect(html).not.toContain('Nên chọn ngày');

    const base = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_07',
          tenHan: '覃恩肆赦',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_07',
        tenHan: '覃恩肆赦',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    Object.assign(base, {
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_07',
          tenHan: '覃恩肆赦',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
    });
    base.chiTietMucDaChon.lyDoChuaDuKetLuan = [
      'Q11_CHUA_CO_CROSSWALK',
      'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
    ];
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => base });
    vi.stubGlobal('fetch', fetcher);
    const accepted = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_07');
    expect(accepted.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen).toHaveLength(9);
    expect(accepted.duocKetLuanNgay).toBe(false);
    for (const forged of [
      { cert: { ...cert, chuHanNen: '宜天徳月徳天德合月徳合天恩天赦天願王日開日' } },
      { cert: { ...cert, chuHanKy: '忌閉日' } },
      { cert: { ...cert, cacMenhDeNen: cert.cacMenhDeNen.slice(0, 8) } },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            { ...cert.cacMenhDeNen[0]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
            ...cert.cacMenhDeNen.slice(1),
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            ...cert.cacMenhDeNen.slice(0, 5),
            { ...cert.cacMenhDeNen[5]!, maYeuTo: 'NGUYET_YEM' },
            ...cert.cacMenhDeNen.slice(6),
          ],
        },
      },
      {
        cert: {
          ...cert,
          daKhoaToanBoMucQ11TrongNgay: false,
          trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
        },
      },
      { cert: { ...cert, duocKetLuanNgay: true } },
      {
        root: [],
      },
      { detail: { nenNguonTungRule: [{ maRule: 'FAKE_YI' }] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...base,
          mucDaKhoaTronNguonQ11: 'root' in forged ? forged.root : base.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...base.chiTietMucDaChon,
            ...('detail' in forged ? forged.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in forged ? forged.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_07')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
        i === 4 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
      ),
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    };
    Object.assign(boundary, {
      cacMenhDeNen: cert.cacMenhDeNen.map((x, i) =>
        i === 4 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
      ),
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    });
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...base,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...base.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const change = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_07');
    expect(change.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
  });

  it('§11/§14: 11 Yi Q5/Q6 proven on stable non-trigram days, 忌無 never issues day selection', async () => {
    const terms = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天恩', 'YEU_TO', 'THIEN_AN'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['陽徳', 'YEU_TO', 'DUONG_DUC'],
      ['隂徳', 'YEU_TO', 'AM_DUC'],
      ['王日', 'YEU_TO', 'VUONG_NHAT'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const cases = [
      ['Q11:SECTION_11', '施恩惠恤孤惸', '9a'],
      ['Q11:SECTION_14', '行惠愛雪寃枉緩刑獄', '9b'],
    ] as const;
    for (const [id, han, page] of cases) {
      const original: ChungNhanTronMenhDeNguonQ11Api = {
        maMucNguon: id,
        tenHan: han,
        trangHanMoDau: page,
        trangViet: 847,
        chuHanNen: '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
        chuHanKy: '忌無',
        cacMenhDeNen: terms.map(([chuHan, type, code]) => {
          const ketQuaDieuKien =
            chuHan === '天恩'
              ? ('KHOP_DIEU_KIEN' as const)
              : chuHan === '陽徳'
                ? ('KHOP_DIEU_KIEN' as const)
                : chuHan === '隂徳'
                  ? ('KHONG_KHOP_DIEU_KIEN' as const)
                  : chuHan === '開日'
                    ? ('KHONG_KHOP_DIEU_KIEN' as const)
                    : ('CHUA_DU_CHUNG_CU' as const);
          return type === 'TRUC'
            ? { chuHan, loai: 'TRUC' as const, truc: code, ketQuaDieuKien }
            : { chuHan, loai: 'YEU_TO' as const, maYeuTo: code, ketQuaDieuKien };
        }),
        cacMenhDeKy: [],
        soMenhDeKyGoc: 0,
        daKhoaVanBanHaiChungBan: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        daKhoaToanBoMucQ11TrongNgay: true,
        duocKetLuanNgay: false,
      };
      Object.assign(original, {
        cacMenhDeNen: original.cacMenhDeNen.map((x, i) => ({
          ...x,
          ketQuaDieuKien: i === 4 || i === 7 ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        })),
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        daKhoaToanBoMucQ11TrongNgay: true,
      });
      const rendered = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={original} />);
      expect(rendered).toContain('忌無');
      expect(rendered).toContain('Không có dòng Kị riêng');
      expect(rendered).toContain('không chứng nhận bất kỳ ngày nào là Nên');
      expect(rendered).toContain('宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日');
      expect(rendered).toContain('天恩');
      expect(rendered).toContain('陽徳');
      expect(rendered).toContain('隂徳');
      expect(rendered).toContain('Yếu tố DUONG_DUC');
      expect(rendered).toContain('Yếu tố AM_DUC');
      expect(rendered).toContain('tr. 847');
      expect(rendered).toContain('WYG_011-' + page);
      expect(rendered).not.toContain('Nên chọn ngày');

      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoCauPhamVi: [],
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [
          {
            maMucNguon: id,
            tenHan: han,
            daKhoaTronNguonQ11: true,
            duocKetLuanNgay: false,
          },
        ],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: id,
          tenHan: han,
          soDieuKienNenNguon: 0,
          soDieuKienKyNguon: 0,
          duocKetLuanNgay: false,
          nenNguonTungRule: [],
          kyNguonTungRule: [],
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [],
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          chungNhanTronMenhDeNguon: original,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        },
      };
      Object.assign(payload, {
        mucDaKhoaTronNguonQ11: [
          {
            maMucNguon: id,
            tenHan: han,
            daKhoaTronNguonQ11: true,
            duocKetLuanNgay: false,
          },
        ],
      });
      payload.chiTietMucDaChon.lyDoChuaDuKetLuan = [
        'Q11_CHUA_CO_CROSSWALK',
        'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
      ];
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const accepted = await layChungCuNguonQ11TheoNgay('2026-11-29', id);
      expect(accepted.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan).toBe(
        true,
      );
      expect(accepted.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
        true,
      );
      expect(accepted.duocKetLuanNgay).toBe(false);

      for (const attack of [
        { cert: { ...original, chuHanKy: '忌閉日' } },
        { cert: { ...original, chuHanNen: '宜天徳月徳天徳合天恩天赦天願王日開日' } },
        { cert: { ...original, cacMenhDeNen: original.cacMenhDeNen.slice(0, 10) } },
        {
          cert: {
            ...original,
            cacMenhDeNen: [
              ...original.cacMenhDeNen.slice(0, 7),
              { ...original.cacMenhDeNen[7]!, maYeuTo: 'THIEN_DUC' },
              ...original.cacMenhDeNen.slice(8),
            ],
          },
        },
        {
          cert: {
            ...original,
            cacMenhDeNen: [
              ...original.cacMenhDeNen.slice(0, 8),
              { ...original.cacMenhDeNen[8]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
              ...original.cacMenhDeNen.slice(9),
            ],
          },
        },
        {
          cert: {
            ...original,
            cacMenhDeKy: [
              {
                chuHan: '閉日',
                loai: 'TRUC',
                truc: 'BE',
                ketQuaDieuKien: 'KHOP_DIEU_KIEN',
              },
            ],
          },
        },
        {
          cert: {
            ...original,
            daKhoaToanBoMucQ11TrongNgay: false,
            trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
          },
        },
        { cert: { ...original, duocKetLuanNgay: true } },
        {
          root: [],
        },
        { detail: { nenNguonTungRule: [{ maRule: 'FORGED_YI' }] } },
        { detail: { lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'] } },
      ]) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              ...('detail' in attack ? attack.detail : {}),
              chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : original,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
      const boundary: ChungNhanTronMenhDeNguonQ11Api = {
        ...original,
        daKhoaToanBoMucQ11TrongNgay: false,
        cacMenhDeNen: original.cacMenhDeNen.map((x, i) =>
          i === 4 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      };
      Object.assign(boundary, {
        cacMenhDeNen: original.cacMenhDeNen.map((x, i) =>
          i === 4 ? x : { ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        ),
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      });
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: [],
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: boundary,
            lyDoChuaDuKetLuan: [
              'Q11_CHUA_CO_CROSSWALK',
              'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
              'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
              'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
            ],
          },
        }),
      });
      const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', id);
      expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
        'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      );
    }
  });

  it('§13 布政事: original Q5 Tianen Yi and 10 monthly Ji without a vertical or a day verdict', async () => {
    const clauseJi = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
    ] as const;
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_13',
      tenHan: '布政事',
      trangHanMoDau: '9b',
      trangViet: 847,
      chuHanNen: '宜天恩',
      chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢',
      cacMenhDeNen: [
        {
          chuHan: '天恩',
          loai: 'YEU_TO',
          maYeuTo: 'THIEN_AN',
          ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        },
      ],
      cacMenhDeKy: clauseJi.map(([han, type, code]) =>
        type === 'TRUC'
          ? {
              chuHan: han,
              loai: 'TRUC' as const,
              truc: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            }
          : {
              chuHan: han,
              loai: 'YEU_TO' as const,
              maYeuTo: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            },
      ),
      soMenhDeKyGoc: 10,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    const markup = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(markup).toContain('宜天恩');
    expect(markup).toContain('忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢');
    expect(markup).toContain('Điều kiện Nên gốc Quyển 11');
    expect(markup).toContain('Yếu tố THIEN_AN');
    expect(markup).toContain('Việt Tập I tr. 847');
    expect(markup).toContain('WYG_011-9b');
    for (const [han] of clauseJi) expect(markup).toContain(han);
    expect(markup).not.toContain('Không có dòng Nên riêng trong Quyển 11');
    expect(markup).not.toContain('Nên chọn ngày');

    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_13',
          tenHan: '布政事',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_13',
        tenHan: '布政事',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const result = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_13');
    expect(result.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen).toHaveLength(1);
    expect(result.chiTietMucDaChon?.nenNguonTungRule).toEqual([]);
    expect(result.duocKetLuanNgay).toBe(false);

    const attacks = [
      { cert: { ...cert, chuHanNen: '宜天徳' } },
      { cert: { ...cert, chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月厭' } },
      { cert: { ...cert, cacMenhDeNen: [] } },
      { cert: { ...cert, soMenhDeKyGoc: 9 } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 9) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 2),
            { ...cert.cacMenhDeKy[2]!, ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
            { ...cert.cacMenhDeKy[3]!, ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
            ...cert.cacMenhDeKy.slice(4),
          ],
        },
      },
      { cert: { ...cert, cacMenhDeNen: [{ ...cert.cacMenhDeNen[0]!, maYeuTo: 'TIEN_NGUYEN' }] } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FORGED_YI' }] } },
      { detail: { kyNguonTungRule: [{ maRule: 'FORGED_JI' }] } },
    ];
    for (const modified of attacks) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in modified ? modified.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in modified ? modified.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in modified ? modified.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_13')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const atJie: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      daKhoaToanBoMucQ11TrongNgay: false,
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({
        ...x,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      })),
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: atJie,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_CO_CROSSWALK',
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const unresolved = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_13');
    expect(
      unresolved.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen[0]?.ketQuaDieuKien,
    ).toBe('KHOP_DIEU_KIEN');
    expect(
      unresolved.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(unresolved.duocKetLuanNgay).toBe(false);
  });

  it('§47 鼓鑄: all ten original Ji source predicates including 九焦 alias, no Yi, no selected day', async () => {
    const originalJi = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['九焦', 'YEU_TO', 'CUU_KHAM'],
    ] as const;
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_47',
      tenHan: '鼓鑄',
      trangHanMoDau: '19b',
      trangViet: 856,
      chuHanNen: null,
      chuHanKy: '忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦',
      cacMenhDeNen: [],
      cacMenhDeKy: originalJi.map(([han, loai, code]) =>
        loai === 'TRUC'
          ? {
              chuHan: han,
              loai: 'TRUC' as const,
              truc: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            }
          : {
              chuHan: han,
              loai: 'YEU_TO' as const,
              maYeuTo: code,
              ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
            },
      ),
      soMenhDeKyGoc: 10,
      daKhoaVanBanHaiChungBan: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    };
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain('Không có dòng Nên riêng trong Quyển 11');
    expect(html).toContain('鼓鑄苫蓋無宜日與修造同也');
    expect(html).toContain('Đúc đồ');
    expect(html).toContain('WYG_011-19b');
    expect(html).toContain('tr. 856');
    for (const [han] of originalJi) expect(html).toContain(han);
    expect(html).not.toContain('Nên chọn ngày');

    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_47',
          tenHan: '鼓鑄',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_47',
        tenHan: '鼓鑄',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_CO_CROSSWALK',
          'Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const actual = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_47');
    expect(actual.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy).toHaveLength(10);
    expect(actual.duocKetLuanNgay).toBe(false);

    for (const forged of [
      { cert: { ...cert, chuHanNen: '宜平日' } },
      { cert: { ...cert, chuHanKy: '忌月破平日收日劫煞災煞月煞月刑月厭四廢九坎' } },
      { cert: { ...cert, soMenhDeKyGoc: 9 } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 9) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 9),
            { ...cert.cacMenhDeKy[9]!, chuHan: '九坎' },
          ],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 9),
            { ...cert.cacMenhDeKy[9]!, maYeuTo: 'NGUYET_YEM' },
          ],
        },
      },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { nenNguonTungRule: [{ maRule: 'FORGED_YI' }] } },
      { detail: { kyNguonTungRule: [{ maRule: 'FORGED_JI' }] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in forged ? forged.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in forged ? forged.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in forged ? forged.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_47')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
  });

  it('§48 roof-covering source-only Hán 天火 (Q6 Tai Sát) + 午日 and original no-Yi note, NEVER Q10 verdict', async () => {
    const cert: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_48',
      tenHan: '苫蓋',
      trangHanMoDau: '19b',
      trangViet: 856,
      chuHanNen: null,
      chuHanKy: '忌天火午日',
      cacMenhDeNen: [],
      cacMenhDeKy: [
        {
          chuHan: '天火',
          loai: 'YEU_TO',
          maYeuTo: 'TAI_SAT',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        },
        { chuHan: '午日', loai: 'CHI_NGAY', chi: 'NGO', ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' },
      ],
      soMenhDeKyGoc: 2,
      daKhoaVanBanHaiChungBan: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    };
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain('Không có dòng Nên riêng trong Quyển 11');
    expect(html).toContain('鼓鑄苫蓋無宜日與修造同也');
    expect(html).toContain('tr. 856');
    expect(html).toContain('WYG_011-19b');
    expect(html).toContain('天火');
    expect(html).toContain('午日');
    expect(html).toContain('Chi ngày NGO');
    expect(html).toContain('chưa khóa đủ Quyển 10');
    expect(html).not.toContain('Nên chọn ngày');
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_48',
          tenHan: '苫蓋',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_48',
        tenHan: '苫蓋',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_CO_CROSSWALK',
          'Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const ok = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_48');
    expect(ok.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
    expect(ok.chiTietMucDaChon?.nenNguonTungRule).toEqual([]);
    expect(ok.duocKetLuanNgay).toBe(false);
    for (const attack of [
      { cert: { ...cert, chuHanNen: '宜午日' } },
      { cert: { ...cert, chuHanKy: '忌災煞午日' } },
      { cert: { ...cert, soMenhDeKyGoc: 1 } },
      { cert: { ...cert, cacMenhDeKy: [cert.cacMenhDeKy[0]] } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [{ ...cert.cacMenhDeKy[0]!, maYeuTo: 'NGUYET_YEM' }, cert.cacMenhDeKy[1]],
        },
      },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [cert.cacMenhDeKy[0], { ...cert.cacMenhDeKy[1]!, chi: 'TI' }],
        },
      },
      { cert: { ...cert, trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO' } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { root: [] },
      { detail: { kyNguonTungRule: [{ maRule: 'FAKE_KY' }] } },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            ...('detail' in attack ? attack.detail : {}),
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_48')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const boundary: ChungNhanTronMenhDeNguonQ11Api = {
      ...cert,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      daKhoaToanBoMucQ11TrongNgay: false,
      cacMenhDeKy: [
        { ...cert.cacMenhDeKy[0]!, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
        cert.cacMenhDeKy[1]!,
      ],
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          chungNhanTronMenhDeNguon: boundary,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q11_CHUA_CO_CROSSWALK',
            'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      }),
    });
    const atJie = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_48');
    expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
  });

  it('§37 negative-only source shows NO original Yi even on a day without Bế: never reverse Ji into Yi', async () => {
    const cert = {
      maMucNguon: 'Q11:SECTION_37',
      tenHan: '療目',
      trangHanMoDau: '16b',
      trangViet: 854,
      chuHanNen: null,
      chuHanKy: '忌閉日',
      cacMenhDeNen: [],
      cacMenhDeKy: [
        {
          chuHan: '閉日',
          loai: 'TRUC' as const,
          truc: 'BE',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
        },
      ],
      soMenhDeKyGoc: 1,
      daKhoaVanBanHaiChungBan: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY' as const,
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    } as const;
    const html = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(html).toContain('Không có dòng Nên riêng');
    expect(html).toContain('無宜日');
    expect(html).toContain('Không có mệnh đề Nên gốc');
    expect(html).toContain('忌閉日');
    expect(html).toContain('Việt Tập I tr. 854');
    expect(html).toContain('WYG_011-16b');
    expect(html).toContain('ngày không phạm Kị cũng không tự trở thành ngày Nên');
    expect(html).toContain('Quyển 10');
    expect(html).not.toContain('Nên chọn ngày');
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_37',
          tenHan: '療目',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_37',
        tenHan: '療目',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const result = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_37');
    expect(result.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.chuHanNen).toBeNull();
    expect(result.duocKetLuanNgay).toBe(false);
    const fake = [
      { cert: { ...cert, chuHanNen: '' } },
      { cert: { ...cert, chuHanNen: '宜開日' } },
      { cert: { ...cert, chuHanKy: '忌無' } },
      { cert: { ...cert, soMenhDeKyGoc: 0 } },
      {
        cert: {
          ...cert,
          cacMenhDeNen: [
            { chuHan: '開日', loai: 'TRUC', truc: 'KHAI', ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
          ],
        },
      },
      { cert: { ...cert, cacMenhDeKy: [] } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
      { root: [] },
    ];
    for (const attack of fake) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_37')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const uncertain = {
      ...cert,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      daKhoaToanBoMucQ11TrongNgay: false,
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: { ...payload.chiTietMucDaChon, chungNhanTronMenhDeNguon: uncertain },
      }),
    });
    const jie = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_37');
    expect(jie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
  });

  it('§38 source-complete on stable days through Q6/Q9 Huyết Kị, never Q10-selected', async () => {
    const cert = {
      maMucNguon: 'Q11:SECTION_38',
      tenHan: '針刺',
      trangHanMoDau: '16b',
      trangViet: 854,
      chuHanNen: null,
      chuHanKy: '忌血支血忌',
      cacMenhDeNen: [],
      cacMenhDeKy: [
        {
          chuHan: '血支',
          loai: 'YEU_TO' as const,
          maYeuTo: 'HUYET_CHI',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
        },
        {
          chuHan: '血忌',
          loai: 'CHUA_KHOA' as const,
          maDieuKienNguon: 'Q11:SECTION_38:血忌',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
        },
      ],
      soMenhDeKyGoc: 2,
      daKhoaVanBanHaiChungBan: true as const,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY' as const,
      daKhoaToanBoMucQ11TrongNgay: true as const,
      duocKetLuanNgay: false as const,
    };
    const markup = renderToStaticMarkup(<ChungNhanNguonTronMucQ11 chungNhan={cert} />);
    expect(markup).toContain('Không có dòng Nên riêng');
    expect(markup).toContain('忌血支血忌');
    expect(markup).toContain('血支');
    expect(markup).toContain('血忌');
    expect(markup).not.toContain('Chưa có oracle ngày');
    expect(markup).toContain('Việt Tập I tr. 854');
    expect(markup).toContain('Hán WYG_011-16b');
    expect(markup).toContain('không được kết luận ngày tốt');
    expect(markup).not.toContain('Nên chọn ngày');
    expect(giaiThichLyDoChanNguonQ11('Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY')).toContain(
      'chưa',
    );
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_38',
          tenHan: '針刺',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_38',
        tenHan: '針刺',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        menhDeCoPhamVi: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        chungNhanTronMenhDeNguon: cert,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const valid = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_38');
    expect(valid.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.chuHanKy).toBe('忌血支血忌');
    expect(valid.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
      true,
    );
    expect(valid.chiTietMucDaChon?.lyDoChuaDuKetLuan).not.toContain(
      'Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY',
    );
    expect(valid.duocKetLuanNgay).toBe(false);
    const fakes = [
      { cert: null },
      { cert: { ...cert, chuHanNen: '宜針刺' } },
      { cert: { ...cert, chuHanKy: '忌血支' } },
      { cert: { ...cert, soMenhDeKyGoc: 1 } },
      { cert: { ...cert, cacMenhDeKy: cert.cacMenhDeKy.slice(0, 1) } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({
            ...x,
            ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
          })),
        },
      },
      { cert: { ...cert, daKhoaToanBoMucQ11TrongNgay: false } },
      { cert: { ...cert, trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO' } },
      { cert: { ...cert, duocKetLuanNgay: true } },
      {
        cert: {
          ...cert,
          cacMenhDeKy: [
            ...cert.cacMenhDeKy.slice(0, 1),
            {
              chuHan: '血忌',
              loai: 'YEU_TO',
              maYeuTo: 'TUC_THE',
              ketQuaDieuKien: 'KHOP_DIEU_KIEN',
            },
          ],
        },
      },
      { root: [] },
    ];
    for (const attack of fakes) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
          mucDaKhoaTronNguonQ11: 'root' in attack ? attack.root : payload.mucDaKhoaTronNguonQ11,
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            chungNhanTronMenhDeNguon: 'cert' in attack ? attack.cert : cert,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_38')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const jie = {
      ...cert,
      daKhoaToanBoMucQ11TrongNgay: false as const,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({
        ...x,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      })),
    };
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        mucDaKhoaTronNguonQ11: [],
        chiTietMucDaChon: {
          ...payload.chiTietMucDaChon,
          lyDoChuaDuKetLuan: [
            ...payload.chiTietMucDaChon.lyDoChuaDuKetLuan,
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY',
          ],
          chungNhanTronMenhDeNguon: jie,
        },
      }),
    });
    const pending = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_38');
    expect(pending.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
  });

  it('Q10 PC10 酉日: Ji banquet §16 never authorizes suppressing Yi celebration §15', async () => {
    const proof = [pc10Base];
    const html = renderToStaticMarkup(<ChungCuQuanHePC09PC11Q10Q11 lienHe={proof} />);
    expect(html).toContain('Liên hệ Phô chú Quyển 10 khoản 09/10/11');
    expect(html).toContain('酉日忌宴㑹亦不註宜慶賜賞賀');
    expect(html).toContain('酉日');
    expect(html).toContain('宴㑹');
    expect(html).toContain('慶賜賞賀');
    expect(html).toContain('không được xóa chú Nên hoặc kết luận chọn ngày');
    expect(html).not.toContain('Nên chọn ngày');
    // Now §15 has a whole original Q11 certificate on stable dates;
    // the former null source-only mock would be correctly rejected.
    // PC10 still does NOT execute its no-Yi edge.
    const yi15 = [
      ['天徳', 'YEU_TO', 'THIEN_DUC'],
      ['月徳', 'YEU_TO', 'NGUYET_DUC'],
      ['天徳合', 'YEU_TO', 'THIEN_DUC_HOP'],
      ['月徳合', 'YEU_TO', 'NGUYET_DUC_HOP'],
      ['天恩', 'YEU_TO', 'THIEN_AN'],
      ['天赦', 'YEU_TO', 'THIEN_XA'],
      ['天願', 'YEU_TO', 'THIEN_NGUYEN'],
      ['月恩', 'YEU_TO', 'NGUYET_AN'],
      ['四相', 'YEU_TO', 'TU_TUONG'],
      ['時徳', 'YEU_TO', 'THOI_DUC'],
      ['王日', 'YEU_TO', 'VUONG_NHAT'],
      ['三合', 'YEU_TO', 'TAM_HOP'],
      ['福徳', 'YEU_TO', 'PHUC_DUC'],
      ['天喜', 'YEU_TO', 'THIEN_HY'],
      ['開日', 'TRUC', 'KHAI'],
    ] as const;
    const ji15 = [
      ['月破', 'YEU_TO', 'NGUYET_PHA'],
      ['平日', 'TRUC', 'BINH'],
      ['收日', 'TRUC', 'THU'],
      ['閉日', 'TRUC', 'BE'],
      ['劫煞', 'YEU_TO', 'KIEP_SAT'],
      ['災煞', 'YEU_TO', 'TAI_SAT'],
      ['月煞', 'YEU_TO', 'NGUYET_SAT'],
      ['月刑', 'YEU_TO', 'NGUYET_HINH'],
      ['月害', 'YEU_TO', 'NGUYET_HAI'],
      ['月厭', 'YEU_TO', 'NGUYET_YEM'],
      ['四廢', 'YEU_TO', 'TU_PHE'],
      ['五離', 'YEU_TO', 'NGU_LY'],
    ] as const;
    const clause = ([han, kind, code]: readonly [string, string, string]) =>
      kind === 'TRUC'
        ? {
            chuHan: han,
            loai: 'TRUC' as const,
            truc: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          }
        : {
            chuHan: han,
            loai: 'YEU_TO' as const,
            maYeuTo: code,
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const,
          };
    const cert15: ChungNhanTronMenhDeNguonQ11Api = {
      maMucNguon: 'Q11:SECTION_15',
      tenHan: '慶賜賞賀',
      trangHanMoDau: '10a',
      trangViet: 848,
      chuHanNen: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日三合福徳天喜開日',
      chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離',
      cacMenhDeNen: yi15.map(clause),
      cacMenhDeKy: ji15.map(clause),
      soMenhDeKyGoc: 12,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    };
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [
        {
          maMucNguon: 'Q11:SECTION_15',
          tenHan: '慶賜賞賀',
          daKhoaTronNguonQ11: true,
          duocKetLuanNgay: false,
        },
      ],
      soMucChuaCoCrosswalk: 35,
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_15',
        tenHan: '慶賜賞賀',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeCoPhamVi: [],
        menhDeToHop: [],
        lienHeNguonQ10TheoViecCon: [],
        lienHeKhongChuNenPC09PC11: proof,
        chungNhanTronMenhDeNguon: cert15,
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const result = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_15');
    expect(result.chiTietMucDaChon?.lienHeKhongChuNenPC09PC11).toEqual(proof);
    expect(result.duocKetLuanNgay).toBe(false);
    for (const altered of [
      { ...pc10Base, chuThaoTacQ10Han: '酉日宜慶賜賞賀' },
      { ...pc10Base, chuDieuKienKyQ11Han: '午日' },
      { ...pc10Base, viTriThaoTacTrongKhoanQ10: 0 },
      { ...pc10Base, viTriTrongDoanKyQ11: 0 },
      { ...pc10Base, dieuKien: { loai: 'CHI_NGAY', chi: 'TI' } },
      { ...pc10Base, duocPhepBoChuNen: true },
      { ...pc10Base, duocKetLuanNgay: true },
      { ...pc10Base, maMucKyNguonQ11: 'Q11:SECTION_15' },
    ]) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...payload,
          lienHeNgayCanChiQ10Q11: [
            pc09Pc11RootLinks[0],
            pc09Pc11RootLinks[1],
            altered,
            pc09Pc11RootLinks[3],
          ],
          chiTietMucDaChon: {
            ...payload.chiTietMucDaChon,
            lienHeKhongChuNenPC09PC11: [altered],
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_15')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    fetcher.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ...payload,
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks.slice(0, 3),
        chiTietMucDaChon: { ...payload.chiTietMucDaChon, lienHeKhongChuNenPC09PC11: [] },
      }),
    });
    await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_15')).rejects.toThrow(
      'chưa đủ kết luận',
    );
  });

  it('Q10 PC09 and PC11 render source-locked subactivity scopes without ever suppressing Yi or selecting a day', async () => {
    const originalIds = [
      ['Q11:SECTION_19', '遣使', '巳日'],
      ['Q11:SECTION_22', '出師', '巳日'],
      ['Q11:SECTION_34', '整容', '丁日'],
    ] as const;
    for (const [id, subactivity, branchStem] of originalIds) {
      const one = pc09Pc11RootLinks.filter((x) => x.maMucDichQ11 === id);
      expect(one).toHaveLength(1);
      const html = renderToStaticMarkup(<ChungCuQuanHePC09PC11Q10Q11 lienHe={one} />);
      expect(html).toContain('Liên hệ Phô chú Quyển 10 khoản 09/10/11');
      expect(html).toContain('Không được phép phô chú');
      expect(html).toContain('không được xóa chú Nên');
      expect(html).toContain('không được xóa chú Nên hoặc kết luận chọn ngày');
      expect(html).toContain(subactivity);
      expect(html).toContain(branchStem);
      expect(html).toContain('Chi/Can ngày không khớp');
      const payload = {
        ngayDanSu: '2026-11-29',
        muiGio: 'Asia/Ho_Chi_Minh',
        phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
        trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
        duocKetLuanNgay: false,
        mucCoChungCuTungRule: [],
        mucCoCauPhamVi: [],
        mucCoCauGhep: TOM_TAT_CAU_GHEP,
        mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
        lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
        mucDaKhoaTronNguonQ11: [],
        soMucChuaCoCrosswalk: 35,
        maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
        chiTietMucDaChon: {
          maMucNguon: id,
          tenHan:
            id === 'Q11:SECTION_19' ? '行幸遣使' : id === 'Q11:SECTION_22' ? '出師' : '整容剃頭',
          soDieuKienNenNguon: 0,
          soDieuKienKyNguon: 0,
          duocKetLuanNgay: false,
          nenNguonTungRule: [],
          kyNguonTungRule: [],
          menhDeCoPhamVi: [],
          menhDeToHop: [],
          khoangTietNguonQ11: null,
          lienHeNguonQ10TheoViecCon: [],
          lienHeKhongChuNenPC09PC11: one,
          chungNhanTronMenhDeNguon: null,
          soRuleChuaDuNguon: 0,
          soRuleChuaDuPhuongPhap: 0,
          lyDoChuaDuKetLuan: [
            'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
            'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
          ],
        },
      };
      const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
      vi.stubGlobal('fetch', fetcher);
      const result = await layChungCuNguonQ11TheoNgay('2026-11-29', id);
      expect(result.chiTietMucDaChon?.lienHeKhongChuNenPC09PC11).toEqual(one);
      expect(result.duocKetLuanNgay).toBe(false);
      const forged = [
        { root: pc09Pc11RootLinks.slice(0, 2) },
        { root: pc09Pc11RootLinks.map((x) => ({ ...x, duocPhepBoChuNen: true })) },
        { root: pc09Pc11RootLinks.map((x) => ({ ...x, duocKetLuanNgay: true })) },
        { root: pc09Pc11RootLinks.map((x) => ({ ...x, viTriThaoTacTrongKhoanQ10: 0 })) },
        { root: pc09Pc11RootLinks.map((x) => ({ ...x, viTriTrongDoanKyQ11: 0 })) },
        { root: pc09Pc11RootLinks.map((x) => ({ ...x, chuThaoTacQ10Han: '不註宜其他' })) },
        { root: pc09Pc11RootLinks.map((x) => ({ ...x, maMucDichQ11: 'Q11:SECTION_37' })) },
        {
          root: pc09Pc11RootLinks.map((x) => ({ ...x, ketQuaDieuKienNgayNguon: 'KHOP_DIEU_KIEN' })),
        },
        { detail: [] },
        { detail: [{ ...one[0]!, duocPhepBoChuNen: true }] },
      ];
      for (const attack of forged) {
        fetcher.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            ...payload,
            lienHeNgayCanChiQ10Q11: 'root' in attack ? attack.root : pc09Pc11RootLinks,
            chiTietMucDaChon: {
              ...payload.chiTietMucDaChon,
              lienHeKhongChuNenPC09PC11: 'detail' in attack ? attack.detail : one,
            },
          }),
        });
        await expect(layChungCuNguonQ11TheoNgay('2026-11-29', id)).rejects.toThrow(
          'chưa đủ kết luận',
        );
      }
    }
    const none = renderToStaticMarkup(<ChungCuQuanHePC09PC11Q10Q11 lienHe={[]} />);
    expect(none).toBe('');
  });

  it('client refuses fake subactivity, missing source pair or a claimed Ji/day verdict', async () => {
    const source56 = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [
        {
          maMucNguon: 'Q11:SECTION_56',
          tenHan: '開渠穿井',
          soCauCoPhamVi: 2,
          trangThai: 'CO_CAU_DIEU_KIEN_CON_CHUA_KHOA_NGU_NGHIA',
          duocKetLuanNgay: false,
        },
      ],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: {
        chungNhanTronMenhDeNguon: null,
        maMucNguon: 'Q11:SECTION_56',
        tenHan: '開渠穿井',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [
          {
            maMucNguon: 'Q11:SECTION_56',
            tenViecConHan: '開渠',
            phiaVanBanHan: 'JI',
            chuHanNguon: '壬日止忌開渠',
            viTriTrongDoan: 51,
            dauHieuPhamVi: '止忌',
            dieuKien: { loai: 'CAN_NGAY', can: 'NHAM' },
            phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
            duocKetLuanNgay: false,
          },
          {
            maMucNguon: 'Q11:SECTION_56',
            tenViecConHan: '穿井',
            phiaVanBanHan: 'JI',
            chuHanNguon: '卯日止忌穿井',
            viTriTrongDoan: 59,
            dauHieuPhamVi: '止忌',
            dieuKien: { loai: 'CHI_NGAY', chi: 'MAO' },
            phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
            ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
            duocKetLuanNgay: false,
          },
        ],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [
          {
            maKhoanQ10: 'Q10:PHO_CHU_08',
            maMucNguonQ11: 'Q11:SECTION_56',
            chuHanKhoanQ10: '夘日忌穿井不註宜開渠',
            viTriTrongKhoanQ10: 1,
            chuHanMucQ11: '卯日止忌穿井',
            viTriTrongDoanKyQ11: 59,
            viecConNguonKyHan: '穿井',
            viecConDichKhongChuNenHan: '開渠',
            ketQuaDieuKienNguon: 'KHONG_KHOP_DIEU_KIEN',
            duocPhepBoChuNen: false,
            duocKetLuanNgay: false,
            phamVi: 'Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU',
          },
          {
            maKhoanQ10: 'Q10:PHO_CHU_08',
            maMucNguonQ11: 'Q11:SECTION_56',
            chuHanKhoanQ10: '壬日忌開渠不註宜穿井',
            viTriTrongKhoanQ10: '凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井'.indexOf(
              '壬日忌開渠不註宜穿井',
            ),
            chuHanMucQ11: '壬日止忌開渠',
            viTriTrongDoanKyQ11: 51,
            viecConNguonKyHan: '開渠',
            viecConDichKhongChuNenHan: '穿井',
            ketQuaDieuKienNguon: 'KHONG_KHOP_DIEU_KIEN',
            duocPhepBoChuNen: false,
            duocKetLuanNgay: false,
            phamVi: 'Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU',
          },
        ],
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_CO_CROSSWALK',
          'Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => source56 });
    vi.stubGlobal('fetch', fetcher);
    const valid = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_56');
    expect(valid.chiTietMucDaChon?.menhDeCoPhamVi).toHaveLength(2);
    expect(valid.chiTietMucDaChon?.soDieuKienKyNguon).toBe(0);
    expect(valid.duocKetLuanNgay).toBe(false);
    for (const [id, han, job, side] of [
      ['Q11:SECTION_08', '止宜襲爵受封', '襲爵受封', 'YI'],
      ['Q11:SECTION_58', '止忌補垣', '補垣', 'JI'],
    ] as const) {
      const scopeOnly = {
        ...source56,
        chiTietMucDaChon: {
          ...source56.chiTietMucDaChon,
          maMucNguon: id,
          lienHeKhongChuNenPC09PC11: [],
          lienHeNguonQ10TheoViecCon: [],
          khoangTietNguonQ11: null,
          menhDeToHop: [],
          menhDeCoPhamVi: [
            {
              maMucNguon: id,
              tenViecConHan: job,
              phiaVanBanHan: side,
              chuHanNguon: han,
              viTriTrongDoan: 21,
              dauHieuPhamVi: side === 'YI' ? '止宜' : '止忌',
              dieuKien: { loai: 'CHUA_KHOA', maDieuKienNguon: id + ':' + job },
              ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
              phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
              duocKetLuanNgay: false,
            },
          ],
        },
      };
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => scopeOnly });
      const found = await layChungCuNguonQ11TheoNgay('2026-11-29', id);
      expect(found.chiTietMucDaChon?.menhDeCoPhamVi[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(found.duocKetLuanNgay).toBe(false);
    }
    const originalLinks = source56.chiTietMucDaChon.lienHeNguonQ10TheoViecCon;
    expect(originalLinks).toHaveLength(2);
    const badLinks = [
      originalLinks.slice(0, 1),
      originalLinks.map((x) => ({ ...x, duocPhepBoChuNen: true })),
      originalLinks.map((x) => ({ ...x, duocKetLuanNgay: true })),
      originalLinks.map((x) => ({ ...x, chuHanKhoanQ10: '夘日忌穿井不註宜穿井' })),
      originalLinks.map((x) => ({ ...x, viecConDichKhongChuNenHan: '穿井' })),
      originalLinks.map((x) => ({ ...x, ketQuaDieuKienNguon: 'KHOP_DIEU_KIEN' })),
      originalLinks.map((x) => ({ ...x, viTriTrongDoanKyQ11: 0 })),
    ];
    for (const lienHeNguonQ10TheoViecCon of badLinks) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...source56,
          chiTietMucDaChon: {
            ...source56.chiTietMucDaChon,
            lienHeNguonQ10TheoViecCon,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_56')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
    const original = source56.chiTietMucDaChon.menhDeCoPhamVi;
    const badPairs = [
      original.slice(0, 1),
      original.map((x) => ({ ...x, duocKetLuanNgay: true })),
      original.map((x) => ({ ...x, chuHanNguon: '壬日止忌穿井' })),
      original.map((x) => ({ ...x, tenViecConHan: '穿井' })),
      original.map((x) => ({ ...x, ketQuaDieuKien: 'DA_XAC_NHAN_NGAY_KY' })),
      original.map((x) => ({ ...x, dieuKien: { loai: 'CAN_NGAY', can: 'GIAP' } })),
    ];
    for (const menhDe of badPairs) {
      fetcher.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...source56,
          chiTietMucDaChon: {
            ...source56.chiTietMucDaChon,
            khoangTietNguonQ11: null,
            menhDeToHop: [],
            menhDeCoPhamVi: menhDe,
          },
        }),
      });
      await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_56')).rejects.toThrow(
        'chưa đủ kết luận',
      );
    }
  });

  it('rejects a fabricated rule with no matching original Hán character span', async () => {
    const fakeTrace = {
      maRule: 'CAU_Y_NEN_THIEN_HAU',
      maYeuTo: 'DICH_MA',
      loaiDieuKien: 'YEU_TO',
      tacDong: 'NEN',
      chuHanCuaDieuKien: {
        maMucNguon: 'Q11:SECTION_12', // forged: response asks for section 36
        tacDong: 'NEN',
        chuNguonHan: '天后',
        viTriTrongDoan: 11,
        hinhThuc: 'TEN_KHAC_NGUON_GOC',
        phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN',
      },
      nguonQ11: [],
      nguonYeuTo: [],
    };
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: {
        chungNhanTronMenhDeNguon: null,
        maMucNguon: 'Q11:SECTION_36',
        tenHan: '求醫療病',
        soDieuKienNenNguon: 1,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [fakeTrace],
        kyNguonTungRule: [],
        khoangTietNguonQ11: null,
        menhDeToHop: [],
        menhDeCoPhamVi: [],
        lienHeKhongChuNenPC09PC11: [],
        lienHeNguonQ10TheoViecCon: [],
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: [
          'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        ],
      },
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
    };
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetchMock);
    await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_36')).rejects.toThrow(
      'chưa đủ kết luận',
    );
    fakeTrace.chuHanCuaDieuKien.maMucNguon = 'Q11:SECTION_36';
    const okay = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_36');
    expect(okay.chiTietMucDaChon?.nenNguonTungRule[0]?.chuHanCuaDieuKien.chuNguonHan).toBe('天后');
    expect(okay.duocKetLuanNgay).toBe(false);
  });

  it('rejects the source response when it attempts to claim a selected day or has a mismatched section', async () => {
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: true,
      mucCoChungCuTungRule: [],
      mucCoKhoangTiet: TOM_TAT_KHOANG_TIET,
      mucCoCauGhep: TOM_TAT_CAU_GHEP,
      mucCoCauPhamVi: [],
      lienHeNgayCanChiQ10Q11: pc09Pc11RootLinks,
      mucDaKhoaTronNguonQ11: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: null,
      maKhoanQ10BiChanNguon: [],
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => payload }));
    await expect(layChungCuNguonQ11TheoNgay('2026-11-29')).rejects.toThrow('chưa đủ kết luận');
    payload.duocKetLuanNgay = false;
    await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_12')).rejects.toThrow(
      'chưa đủ kết luận',
    );
    await expect(layChungCuNguonQ11TheoNgay('invalid-day')).rejects.toThrow('YYYY-MM-DD');
  });
});

describe('D4 Q11 source-only seasonal necessary evidence web anti-forgery', () => {
  it('shows only a proven nonmatch for §63, not a bad-day label or recommendation', () => {
    expect(kiemTraPhuDinhNghiMuaVuQ11('Q11:SECTION_63', KHOANG_63, PHU_DINH_NGHI_63)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhuDinhNghiMuaVuQ11 chungCu={PHU_DINH_NGHI_63} />);
    expect(html).toContain('宜立冬後立春前危日午日申日');
    expect(html).toContain('Có chứng cứ loại trừ mệnh đề Nghi mùa vụ này');
    expect(html).toContain('Không khớp một mệnh đề Nghi không có nghĩa ngày xấu');
    expect(html).toContain('Quyển 10 chưa đủ phép cân');
    expect(html).not.toContain('Ngày tốt');
    expect(html).not.toContain('Nên chọn ngày');
  });

  it('refuses a fake positive Yi, modified source or contradiction between season/day and negation', () => {
    for (const patch of [
      { ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU' },
      { ketQuaToanMenhDe: 'KHOP_DIEU_KIEN' },
      { duocKetLuanNgay: true },
      { maMucNguon: 'Q11:SECTION_65' },
      { chuHanNghiNguon: '宜每日皆吉' },
      { dieuKienKhoang: 'KHONG_KHOP_DIEU_KIEN' },
      { dieuKienNgay: 'KHOP_DIEU_KIEN' },
    ]) {
      expect(
        kiemTraPhuDinhNghiMuaVuQ11('Q11:SECTION_63', KHOANG_63, {
          ...PHU_DINH_NGHI_63,
          ...patch,
        } as PhuDinhNghiMuaVuQ11Api),
      ).toBe(false);
    }
    expect(kiemTraPhuDinhNghiMuaVuQ11('Q11:SECTION_17', null, null)).toBe(true);
    expect(kiemTraPhuDinhNghiMuaVuQ11('Q11:SECTION_17', null, PHU_DINH_NGHI_63)).toBe(false);
    expect(kiemTraPhuDinhNghiMuaVuQ11('Q11:SECTION_63', null, PHU_DINH_NGHI_63)).toBe(false);
  });

  it('uncertain season and date never return a positive Yi', () => {
    const uncertain = {
      ...PHU_DINH_NGHI_63,
      dieuKienKhoang: 'CHUA_DU_CHUNG_CU' as const,
      dieuKienNgay: 'CHUA_DU_CHUNG_CU' as const,
      ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU' as const,
    };
    const ambiguousSeason = { ...KHOANG_63, ketQuaKhoang: 'CHUA_DU_CHUNG_CU' as const };
    expect(kiemTraPhuDinhNghiMuaVuQ11('Q11:SECTION_63', ambiguousSeason, uncertain)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhuDinhNghiMuaVuQ11 chungCu={uncertain} />);
    expect(html).toContain('Chưa đủ chứng cứ để khẳng định hoặc phủ định');
    expect(html).not.toContain('Có chứng cứ loại trừ');
  });
});
