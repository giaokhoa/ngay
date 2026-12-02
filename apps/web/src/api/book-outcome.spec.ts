import { describe, expect, it } from 'vitest';
import { kiemTraOutcomeNguonQ11ChuaDuKetLuan } from './book-outcome';

const reason = ['Q11_CHUA_KHOA_TOAN_BO_MENH_DE', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'];
const valid = {
  maDungSu: 'Q11:SECTION_12',
  ngayIso: '2026-11-29',
  ruleRevision:
    'Q10:48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5;Q11:b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
  trangThaiChungMinh: 'CHUA_KHOA_NGUON',
  phoChu: { loai: 'CHUA_KET_LUAN' },
  khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
  bangChung: {
    nguon: [],
    yeuTo: [],
    quyTacQ11: [],
    quyTacQ10: [],
    quyTacBiBoQua: [],
    thieuDauVao: [],
    gioiHanPhamVi: `SOURCE_ONLY_Q11_NOT_Q10_VERDICT: ${reason.join('; ')}`,
  },
};

describe('D1/D4 typed Q11 book outcome publication guard', () => {
  it('accepts only an explicit undecided canonical Q11 source result', () => {
    expect(kiemTraOutcomeNguonQ11ChuaDuKetLuan(valid, 'Q11:SECTION_12', '2026-11-29', reason)).toBe(
      true,
    );
  });

  it('rejects forged Yi/Ji, no-annotation, selection, partial Q10 proof and mismatched date/source', () => {
    for (const fake of [
      { ...valid, phoChu: { loai: 'NEN', quyTacQ10: [] } },
      { ...valid, phoChu: { loai: 'KY', quyTacQ10: [] } },
      { ...valid, phoChu: { loai: 'KHONG_CHU', lyDo: 'DA_KIEM_CHUNG_KHONG_GHI_CHU' } },
      { ...valid, khaNangTuyenChon: 'DU_DIEU_KIEN_TRONG_PHAM_VI' },
      { ...valid, khaNangTuyenChon: 'BI_LOAI_TRONG_PHAM_VI' },
      { ...valid, trangThaiChungMinh: 'DA_KHOA_TRONG_PHAM_VI' },
      { ...valid, ngayIso: '2026-11-30' },
      { ...valid, maDungSu: 'Q11:SECTION_13' },
      { ...valid, ruleRevision: 'arbitrary' },
      { ...valid, ruleRevision: 'Q10:' + '0'.repeat(64) + ';Q11:' + 'f'.repeat(64) },
      { ...valid, bangChung: { ...valid.bangChung, quyTacQ10: ['Q10:PHO_CHU_01'] } },
      { ...valid, bangChung: { ...valid.bangChung, gioiHanPhamVi: 'Oracle đã khóa' } },
      null,
    ]) {
      expect(
        kiemTraOutcomeNguonQ11ChuaDuKetLuan(fake, 'Q11:SECTION_12', '2026-11-29', reason),
      ).toBe(false);
    }
  });

  it('requires the exact Q10 blocker in the day/source gate, not just any undecided text', () => {
    expect(kiemTraOutcomeNguonQ11ChuaDuKetLuan(valid, 'Q11:SECTION_12', '2026-11-29', [])).toBe(
      false,
    );
    expect(
      kiemTraOutcomeNguonQ11ChuaDuKetLuan(
        valid,
        'Q11:SECTION_12',
        '2026-11-29',
        reason.slice(0, 1),
      ),
    ).toBe(false);
    expect(
      kiemTraOutcomeNguonQ11ChuaDuKetLuan(valid, 'Q11:SECTION_12', '2026-11-29', [
        ...reason,
        'UNKNOWN',
      ]),
    ).toBe(false);
  });
});
