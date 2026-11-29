import { describe, expect, it } from 'vitest';

import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import { NguCanPhoChuQ10, thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';

const row = (n: number, add: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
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
  ...add,
});

describe('D4 Q10: one typed source-evidence context, not one positional arg per clause', () => {
  it('cùng một context điều phối PC07/15/16/27, giữ raw data và tách các traces', () => {
    const input = [
      row(1, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true }),
      row(2),
      row(3),
      row(6),
      row(12),
      row(71),
      row(72),
      row(73),
    ];
    const context: Readonly<NguCanPhoChuQ10> = Object.freeze({
      nguCan: Object.freeze([{ maKhoan: 'Q10:PHO_CHU_07' as const, daKhoaNguCan: true }]),
      doiNhan: Object.freeze([{ maKhoan: 'Q10:PHO_CHU_15' as const, daKhoaVangVong: true }]),
      nguyetYemPC16: Object.freeze({
        maKhoan: 'Q10:PHO_CHU_16',
        tinhTrang: 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN',
      }),
      ngayKhaiPC27: Object.freeze({
        maKhoan: 'Q10:PHO_CHU_27',
        tinhTrang: 'DA_XAC_MINH_NGAY_KHAI',
      }),
    });
    const beforeInput = JSON.stringify(input);
    const beforeContext = JSON.stringify(context);
    const out = thuKernelPhoChuQ10Shadow(input, context);
    const find = (n: number) => out.trangThai.find((item) => item.maMucNguon === row(n).maMucNguon);

    expect(find(2)?.chuNen).toBe(false);
    expect(find(3)?.chuNen).toBe(false);
    expect(find(6)?.chuNen).toBe(false);
    for (const n of [71, 72, 73]) {
      expect(find(n)).toMatchObject({ chuNen: false, coNenGoc: true });
    }
    expect(
      out.vetNenKy.filter(
        (x) => x.maKhoan === 'Q10:PHO_CHU_07' && x.lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON',
      ),
    ).toHaveLength(2);
    expect(out.vetNguCanPC16[0]?.maKhoan).toBe('Q10:PHO_CHU_16');
    expect(out.vetKhaiNhatPC27).toHaveLength(3);
    expect(out.vetDoiNhanNen.map((x) => x.maKhoan)).toEqual(['Q10:PHO_CHU_15', 'Q10:PHO_CHU_16']);
    expect(out).not.toHaveProperty('xepLoai');
    expect(JSON.stringify(input)).toBe(beforeInput);
    expect(JSON.stringify(context)).toBe(beforeContext);
  });

  it('không cấp context: mọi clause cần date proof đều không tự kích hoạt', () => {
    const out = thuKernelPhoChuQ10Shadow([row(6), row(12), row(71)]);
    expect(out.vetNguCanPC16).toEqual([]);
    expect(out.vetKhaiNhatPC27).toEqual([]);
    expect(out.vetDoiNhanNen).toEqual([]);
    expect(out.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_71')?.chuNen).toBe(true);
  });
});
