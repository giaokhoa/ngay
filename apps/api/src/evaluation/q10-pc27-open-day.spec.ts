import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import {
  CanCuKhaiNhatPC27,
  MUC_Q11_KHONG_CHU_NEN_PC27,
  thuKernelPhoChuQ10Shadow,
} from './q10-annotation-unified-shadow';

const item = (n: number, other: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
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
  ...other,
});

const c = (tinhTrang: CanCuKhaiNhatPC27['tinhTrang']): CanCuKhaiNhatPC27 => ({
  maKhoan: 'Q10:PHO_CHU_27',
  tinhTrang,
});

const thu = (entries: readonly DuKienPhoChuQ10[], tinhTrang: CanCuKhaiNhatPC27['tinhTrang']) =>
  thuKernelPhoChuQ10Shadow(entries, { ngayKhaiPC27: c(tinhTrang) });

describe('Q10 PC27 開日: chỉ xử lý lớp Nên đã rõ, không xóa Kị khi thiếu oracle 遇忌', () => {
  it('nguồn Q10 p837 WYG_010-76b, Q11 ba mục nguyên bản', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((x) => x.so === 27)).toMatchObject({
      trangViet: 837,
      trangHan: ['76b'],
      nguyenVanHan: '凡開日不註宜破土安葬啟攢亦不註忌遇忌則註',
    });
    expect(
      MUC_Q11_KHONG_CHU_NEN_PC27.map(
        (id) => DANH_MUC_73_DUNG_SU_Q11.find((x) => x.maMucNguon === id)?.tenHan,
      ),
    ).toEqual(['破土', '安葬', '啓攢']);
  });

  it('ngày Khai đã chứng thực: chỉ bỏ chú Nên ba việc, dữ kiện nguồn bất biến', () => {
    const input = [item(71), item(72), item(73)];
    const before = JSON.stringify(input);
    const out = thu(input, 'DA_XAC_MINH_NGAY_KHAI');
    expect(out.trangThai.map((x) => x.chuNen)).toEqual([false, false, false]);
    expect(out.trangThai.map((x) => x.coNenGoc)).toEqual([true, true, true]);
    expect(out.vetKhaiNhatPC27.map((x) => x.ketQua)).toEqual([
      'KHONG_CHU_NEN',
      'KHONG_CHU_NEN',
      'KHONG_CHU_NEN',
    ]);
    expect(out.vetKhaiNhatPC27.every((x) => x.chuKy === 'GIU_NGUYEN_CHUA_KHOA_NGOAI_LE_KY')).toBe(
      true,
    );
    expect(JSON.stringify(input)).toBe(before);
  });

  it('PC27 nói 遇忌則註: không tự xóa Kị mà nguồn đã xác minh', () => {
    const out = thu(
      [item(71, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true })],
      'DA_XAC_MINH_NGAY_KHAI',
    );
    expect(out.trangThai[0]).toMatchObject({
      coKyGoc: true,
      chuKy: true,
      chuNen: false,
    });
    expect(out.vetKhaiNhatPC27[0]?.chuKy).toBe('GIU_NGUYEN_CHUA_KHOA_NGOAI_LE_KY');
  });

  it('CHƯA xác minh ngày Khai: không suy kết luận Nên mới', () => {
    const out = thu([item(71), item(72)], 'CHUA_XAC_MINH');
    expect(out.trangThai.map((x) => x.chuNen)).toEqual([true, true]);
    expect(out.vetKhaiNhatPC27.map((x) => x.ketQua)).toEqual(
      Array.from({ length: 3 }, () => 'CHUA_XAC_MINH_NGAY_KHAI'),
    );
  });

  it('đã xác minh không là ngày Khai khác với unknown; cả hai không chặn', () => {
    const out = thu([item(71)], 'DA_XAC_MINH_KHONG_KHAI');
    expect(out.trangThai[0]?.chuNen).toBe(true);
    expect(out.vetKhaiNhatPC27[0]?.ketQua).toBe('DA_XAC_MINH_KHONG_PHAI_KHAI');
  });

  it('không tự sinh section vắng mặt hoặc sửa source chưa khóa', () => {
    const out = thu([item(71, { daKhoaNguon: false })], 'DA_XAC_MINH_NGAY_KHAI');
    expect(out.trangThai).toHaveLength(1);
    expect(out.trangThai[0]?.chuNen).toBe(true);
    expect(out.vetKhaiNhatPC27.map((x) => x.ketQua)).toEqual(
      Array.from({ length: 3 }, () => 'CHUA_KHOA_MUC_NGUON'),
    );
  });

  it('không tạo Nên khi không có chú Nên trong input đã cân', () => {
    const out = thu([item(71, { chuNen: false })], 'DA_XAC_MINH_NGAY_KHAI');
    expect(out.trangThai[0]?.chuNen).toBe(false);
    expect(out.vetKhaiNhatPC27[0]?.ketQua).toBe('KHONG_CO_CHU_NEN');
  });

  it('PC28 Tứ kị/Tứ cùng và ngoại lệ Kị PC27 chưa được bật', () => {
    const pc28 = DIEU_LE_PHO_CHU_Q10.find((x) => x.so === 28)?.nguyenVanHan;
    expect(pc28).toContain('四忌四窮止忌安葬');
    expect(pc28).toContain('鳴吠鳴吠對');
    const out = thu([item(71)], 'DA_XAC_MINH_NGAY_KHAI');
    expect(out).not.toHaveProperty('verdict');
    expect(out).not.toHaveProperty('ngayTot');
    expect(out.vetKhaiNhatPC27[0]?.chuKy).toBe('GIU_NGUYEN_CHUA_KHOA_NGOAI_LE_KY');
  });

  it('không truyền rule nếu không có context; reject enum giả', () => {
    const empty = thuKernelPhoChuQ10Shadow([item(71)]);
    expect(empty.vetKhaiNhatPC27).toEqual([]);
    expect(() =>
      thuKernelPhoChuQ10Shadow([item(71)], {
        ngayKhaiPC27: {
          maKhoan: 'Q10:PHO_CHU_27',
          tinhTrang: 'TU_DONG_TINH_NGAY' as never,
        },
      }),
    ).toThrow('Nguồn/điều kiện Q10 PC27 không hợp lệ');
  });
});
