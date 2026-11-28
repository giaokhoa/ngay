import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import {
  HO_SO_36_QUYEN_HIEP_KY,
  NHOM_QUYEN_HIEP_KY,
  PHIEN_BAN_NGUON_HIEP_KY,
  TAP_VIET_HIEP_KY,
  kiemTraCauTrucHiepKy,
  layHoSoQuyenHiepKy,
  taoMaMucHiepKy,
  traNguonHiepKy,
} from './hiep-ky-registry';
import { LoaiNguon, ThamChieuNguon } from './source-reference';

const han = (quyen: number, daXacMinh = false): ThamChieuNguon => ({
  loaiNguon: LoaiNguon.HAN_BAN,
  quyen,
  muc: 'Một mục có định danh',
  daXacMinh,
});

const viet = (quyen: number, tap: number, daXacMinh = false): ThamChieuNguon => ({
  loaiNguon: LoaiNguon.BAN_VIET,
  tap,
  quyen,
  trang: 20,
  muc: 'Mục nguồn Việt',
  daXacMinh,
});

describe('Một registry nguồn Hiệp Kỷ 36 quyển', () => {
  it('khóa đúng hai exact Việt PDF uploads, không lấy working repack', () => {
    expect(TAP_VIET_HIEP_KY.map((tap) => tap.soTrangPdf)).toEqual([979, 1001]);
    expect(TAP_VIET_HIEP_KY.map((tap) => tap.sha256)).toEqual([
      '60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d',
      '2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c',
    ]);
    expect(PHIEN_BAN_NGUON_HIEP_KY.vietTap1Sha256).toBe(TAP_VIET_HIEP_KY[0]?.sha256);
    expect(PHIEN_BAN_NGUON_HIEP_KY.vietTap2Sha256).toBe(TAP_VIET_HIEP_KY[1]?.sha256);
  });

  it('không chép manifest Hán lần hai và không đổi trạng thái kiểm chứng', () => {
    expect(kiemTraCauTrucHiepKy()).toEqual([]);
    expect(HO_SO_36_QUYEN_HIEP_KY).toHaveLength(36);
    expect(HO_SO_36_QUYEN_HIEP_KY.map((quyen) => quyen.quyen)).toEqual(
      Array.from({ length: 36 }, (_, index) => index + 1),
    );
    for (let index = 0; index < HAN_CORPUS_MANIFEST.length; index++) {
      expect(HO_SO_36_QUYEN_HIEP_KY[index]?.banHan).toBe(HAN_CORPUS_MANIFEST[index]);
    }
    expect(new Set(HO_SO_36_QUYEN_HIEP_KY.map((q) => q.banHan.trangThai))).toEqual(
      new Set(['CHUA_IMPLEMENT', 'ORACLE_MOT_PHAN']),
    );
  });

  it('đủ các nhóm sách, mỗi quyển đúng một nhóm (không phải các engine)', () => {
    expect(NHOM_QUYEN_HIEP_KY.map((nhom) => [nhom.tenHan, nhom.tuQuyen, nhom.denQuyen])).toEqual([
      ['本原', 1, 2],
      ['義例', 3, 8],
      ['立成', 9, 9],
      ['宜忌', 10, 10],
      ['用事', 11, 11],
      ['公規', 12, 13],
      ['年表', 14, 19],
      ['月表', 20, 31],
      ['日表', 32, 32],
      ['利用', 33, 34],
      ['附錄', 35, 35],
      ['辨訛', 36, 36],
    ]);
    for (const quyen of HO_SO_36_QUYEN_HIEP_KY) {
      expect(
        NHOM_QUYEN_HIEP_KY.filter(
          (nhom) => nhom.tuQuyen <= quyen.quyen && quyen.quyen <= nhom.denQuyen,
        ),
      ).toHaveLength(1);
    }
  });

  it('gắn Q1–13 với Việt T1, Q14–36 với Việt T2, không suy trang in bằng PDF page', () => {
    expect(HO_SO_36_QUYEN_HIEP_KY.slice(0, 13).every((q) => q.banViet.tap === 1)).toBe(true);
    expect(HO_SO_36_QUYEN_HIEP_KY.slice(13).every((q) => q.banViet.tap === 2)).toBe(true);
    expect(layHoSoQuyenHiepKy(0)).toBeUndefined();
    expect(layHoSoQuyenHiepKy(37)).toBeUndefined();
    expect(layHoSoQuyenHiepKy(12.5)).toBeUndefined();
  });

  it('Q14 dùng Wikisource revision pin; Q15 vẫn là file Kanripo _014', () => {
    expect(layHoSoQuyenHiepKy(14)?.banHan).toMatchObject({
      nguon: 'WIKISOURCE_WYG_FALLBACK',
      revision: '627109',
    });
    expect(layHoSoQuyenHiepKy(14)?.banHan.tep).toBeUndefined();
    expect(layHoSoQuyenHiepKy(15)?.banHan.tep).toBe('KR3g0051_014.txt');
    expect(layHoSoQuyenHiepKy(33)?.banHan.tep).toBe('KR3g0051_032.txt');
    expect(layHoSoQuyenHiepKy(36)?.banHan.tep).toBe('KR3g0051_035.txt');
    expect(traNguonHiepKy(han(14))).toMatchObject({
      hopLe: true,
      maNguon: 'HAN_Q14_FALLBACK',
      revision: '627109',
    });
    expect(traNguonHiepKy(han(15))).toMatchObject({
      hopLe: true,
      maNguon: 'HAN_KANRIPO_WYG',
    });
  });

  it('phát hiện duplicate/missing volume và mapping sai thay vì tự hòa giải', () => {
    const duplicate = [...HO_SO_36_QUYEN_HIEP_KY.slice(1), HO_SO_36_QUYEN_HIEP_KY[1]!];
    expect(kiemTraCauTrucHiepKy(duplicate).join(' | ')).toMatch(/bị trùng/);
    expect(kiemTraCauTrucHiepKy(duplicate).join(' | ')).toMatch(/Thiếu Q1/);

    const changed = HO_SO_36_QUYEN_HIEP_KY.map((item) =>
      item.quyen === 14 ? { ...item, banViet: TAP_VIET_HIEP_KY[0]! } : item,
    );
    expect(kiemTraCauTrucHiepKy(changed)).toContain('Q14: mapping tập Việt sai');

    const saiPinHan = HO_SO_36_QUYEN_HIEP_KY.map((item) =>
      item.quyen === 33 ? { ...item, banHan: { ...item.banHan, sha256: 'a'.repeat(64) } } : item,
    );
    expect(kiemTraCauTrucHiepKy(saiPinHan)).toContain('Q33: bản Hán không khớp manifest pinned');
  });

  it('tra nguồn gốc đúng quyển, Tập và revision; không tự nâng daXacMinh', () => {
    expect(traNguonHiepKy(viet(11, 1, false))).toMatchObject({
      hopLe: true,
      maNguon: 'VIET_TAP_1',
      daXacMinhTrongRuleCu: false,
    });
    expect(traNguonHiepKy(viet(33, 2, true))).toMatchObject({
      hopLe: true,
      maNguon: 'VIET_TAP_2',
      daXacMinhTrongRuleCu: true,
    });
    expect(traNguonHiepKy(han(33, false))).toMatchObject({
      hopLe: true,
      maNguon: 'HAN_KANRIPO_WYG',
      daXacMinhTrongRuleCu: false,
    });
  });

  it('từ chối nguồn sai tập, Hán gắn tập Việt và quyển không hợp lệ', () => {
    expect(traNguonHiepKy(viet(11, 2))).toMatchObject({ hopLe: false });
    expect(traNguonHiepKy(viet(33, 1))).toMatchObject({ hopLe: false });
    expect(traNguonHiepKy({ ...han(14), tap: 2 })).toMatchObject({ hopLe: false });
    expect(traNguonHiepKy(han(0))).toMatchObject({ hopLe: false });
    expect(traNguonHiepKy(han(37))).toMatchObject({ hopLe: false });
    expect(traNguonHiepKy(viet(10, 1)).hopLe).toBe(true);
    expect(traNguonHiepKy({ ...viet(11, 1), trang: -4 }).hopLe).toBe(false);
    expect(traNguonHiepKy({ ...han(10), muc: '   ' }).hopLe).toBe(false);
  });

  it('định danh mục nguồn theo quyển, không theo file và không đặt tên page/route', () => {
    expect(taoMaMucHiepKy(10, 'PHO_CHU_DIEU_LE')).toBe('Q10:PHO_CHU_DIEU_LE');
    expect(taoMaMucHiepKy(11, 'KHAI_THI')).toBe('Q11:KHAI_THI');
    expect(() => taoMaMucHiepKy(37, 'THU')).toThrow(/ngoài phạm vi/);
    expect(() => taoMaMucHiepKy(11, '開市')).toThrow(/A-Z/);
    expect(() => taoMaMucHiepKy(11, '../invalid')).toThrow(/A-Z/);
  });

  it('khớp các tham chiếu của Dụng sự production hiện hành mà không sửa kết luận', () => {
    const dungSu = new DungSuService();
    const sai: string[] = [];
    let soQuyTac = 0;

    for (const congViec of Object.values(LoaiCongViec)) {
      for (const quyTac of dungSu.layQuyTac(congViec)) {
        soQuyTac++;
        if (quyTac.nguon.length === 0) sai.push(`${quyTac.ma}: không có nguồn`);
        for (const thamChieu of quyTac.nguon) {
          const ketQua = traNguonHiepKy(thamChieu);
          if (!ketQua.hopLe) sai.push(`${quyTac.ma}: ${ketQua.loi.join(', ')}`);
        }
      }
    }

    expect(soQuyTac).toBeGreaterThan(300);
    expect(sai).toEqual([]);
  });
});
