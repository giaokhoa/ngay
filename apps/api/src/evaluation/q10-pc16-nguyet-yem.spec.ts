import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import {
  CanCuNguyetYemPC16,
  MUC_Q11_KHONG_CHU_NEN_PC16,
  thuKernelPhoChuQ10Shadow,
} from './q10-annotation-unified-shadow';

const source = (n: number, props: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
  maMucNguon: `Q11:SECTION_${String(n).padStart(2, '0')}`,
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: true,
  phepCan: 'CAT_THANG_HUNG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: false,
  ...props,
});

const nguyenYem = (tinhTrang: CanCuNguyetYemPC16['tinhTrang']): CanCuNguyetYemPC16 => ({
  maKhoan: 'Q10:PHO_CHU_16',
  tinhTrang,
});

const daPham = () => nguyenYem('DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN');
const ket = (a: ReturnType<typeof thuKernelPhoChuQ10Shadow>, n: number) =>
  a.trangThai.find((r) => r.maMucNguon === source(n).maMucNguon);

describe('Q10 PC16 月厭: một nguồn chứng minh hai phép phô chú', () => {
  it('câu Hán Q10 PC16 + bốn đích và nhãn đổi chính xác theo Q11, không thêm vertical', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((x) => x.so === 16)).toMatchObject({
      trangViet: 836,
      trangHan: ['75a'],
      nguyenVanHan: '凡月厭忌行幸上官不註宜頒詔施恩封拜詔命公卿招賢舉正直遇宜宣政事之日則改宣為布',
    });
    expect(
      MUC_Q11_KHONG_CHU_NEN_PC16.map(
        (id) => DANH_MUC_73_DUNG_SU_Q11.find((x) => x.maMucNguon === id)?.tenHan,
      ),
    ).toEqual(['頒詔', '施恩封拜', '詔命公卿招賢', '舉正直']);
    expect(DANH_MUC_73_DUNG_SU_Q11[11]?.tenHan).toBe('宣政事');
    expect(DANH_MUC_73_DUNG_SU_Q11[12]?.tenHan).toBe('布政事');
  });

  it('verified Nguyệt yếm Kị Hành hạnh/Thượng quan → lược bốn Nên, đổi nhãn Tuyên→Bố', () => {
    const original = [source(6), source(8), source(9), source(10), source(12), source(13)];
    const snapshot = JSON.stringify(original);
    const result = thuKernelPhoChuQ10Shadow(original, { nguyetYemPC16: daPham() });
    for (const n of [6, 8, 9, 10]) {
      expect(ket(result, n)).toMatchObject({ chuNen: false, coNenGoc: true });
    }
    expect(result.vetNguCanPC16.map((x) => x.ketQua)).toEqual([
      'LUOC_CHU_NEN',
      'LUOC_CHU_NEN',
      'LUOC_CHU_NEN',
      'LUOC_CHU_NEN',
    ]);
    expect(result.vetDoiNhanNen).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_16',
      maMucNguon: 'Q11:SECTION_12',
      maNhanDuocGhi: 'Q11:SECTION_13',
      trangThai: 'DOI_NHAN_NEN_DA_KHOA',
    });
    expect(ket(result, 12)?.coNenGoc).toBe(true);
    // PC02 may suppress the native 宜 of SECTION_13; PC16 cannot fabricate one.
    expect(ket(result, 13)).toMatchObject({ coNenGoc: true, chuNen: false });
    expect(JSON.stringify(original)).toBe(snapshot);
  });

  it('CHƯA xác minh Nguyệt yếm: không áp dù source mục nào vẫn có Nên', () => {
    const result = thuKernelPhoChuQ10Shadow(
      [source(6), source(8), source(9), source(10), source(12)],
      { nguyetYemPC16: nguyenYem('CHUA_XAC_MINH') },
    );
    expect([6, 8, 9, 10].map((n) => ket(result, n)?.chuNen)).toEqual([true, true, true, true]);
    expect(result.vetNguCanPC16.map((x) => x.ketQua)).toEqual(
      Array.from({ length: 4 }, () => 'CHUA_XAC_MINH_NGU_CAN'),
    );
    expect(result.vetDoiNhanNen[0]?.trangThai).toBe('CHUA_XAC_MINH_NGUYET_YEM_HOAC_NGUON');
  });

  it('đã xác minh KHÔNG phạm Nguyệt yếm: phân biệt rõ với thiếu chứng cứ', () => {
    const result = thuKernelPhoChuQ10Shadow([source(6), source(12)], {
      nguyetYemPC16: nguyenYem('DA_XAC_MINH_KHONG_PHAM'),
    });
    expect(ket(result, 6)?.chuNen).toBe(true);
    expect(ket(result, 12)?.chuNen).toBe(true);
    expect(result.vetNguCanPC16[0]?.ketQua).toBe('DA_XAC_MINH_KHONG_PHAM');
    expect(result.vetDoiNhanNen[0]?.trangThai).toBe('DA_XAC_MINH_KHONG_PHAM_NGUYET_YEM');
  });

  it('đủ trigger nhưng thiếu target Q11/khóa nguồn → không tạo kết luận hay hoạt động', () => {
    const result = thuKernelPhoChuQ10Shadow(
      [source(6, { daKhoaNguon: false }), source(12, { daKhoaNguon: false })],
      { nguyetYemPC16: daPham() },
    );
    expect(result.trangThai).toHaveLength(2);
    expect(ket(result, 6)?.chuNen).toBe(true);
    expect(result.vetNguCanPC16[0]?.ketQua).toBe('THIEU_TRANG_THAI_NGUON');
    expect(result.vetNguCanPC16.filter((v) => v.ketQua === 'THIEU_TRANG_THAI_NGUON')).toHaveLength(
      4,
    );
    expect(result.vetDoiNhanNen[0]?.maNhanDuocGhi).toBeNull();
  });

  it('đủ điều kiện nhưng Nên đã không ghi trước đó thì không phát sinh Nên khác', () => {
    const result = thuKernelPhoChuQ10Shadow(
      [source(6, { chuNen: false }), source(12, { chuNen: false })],
      { nguyetYemPC16: daPham() },
    );
    expect(result.vetNguCanPC16[0]?.ketQua).toBe('KHONG_CO_CHU_NEN');
    expect(result.vetDoiNhanNen[0]?.trangThai).toBe('KHONG_CO_NEN_DE_DOI');
    expect(result.vetDoiNhanNen[0]?.maNhanDuocGhi).toBeNull();
  });

  it('PC15 Vãng vong và PC16 Nguyệt yếm có trace nguồn riêng nhưng không thêm Nên gốc', () => {
    const result = thuKernelPhoChuQ10Shadow(
      [source(12), source(13, { coNenGoc: false, chuNen: false })],
      { doiNhan: [{ maKhoan: 'Q10:PHO_CHU_15', daKhoaVangVong: true }], nguyetYemPC16: daPham() },
    );
    expect(result.vetDoiNhanNen.map((x) => x.maKhoan)).toEqual([
      'Q10:PHO_CHU_15',
      'Q10:PHO_CHU_16',
    ]);
    expect(result.vetDoiNhanNen.map((x) => x.maNhanDuocGhi)).toEqual([
      'Q11:SECTION_13',
      'Q11:SECTION_13',
    ]);
    expect(ket(result, 13)).toMatchObject({ coNenGoc: false, chuNen: false });
    expect(result).not.toHaveProperty('ngayTot');
  });

  it('không có ngữ cảnh thì PC16 không chạy, không suy chỉ từ lịch hoặc năm tháng', () => {
    const result = thuKernelPhoChuQ10Shadow([source(6), source(12)]);
    expect(result.vetNguCanPC16).toEqual([]);
    expect(result.vetDoiNhanNen).toEqual([]);
    expect(ket(result, 6)?.chuNen).toBe(true);
  });

  it('không chấp nhận một trạng thái proof ngoài enum được khai', () => {
    expect(() =>
      thuKernelPhoChuQ10Shadow([source(6)], {
        nguyetYemPC16: {
          maKhoan: 'Q10:PHO_CHU_16',
          tinhTrang: 'TU_DONG_BAT_THEO_NGAY' as never,
        },
      }),
    ).toThrow('Nguồn/điều kiện Q10 PC16 không hợp lệ');
  });
});
