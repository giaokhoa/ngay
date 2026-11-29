import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  DuKienPhoChuQ10,
  TO_HOP_KY_THAN_TRONG_PC14,
  thuPhoChuNenKyQ10,
} from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';

const tao = (n: number, overrides: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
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
  ...overrides,
});
const coKy = (n: number, overrides: Partial<DuKienPhoChuQ10> = {}) =>
  tao(n, {
    phepCan: 'THEO_KY_KHONG_THEO_NEN',
    theoKyKhongTheoNghi: true,
    ...overrides,
  });
const lay = (arr: readonly DuKienPhoChuQ10[], n: number) =>
  arr.find((x) => x.maMucNguon === tao(n).maMucNguon);

describe('Q10 PC14 — subset an toàn: giao Kị §8 và §10, KHÔNG phỏng đoán OR', () => {
  it('nguyên văn Hán Q10, hai section Q11 + alias 襲爵受封 được giữ đúng nguồn', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((x) => x.so === 14)).toMatchObject({
      trangViet: 836,
      trangHan: ['74b'],
      nguyenVanHan: '凡忌施恩封拜舉正直襲爵受封亦不註宜詔命公卿招賢',
    });
    expect([8, 9, 10].map((n) => DANH_MUC_73_DUNG_SU_Q11[n - 1]?.tieuDeHan)).toEqual([
      '施恩封拜(襲爵受封同/)',
      '詔命公卿招賢',
      '舉正直',
    ]);
    expect(TO_HOP_KY_THAN_TRONG_PC14).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_14',
      maDungSuKy: ['Q11:SECTION_08', 'Q11:SECTION_10'],
      maNenBiChan: 'Q11:SECTION_09',
      scope: 'GIAO_HAI_KY_DA_KHOA_KHONG_SUY_HOAC',
    });
  });

  it('§8 và §10 đều có Kị gốc, còn chú Kị → §9 không chú Nên, không xóa nguồn', () => {
    const input = [coKy(8), tao(9), coKy(10)];
    const snapshot = JSON.stringify(input);
    const res = thuKernelPhoChuQ10Shadow(input);
    expect(lay(res.trangThai, 9)).toMatchObject({ chuNen: false, coNenGoc: true });
    expect(lay(res.trangThai, 8)).toMatchObject({ chuKy: true, coKyGoc: true });
    expect(lay(res.trangThai, 10)).toMatchObject({ chuKy: true, coKyGoc: true });
    expect(res.vetNenKy).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_14',
      maMucNguon: 'Q11:SECTION_09',
      lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON',
    });
    expect(JSON.stringify(input)).toBe(snapshot);
  });

  it('chỉ một Kị §8 hoặc §10: KHÔNG tự đoán phép OR rồi tước Nên §9', () => {
    for (const kyFirst of [true, false]) {
      const res = thuPhoChuNenKyQ10([
        kyFirst ? coKy(8) : tao(8),
        tao(9),
        kyFirst ? tao(10) : coKy(10),
      ]);
      expect(lay(res.trangThai, 9)?.chuNen).toBe(true);
      expect(res.vet.find((v) => v.maKhoan === 'Q10:PHO_CHU_14')?.lyDo).toBe('KHONG_DU_DIEU_KIEN');
    }
  });

  it('hai Kị gốc nhưng PC04 đã lược chú Kị thì KHÔNG dùng raw để chặn §9', () => {
    const res = thuPhoChuNenKyQ10([tao(8), tao(9), coKy(10)]);
    expect(lay(res.trangThai, 8)?.coKyGoc).toBe(true);
    expect(lay(res.trangThai, 8)?.chuKy).toBe(false);
    expect(lay(res.trangThai, 9)?.chuNen).toBe(true);
  });

  it('thiếu source/target hoặc nguồn chưa khóa thì không tạo Kị/Nên mới', () => {
    const missing = thuPhoChuNenKyQ10([coKy(8), tao(9)]);
    expect(lay(missing.trangThai, 9)?.chuNen).toBe(true);
    expect(missing.vet.find((v) => v.maKhoan === 'Q10:PHO_CHU_14')?.lyDo).toBe('CHUA_KHOA_NGU_CAN');

    const uncertain = thuPhoChuNenKyQ10([coKy(8), tao(9), coKy(10, { daKhoaNguon: false })]);
    expect(lay(uncertain.trangThai, 9)?.chuNen).toBe(true);
    expect(uncertain.vet.find((v) => v.maKhoan === 'Q10:PHO_CHU_14')?.lyDo).toBe(
      'CHUA_KHOA_NGU_CAN',
    );

    const noGroup = thuPhoChuNenKyQ10([tao(9)]);
    expect(noGroup.vet.some((v) => v.maKhoan === 'Q10:PHO_CHU_14')).toBe(false);
  });

  it('không thành một evaluator riêng và không thay verdict ngày; đổi thứ tự input bất biến', () => {
    const input = [coKy(8), tao(9), coKy(10)];
    const first = thuKernelPhoChuQ10Shadow(input);
    const second = thuKernelPhoChuQ10Shadow([...input].reverse());
    expect(lay(first.trangThai, 9)?.chuNen).toBe(false);
    expect(lay(second.trangThai, 9)?.chuNen).toBe(false);
    expect(first).not.toHaveProperty('ngayTot');
    expect(first).not.toHaveProperty('duDieuKienChonNgay');
  });
});
