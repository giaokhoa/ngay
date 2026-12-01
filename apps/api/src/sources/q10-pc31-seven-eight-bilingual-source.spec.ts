import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { doiChieuUngVienNguonPC29PC31TheoNgay } from '../evaluation/q10-pc29-pc31-source-candidates';
import { SachHiepKyController } from './book-public.controller';
import { laySaiKhacNguonHan } from './han-source-discrepancies';
import {
  CAP_NGAY_PC31_BAN_VIET,
  DIEU_LE_PHO_CHU_Q10,
  MUC_NGUON_PHO_CHU_Q10,
  kiemTraMaTranPhoChuQ10,
} from './hiep-ky-q10-pho-chu';

/** DIRECT scan review, independent from runtime source arrays:
 * Vietnamese Tập I printed p837/PDF page844 (final PC31 paragraph):
 * 'Tháng hai: Giáp tuất, tháng tư: Bính thân, tháng sáu: Giáp tý,
 * tháng tám: Canh thìn, tháng chín: Tân mão, tháng mười: Giáp tý,
 * tháng chạp: Giáp tý, Đức hợp cùng với thời của Xá, Nguyện hội, mọi việc không kị.'
 * Printed p838/PDF845 begins GỢI Ý, no continuation of any missing month.
 * Hán source WYG_010-77a includes the additional 七月戊申 before 八月庚辰.
 */
const viet: readonly [number, string, string][] = [
  [2, 'Tháng hai: Giáp tuất', '二月甲戌'],
  [4, 'tháng tư: Bính thân', '四月丙申'],
  [6, 'tháng sáu: Giáp tý', '六月甲子'],
  [8, 'tháng tám: Canh thìn', '八月庚辰'],
  [9, 'tháng chín: Tân mão', '九月辛夘'],
  [10, 'tháng mười: Giáp tý', '十月甲子'],
  [12, 'tháng chạp: Giáp tý', '十二月甲子'],
];
const han: readonly string[] = [
  '二月甲戌',
  '四月丙申',
  '六月甲子',
  '七月戊申',
  '八月庚辰',
  '九月辛夘',
  '十月甲子',
  '十二月甲子',
];
const missing = '七月戊申';
const id = 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN';

describe('Q10 PC31 exact original-source contradiction: Hán EIGHT vs Việt SEVEN monthly CanChi pairs', () => {
  it('Hán WYG_010-77a exact SHA and 8 pairs + mandatory 德合/赦/願 clause', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const normalized = bytes.toString('utf8').replace(/<pb:[^>]+>|[¶\s\u3000]/g, '');
    expect(normalized).toContain(han.join('') + '徳合與赦願所㑹之辰諸事不忌');
    expect(DIEU_LE_PHO_CHU_Q10[30]!.nguyenVanHan).toBe(han.join('') + '徳合與赦願所㑹之辰諸事不忌');
    expect(han).toHaveLength(8);
    expect(han[3]).toBe('七月戊申');
  });

  it('Vietnamese scanned p837/PDF844 is exactly SEVEN pairs; no invented seventh-month translation', () => {
    expect(CAP_NGAY_PC31_BAN_VIET.map((x) => [x.soThang, x.chuViet, x.doiChieuHan])).toEqual(viet);
    expect(CAP_NGAY_PC31_BAN_VIET).toHaveLength(7);
    expect(CAP_NGAY_PC31_BAN_VIET.map((x) => x.soThang)).toEqual([2, 4, 6, 8, 9, 10, 12]);
    expect(han.filter((x) => !viet.some((v) => v[2] === x))).toEqual([missing]);
    expect(DIEU_LE_PHO_CHU_Q10[30]!.saiKhacIds).toEqual([id]);
    expect(kiemTraMaTranPhoChuQ10()).toEqual([]);
  });

  it('discrepancy registry, Q10 source status and original-source public HTTP contract all fail closed', () => {
    expect(laySaiKhacNguonHan(id)).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 10,
      muc: '鋪註條例・第31款',
      anchorHan: 'KR3g0051_WYG_010-77a',
    });
    const source = MUC_NGUON_PHO_CHU_Q10[30]!;
    expect(source.trangThai).toBe('BI_CHAN_NGUON');
    expect(source.saiKhacIds).toEqual([id]);
    expect(source.thamChieu.map((x) => x.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
    expect(source.lyDoChan).toContain('tháng bảy Mậu Thân');
    const out = new SachHiepKyController().nguyenVanHanQ10('Q10:PHO_CHU_31');
    expect(out.tinhTrangBanViet).toBe('BI_LUOC_CAP_THANG_BAY_PC31');
    expect(out.chiTietSaiKhac).toMatchObject({
      ma: id,
      capThieuChinhXac: missing,
      soCapHan: 8,
      soCapViet: 7,
      trangInVietDaKhaoSat: [837, 838],
      trangPdfVietDaKhaoSat: [844, 845],
      duocPhepPhoChu: false,
      duocKetLuanNgay: false,
    });
    expect(out.duocPhepPhoChu).toBe(false);
    expect(out.duocKetLuanNgay).toBe(false);
  });

  it('the Hán-only seventh-month pair survives day CanChi lookup, but is not misrepresented as Việt', () => {
    let selected: string | null = null;
    for (let i = 0; i < 60; i++) {
      const day = congNgayDanSu('2026-01-01', i);
      const pair = tinhCanChiNgay(day);
      if (pair.can === ThienCan.MAU && pair.chi === DiaChi.THAN) {
        selected = day;
        break;
      }
    }
    expect(selected).not.toBeNull();
    const response = doiChieuUngVienNguonPC29PC31TheoNgay(
      selected!,
      DiaChi.DAN,
      DiaChi.THAN,
      false,
    );
    expect(response.pc31.cacCapChiTrungCanChiNgay).toContain(missing);
    expect(response.pc31.cacCapChiTrungCanChiNgayTrongCaHaiBan).not.toContain(missing);
    expect(response.pc31.saiKhacVietHan).toBe('VIET_7_CAP_THIEU_THANG_BAY_MAU_THAN_HAN_8_CAP');
    expect(response.pc31.duocBoTatCaKy).toBe(false);
    expect(response.duocKetLuanNgay).toBe(false);
  });

  it('source contract detects silent deletion of mismatch or forged an eighth Vietnamese pair', () => {
    const clause = DIEU_LE_PHO_CHU_Q10[30]!;
    const original = clause.saiKhacIds;
    try {
      (clause as { saiKhacIds?: readonly string[] }).saiKhacIds = [];
      expect(kiemTraMaTranPhoChuQ10()).toContain(
        'PC31 phải giữ bất đồng 7 cặp Việt/8 cặp Hán, thiếu tháng bảy Mậu Thân',
      );
    } finally {
      (clause as { saiKhacIds?: readonly string[] }).saiKhacIds = original;
    }
    const originalPair = CAP_NGAY_PC31_BAN_VIET[0]!.soThang;
    try {
      (CAP_NGAY_PC31_BAN_VIET[0] as { soThang: number }).soThang = 7;
      expect(kiemTraMaTranPhoChuQ10()).toContain(
        'PC31 phải giữ bất đồng 7 cặp Việt/8 cặp Hán, thiếu tháng bảy Mậu Thân',
      );
    } finally {
      (CAP_NGAY_PC31_BAN_VIET[0] as { soThang: number }).soThang = originalPair;
    }
    expect(kiemTraMaTranPhoChuQ10()).toEqual([]);
  });
});
