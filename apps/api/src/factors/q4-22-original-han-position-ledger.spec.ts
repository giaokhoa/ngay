import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { THAP_NHI_TRUC_THEO_THU_TU, ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from './domain/factor-code';
import { TinhYeuToNgayService } from './factors.service';
import { DINH_NGHIA_YEU_TO_THEO_TRUC } from './q4-shared-position-definitions';
import {
  BANG_22_CHUNG_BAN_TRUC_Q4,
  kiemTra22DinhNghiaNguonQ4,
} from './q4-22-original-han-position-ledger';

const original = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_004.txt'),
);
const han = original.toString('utf8');
function folio(leaf: string) {
  const section = han.split('<pb:KR3g0051_' + leaf + '>¶')[1];
  if (!section) throw new Error('Q4 original source folio missing: ' + leaf);
  return section.split('<pb:KR3g0051_')[0]!;
}
const factors = new TinhYeuToNgayService();
const yang = new Set<DiaChi>([
  DiaChi.DAN,
  DiaChi.THIN,
  DiaChi.NGO,
  DiaChi.THAN,
  DiaChi.TUAT,
  DiaChi.TY,
]);

describe('D2.2 exact Hán Q4 建除同位異名: independent 22-factor original positions', () => {
  it('locks exact archival SHA and every officer-linked original Hán line to its correct leaf', () => {
    expect(createHash('sha256').update(original).digest('hex')).toBe(
      'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae',
    );
    expect(BANG_22_CHUNG_BAN_TRUC_Q4).toHaveLength(22);
    expect(new Set(BANG_22_CHUNG_BAN_TRUC_Q4.map((x) => x.ma)).size).toBe(22);
    expect(kiemTra22DinhNghiaNguonQ4()).toEqual([]);
    for (const row of BANG_22_CHUNG_BAN_TRUC_Q4) {
      expect(folio(row.trangHan)).toContain(row.hangNguyenHan);
      if (row.hangHanThuHai) expect(folio(row.trangHan)).toContain(row.hangHanThuHai);
      expect(DINH_NGHIA_YEU_TO_THEO_TRUC.find((item) => item.ma === row.ma)?.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 4,
          trang: row.trangViet,
          tenGoc: row.tenHanRef,
          daXacMinh: true,
        }),
        expect.objectContaining({
          loaiNguon: 'HAN_BAN',
          quyen: 4,
          tenGoc: row.tenHanRef,
          daXacMinh: true,
        }),
      ]);
    }
    expect(folio('WYG_004-1a')).toContain('建(兵福/)');
    expect(folio('WYG_004-1b')).toContain('開(時陽/)　(生氣/)');
    expect(folio('WYG_004-2a')).toContain('閉(血支/)');
  });

  it('distinguishes 福徳 original glyph from 福德 ref, 時隂 from 時陰 ref, and the independent 月建 heading', () => {
    const phuc = BANG_22_CHUNG_BAN_TRUC_Q4.find((x) => x.ma === MaYeuTo.PHUC_DUC)!;
    const thoi = BANG_22_CHUNG_BAN_TRUC_Q4.find((x) => x.ma === MaYeuTo.THOI_AM)!;
    const kien = BANG_22_CHUNG_BAN_TRUC_Q4.find((x) => x.ma === MaYeuTo.NGUYET_KIEN)!;
    expect(phuc.hangNguyenHan).toContain('福徳');
    expect(phuc.tenHanRef).toBe('福德');
    expect(thoi.hangNguyenHan).toContain('時隂');
    expect(thoi.tenHanRef).toBe('時陰');
    expect(kien.trangHan).toBe('WYG_004-2a');
    expect(kien.hangNguyenHan).toBe('月建¶');
    expect(kien.viTri).toEqual([{ truc: ThapNhiTruc.KIEN }]);
  });

  it('12 months x 60 sexagenary days x 22 original Q4 factors: independent source ledger matches ONE factor pass', () => {
    let proved = 0,
      missing = 0;
    const allowed = new Set(BANG_22_CHUNG_BAN_TRUC_Q4.map((row) => row.ma));
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const branch = DIA_CHI_THEO_THU_TU[i % 12]!;
        const dayCan = ThienCan.GIAP;
        const index =
          (DIA_CHI_THEO_THU_TU.indexOf(branch) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const officer = THAP_NHI_TRUC_THEO_THU_TU[index]!;
        const actual = new Set(
          factors
            .tinh({ chiThang: month, canNgay: dayCan, chiNgay: branch, dangThoVuong: false })
            .map((factor) => factor.ma)
            .filter((code) => allowed.has(code)),
        );
        for (const row of BANG_22_CHUNG_BAN_TRUC_Q4) {
          const expected = row.viTri.some(
            (position) =>
              position.truc === officer &&
              (!position.chiThangApDung || position.chiThangApDung.includes(month)),
          );
          expect(actual.has(row.ma)).toBe(expected);
          if (expected) proved++;
          else missing++;
        }
      }
    }
    expect(proved).toBeGreaterThan(500);
    expect(missing).toBeGreaterThan(10000);
  }, 30000);

  it('天罡 / 河魁 swap at 平/收 between Yang and Yin month without changing 死神', () => {
    const a = BANG_22_CHUNG_BAN_TRUC_Q4.find((x) => x.ma === MaYeuTo.THIEN_CUONG)!;
    const b = BANG_22_CHUNG_BAN_TRUC_Q4.find((x) => x.ma === MaYeuTo.HA_KHOI)!;
    expect(a.hangNguyenHan).toContain('陽月天罡');
    expect(b.hangNguyenHan).toContain('隂月河魁');
    expect(folio('WYG_004-1b')).toContain('收(陽月河魁/)　(隂月天罡/)');
    for (const month of DIA_CHI_THEO_THU_TU) {
      const aPosition = yang.has(month) ? ThapNhiTruc.BINH : ThapNhiTruc.THU;
      const bPosition = yang.has(month) ? ThapNhiTruc.THU : ThapNhiTruc.BINH;
      expect(a.viTri.find((x) => x.truc === aPosition)?.chiThangApDung).toContain(month);
      expect(b.viTri.find((x) => x.truc === bPosition)?.chiThangApDung).toContain(month);
    }
  });

  it('detects fake original factor identity, wrong annual/monthly officer, reversed Yin group and wrong bilingual volume', () => {
    const originalDefinitions = DINH_NGHIA_YEU_TO_THEO_TRUC;
    const replace = (ma: MaYeuTo, change: Partial<(typeof originalDefinitions)[number]>) =>
      originalDefinitions.map((row) => (row.ma === ma ? { ...row, ...change } : row));
    const x = originalDefinitions.find((row) => row.ma === MaYeuTo.THIEN_CUONG)!;
    const phuc = originalDefinitions.find((row) => row.ma === MaYeuTo.PHUC_DUC)!;
    const wrongs = [
      replace(MaYeuTo.THIEN_CUONG, { viTri: [...x.viTri].reverse() }),
      replace(MaYeuTo.THIEN_CUONG, { viTri: [{ truc: ThapNhiTruc.THU }] }),
      replace(MaYeuTo.PHUC_DUC, { nguon: [{ ...phuc.nguon[0]!, trang: 309 }, phuc.nguon[1]!] }),
      replace(MaYeuTo.PHUC_DUC, { nguon: [phuc.nguon[0]!, { ...phuc.nguon[1]!, tenGoc: '福徳' }] }),
      replace(MaYeuTo.PHUC_DUC, { nguon: [phuc.nguon[0]!, { ...phuc.nguon[1]!, quyen: 5 }] }),
      originalDefinitions.slice(1),
      [...originalDefinitions, originalDefinitions[0]!],
    ];
    for (const bad of wrongs) {
      expect(kiemTra22DinhNghiaNguonQ4(bad).length).toBeGreaterThan(0);
    }
  });

  it('the 22 factor source identities are neither a Q10 Yi/Ji balancing oracle nor a selected-day verdict', () => {
    const sources = BANG_22_CHUNG_BAN_TRUC_Q4;
    expect(sources).toHaveLength(22);
    expect(sources.every((x) => x.viTri.length >= 1)).toBe(true);
    expect(sources).not.toHaveProperty('ketQuaNgayTot');
    expect(sources).not.toHaveProperty('ngayDanSu');
    expect(kiemTra22DinhNghiaNguonQ4()).toEqual([]);
  });
});
