import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ChungNhanNguonTronMucQ11 } from './q11-day-source-explorer';
import {
  kiemTraViTriQuanSuQ4KhongThangHang,
  type MenhDeNguonDaKhoaQ11Api,
  type ViTriQuanSuQ4Api,
} from '../api/book';

const source: Readonly<ViTriQuanSuQ4Api> = {
  maDieuKienNguon: 'Q11:MILITARY:兵福',
  chuHan: '兵福',
  maYeuToNguonQ4: 'BINH_PHUC',
  trucGoc: 'KIEN',
  trangVietQ4: 303,
  folioHanQ4: 'WYG_004-1a',
  ketQuaViTriQ4: 'KHOP_DIEU_KIEN',
  ketQuaNenQuanSuQ11: 'CHUA_DU_CHUNG_CU',
  duocKetLuanNgay: false,
};
const original: MenhDeNguonDaKhoaQ11Api = {
  chuHan: '兵福',
  loai: 'CHUA_KHOA',
  maDieuKienNguon: 'Q11:MILITARY:兵福',
  ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
  viTriNguonQ4: source,
};

describe('D4 Web: military Q4 source position is NOT Q11 Yi or a selectable date', () => {
  it('renders two separate evidence levels, original Vietnamese/Hán Q4 pages and the UNKNOWN military verdict', () => {
    const html = renderToStaticMarkup(
      <ChungNhanNguonTronMucQ11
        chungNhan={{
          maMucNguon: 'Q11:SECTION_20',
          tenHan: '安撫邊境',
          trangViet: 849,
          trangHanMoDau: '11b',
          chuHanNen: '宜兵福兵寶',
          chuHanKy: '忌月破',
          cacMenhDeNen: [original],
          cacMenhDeKy: [],
          soMenhDeKyGoc: 0,
          daKhoaVanBanHaiChungBan: true,
          trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
          daKhoaToanBoMucQ11TrongNgay: false,
          duocKetLuanNgay: false,
        }}
      />,
    );
    expect(html).toContain('兵福');
    expect(html).toContain('Chỉ vị trí nguồn Q4');
    expect(html).toContain('Trực KIEN');
    expect(html).toContain('Việt tr. 303');
    expect(html).toContain('WYG_004-1a');
    expect(html).toContain('KHÔNG phải Nên xuất quân');
    expect(html).toContain('chưa cân Phô chú');
  });

  it('rejects any forged promotion, fake Q4 identity, wrong source page or conflicting day scope', () => {
    expect(kiemTraViTriQuanSuQ4KhongThangHang(original)).toBe(true);
    const patches: readonly Record<string, unknown>[] = [
      { ketQuaNenQuanSuQ11: 'KHOP_DIEU_KIEN' },
      { duocKetLuanNgay: true },
      { maDieuKienNguon: 'Q11:MILITARY:兵吉' },
      { maYeuToNguonQ4: 'CAT_KY' },
      { chuHan: '兵吉' },
      { trucGoc: 'TRU' },
      { trangVietQ4: 304 },
      { folioHanQ4: 'WYG_004-9b' },
      { ketQuaViTriQ4: 'TOT' },
    ];
    for (const patch of patches) {
      expect(
        kiemTraViTriQuanSuQ4KhongThangHang({
          ...original,
          viTriNguonQ4: { ...source, ...patch } as ViTriQuanSuQ4Api,
        }),
      ).toBe(false);
    }
    expect(
      kiemTraViTriQuanSuQ4KhongThangHang({
        ...original,
        ketQuaDieuKien: 'KHOP_DIEU_KIEN',
      }),
    ).toBe(false);
    expect(
      kiemTraViTriQuanSuQ4KhongThangHang({
        ...original,
        loai: 'CHUA_KHOA',
        chuHan: '兵吉',
      }),
    ).toBe(false);
    expect(
      kiemTraViTriQuanSuQ4KhongThangHang({
        ...original,
        viTriNguonQ4: { ...source, maYeuToNguonQ4: 'BINH_BAO' },
      }),
    ).toBe(false);
  });
});
