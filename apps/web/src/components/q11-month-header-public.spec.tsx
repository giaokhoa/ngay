import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  kiemTraPhuChuThoVuongNguyetBieuQ20Q31,
  type PhuChuThoVuongNguyetBieuApi,
} from '../api/book';
import { ChungCuPhuChuThoVuongNguyetBieuQ20Q31 } from './q11-day-source-explorer';

const root = {
  chiThangTheoTiet: 'TUAT',
  soThangTrongNguyetBieu: 9,
  coGhiChuTrongDauThang: 'CO_GHI_CHU_O_THANG',
  ghiChuNguon: {
    soThang: 9,
    chiThangTheoTiet: 'TUAT',
    quyen: 28,
    han: 'WYG_027-2a',
    vietTrangIn: 535,
    vietTrangPdf: 538,
    chuHan: '土王用事後忌修造動土己午日添母倉',
    mauThuongBanHan: '己午',
    mauThuongBanViet: null,
  },
  saiKhacNguonMauThuong: 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC',
  ketQuaMenhDeQ11ThoVuongDungSuHau: 'CHUA_DU_CHUNG_CU',
  duocPhepGanKyTuTaoDongTho: false,
  duocPhepGanMauThuongQ5: false,
  duocKetLuanNgay: false,
} as const satisfies PhuChuThoVuongNguyetBieuApi;
const sept = () => structuredClone(root) as unknown as PhuChuThoVuongNguyetBieuApi;
const cases = [
  {
    chi: 'THIN',
    so: 3,
    quyen: 22,
    han: 'WYG_021-2b',
    in: 367,
    pdf: 368,
    text: '土王用事後忌修造動土巳午日添母倉',
    can: '巳午',
    viet: 'Tị, Ngọ',
    bad: 'KHONG_CO_SAI_KHAC_DA_BIET',
  },
  {
    chi: 'MUI',
    so: 6,
    quyen: 25,
    han: 'WYG_024-2b',
    in: 451,
    pdf: 453,
    text: '土王用事後忌修造動土巳午日添母倉',
    can: '巳午',
    viet: 'Tị, Ngọ',
    bad: 'KHONG_CO_SAI_KHAC_DA_BIET',
  },
  {
    chi: 'TUAT',
    so: 9,
    quyen: 28,
    han: 'WYG_027-2a',
    in: 535,
    pdf: 538,
    text: '土王用事後忌修造動土己午日添母倉',
    can: '己午',
    viet: null,
    bad: 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC',
  },
  {
    chi: 'SUU',
    so: 12,
    quyen: 31,
    han: 'WYG_030-2b',
    in: 622,
    pdf: 625,
    text: '土王用事後忌修造動土巳午日添母倉',
    can: '巳午',
    viet: null,
    bad: 'HAN_Q31_TY_NGO_VIET_THIEU_DONG_MAU_THUONG',
  },
] as const;
describe('D8 Q20–31 original Hán/Viet 2 omitted Mother lines and source-only Web guard', () => {
  it('four independently scanned month headers, correct missing Vietnamese Mother lines, and literal original Hán 己', () => {
    for (const c of cases) {
      const proof = {
        ...sept(),
        chiThangTheoTiet: c.chi,
        soThangTrongNguyetBieu: c.so,
        saiKhacNguonMauThuong: c.bad,
        ghiChuNguon: {
          soThang: c.so,
          chiThangTheoTiet: c.chi,
          quyen: c.quyen,
          han: c.han,
          vietTrangIn: c.in,
          vietTrangPdf: c.pdf,
          chuHan: c.text,
          mauThuongBanHan: c.can,
          mauThuongBanViet: c.viet,
        },
      } as PhuChuThoVuongNguyetBieuApi;
      expect(kiemTraPhuChuThoVuongNguyetBieuQ20Q31(proof)).toBe(true);
      const html = renderToStaticMarkup(<ChungCuPhuChuThoVuongNguyetBieuQ20Q31 chungCu={proof} />);
      expect(html).toContain('WYG_');
      expect(html).toContain(c.text);
      expect(html).toContain('không phải chứng cứ đúng/sai Kị');
      expect(html).toContain('không xác nhận Nên Mẫu Thương');
      if (c.viet === null) expect(html).toContain('KHÔNG IN DÒNG Mẫu thương');
      else expect(html).toContain('Ngày Tị Ngọ thêm Mẫu thương');
      if (c.so === 9) {
        expect(html).toContain('己午');
        expect(html).toContain('khác 巳午');
      } else if (c.so === 12) {
        expect(html).not.toContain('khác 巳午');
      }
    }
  });

  it('all eight non-note source months are only header-absent, never proof that Q11 Ji is false', () => {
    const noHeader = [
      ['DAN', 1],
      ['MAO', 2],
      ['TI', 4],
      ['NGO', 5],
      ['THAN', 7],
      ['DAU', 8],
      ['HOI', 10],
      ['TY', 11],
    ] as const;
    for (const [chi, number] of noHeader) {
      const witness = {
        ...sept(),
        chiThangTheoTiet: chi,
        soThangTrongNguyetBieu: number,
        coGhiChuTrongDauThang: 'KHONG_CO_GHI_CHU_O_DAU_THANG',
        ghiChuNguon: null,
        saiKhacNguonMauThuong: 'KHONG_CO_SAI_KHAC_DA_BIET',
      } as PhuChuThoVuongNguyetBieuApi;
      expect(kiemTraPhuChuThoVuongNguyetBieuQ20Q31(witness)).toBe(true);
      const html = renderToStaticMarkup(
        <ChungCuPhuChuThoVuongNguyetBieuQ20Q31 chungCu={witness} />,
      );
      expect(html).toContain('không thấy dòng này ở đầu Nguyệt biểu Hán');
      expect(html).not.toContain('không phạm Kị');
      expect(html).toContain('chưa có ranh ngày');
    }
  });

  it('month-changing Jie cannot be given a single month-Hán source statement', () => {
    const onJie = {
      ...sept(),
      soThangTrongNguyetBieu: null,
      coGhiChuTrongDauThang: 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET',
      ghiChuNguon: null,
      saiKhacNguonMauThuong: 'KHONG_THE_XET_KHI_GIAO_TIET',
    } as PhuChuThoVuongNguyetBieuApi;
    expect(kiemTraPhuChuThoVuongNguyetBieuQ20Q31(onJie)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuPhuChuThoVuongNguyetBieuQ20Q31 chungCu={onJie} />);
    expect(html).toContain('Ngày chứa tiết khí đổi chi tháng');
    expect(html).not.toContain('WYG_027-2a');
    expect(kiemTraPhuChuThoVuongNguyetBieuQ20Q31({ ...onJie, soThangTrongNguyetBieu: 9 })).toBe(
      false,
    );
    expect(
      kiemTraPhuChuThoVuongNguyetBieuQ20Q31({ ...onJie, ghiChuNguon: sept().ghiChuNguon }),
    ).toBe(false);
  });

  it('31 mutations: forged Vietnamese line, hidden Hán 己 difference, false source-negative and fabricated selection all rejected', () => {
    expect(kiemTraPhuChuThoVuongNguyetBieuQ20Q31(sept())).toBe(true);
    const changes = [
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x, { chiThangTheoTiet: 'DAN' }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x, { soThangTrongNguyetBieu: 7 }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x, { coGhiChuTrongDauThang: 'KHONG_CO_GHI_CHU_O_DAU_THANG' }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x, { ghiChuNguon: null }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x, { saiKhacNguonMauThuong: 'KHONG_CO_SAI_KHAC_DA_BIET' }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x, { ketQuaMenhDeQ11ThoVuongDungSuHau: 'KHONG_KHOP_DIEU_KIEN' }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x, { ketQuaMenhDeQ11ThoVuongDungSuHau: 'KHOP_DIEU_KIEN' }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x, { duocPhepGanKyTuTaoDongTho: true }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x, { duocPhepGanMauThuongQ5: true }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x, { duocKetLuanNgay: true }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x, { ngayTot: true }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x.ghiChuNguon!, { soThang: 8 }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x.ghiChuNguon!, { chiThangTheoTiet: 'DAN' }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x.ghiChuNguon!, { quyen: 22 }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x.ghiChuNguon!, { han: 'WYG_027-2b' }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x.ghiChuNguon!, { vietTrangIn: 367 }),
      (x: PhuChuThoVuongNguyetBieuApi) => Object.assign(x.ghiChuNguon!, { vietTrangPdf: 368 }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x.ghiChuNguon!, { chuHan: '土王用事後忌修造動土巳午日添母倉' }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x.ghiChuNguon!, { mauThuongBanHan: '巳午' }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x.ghiChuNguon!, { mauThuongBanViet: 'Tị, Ngọ' }),
      (x: PhuChuThoVuongNguyetBieuApi) =>
        Object.assign(x.ghiChuNguon!, { sourceAuthority: 'VERIFIED' }),
    ];
    for (const poison of changes) {
      const fake = sept();
      poison(fake);
      expect(kiemTraPhuChuThoVuongNguyetBieuQ20Q31(fake)).toBe(false);
    }
    expect(changes.length).toBe(21);
  });
});
