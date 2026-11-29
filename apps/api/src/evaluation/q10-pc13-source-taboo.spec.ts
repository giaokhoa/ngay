import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  DuKienPhoChuQ10,
  QUAN_HE_CHAN_NEN_Q10,
  thuPhoChuNenKyQ10,
} from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';

const dauVao = (so: number, changes: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
  maMucNguon: `Q11:SECTION_${String(so).padStart(2, '0')}`,
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: true,
  phepCan: 'CAT_THANG_HUNG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: false,
  ...changes,
});

const ky = (so: number) =>
  dauVao(so, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true });

describe('Q10 khoản 13: Kị 詔命公卿招賢 → không ghi Nên 施恩封拜/舉正直', () => {
  it('khóa câu nguồn PC13 và heading Q11 nguyên văn, không tự thêm 3 hoạt động', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((x) => x.so === 13)).toMatchObject({
      trangViet: 836,
      trangHan: ['74b'],
      nguyenVanHan: '凡忌詔命公卿招賢不註宜施恩封拜舉正直襲爵受封',
    });
    expect([8, 9, 10].map((n) => DANH_MUC_73_DUNG_SU_Q11[n - 1]?.tieuDeHan)).toEqual([
      '施恩封拜(襲爵受封同/)',
      '詔命公卿招賢',
      '舉正直',
    ]);
    expect(QUAN_HE_CHAN_NEN_Q10.find((rule) => rule.maKhoan === 'Q10:PHO_CHU_13')).toMatchObject({
      canNguCanNgayRieng: false,
      maKyNguon: 'Q11:SECTION_09',
      maNenBiChan: ['Q11:SECTION_08', 'Q11:SECTION_10'],
    });
  });

  it('source §9 đã Kị, §8/10 đang Nên → chỉ xóa chú Nên, giữ Nên gốc', () => {
    const original = [ky(9), dauVao(8), dauVao(10)];
    const snapshot = JSON.stringify(original);
    const output = thuKernelPhoChuQ10Shadow(original);
    expect(output.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_08')).toMatchObject({
      chuNen: false,
      coNenGoc: true,
    });
    expect(output.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_10')).toMatchObject({
      chuNen: false,
      coNenGoc: true,
    });
    expect(output.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_09')).toMatchObject({
      coKyGoc: true,
      chuKy: true,
    });
    expect(
      output.vetNenKy.filter(
        (v) => v.maKhoan === 'Q10:PHO_CHU_13' && v.lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON',
      ),
    ).toHaveLength(2);
    expect(JSON.stringify(original)).toBe(snapshot);
  });

  it('nguồn có Kị gốc nhưng phô chú đã không ghi Kị → không suy chặn Nên', () => {
    const output = thuPhoChuNenKyQ10([dauVao(9), dauVao(8), dauVao(10)]);
    expect(output.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_08')?.chuNen).toBe(true);
    expect(output.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_10')?.chuNen).toBe(true);
    expect(output.vet.filter((v) => v.maKhoan === 'Q10:PHO_CHU_13').map((v) => v.lyDo)).toEqual([
      'KHONG_DU_DIEU_KIEN',
      'KHONG_DU_DIEU_KIEN',
    ]);
  });

  it('không source-lock, hoặc vắng source/target → không sinh fact thay thế', () => {
    const unverified = thuPhoChuNenKyQ10([ky(9), dauVao(8, { daKhoaNguon: false }), dauVao(10)]);
    expect(unverified.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_08')?.chuNen).toBe(true);
    expect(
      unverified.vet.some((v) => v.maKhoan === 'Q10:PHO_CHU_13' && v.lyDo === 'CHUA_KHOA_NGU_CAN'),
    ).toBe(true);

    const missing = thuPhoChuNenKyQ10([ky(9)]);
    expect(missing.trangThai).toHaveLength(1);
    expect(missing.vet.filter((v) => v.maKhoan === 'Q10:PHO_CHU_13')).toHaveLength(2);
  });

  it('PC14 không được suy đảo PC13 chỉ vì Kị một trong hai việc nguồn', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((x) => x.so === 14)?.nguyenVanHan).toBe(
      '凡忌施恩封拜舉正直襲爵受封亦不註宜詔命公卿招賢',
    );
    const output = thuPhoChuNenKyQ10([dauVao(9), ky(8), dauVao(10)]);
    expect(output.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_09')?.chuNen).toBe(true);
    expect(output.vet.find((v) => v.maKhoan === 'Q10:PHO_CHU_14')?.lyDo).toBe('KHONG_DU_DIEU_KIEN');
  });
});
