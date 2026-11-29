import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import {
  LIEN_THONG_MUC_NGUON_Q10,
  KetQuaThuKernelPhoChuQ10,
  thuKernelPhoChuQ10Shadow,
} from './q10-annotation-unified-shadow';

const x = (n: number, props: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
  maMucNguon: `Q11:SECTION_${String(n).padStart(2, '0')}`,
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: true,
  phepCan: 'THEO_KY_KHONG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: true,
  ...props,
});
const canBang = (n: number, props: Partial<DuKienPhoChuQ10> = {}) =>
  x(n, {
    phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU',
    theoKyKhongTheoNghi: false,
    ...props,
  });
const tim = (out: KetQuaThuKernelPhoChuQ10, n: number) =>
  out.trangThai.find((row) => row.maMucNguon === x(n).maMucNguon);
const trace = (out: KetQuaThuKernelPhoChuQ10, khoan: string) =>
  out.vetLienThongMucNguon.filter((row) => row.maKhoan === khoan);

describe('Q10 PC17 và PC20: quan hệ 1→N trên source section Q11, không cần vertical mới', () => {
  it('nội dung Hán và đích Q11 khớp trực tiếp WYG, không chia/ghép tên', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((c) => c.so === 17)).toMatchObject({
      trangViet: 836,
      trangHan: ['75a'],
      nguyenVanHan: '凡吉凶相抵不註忌結婚姻亦不註忌冠帶納采問名嫁娶進人口如遇徳猶忌之日則仍註忌',
    });
    expect(DIEU_LE_PHO_CHU_Q10.find((c) => c.so === 20)).toMatchObject({
      trangViet: 836,
      trangHan: ['75b'],
      nguyenVanHan: '凡吉凶相抵不註忌解除亦不註忌整容剃頭整手足甲如遇徳猶忌之日則仍註忌',
    });
    const name = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]?.tenHan;
    expect([25, 18, 26, 27, 28].map(name)).toEqual([
      '結婚姻',
      '冠帶',
      '納采問名',
      '嫁娶',
      '進人口',
    ]);
    expect([32, 34, 35].map(name)).toEqual(['解除', '整容剃頭', '整手足甲']);
    expect(LIEN_THONG_MUC_NGUON_Q10).toHaveLength(2);
    expect(LIEN_THONG_MUC_NGUON_Q10[0]?.maMucDich).toHaveLength(4);
    expect(LIEN_THONG_MUC_NGUON_Q10[1]?.maMucDich).toHaveLength(2);
  });

  it('PC17: cân bằng không chú Kị Kết hôn nhân → bốn việc Nên/Kị riêng không chú Kị', () => {
    const data = [canBang(25), x(18), x(26), x(27), x(28)];
    const snapshot = JSON.stringify(data);
    const out = thuKernelPhoChuQ10Shadow(data);
    for (const n of [18, 26, 27, 28]) {
      expect(tim(out, n)).toMatchObject({ coKyGoc: true, chuKy: false });
    }
    expect(trace(out, 'Q10:PHO_CHU_17').map((row) => row.ketQua)).toEqual(
      Array.from({ length: 4 }, () => 'LUOC_CHU_KY'),
    );
    expect(tim(out, 25)?.chuKy).toBe(false);
    expect(JSON.stringify(data)).toBe(snapshot);
    expect(out).not.toHaveProperty('ngayTot');
  });

  it('PC17: gặp Đức vẫn Kị ở mục 嫁娶 thì giữ Kị chỉ mục đó', () => {
    const out = thuKernelPhoChuQ10Shadow([
      canBang(25),
      x(18),
      x(26),
      x(27, { ducVanKy: true }),
      x(28),
    ]);
    expect(tim(out, 27)).toMatchObject({ coKyGoc: true, chuKy: true });
    expect(tim(out, 26)?.chuKy).toBe(false);
    expect(
      trace(out, 'Q10:PHO_CHU_17').find((row) => row.maMucDich === 'Q11:SECTION_27')?.ketQua,
    ).toBe('GIU_KY_CHUYEN_BIET');
  });

  it('PC17: nếu nguồn vẫn Kị hoặc không có Kị gốc, không lan xóa Kị', () => {
    const sourceStillTaboo = thuKernelPhoChuQ10Shadow([x(25), x(18)]);
    expect(tim(sourceStillTaboo, 18)?.chuKy).toBe(true);
    expect(trace(sourceStillTaboo, 'Q10:PHO_CHU_17')[0]?.ketQua).toBe('DIEU_KIEN_NGUON_KHONG_KHOP');

    const noRawTaboo = thuKernelPhoChuQ10Shadow([
      canBang(25, { coKyGoc: false, chuKy: false }),
      x(18),
    ]);
    expect(tim(noRawTaboo, 18)?.chuKy).toBe(true);
  });

  it('PC20: cân bằng không Kị Giải trừ → không Kị chỉnh dung cắt tóc, sửa tay chân', () => {
    const out = thuKernelPhoChuQ10Shadow([canBang(32), x(34), x(35)]);
    expect(tim(out, 34)).toMatchObject({ coKyGoc: true, chuKy: false });
    expect(tim(out, 35)).toMatchObject({ coKyGoc: true, chuKy: false });
    expect(trace(out, 'Q10:PHO_CHU_20').map((row) => row.ketQua)).toEqual([
      'LUOC_CHU_KY',
      'LUOC_CHU_KY',
    ]);
    expect(out.vetLienThongMucNguon).toHaveLength(2);
  });

  it('PC20: không có nguồn, thiếu target, hoặc mục chưa khóa → không sinh dữ kiện', () => {
    expect(thuKernelPhoChuQ10Shadow([x(34), x(35)]).vetLienThongMucNguon).toEqual([]);
    const out = thuKernelPhoChuQ10Shadow([canBang(32), x(34, { daKhoaNguon: false })]);
    expect(tim(out, 34)?.chuKy).toBe(true);
    expect(tim(out, 35)).toBeUndefined();
    expect(trace(out, 'Q10:PHO_CHU_20').map((row) => row.ketQua)).toEqual([
      'THIEU_TRANG_THAI_DA_KHOA',
      'THIEU_TRANG_THAI_DA_KHOA',
    ]);
  });

  it('PC17/20 không tạo hiệu ứng chiều ngược, thứ tự input không thay kết luận', () => {
    const items = [x(25), x(18), x(32), x(34), canBang(35)];
    const first = thuKernelPhoChuQ10Shadow(items);
    const second = thuKernelPhoChuQ10Shadow([...items].reverse());
    expect(tim(first, 25)?.chuKy).toBe(true);
    expect(tim(first, 32)?.chuKy).toBe(true);
    const sort = (out: KetQuaThuKernelPhoChuQ10) =>
      [...out.trangThai].sort((a, b) => a.maMucNguon.localeCompare(b.maMucNguon));
    expect(sort(first)).toEqual(sort(second));
  });

  it('PC18 nhiều ngoại lệ hôn sự vẫn chưa bật do không thể rút gọn thành PC17 đảo chiều', () => {
    const pc18 = DIEU_LE_PHO_CHU_Q10.find((c) => c.so === 18)?.nguyenVanHan ?? '';
    expect(pc18).toContain('遇不將而不註忌嫁娶者亦仍註忌');
    expect(pc18).toContain('亥日厭對八專四忌四窮');
    expect(LIEN_THONG_MUC_NGUON_Q10.map((link) => link.maKhoan)).not.toContain('Q10:PHO_CHU_18');
  });
});
