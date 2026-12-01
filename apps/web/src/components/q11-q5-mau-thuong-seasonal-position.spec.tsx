import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ChungNhanNguonTronMucQ11 } from './q11-day-source-explorer';
import {
  kiemTraChiMuaMauThuongQ5KhongThangHang,
  type MenhDeNguonDaKhoaQ11Api,
  type ChiMuaMauThuongQ5Api,
} from '../api/book';

const witness: Readonly<ChiMuaMauThuongQ5Api> = {
  maNguon: 'Q5:MAU_THUONG',
  tenHan: '母倉',
  tapViet: 1,
  trangInViet: [415, 416],
  folioHan: 'WYG_005-26b..27a',
  mua: 'XUAN',
  chiTheoMuaNguonQ5: ['HOI', 'TY'],
  chiRiengSauThoVuongNguonQ5: ['TI', 'NGO'],
  ketQuaViTriChiTheoMua: 'KHOP_DIEU_KIEN',
  chiNgayXetNguonQ5: 'HOI',
  ketQuaRanhSauThoVuong: 'CHUA_DU_CHUNG_CU',
  ketQuaMenhDeNenQ11: 'CHUA_DU_CHUNG_CU',
  duocKetLuanNgay: false,
};
const row: MenhDeNguonDaKhoaQ11Api = {
  chuHan: '母倉',
  loai: 'YEU_TO',
  maYeuTo: 'MAU_THUONG',
  ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
  chiMuaNguonMauThuongQ5: witness,
};

describe('Q5 母倉: Web displays original four-season source operand WITHOUT Q11 Yi/whole date', () => {
  it('shows source Hán/Viet position with independent warning for unproved 土王後 and Q10', () => {
    const html = renderToStaticMarkup(
      <ChungNhanNguonTronMucQ11
        chungNhan={{
          maMucNguon: 'Q11:SECTION_69',
          tenHan: '牧養',
          trangViet: 861,
          trangHanMoDau: '24b',
          chuHanNen: '宜母倉',
          chuHanKy: '忌月破',
          cacMenhDeNen: [row],
          cacMenhDeKy: [],
          soMenhDeKyGoc: 0,
          daKhoaVanBanHaiChungBan: true,
          daKhoaToanBoMucQ11TrongNgay: false,
          trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
          duocKetLuanNgay: false,
        }}
      />,
    );
    expect(html).toContain('母倉');
    expect(html).toContain('Chỉ vị trí Chi Mẫu Thương Q5 theo mùa XUAN');
    expect(html).toContain('Việt Tập I tr.415–416');
    expect(html).toContain('WYG_005-26b..27a');
    expect(html).toContain('KHÔNG phải Nên Q11 hay ngày tốt');
    expect(html).toContain('chưa cân Phô chú');
  });
  it('permits only a verifiable negative original Yi if branch misses BOTH Q5 source sets', () => {
    const negativeRow: MenhDeNguonDaKhoaQ11Api = {
      ...row,
      ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
      chiMuaNguonMauThuongQ5: {
        ...witness,
        mua: 'DONG',
        chiTheoMuaNguonQ5: ['THAN', 'DAU'],
        chiNgayXetNguonQ5: 'MUI',
        ketQuaViTriChiTheoMua: 'KHONG_KHOP_DIEU_KIEN',
        ketQuaMenhDeNenQ11: 'KHONG_KHOP_DIEU_KIEN',
      },
    };
    expect(kiemTraChiMuaMauThuongQ5KhongThangHang(negativeRow)).toBe(true);
    for (const invalid of [
      { chiNgayXetNguonQ5: 'THAN' },
      { chiNgayXetNguonQ5: 'TI' },
      { ketQuaMenhDeNenQ11: 'KHOP_DIEU_KIEN' },
      { ketQuaViTriChiTheoMua: 'KHOP_DIEU_KIEN' },
    ]) {
      const forged = {
        ...negativeRow,
        chiMuaNguonMauThuongQ5: {
          ...negativeRow.chiMuaNguonMauThuongQ5!,
          ...invalid,
        } as ChiMuaMauThuongQ5Api,
      };
      expect(kiemTraChiMuaMauThuongQ5KhongThangHang(forged)).toBe(false);
    }
  });
  it('rejects forged source, season/branch, wrong after-earth scope and fake positive Yi', () => {
    expect(kiemTraChiMuaMauThuongQ5KhongThangHang(row)).toBe(true);
    for (const patch of [
      { duocKetLuanNgay: true },
      { ketQuaMenhDeNenQ11: 'KHOP_DIEU_KIEN' },
      { ketQuaRanhSauThoVuong: 'KHONG_KHOP_DIEU_KIEN' },
      { maNguon: 'Q5:OUTSIDE_BOOK' },
      { tenHan: '土王' },
      { folioHan: 'WYG_005-27b' },
      { trangInViet: [414, 416] },
      { mua: 'HA' },
      { chiTheoMuaNguonQ5: ['TY'] },
      { chiRiengSauThoVuongNguonQ5: ['SUU', 'NGO'] },
      { ketQuaViTriChiTheoMua: 'TOT' },
      { chiNgayXetNguonQ5: 'BAD' },
      { chiNgayXetNguonQ5: null },
      { chiNgayXetNguonQ5: 'HOI', ketQuaViTriChiTheoMua: 'KHONG_KHOP_DIEU_KIEN' },
    ]) {
      expect(
        kiemTraChiMuaMauThuongQ5KhongThangHang({
          ...row,
          chiMuaNguonMauThuongQ5: { ...witness, ...patch } as ChiMuaMauThuongQ5Api,
        }),
      ).toBe(false);
    }
    expect(
      kiemTraChiMuaMauThuongQ5KhongThangHang({ ...row, ketQuaDieuKien: 'KHOP_DIEU_KIEN' }),
    ).toBe(false);
    expect(kiemTraChiMuaMauThuongQ5KhongThangHang({ ...row, chuHan: '臨日' })).toBe(false);
    expect(kiemTraChiMuaMauThuongQ5KhongThangHang({ ...row, maYeuTo: 'BINH_PHUC' })).toBe(false);
    expect(
      kiemTraChiMuaMauThuongQ5KhongThangHang({
        ...row,
        chiMuaNguonMauThuongQ5: {
          ...witness,
          mua: null,
          chiTheoMuaNguonQ5: [],
          ketQuaViTriChiTheoMua: 'KHOP_DIEU_KIEN',
        },
      }),
    ).toBe(false);
  });
});
