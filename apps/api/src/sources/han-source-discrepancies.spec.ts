import { describe, expect, it } from 'vitest';

import { SAI_KHAC_NGUON_HAN, laySaiKhacNguonHan } from './han-source-discrepancies';

describe('Hán source discrepancy registry', () => {
  it('uses unique stable IDs', () => {
    const ids = SAI_KHAC_NGUON_HAN.map((item) => item.ma);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('pins every discrepancy to a book and Hán anchor', () => {
    for (const item of SAI_KHAC_NGUON_HAN) {
      expect(item.quyen).toBeGreaterThan(0);
      expect(item.muc.length).toBeGreaterThan(0);
      expect(item.anchorHan).toContain('KR3g0051_WYG_');
      expect(item.chinhSachProduction.length).toBeGreaterThan(0);
    }
  });

  it('PC30 keeps literal Vietnamese Nguyệt kiến apart from original Hán 月厭', () => {
    const d = laySaiKhacNguonHan('Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM');
    expect(d).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 10,
      muc: '鋪註條例・第30款',
      anchorHan: 'KR3g0051_WYG_010-77a',
    });
    expect(d?.moTa).toContain('Nguyệt kiến');
    expect(d?.moTa).toContain('月厭');
    expect(d?.chinhSachProduction).toContain('Không chạy phép xóa Kị');
  });

  it('Q10 PC31 exact seventh-month Mậu Thân omission is not patched into Việt p837', () => {
    expect(laySaiKhacNguonHan('Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 10,
      muc: '鋪註條例・第31款',
      anchorHan: 'KR3g0051_WYG_010-77a',
    });
    expect(laySaiKhacNguonHan('Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN')?.moTa).toContain(
      'BẢY cặp',
    );
  });

  it('registers Hán-only Q10 PC23 without fabricating the omitted Việt translation', () => {
    expect(laySaiKhacNguonHan('Q10_PHO_CHU_PC23_VIET_OMISSION')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 10,
      muc: '鋪註條例・第23款',
      anchorHan: 'KR3g0051_WYG_010-76a',
    });
    expect(laySaiKhacNguonHan('Q10_PHO_CHU_PC23_VIET_OMISSION')?.chinhSachProduction).toContain(
      'chặn source admission',
    );
  });

  it('registers the Q11 Trang trí tường missing Bình nhật discrepancy explicitly', () => {
    expect(laySaiKhacNguonHan('Q11_TRANG_TRI_TUONG_VIET_THIEU_BINH_NHAT')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '修飾垣墻',
    });
  });

  it('registers the Q11 Giải trừ extra Thiên Nguyện discrepancy explicitly', () => {
    expect(laySaiKhacNguonHan('Q11_GIAI_TRU_VIET_THEM_THIEN_NGUYEN')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '解除',
    });
  });

  it('registers the Q11 Tế tự missing Phúc Sinh discrepancy explicitly', () => {
    expect(laySaiKhacNguonHan('Q11_TE_TU_VIET_THIEU_PHUC_SINH')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '祭祀',
    });
  });

  it('registers the Q11 Quan đới Bế nhật discrepancy explicitly', () => {
    expect(laySaiKhacNguonHan('Q11_QUAN_DAI_VIET_THEM_BE_NHAT')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '冠帶',
    });
  });

  it('pins exact Hán Q11 §62 破屋壊垣 glyph distinct from legacy/Q10 破屋壞垣', () => {
    expect(laySaiKhacNguonHan('Q11_PHA_NHA_GLYPH_HUAI')).toMatchObject({
      loai: 'TRANSCRIPTION_GLYPH',
      quyen: 11,
      muc: '破屋壊垣',
      anchorHan: 'KR3g0051_WYG_011-23a',
    });
    expect(laySaiKhacNguonHan('Q11_PHA_NHA_GLYPH_HUAI')?.chinhSachProduction).toContain(
      'không gộp ngầm',
    );
  });

  it('keeps the Q11 §63 伐木 original 月厭 Ji missing from Vietnamese p860', () => {
    expect(laySaiKhacNguonHan('Q11_CHAT_CAY_VIET_THIEU_NGUYET_YEM')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '伐木',
      anchorHan: 'KR3g0051_WYG_011-23b',
    });
    expect(laySaiKhacNguonHan('Q11_CHAT_CAY_VIET_THIEU_NGUYET_YEM')?.chinhSachProduction).toContain(
      'không sửa giả bản Việt',
    );
  });

  it('registers the known Q11 月厭 discrepancy explicitly', () => {
    expect(laySaiKhacNguonHan('Q11_XUAT_HANH_NGUYET_YEM')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '行幸遣使〈出行同〉',
    });
  });

  it('registers exact Tập II omissions and the Q36 TOC typo', () => {
    expect(laySaiKhacNguonHan('Q34_THOI_KHAC_PHUONG_VI_DO_OMITTED')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 34,
      muc: '時刻方位圖',
    });
    expect(laySaiKhacNguonHan('Q35_QIMEN_SANYUAN_OMITTED')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 35,
      muc: '竒門三元',
    });
    expect(laySaiKhacNguonHan('Q36_LUC_DAO_TOC_THIEN_DAO')).toMatchObject({
      loai: 'VIET_TOC_TIEU_DE',
      quyen: 36,
      muc: '六道',
    });
  });

  it('source-locks the three 己→巳 annual-table transcription errors with exact Việt rows', () => {
    expect(
      SAI_KHAC_NGUON_HAN.filter((item) => /Q1[567]_KY_/.test(item.ma)).map((item) => item.quyen),
    ).toEqual([15, 16, 17]);
  });

  it('registers Q7/Q32 Ngũ Bất Ngộ source tension and Q32 transcription defects', () => {
    expect(laySaiKhacNguonHan('Q7_NGU_BAT_NGO_COMMENTARY_VS_Q32_TABLE')).toMatchObject({
      loai: 'INTERNAL_SOURCE_TENSION',
      quyen: 7,
      muc: '五不遇',
    });
    expect(laySaiKhacNguonHan('Q32_KY_HOI_KANRIPO_JI_AS_SI')).toMatchObject({
      loai: 'TRANSCRIPTION_GLYPH',
      quyen: 32,
      muc: '六十日時辰定局・己亥日',
    });
    expect(laySaiKhacNguonHan('Q32_NHAM_TY_KANRIPO_ROW_OMITTED')).toMatchObject({
      loai: 'TRANSCRIPTION_OMISSION',
      quyen: 32,
      muc: '六十日時辰定局・壬子日',
    });
  });

  it('registers source/transcription corrections instead of silently normalizing them', () => {
    expect(new Set(SAI_KHAC_NGUON_HAN.map((item) => item.loai))).toEqual(
      new Set([
        'VIET_HAN_NOI_DUNG',
        'VIET_TOC_TIEU_DE',
        'TRUYEN_BAN',
        'TRANSCRIPTION_GLYPH',
        'TRANSCRIPTION_OMISSION',
        'INTERNAL_SOURCE_TENSION',
        'SOURCE_CORRECTION',
      ]),
    );
  });
});
