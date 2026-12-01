import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { kiemTraGioiHanBatTuongQ4, type GioiHanBatTuongQ4Api } from './book';
import { ChungCuGioiHanBatTuongQ4 } from '../components/q11-day-source-explorer';

const sourceProofs: readonly GioiHanBatTuongQ4Api[] = [
  {
    maMucNguon: 'Q11:SECTION_27',
    maYeuTo: 'BAT_TUONG',
    maLyDo: 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG',
    chiThangTheoTiet: 'MUI',
    canNgay: 'MAU',
    chiNgay: 'NGO',
    chuBanHan: '惟六月戊午為逐陣不可用',
    chuBanViet: 'Mậu Ngọ',
    folioHan: 'WYG_004-54a',
    trangInViet: 358,
    trangPdfViet: 365,
    tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN',
    duocPhepNoiNen: false,
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_27',
    maYeuTo: 'BAT_TUONG',
    maLyDo: 'CHU_HAN_KHONG_THANH_CAN_CHI',
    chiThangTheoTiet: 'DAU',
    canNgay: 'QUY',
    chiNgay: 'TI',
    chuBanHan: '癸己',
    chuBanViet: 'Quý Tị',
    folioHan: 'WYG_004-53b',
    trangInViet: 358,
    trangPdfViet: 365,
    tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN',
    duocPhepNoiNen: false,
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_27',
    maYeuTo: 'BAT_TUONG',
    maLyDo: 'HAI_CAP_BAN_VIET_THIEU_HAN',
    chiThangTheoTiet: 'DAU',
    canNgay: 'CANH',
    chiNgay: 'THIN',
    chuBanHan: null,
    chuBanViet: 'Canh Thìn',
    folioHan: 'WYG_004-53b',
    trangInViet: 358,
    trangPdfViet: 365,
    tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN',
    duocPhepNoiNen: false,
    duocKetLuanNgay: false,
  },
  {
    maMucNguon: 'Q11:SECTION_27',
    maYeuTo: 'BAT_TUONG',
    maLyDo: 'HAI_CAP_BAN_VIET_THIEU_HAN',
    chiThangTheoTiet: 'DAU',
    canNgay: 'CANH',
    chiNgay: 'NGO',
    chuBanHan: null,
    chuBanViet: 'Canh Ngọ',
    folioHan: 'WYG_004-53b',
    trangInViet: 358,
    trangPdfViet: 365,
    tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN',
    duocPhepNoiNen: false,
    duocKetLuanNgay: false,
  },
];

describe('D4: Q4 Bất Tương disagreements are source evidence, not day-selection verdicts', () => {
  it('checks the exact four source cases with Hán/Viet provenance, without fabricated Hán for VN-only cells', () => {
    expect(sourceProofs).toHaveLength(4);
    for (const row of sourceProofs) {
      expect(kiemTraGioiHanBatTuongQ4('Q11:SECTION_27', row)).toBe(true);
      expect(row.duocPhepNoiNen).toBe(false);
      expect(row.duocKetLuanNgay).toBe(false);
      expect(kiemTraGioiHanBatTuongQ4('Q11:SECTION_72', row)).toBe(false);
    }
    expect(sourceProofs.filter((row) => row.chuBanHan === null)).toHaveLength(2);
    expect(kiemTraGioiHanBatTuongQ4('Q11:SECTION_72', null)).toBe(true);
  });

  it('rejects forged positive verdict, glyph, reason, month, source label, or page', () => {
    const source = sourceProofs[1]!;
    for (const patch of [
      { duocPhepNoiNen: true },
      { duocKetLuanNgay: true },
      { maMucNguon: 'Q11:SECTION_28' },
      { maYeuTo: 'TIEN_THIEN_GIAP' },
      { maLyDo: 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG' },
      { chiThangTheoTiet: 'MUI' },
      { canNgay: 'MAU' },
      { chiNgay: 'NGO' },
      { chuBanHan: '癸巳' },
      { chuBanViet: 'Quý Sửu' },
      { folioHan: 'WYG_004-47a' },
      { trangInViet: 359 },
      { trangPdfViet: 366 },
      { tinhTrangChungCu: 'DA_CO_ORACLE_NEN' },
    ]) {
      expect(
        kiemTraGioiHanBatTuongQ4('Q11:SECTION_27', { ...source, ...patch } as GioiHanBatTuongQ4Api),
      ).toBe(false);
    }
  });

  it('renders Hán/Viet source limits, including explicit absent-Hán notice, without claiming dates are good or bad', () => {
    for (const row of sourceProofs) {
      const html = renderToStaticMarkup(<ChungCuGioiHanBatTuongQ4 chungCu={row} />);
      expect(html).toContain('giới hạn chứng cứ nguyên thư');
      expect(html).toContain(row.chuBanViet);
      expect(html).toContain(row.folioHan);
      expect(html).toContain('không cấp quyền Nên');
      expect(html).toContain('không phải lời kết luận ngày tốt hoặc ngày xấu');
      expect(html).not.toContain('Ngày tốt nhất');
      expect(html).not.toContain('Nên chọn ngày');
    }
    expect(renderToStaticMarkup(<ChungCuGioiHanBatTuongQ4 chungCu={null} />)).toBe('');
    const vnOnly = renderToStaticMarkup(<ChungCuGioiHanBatTuongQ4 chungCu={sourceProofs[2]!} />);
    expect(vnOnly).toContain('Hán bản không có cặp này');
    expect(vnOnly).not.toContain('庚辰');
  });
});
