import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';

import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';

const d = (n: number, overrides: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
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

const theoKy = (n: number, overrides: Partial<DuKienPhoChuQ10> = {}) =>
  d(n, {
    phepCan: 'THEO_KY_KHONG_THEO_NEN',
    theoKyKhongTheoNghi: true,
    ...overrides,
  });

const motViec = (res: ReturnType<typeof thuKernelPhoChuQ10Shadow>, n: number) =>
  res.trangThai.find((item) => item.maMucNguon === d(n).maMucNguon);

describe('D4: một kernel phô chú Q10 SHADOW, dùng source IDs Q11 và trace thống nhất', () => {
  it('PC05 → PC12: Cầu phúc cân bằng không Kị làm Cầu tự không chú Kị, không suy chiều ngược', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((item) => item.so === 12)?.nguyenVanHan).toBe(
      '凡吉凶相抵不註忌祈福亦不註忌求嗣',
    );
    const result = thuKernelPhoChuQ10Shadow([
      d(2, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
      theoKy(3),
    ]);
    expect(motViec(result, 2)?.chuKy).toBe(false);
    expect(motViec(result, 3)).toMatchObject({ coKyGoc: true, chuKy: false });
    expect(result.vetLienThong).toContainEqual({
      maKhoanQ10: 'Q10:PHO_CHU_12',
      maDungSuNguon: 'Q11:CAU_PHUC',
      maDungSuDich: 'Q11:CAU_TU',
      ketQua: 'LUOC_CHU_KY',
    });
    const reverse = thuKernelPhoChuQ10Shadow([
      theoKy(2),
      d(3, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
    ]);
    expect(motViec(reverse, 2)?.chuKy).toBe(true);
    expect(motViec(reverse, 3)?.chuKy).toBe(false);
  });

  it('PC05 -> PC22: không chú Kị Khai thị => Giao dịch/Nạp tài cũng không chú Kị', () => {
    const input = [d(51, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }), theoKy(52), theoKy(53)];
    const res = thuKernelPhoChuQ10Shadow(input);
    expect(res.phamVi).toBe('SHADOW_Q10_PC02_11_VA_19_22_24_25');
    expect(motViec(res, 51)).toMatchObject({ chuNen: false, chuKy: false });
    expect(motViec(res, 52)).toMatchObject({ coKyGoc: true, chuKy: false });
    expect(motViec(res, 53)).toMatchObject({ coKyGoc: true, chuKy: false });
    expect(res.vetNenKy.some((e) => e.maKhoan === 'Q10:PHO_CHU_05')).toBe(true);
    expect(
      res.vetLienThong.filter(
        (e) => e.maKhoanQ10 === 'Q10:PHO_CHU_22' && e.ketQua === 'LUOC_CHU_KY',
      ),
    ).toHaveLength(2);
    expect(input[1]?.chuKy).toBe(true);
  });

  it('PC19: di chuyển cân bằng không Kị -> an giường không Kị, nhưng giữ Kị đặc biệt', () => {
    const resolved = thuKernelPhoChuQ10Shadow([
      d(29, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
      theoKy(31),
    ]);
    expect(motViec(resolved, 31)?.chuKy).toBe(false);
    const blocked = thuKernelPhoChuQ10Shadow([
      d(29, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
      theoKy(31, { ducVanKy: true }),
    ]);
    expect(motViec(blocked, 31)?.chuKy).toBe(true);
    expect(blocked.vetLienThong.some((e) => e.ketQua === 'GIU_KY_CHUYEN_BIET')).toBe(true);
  });

  it('PC24: mục dưỡng -> nạp súc qua SECTION_69/70, không tạo chung một hoạt động', () => {
    const res = thuKernelPhoChuQ10Shadow([
      d(69, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
      theoKy(70),
    ]);
    expect(motViec(res, 69)?.chuKy).toBe(false);
    expect(motViec(res, 70)).toMatchObject({
      maMucNguon: 'Q11:SECTION_70',
      coKyGoc: true,
      chuKy: false,
    });
  });

  it('PC25: cân bằng CÓ Nên An táng giữ Nên để lược Kị Khải toản', () => {
    const res = thuKernelPhoChuQ10Shadow([
      d(72, { phepCan: 'CAT_HUNG_CAN_BANG_CO_NEN' }),
      theoKy(73),
    ]);
    expect(motViec(res, 72)?.chuNen).toBe(true);
    expect(motViec(res, 73)).toMatchObject({ coKyGoc: true, chuKy: false });
    expect(res.vetNenKy).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_25',
      maMucNguon: 'Q11:SECTION_72',
      lyDo: 'CAT_HUNG_CAN_CO_NEN_RIENG',
    });
    expect(res.vetLienThong).toContainEqual({
      maKhoanQ10: 'Q10:PHO_CHU_25',
      maDungSuNguon: 'Q11:AN_TANG',
      maDungSuDich: 'Q11:KHAI_TOAN',
      ketQua: 'LUOC_CHU_KY',
    });
  });

  it('PC07 sử dụng cùng trạng thái nguồn trước các quan hệ canonical khác', () => {
    const res = thuKernelPhoChuQ10Shadow(
      [theoKy(1), d(2), d(3)],
      [{ maKhoan: 'Q10:PHO_CHU_07', daKhoaNguCan: true }],
    );
    expect(motViec(res, 2)?.chuNen).toBe(false);
    expect(motViec(res, 3)?.chuNen).toBe(false);
    expect(res.vetNenKy.some((v) => v.maKhoan === 'Q10:PHO_CHU_07')).toBe(true);
  });

  it('nguồn chưa khóa không được lược Kị liên thông và không được sinh target giả', () => {
    const res = thuKernelPhoChuQ10Shadow([
      d(51, { daKhoaNguon: false, phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
      theoKy(52),
    ]);
    expect(motViec(res, 52)?.chuKy).toBe(true);
    expect(motViec(res, 53)).toBeUndefined();
    expect(res.vetLienThong.some((v) => v.ketQua === 'THIEU_TRANG_THAI_DA_KHOA')).toBe(true);
  });

  it('không coi không chú Kị là ngày tốt/xấu hay phép chọn ngày', () => {
    const res = thuKernelPhoChuQ10Shadow([
      d(51, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
      theoKy(52),
    ]);
    expect(res).not.toHaveProperty('xepLoai');
    expect(res).not.toHaveProperty('khaNangTuyenChon');
    expect(res).not.toHaveProperty('duDieuKien');
    expect(res.trangThai.find((item) => item.maMucNguon === 'Q11:SECTION_52')?.coKyGoc).toBe(true);
  });

  it('đổi thứ tự input không đổi trạng thái cuối, không mutate input', () => {
    const input = [d(51, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }), theoKy(52), theoKy(53)];
    const original = JSON.stringify(input);
    const first = thuKernelPhoChuQ10Shadow(input);
    const second = thuKernelPhoChuQ10Shadow([...input].reverse());
    const keyed = (res: ReturnType<typeof thuKernelPhoChuQ10Shadow>) =>
      [...res.trangThai].sort((a, b) => a.maMucNguon.localeCompare(b.maMucNguon));
    expect(keyed(first)).toEqual(keyed(second));
    expect(JSON.stringify(input)).toBe(original);
  });
});
