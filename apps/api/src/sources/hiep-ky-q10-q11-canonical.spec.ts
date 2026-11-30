import { describe, expect, it } from 'vitest';

import { LoaiCongViec } from '../activities/activity-rule';
import {
  HO_SO_MUC_DUNG_SU_LIEN_KET,
  LIEN_KET_PHO_CHU_CANONICAL,
  MUC_DUNG_SU_LIEN_KET_Q10_Q11,
  kiemTraLienKetPhoChuCanonical,
  timMucDungSuQ11TheoHan,
} from './hiep-ky-q10-q11-canonical';
import { LIEN_THONG_DUNG_SU_Q10 } from './hiep-ky-q10-pho-chu';

const theoDieu = (n: number) =>
  LIEN_KET_PHO_CHU_CANONICAL.filter((link) => link.maKhoanQ10 === `Q10:PHO_CHU_${n}`);

describe('D1.3b — canonical Q11 + phép liên thông Q10 có phạm vi và ngoại lệ', () => {
  it('đưa 11 identity Q11 về một catalog với Việt/Hán, không tạo 11 evaluator', () => {
    expect(kiemTraLienKetPhoChuCanonical()).toEqual([]);
    expect(MUC_DUNG_SU_LIEN_KET_Q10_Q11).toHaveLength(11);
    expect(HO_SO_MUC_DUNG_SU_LIEN_KET).toHaveLength(11);
    expect(HO_SO_MUC_DUNG_SU_LIEN_KET.map((m) => m.trangThai)).toEqual(
      Array.from({ length: 11 }, () => 'DA_DOI_CHIEU_VIET_HAN'),
    );
    for (const item of HO_SO_MUC_DUNG_SU_LIEN_KET) {
      expect(item.quyen).toBe(11);
      expect(item.thamChieu.map((n) => n.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
      expect(item.maOracleTests).toBeUndefined();
    }
  });

  it('khóa alias 劵↔券, 般移↔移徙, 啓攢↔啟攢, không sinh activity mới', () => {
    expect(timMucDungSuQ11TheoHan('立劵交易')?.ma).toBe('Q11:LAP_KHE_UOC_GIAO_DICH');
    expect(timMucDungSuQ11TheoHan('立券交易')?.ma).toBe('Q11:LAP_KHE_UOC_GIAO_DICH');
    expect(timMucDungSuQ11TheoHan('般移')?.ma).toBe('Q11:BAN_DI');
    expect(timMucDungSuQ11TheoHan('移徙')?.ma).toBe('Q11:BAN_DI');
    expect(timMucDungSuQ11TheoHan('啟攢')?.ma).toBe('Q11:KHAI_TOAN');
    expect(timMucDungSuQ11TheoHan('啓攢')?.ma).toBe('Q11:KHAI_TOAN');
    expect(timMucDungSuQ11TheoHan('unknown')).toBeUndefined();
    expect(timMucDungSuQ11TheoHan('開市')?.maVerticalHienTai).toBe(LoaiCongViec.KHAI_TRUONG);
  });

  it('PC12: Cầu phúc cân bằng không Kị → Cầu tự không chú Kị, chỉ một chiều', () => {
    const links = theoDieu(12);
    expect(links).toHaveLength(1);
    expect(links[0]).toMatchObject({
      maDungSuNguon: 'Q11:CAU_PHUC',
      maDungSuDich: 'Q11:CAU_TU',
      dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      choPhepRuntime: false,
    });
    expect(timMucDungSuQ11TheoHan('祈福')?.maVerticalHienTai).toBe(LoaiCongViec.CAU_PHUC);
    // Both original Q11 §2 祈福 and §3 求嗣 are printed on Việt T1
    // p844 (PDF scan 851), even though Hán starts on 6a / 6b.
    expect(timMucDungSuQ11TheoHan('祈福')?.trangViet).toBe(844);
    expect(timMucDungSuQ11TheoHan('求嗣')?.trangViet).toBe(844);
    expect(timMucDungSuQ11TheoHan('求嗣')?.maVerticalHienTai).toBe(LoaiCongViec.CAU_TU);
  });

  it('Khai thị ↔ Khế ước ↔ Nạp tài là 6 hướng có ID canonical, không phải một mục mới', () => {
    const links = theoDieu(22);
    expect(links).toHaveLength(6);
    const ids = ['Q11:KHAI_THI', 'Q11:LAP_KHE_UOC_GIAO_DICH', 'Q11:NAP_TAI'];
    for (const id of ids) {
      expect(links.filter((item) => item.maDungSuNguon === id)).toHaveLength(2);
      expect(links.filter((item) => item.maDungSuDich === id)).toHaveLength(2);
    }
    expect(links.every((link) => link.dieuKien === 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY')).toBe(true);
    expect(links.every((link) => link.phep === 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN')).toBe(true);
  });

  it('Dời nhà ↔ An giường Q10 PC19 giữ điều kiện Gặp Đức vẫn Kị', () => {
    const links = theoDieu(19);
    expect(links).toHaveLength(2);
    expect(links.map((item) => item.maDungSuNguon)).toEqual(['Q11:BAN_DI', 'Q11:AN_GIUONG']);
    expect(links.map((item) => item.maDungSuDich)).toEqual(['Q11:AN_GIUONG', 'Q11:BAN_DI']);
    expect(links.every((link) => link.ngoaiLe === 'GAP_DUC_VAN_KY_THI_GIU_KY')).toBe(true);
  });

  it('Mục dưỡng ↔ Nạp súc Q10 PC24 không bị gộp thành một Dụng sự', () => {
    const links = theoDieu(24);
    expect(links).toHaveLength(2);
    expect(new Set(links.map((link) => link.maDungSuNguon))).toEqual(
      new Set(['Q11:MUC_DUONG', 'Q11:NAP_SUC']),
    );
    expect(new Set(links.map((link) => link.maDungSuDich))).toEqual(
      new Set(['Q11:MUC_DUONG', 'Q11:NAP_SUC']),
    );
  });

  it('An táng ↔ Khải toản Q10 PC25 có điều kiện Có Nên, không dùng điều kiện không Kị', () => {
    const links = theoDieu(25);
    expect(links).toHaveLength(2);
    expect(links.every((link) => link.dieuKien === 'CAT_HUNG_CAN_BANG_CO_NEN')).toBe(true);
    expect(links[0]?.maDungSuNguon).toBe('Q11:AN_TANG');
    expect(links[0]?.maDungSuDich).toBe('Q11:KHAI_TOAN');
    expect(links[1]?.maDungSuNguon).toBe('Q11:KHAI_TOAN');
    expect(links[1]?.maDungSuDich).toBe('Q11:AN_TANG');
  });

  it('13 hướng đều không được chạy khi chưa có oracle cho tổ hợp điều kiện Q10', () => {
    expect(LIEN_KET_PHO_CHU_CANONICAL).toHaveLength(13);
    expect(LIEN_KET_PHO_CHU_CANONICAL.every((item) => item.choPhepRuntime === false)).toBe(true);
    expect(new Set(LIEN_KET_PHO_CHU_CANONICAL.map((item) => item.maKhoanQ10))).toEqual(
      new Set([
        'Q10:PHO_CHU_12',
        'Q10:PHO_CHU_19',
        'Q10:PHO_CHU_22',
        'Q10:PHO_CHU_24',
        'Q10:PHO_CHU_25',
      ]),
    );
  });

  it('Q10 PC23 nhóm 開市立劵交易 chưa tự dịch thành một identity hoặc một điều kiện AND', () => {
    const raw = LIEN_THONG_DUNG_SU_Q10.filter((link) => link.maDieuLe === 'Q10:PHO_CHU_23');
    expect(raw).toHaveLength(1);
    expect(raw[0]?.nguonDungSuHan).toBe('開市立劵交易');
    expect(timMucDungSuQ11TheoHan('開市立劵交易')).toBeUndefined();
    expect(LIEN_KET_PHO_CHU_CANONICAL.some((link) => link.maKhoanQ10 === 'Q10:PHO_CHU_23')).toBe(
      false,
    );
  });
});
