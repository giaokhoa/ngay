import { describe, expect, it } from 'vitest';

import { kiemTraDanhMucNguonHiepKy } from './hiep-ky-section';
import {
  DIEU_LE_PHO_CHU_Q10,
  LIEN_THONG_DUNG_SU_Q10,
  MUC_NGUON_PHO_CHU_Q10,
  kiemTraMaTranPhoChuQ10,
} from './hiep-ky-q10-pho-chu';

const theoSo = (so: number) => DIEU_LE_PHO_CHU_Q10.find((item) => item.so === so);
const theoMa = (ma: string) => LIEN_THONG_DUNG_SU_Q10.filter((item) => item.maDieuLe === ma);

describe('Q10 鋪註條例 — inventory exact Việt T1 p835–837 / Hán WYG_010-73b..77a', () => {
  it('lưu 30 khoản 凡 và 1 khoản kết theo thứ tự, không đánh đồng thành 30 rules', () => {
    expect(kiemTraMaTranPhoChuQ10()).toEqual([]);
    expect(DIEU_LE_PHO_CHU_Q10).toHaveLength(31);
    expect(DIEU_LE_PHO_CHU_Q10.slice(0, 30).every((i) => i.nguyenVanHan.startsWith('凡'))).toBe(
      true,
    );
    expect(theoSo(31)?.nguyenVanHan).toMatch(/^二月甲戌.*諸事不忌$/);
    expect(DIEU_LE_PHO_CHU_Q10.map((i) => i.ma)).toEqual(
      Array.from({ length: 31 }, (_, idx) => `Q10:PHO_CHU_${String(idx + 1).padStart(2, '0')}`),
    );
  });

  it('giữ đúng 3 trang in Việt và các anchor Hán xuyên trang', () => {
    expect(DIEU_LE_PHO_CHU_Q10.map((i) => i.trangViet)).toEqual([
      ...Array.from({ length: 11 }, () => 835),
      ...Array.from({ length: 10 }, () => 836),
      ...Array.from({ length: 10 }, () => 837),
    ]);
    expect(theoSo(1)?.trangHan).toEqual(['73b']);
    expect(theoSo(18)?.trangHan).toEqual(['75a', '75b']);
    expect(theoSo(21)?.trangHan).toEqual(['75b', '76a']);
    expect(theoSo(22)?.trangHan).toEqual(['76a']);
    expect(theoSo(31)?.trangHan[0]).toBe('77a');
    expect(kiemTraDanhMucNguonHiepKy(MUC_NGUON_PHO_CHU_Q10)).toEqual([]);
    for (const muc of MUC_NGUON_PHO_CHU_Q10) {
      if (muc.ma === 'Q10:PHO_CHU_23') {
        expect(muc.trangThai).toBe('BI_CHAN_NGUON');
        expect(muc.thamChieu.map((ref) => ref.loaiNguon)).toEqual(['HAN_BAN']);
        expect(muc.saiKhacIds).toEqual(['Q10_PHO_CHU_PC23_VIET_OMISSION']);
        expect(muc.lyDoChan).toContain('bản Việt Tập I p837 lược');
      } else if (muc.ma === 'Q10:PHO_CHU_30') {
        expect(muc.trangThai).toBe('BI_CHAN_NGUON');
        expect(muc.thamChieu.map((ref) => ref.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
        expect(muc.saiKhacIds).toEqual(['Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM']);
        expect(muc.lyDoChan).toContain('Nguyệt kiến');
        expect(muc.lyDoChan).toContain('Nguyệt Yếm');
      } else if (muc.ma === 'Q10:PHO_CHU_31') {
        expect(muc.trangThai).toBe('BI_CHAN_NGUON');
        expect(muc.thamChieu.map((x) => x.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
        expect(muc.saiKhacIds).toEqual(['Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN']);
        expect(muc.lyDoChan).toContain('tháng bảy Mậu Thân');
      } else {
        expect(muc.trangThai).toBe('DA_DOI_CHIEU_VIET_HAN');
        expect(muc.thamChieu.map((ref) => ref.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
      }
      expect(muc.maOracleTests).toBeUndefined();
    }
  });

  it('PC23 chỉ có Hán WYG_010-76a; trang Việt 837 nằm giữa PC22 và PC24, không có câu 專忌', () => {
    expect(theoSo(22)?.nguyenVanHan).toContain('開市亦不註忌立劵交易納財');
    expect(theoSo(23)).toMatchObject({
      so: 23,
      trangViet: 837,
      trangHan: ['76a'],
      banDichViet: 'BI_LUOC_KHOAN',
      saiKhacIds: ['Q10_PHO_CHU_PC23_VIET_OMISSION'],
    });
    expect(theoSo(23)?.nguyenVanHan).toBe(
      '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌',
    );
    expect(theoSo(24)?.nguyenVanHan).toContain('牧養亦不註忌納畜');
    const pc23 = MUC_NGUON_PHO_CHU_Q10.find((row) => row.ma === 'Q10:PHO_CHU_23')!;
    expect(pc23.thamChieu).toHaveLength(1);
    expect(pc23.thamChieu[0]?.ghiChu).toBe('WYG_010-76a');
    expect(kiemTraDanhMucNguonHiepKy([pc23])).toEqual([]);
  });

  it('PC30 Hán 月厭 is not the Vietnamese p837 Nguyệt kiến; source admission stays blocked', () => {
    expect(theoSo(30)).toMatchObject({
      ma: 'Q10:PHO_CHU_30',
      so: 30,
      trangViet: 837,
      trangHan: ['77a'],
      saiKhacIds: ['Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM'],
      nguyenVanHan: '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日',
    });
    const source = MUC_NGUON_PHO_CHU_Q10[29]!;
    expect(source.trangThai).toBe('BI_CHAN_NGUON');
    expect(source.thamChieu.map((x) => x.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
    expect(source.lyDoChan).toContain('Nguyệt kiến');
    expect(source.lyDoChan).toContain('Nguyệt Yếm');
    expect(source.maOracleTests).toBeUndefined();
  });

  it('không làm mất hai ngoại lệ giữ Kị sau khi cát thắng hoặc cân bằng', () => {
    expect(theoSo(4)?.nguyenVanHan).toContain('遇徳猶忌');
    expect(theoSo(5)?.nguyenVanHan).toContain('遇徳猶忌');
    expect(theoSo(6)?.nguyenVanHan).toContain('從忌不從宜');
    expect(theoSo(23)?.nguyenVanHan).toContain('專忌');
    expect(theoSo(18)?.nguyenVanHan).toContain('亥日厭對八專四忌四窮');
    expect(theoSo(18)?.nguyenVanHan).toContain('止註所忌之事其不忌者仍不註忌');
  });

  it('chuẩn hóa mối quan hệ Khai thị–Giao dịch–Nạp tài theo Q10 khoản 22', () => {
    const links = theoMa('Q10:PHO_CHU_22');
    expect(links).toHaveLength(3);
    expect(links.map((x) => x.nguonDungSuHan)).toEqual(['開市', '立劵交易', '納財']);
    for (const link of links) {
      expect(link.dichDungSuHan).toHaveLength(2);
      expect(link.dichDungSuHan).not.toContain(link.nguonDungSuHan);
      expect(link.dieuKien).toBe('KHONG_CHU_KY_DO_CAN_BANG');
      expect(link.choPhepRuntime).toBe(false);
    }
    expect(theoSo(22)?.nguyenVanHan).toContain('開市立劵交易');
  });

  it('giữ quan hệ hai chiều di chuyển–an giường và mục dưỡng–nạp súc', () => {
    expect(theoMa('Q10:PHO_CHU_19').map((x) => x.nguonDungSuHan)).toEqual(['般移', '安牀']);
    expect(theoMa('Q10:PHO_CHU_24').map((x) => x.nguonDungSuHan)).toEqual(['牧養', '納畜']);
    expect(theoMa('Q10:PHO_CHU_19')[0]?.dichDungSuHan).toEqual(['安牀']);
    expect(theoMa('Q10:PHO_CHU_19')[1]?.dichDungSuHan).toEqual(['般移']);
  });

  it('không đánh đồng điều kiện an táng/cải táng Q10 khoản 25 với cân bằng không Kị thông thường', () => {
    const links = theoMa('Q10:PHO_CHU_25');
    expect(links).toHaveLength(2);
    expect(links.every((l) => l.dieuKien === 'CO_NEN_KHI_CAN_BANG')).toBe(true);
    expect(links.map((l) => l.nguonDungSuHan)).toEqual(['安葬', '啟攢']);
    expect(theoSo(25)?.nguyenVanHan).toContain('有宜安葬不註忌啟攢');
  });

  it('giữ phép khác loại: đổi tên mục, ngày chỉ Kị chuyên biệt, ngày ngoại lệ', () => {
    expect(theoSo(15)?.loai).toBe('DOI_MUC_CHU');
    expect(theoSo(15)?.nguyenVanHan).toContain('遇往亡則改宣為布');
    expect(theoSo(27)?.nguyenVanHan).toContain('遇忌則註');
    expect(theoSo(28)?.nguyenVanHan).toContain('止忌安葬');
    expect(theoSo(31)?.loai).toBe('NGAY_NGOAI_LE');
  });

  it('liên hệ raw Hán và Q11 chưa đủ canonical là inventory, không phải runtime rule', () => {
    expect(LIEN_THONG_DUNG_SU_Q10.length).toBeGreaterThanOrEqual(14);
    expect(LIEN_THONG_DUNG_SU_Q10.every((link) => link.choPhepRuntime === false)).toBe(true);
    expect(theoMa('Q10:PHO_CHU_23')[0]?.nguonDungSuHan).toBe('開市立劵交易');
    expect(theoMa('Q10:PHO_CHU_23')[0]?.dichDungSuHan).toContain('開倉庫出貨財');
  });
});
