import { describe, expect, it } from 'vitest';

import { kiemTraMucNguonHiepKy } from './hiep-ky-section';
import {
  DE_MUC_BIEN_NGUY_Q36,
  MENH_DE_BI_BAC_BO_Q36,
  MUC_NGUON_BIEN_NGUY_01,
  kiemTraDanhMucBienNguyQ36,
  thamTraMenhDeTheoQ36,
} from './hiep-ky-q36-bien-nguy';

describe('Q36 辨訛 — anti-oracle KHÔNG phải factor list', () => {
  it('khóa 27 headings Hán và 26 mục Việt, chỉ mục 17 gộp hai phần', () => {
    expect(kiemTraDanhMucBienNguyQ36()).toEqual([]);
    expect(DE_MUC_BIEN_NGUY_Q36).toHaveLength(27);
    expect(DE_MUC_BIEN_NGUY_Q36.map((i) => i.soHan)).toEqual(
      Array.from({ length: 27 }, (_, idx) => idx + 1),
    );
    expect(DE_MUC_BIEN_NGUY_Q36[16]).toMatchObject({
      tenHan: '章光',
      soMucViet: 17,
    });
    expect(DE_MUC_BIEN_NGUY_Q36[17]).toMatchObject({
      tenHan: '五合五離',
      soMucViet: 17,
    });
    expect(DE_MUC_BIEN_NGUY_Q36[18]?.soMucViet).toBe(18);
  });

  it('mục 六道 không bị biến thành mục “Thiên đạo” do typo TOC Việt', () => {
    expect(DE_MUC_BIEN_NGUY_Q36[24]).toMatchObject({
      ma: 'Q36:BIEN_NGUY_25',
      tenHan: '六道',
      soMucViet: 24,
      trangHanToc: '3a',
      trangHanThanBai: '54a',
    });
    expect(DE_MUC_BIEN_NGUY_Q36.some((item) => item.tenHan === '天道')).toBe(false);
  });

  it('nhìn thấy tên trong Q36 không có nghĩa tác phẩm cho phép tạo factor mới', () => {
    const names = DE_MUC_BIEN_NGUY_Q36.map((item) => item.tenHan);
    expect(names).toContain('天狗');
    expect(names).toContain('紅沙');
    expect(names).toContain('五合五離');
    expect(MENH_DE_BI_BAC_BO_Q36.map((item) => item.maMenhDe)).not.toContain('天狗');
    expect(MENH_DE_BI_BAC_BO_Q36.map((item) => item.maMenhDe)).not.toContain('五合五離');
  });

  it('không gán trạng thái đã khóa nghĩa cho 26 headings chưa duyệt từng thân bài', () => {
    expect(
      DE_MUC_BIEN_NGUY_Q36.filter((item) => item.trangThai === 'DA_KHOA_NGU_NGHIA'),
    ).toHaveLength(1);
    expect(DE_MUC_BIEN_NGUY_Q36[0]?.trangThai).toBe('DA_KHOA_NGU_NGHIA');
    expect(DE_MUC_BIEN_NGUY_Q36.slice(1).every((i) => i.trangThai === 'DA_DINH_VI')).toBe(true);
  });

  it('khóa nghĩa một mệnh đề bị bác với hai nguồn, không blacklist cả hôn nhân', () => {
    expect(kiemTraMucNguonHiepKy(MUC_NGUON_BIEN_NGUY_01)).toEqual([]);
    expect(MUC_NGUON_BIEN_NGUY_01.ma).toBe('Q36:BIEN_NGUY_01');
    expect(MUC_NGUON_BIEN_NGUY_01.thamChieu).toMatchObject([
      { tap: 2, quyen: 36, trang: 895, daXacMinh: true },
      { quyen: 36, muc: '男女合婚大利月', daXacMinh: true },
    ]);
    expect(thamTraMenhDeTheoQ36('THANG_DAI_LOI_HOP_HON')).toMatchObject({
      trangThai: 'BI_BAC_BO',
      nguon: 'Q36:BIEN_NGUY_01',
    });
    expect(thamTraMenhDeTheoQ36('CUOI_HOI_THEO_Q11')).toEqual({
      trangThai: 'CHUA_CO_PHAN_BAC_DUOC_KHOA',
    });
  });

  it('unknown không có nghĩa sách chấp thuận: guard không kết luận sai ngoài corpus đã khóa', () => {
    expect(thamTraMenhDeTheoQ36('PHA_VO_DAT_THEO_Q11')).toEqual({
      trangThai: 'CHUA_CO_PHAN_BAC_DUOC_KHOA',
    });
    expect(thamTraMenhDeTheoQ36('')).toEqual({
      trangThai: 'CHUA_CO_PHAN_BAC_DUOC_KHOA',
    });
  });

  it('pinned anchor các phần chỉ định vị trong thân Hán, không bịa page cho toàn bộ', () => {
    expect(DE_MUC_BIEN_NGUY_Q36[0]?.trangHanToc).toBe('1b');
    expect(DE_MUC_BIEN_NGUY_Q36[0]?.trangHanThanBai).toBe('4a');
    expect(DE_MUC_BIEN_NGUY_Q36[22]?.trangHanThanBai).toBe('50b');
    expect(DE_MUC_BIEN_NGUY_Q36[4]?.trangHanThanBai).toBeUndefined();
  });
});
