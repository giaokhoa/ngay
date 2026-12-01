import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { chungNhanViTriGocQ4ChoQuanSuQ11 } from './q11-military-q4-position-witness';

const factory = new TinhYeuToNgayService();
const sections = [20, 21, 22] as const;
const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const statusUnknown = 'CHUA_DU_CHUNG_CU';

function context(monthIndex: number, dayIndex: number, isJie = false) {
  const chiThangTheoTiet = DIA_CHI_THEO_THU_TU[monthIndex]!;
  const canChiNgay = {
    can: THIEN_CAN_THEO_THU_TU[dayIndex % 10]!,
    chi: DIA_CHI_THEO_THU_TU[dayIndex % 12]!,
  };
  return {
    chiThangTheoTiet,
    canChiNgay,
    tietKhiDoiChiThangTrongNgay: isJie ? [{ unknown: true }] : [],
    yeuTo: factory.tinh({
      chiThang: chiThangTheoTiet,
      canNgay: canChiNgay.can,
      chiNgay: canChiNgay.chi,
      dangThoVuong: false,
    }),
  };
}

describe('Q11 §§20–22: 兵福/兵寶 exact Q4 officer POSITIONS, never military Yi or selected dates', () => {
  it('pins original Hán Q4 independent bytes and source lines, no 兵吉 positional alias', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_004.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae',
    );
    const h = bytes.toString('utf8');
    expect(h).toContain('建(兵福/)　(小時/)　(土府/)');
    expect(h).toContain('除(吉期/)　(兵寶/)');
    expect(h).toContain('厯例曰兵福者與月建同行');
    expect(h).toContain('厯例曰兵寳者月建前一辰也');
    expect(h).toContain('若敵在建方則不利行師');
    expect(h).toContain('如孟春建寅則¶\n亦不利行師');
    expect(h).not.toContain('建(兵吉/)');
    const text = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_011.txt'),
      'utf8',
    );
    expect(text).toContain('兵福兵寶兵吉');
  });

  it('12 months × 60 CanChi × 3 original military headings: 4320 distinct Q4 position checks, ZERO published military Yi', () => {
    let positions = 0;
    let confirmed = 0;
    let denied = 0;
    for (let month = 0; month < 12; month++) {
      for (let day = 0; day < 60; day++) {
        const ctx = context(month, day);
        const officer = tinhThapNhiTruc(ctx.chiThangTheoTiet, ctx.canChiNgay.chi);
        for (const n of sections) {
          const certificate = chungNhanTronMenhDeNguonQ11(source(n), [], ctx)!;
          expect(certificate.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...certificate.cacMenhDeNen, ...certificate.cacMenhDeKy].every(
              (item) => item.ketQuaDieuKien !== statusUnknown,
            ),
          );
          expect(certificate.duocKetLuanNgay).toBe(false);
          for (const [name, target, expectedCode, page] of [
            ['兵福', ThapNhiTruc.KIEN, MaYeuTo.BINH_PHUC, 303],
            ['兵寶', ThapNhiTruc.TRU, MaYeuTo.BINH_BAO, 306],
          ] as const) {
            const clause = certificate.cacMenhDeNen.find((item) => item.chuHan === name);
            expect(clause?.loai).toBe('CHUA_KHOA');
            expect(clause?.ketQuaDieuKien).toBe(
              officer === target ? statusUnknown : 'KHONG_KHOP_DIEU_KIEN',
            );
            // The separate military Yi witness remains UNKNOWN even where
            // the Q4 source POSITION can refute an impossible original Yi.
            expect(clause?.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
            expect(clause?.viTriNguonQ4).toMatchObject({
              chuHan: name,
              maYeuToNguonQ4: expectedCode,
              trucGoc: target,
              trangVietQ4: page,
              folioHanQ4: 'WYG_004-1a',
              ketQuaViTriQ4: officer === target ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
              ketQuaNenQuanSuQ11: statusUnknown,
              duocKetLuanNgay: false,
            });
            positions++;
            if (clause?.viTriNguonQ4?.ketQuaViTriQ4 === 'KHOP_DIEU_KIEN') confirmed++;
            else denied++;
          }
          expect(
            certificate.cacMenhDeNen.find((item) => item.chuHan === '兵吉')?.ketQuaDieuKien,
          ).toBe(
            (DIA_CHI_THEO_THU_TU.indexOf(ctx.canChiNgay.chi) -
              ((12 - ((month + 10) % 12)) % 12) +
              12) %
              12 <
              4
              ? 'KHOP_DIEU_KIEN'
              : 'KHONG_KHOP_DIEU_KIEN',
          );
          expect(
            certificate.cacMenhDeNen.find((item) => item.chuHan === '兵吉')?.viTriNguonQ4,
          ).toBeUndefined();
        }
      }
    }
    expect([positions, confirmed, denied]).toEqual([4320, 360, 3960]);
  });

  it('at monthly Jie, Q4 position for BOTH military gods is UNKNOWN for whole civil day, never false', () => {
    for (let month = 0; month < 12; month++) {
      const ctx = context(month, month * 5, true);
      for (const n of sections) {
        const cert = chungNhanTronMenhDeNguonQ11(source(n), [], ctx)!;
        for (const glyph of ['兵福', '兵寶']) {
          const original = cert.cacMenhDeNen.find((item) => item.chuHan === glyph)!;
          expect(original.ketQuaDieuKien).toBe(statusUnknown);
          expect(original.viTriNguonQ4?.ketQuaViTriQ4).toBe(statusUnknown);
          expect(original.viTriNguonQ4?.duocKetLuanNgay).toBe(false);
        }
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      }
    }
  });

  it('tampered Q4 factor inventory or source proof fails closed, not a fake military Yi', () => {
    for (const [ma, code] of [
      ['Q11:MILITARY:兵福', MaYeuTo.BINH_PHUC],
      ['Q11:MILITARY:兵寶', MaYeuTo.BINH_BAO],
    ] as const) {
      const ctx = context(0, 0);
      const clean = chungNhanViTriGocQ4ChoQuanSuQ11(ma, ctx);
      expect(clean.ketQuaNenQuanSuQ11).toBe(statusUnknown);
      const expected = ctx.yeuTo.find((item) => item.ma === code)!;
      const forgedDuplicate = { ...ctx, yeuTo: [...ctx.yeuTo, expected] };
      expect(() => chungNhanViTriGocQ4ChoQuanSuQ11(ma, forgedDuplicate)).toThrow();
      const forgedMissing = { ...ctx, yeuTo: ctx.yeuTo.filter((item) => item.ma !== code) };
      if (clean.ketQuaViTriQ4 === 'KHOP_DIEU_KIEN') {
        expect(() => chungNhanViTriGocQ4ChoQuanSuQ11(ma, forgedMissing)).toThrow();
      }
      const forgedProvenance = {
        ...ctx,
        yeuTo: ctx.yeuTo.map((item) =>
          item.ma === code
            ? { ...item, nguon: item.nguon.map((ref) => ({ ...ref, daXacMinh: false })) }
            : item,
        ),
      };
      if (clean.ketQuaViTriQ4 === 'KHOP_DIEU_KIEN') {
        expect(() => chungNhanViTriGocQ4ChoQuanSuQ11(ma, forgedProvenance)).toThrow();
      }
      expect(chungNhanViTriGocQ4ChoQuanSuQ11(ma)).toMatchObject({
        ketQuaViTriQ4: statusUnknown,
        ketQuaNenQuanSuQ11: statusUnknown,
        duocKetLuanNgay: false,
      });
    }
  });
});
