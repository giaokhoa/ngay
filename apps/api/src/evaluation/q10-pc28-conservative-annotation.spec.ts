import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import {
  CanCuPC28,
  KetQuaThuKernelPhoChuQ10,
  MUC_Q11_KHONG_CHU_NEN_PC28,
  thuKernelPhoChuQ10Shadow,
} from './q10-annotation-unified-shadow';

const item = (n: number, p: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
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
  ...p,
});
const ky = (n: number) =>
  item(n, {
    phepCan: 'THEO_KY_KHONG_THEO_NEN',
    theoKyKhongTheoNghi: true,
  });
const context = (tinhTrang: CanCuPC28['tinhTrang']) => ({
  tuKyTuCungPC28: { maKhoan: 'Q10:PHO_CHU_28' as const, tinhTrang },
});
const get = (out: KetQuaThuKernelPhoChuQ10, n: number) =>
  out.trangThai.find((r) => r.maMucNguon === item(n).maMucNguon);

describe('Q10 PC28: no 宜 §71/73 under separately verified compound condition', () => {
  it('khóa chữ Hán Q10 WYG_010-76b và hai đích theo Q11, KHÔNG mở rộng sang an táng', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((r) => r.so === 28)).toMatchObject({
      trangViet: 837,
      trangHan: ['76b'],
      nguyenVanHan: '凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢',
    });
    expect(
      MUC_Q11_KHONG_CHU_NEN_PC28.map(
        (id) => DANH_MUC_73_DUNG_SU_Q11.find((r) => r.maMucNguon === id)?.tenHan,
      ),
    ).toEqual(['破土', '啓攢']);
    expect(MUC_Q11_KHONG_CHU_NEN_PC28).not.toContain('Q11:SECTION_72');
  });

  it('đã xác minh TOÀN BỘ điều kiện: không chú Nên §71/73, không xóa Nên/Kị gốc', () => {
    const input = [item(71), item(72), item(73)];
    const snapshot = JSON.stringify(input);
    const out = thuKernelPhoChuQ10Shadow(input, context('DA_XAC_MINH_TO_HOP_PC28'));
    expect(get(out, 71)).toMatchObject({ chuNen: false, coNenGoc: true });
    expect(get(out, 73)).toMatchObject({ chuNen: false, coNenGoc: true });
    expect(get(out, 72)).toMatchObject({ chuNen: true, coNenGoc: true });
    expect(out.vetPC28.map((v) => v.ketQua)).toEqual(['LUOC_CHU_NEN', 'LUOC_CHU_NEN']);
    expect(out.vetPC28.every((v) => v.chuKy === 'GIU_NGUYEN_CHUA_KHOA_PHEP_GIOI_HAN_KY')).toBe(
      true,
    );
    expect(JSON.stringify(input)).toBe(snapshot);
  });

  it('chưa rõ tổ hợp hoặc xác minh không đủ điều kiện ≠ đã có điều kiện', () => {
    for (const [mode, reason] of [
      ['CHUA_XAC_MINH', 'CHUA_XAC_MINH_TO_HOP'],
      ['DA_XAC_MINH_KHONG_DU_DIEU_KIEN', 'DA_XAC_MINH_KHONG_DU_DIEU_KIEN'],
    ] as const) {
      const out = thuKernelPhoChuQ10Shadow([item(71), item(73)], context(mode));
      expect(get(out, 71)?.chuNen).toBe(true);
      expect(get(out, 73)?.chuNen).toBe(true);
      expect(out.vetPC28.map((v) => v.ketQua)).toEqual([reason, reason]);
    }
  });

  it('PC28 không xóa Kị an táng §72 và không tự biến 四忌四窮 thành ngày tốt', () => {
    const out = thuKernelPhoChuQ10Shadow(
      [item(71), ky(72), item(73)],
      context('DA_XAC_MINH_TO_HOP_PC28'),
    );
    expect(get(out, 72)).toMatchObject({ coKyGoc: true, chuKy: true });
    expect(out.vetPC28).toHaveLength(2);
    expect(out).not.toHaveProperty('ngayTot');
    expect(out).not.toHaveProperty('xepLoai');
  });

  it('nếu nguồn thiếu/không khóa, không tạo mục mới hoặc phô chú giả', () => {
    const out = thuKernelPhoChuQ10Shadow(
      [item(71, { daKhoaNguon: false })],
      context('DA_XAC_MINH_TO_HOP_PC28'),
    );
    expect(out.trangThai).toHaveLength(1);
    expect(get(out, 71)?.chuNen).toBe(true);
    expect(out.vetPC28.map((v) => v.ketQua)).toEqual([
      'CHUA_KHOA_MUC_NGUON',
      'CHUA_KHOA_MUC_NGUON',
    ]);
  });

  it('PC27 trước PC28: hai điều khoản không tạo thêm Nên, trace phân biệt nguồn', () => {
    const out = thuKernelPhoChuQ10Shadow([item(71), ky(72), item(73)], {
      ngayKhaiPC27: { maKhoan: 'Q10:PHO_CHU_27', tinhTrang: 'DA_XAC_MINH_NGAY_KHAI' },
      tuKyTuCungPC28: { maKhoan: 'Q10:PHO_CHU_28', tinhTrang: 'DA_XAC_MINH_TO_HOP_PC28' },
    });
    expect(get(out, 71)?.chuNen).toBe(false);
    expect(get(out, 73)?.chuNen).toBe(false);
    expect(get(out, 72)?.chuKy).toBe(true);
    expect(out.vetKhaiNhatPC27).toHaveLength(3);
    expect(out.vetPC28.map((v) => v.ketQua)).toEqual(['KHONG_CO_CHU_NEN', 'KHONG_CO_CHU_NEN']);
  });

  it('không tự khởi chạy PC28 khi không có chứng cứ, không tin trạng thái giả', () => {
    const out = thuKernelPhoChuQ10Shadow([item(71), item(73)]);
    expect(out.vetPC28).toEqual([]);
    expect(get(out, 71)?.chuNen).toBe(true);
    expect(() =>
      thuKernelPhoChuQ10Shadow([item(71)], {
        tuKyTuCungPC28: { maKhoan: 'Q10:PHO_CHU_28', tinhTrang: 'KIEM_TUYEN_KHONG_NGUON' as never },
      }),
    ).toThrow('Nguồn/điều kiện Q10 PC28 không hợp lệ');
  });
});
