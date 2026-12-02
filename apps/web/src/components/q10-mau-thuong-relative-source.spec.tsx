import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  kiemTraThuTuMauThuongQ10,
  type PhuChuThoVuongNguyetBieuApi,
  type RanhMauThuongQ5Api,
  type ThuTuMauThuongQ10Api,
} from '../api/book';
import { ChungCuThuTuMauThuongQ10 } from './q11-day-source-explorer';

// Entire independently written client witness: only a relative book
// rank, not a Q11 Yi, Q10 balanced Ji, or selected calendar date.
const date = '2026-03-01';
const id = 'Q11:SECTION_53';
const after: RanhMauThuongQ5Api = {
  ngay: date,
  vungRanh: 'NGOAI_18_NGAY_THO_VUONG',
  ngayBatDau: null,
  ngayLap: null,
  dangThoVuongQ1: false,
  daQuaNgayBatDau: false,
  maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
  ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
  duocPhepGhiNhanNhanToQ11: false,
  duocPhepKetLuanNgay: false,
};
const monthly: PhuChuThoVuongNguyetBieuApi = {
  chiThangTheoTiet: 'DAN',
  soThangTrongNguyetBieu: 1,
  coGhiChuTrongDauThang: 'KHONG_CO_GHI_CHU_O_DAU_THANG',
  ghiChuNguon: null,
  saiKhacNguonMauThuong: 'KHONG_CO_SAI_KHAC_DA_BIET',
  ketQuaMenhDeQ11ThoVuongDungSuHau: 'CHUA_DU_CHUNG_CU',
  duocPhepGanKyTuTaoDongTho: false,
  duocPhepGanMauThuongQ5: false,
  duocKetLuanNgay: false,
};
const rank: ThuTuMauThuongQ10Api = {
  ngayDanSu: date,
  chiThangTheoTietTaiGiuaNgay: 'DAN',
  chiNgay: 'HOI',
  muaTaiGiuaNgay: 'XUAN',
  maNguon: 'Q10:MAU_THUONG_THU_TU_NGUON',
  banHanQ10: 'Q10:WYG_010-10b..11a',
  banVietQ10: 'T1_Q10_IN771_772_PDF778_779',
  banHanQ5: 'Q5:WYG_005-26b',
  capChuHanTheoMua: '春月亥日吉子日次之',
  haiChiTheoThuTu: ['HOI', 'TY'],
  chuHangTaiGiuaNgay: '吉',
  ketQuaToaDoNguonCaNgay: 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON',
  nguonHanThuVaSauThoVuong: '至秋月之辰戌丑未日土王後之己午日則衰旺各有不同是又不可以不辨',
  kyHanQ10: '己午',
  kyHanQ5: '巳午',
  chuVietQ10: 'Tị Ngọ',
  tinhTrangSaiKhacChu: 'CHUA_PHAN_XU_KHAC_CHU_KY_HAN_Q10_VA_SI_HAN_Q5_VIET',
  tinhTrangMauThuong: 'Q5_SAU_THO_VUONG_CHUA_KHOA_TOAN_NGAY',
  phamVi: 'TOA_DO_THU_TU_CHI_NGUON_KHONG_PHAI_MAU_THUONG_YI_HAY_PHAN_NGAY',
  duocPhepGhiNhanMauThuongQ11: false,
  duocPhepCanCatHungQ10: false,
  duocKetLuanNgay: false,
};

describe('Web Q10 Mother relative source rank: exact Hán/Viet glyphs, no Yi or day verdict', () => {
  it('accepts three original seasonal ranks but no autumn rank and no Jie whole-day rank', () => {
    for (const sec of ['53', '68', '69', '70']) {
      const scope = 'Q11:SECTION_' + sec;
      expect(kiemTraThuTuMauThuongQ10(scope, date, rank, after, monthly)).toBe(true);
    }
    for (const [month, season, primary, secondary, han] of [
      ['TI', 'HA', 'DAN', 'MAO', '夏月寅日吉卯日次之'],
      ['HOI', 'DONG', 'THAN', 'DAU', '冬月申日吉酉日次之'],
    ] as const) {
      const m: PhuChuThoVuongNguyetBieuApi = { ...monthly, chiThangTheoTiet: month };
      const r: ThuTuMauThuongQ10Api = {
        ...rank,
        chiThangTheoTietTaiGiuaNgay: month,
        muaTaiGiuaNgay: season,
        chiNgay: secondary,
        capChuHanTheoMua: han,
        haiChiTheoThuTu: [primary, secondary],
        chuHangTaiGiuaNgay: '次之',
        ketQuaToaDoNguonCaNgay: 'CHI_GIAI_SAU_TRONG_CAP_NGUON',
      };
      expect(kiemTraThuTuMauThuongQ10(id, date, r, after, m)).toBe(true);
    }
    const autumn: ThuTuMauThuongQ10Api = {
      ...rank,
      chiThangTheoTietTaiGiuaNgay: 'THAN',
      muaTaiGiuaNgay: 'THU',
      capChuHanTheoMua: null,
      haiChiTheoThuTu: null,
      chuHangTaiGiuaNgay: null,
      ketQuaToaDoNguonCaNgay: 'CHUA_DU_CHUNG_CU',
    };
    expect(
      kiemTraThuTuMauThuongQ10(id, date, autumn, after, { ...monthly, chiThangTheoTiet: 'THAN' }),
    ).toBe(true);
    const jieRank = { ...rank, ketQuaToaDoNguonCaNgay: 'CHUA_DU_CHUNG_CU' as const };
    const jieMonth: PhuChuThoVuongNguyetBieuApi = {
      ...monthly,
      coGhiChuTrongDauThang: 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET',
      ghiChuNguon: null,
      soThangTrongNguyetBieu: null,
      saiKhacNguonMauThuong: 'KHONG_THE_XET_KHI_GIAO_TIET',
    };
    expect(kiemTraThuTuMauThuongQ10(id, date, jieRank, after, jieMonth)).toBe(true);
    expect(kiemTraThuTuMauThuongQ10(id, date, rank, after, jieMonth)).toBe(false);
    expect(kiemTraThuTuMauThuongQ10('Q11:SECTION_27', date, null, null, monthly)).toBe(true);
    expect(kiemTraThuTuMauThuongQ10('Q11:SECTION_27', date, rank, after, monthly)).toBe(false);
    expect(kiemTraThuTuMauThuongQ10(id, date, null, after, monthly)).toBe(false);
    expect(kiemTraThuTuMauThuongQ10(id, date, rank, after, undefined)).toBe(false);
  });

  it('rejects any forged glyph, season, source, prioritization or permission', () => {
    const mutations: readonly Record<string, unknown>[] = [
      { ngayDanSu: '2026-03-02' },
      { chiThangTheoTietTaiGiuaNgay: 'TY' },
      { muaTaiGiuaNgay: 'THU' },
      { chiNgay: 'SUU' },
      { banHanQ10: 'Q10:WYG_010-21a' },
      { banVietQ10: 'T1_Q10_IN771_772_PDF778_880' },
      { banHanQ5: 'Q5:WYG_005-27a' },
      { capChuHanTheoMua: '春月子日吉亥日次之' },
      { haiChiTheoThuTu: ['TY', 'HOI'] },
      { chuHangTaiGiuaNgay: '次之' },
      { ketQuaToaDoNguonCaNgay: 'CHUA_DU_CHUNG_CU' },
      { nguonHanThuVaSauThoVuong: '土王後之巳午日' },
      { kyHanQ10: '巳午' },
      { kyHanQ5: '己午' },
      { chuVietQ10: 'Kỷ Ngọ' },
      { tinhTrangSaiKhacChu: 'DONG_THUAN' },
      { tinhTrangMauThuong: 'DA_KHOA' },
      { duocPhepGhiNhanMauThuongQ11: true },
      { duocPhepCanCatHungQ10: true },
      { duocKetLuanNgay: true },
      { phamVi: 'DA_PHO_CHU' },
    ];
    for (const patch of mutations) {
      expect(
        kiemTraThuTuMauThuongQ10(
          id,
          date,
          { ...rank, ...patch } as ThuTuMauThuongQ10Api,
          after,
          monthly,
        ),
      ).toBe(false);
    }
    expect(kiemTraThuTuMauThuongQ10(id, '2026-03-02', rank, after, monthly)).toBe(false);
    expect(
      kiemTraThuTuMauThuongQ10(
        id,
        date,
        rank,
        { ...after, ketQuaMenhDeMauThuong: 'KHOP_DIEU_KIEN' } as unknown as RanhMauThuongQ5Api,
        monthly,
      ),
    ).toBe(false);
  });

  it('SSR explicitly separates the source grades from Q11 Yi and preserves 己/巳 ambiguity', () => {
    const html = renderToStaticMarkup(<ChungCuThuTuMauThuongQ10 chungCu={rank} />);
    expect(html).toContain('Quyển 10: thứ tự tương đối Chi Mẫu Thương');
    expect(html).toContain('春月亥日吉子日次之');
    expect(html).toContain('WYG_010-10b');
    expect(html).toContain('己午');
    expect(html).toContain('巳午');
    expect(html).toContain('Tị Ngọ');
    expect(html).toContain('không gán Nên Mẫu Thương Q11');
    expect(html).toContain('Không chuyển chữ');
    const autumn = renderToStaticMarkup(
      <ChungCuThuTuMauThuongQ10
        chungCu={{
          ...rank,
          capChuHanTheoMua: null,
          muaTaiGiuaNgay: 'THU',
          ketQuaToaDoNguonCaNgay: 'CHUA_DU_CHUNG_CU',
        }}
      />,
    );
    expect(autumn).toContain('không có thứ tự hai Chi tương tự');
    expect(renderToStaticMarkup(<ChungCuThuTuMauThuongQ10 chungCu={null} />)).toBe('');
  });
});
