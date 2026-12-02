/**
 * A5 #444: parity and no-false-promotion acceptance contract, SPEC ONLY.
 *
 * These are ARCHITECTURE invariants, NOT a business-date oracle.
 * The sole allowable date-level book output remains UNKNOWN pending all Q10.
 * All tests are NOT_RUN per issue restriction; never report PASS from source.
 */
import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';

const NGAY = ['2026-11-28', '2026-11-29'] as const;
const MUC_Q11 = [
  'Q11:SECTION_02',
  'Q11:SECTION_36',
  'Q11:SECTION_55',
  'Q11:SECTION_68',
  'Q11:SECTION_71',
] as const;
const ZONES = ['Asia/Ho_Chi_Minh', 'Asia/Tokyo', 'America/Los_Angeles'] as const;

function dichVuMoi() {
  const solar = new TinhTietKhiService();
  const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
  const yeuTo = new TinhYeuToNgayService();
  const quyTac = new DungSuService();
  return { lich, yeuTo, quyTac };
}

describe('A5: date → activity and activity → date are one shared source projection', () => {
  for (const muiGio of ZONES) {
    for (const maMucNguon of MUC_Q11) {
      it(`parity ${muiGio} / ${maMucNguon} / 2 civil dates`, () => {
        const service = dichVuMoi();
        const factorPass = vi.spyOn(service.yeuTo, 'tinh');
        const dual = traChungCuHaiChieuQ11(NGAY, muiGio, service, maMucNguon);
        const byWork = dual.theoViec;

        expect(dual.theoNgay).toHaveLength(NGAY.length);
        expect(byWork?.maMucNguon).toBe(maMucNguon);
        expect(byWork?.chiTietChungCuTheoNgay).toHaveLength(NGAY.length);
        expect(byWork?.congNguonTheoNgay).toHaveLength(NGAY.length);
        expect(byWork?.ngayChuaDuChungCuKetLuan).toEqual(NGAY);
        expect(factorPass).toHaveBeenCalledTimes(NGAY.length);

        for (const [i, day] of NGAY.entries()) {
          const dayRow = dual.theoNgay[i]!;
          const sourceByWork = byWork!.chiTietChungCuTheoNgay[i]!;
          const gateByWork = byWork!.congNguonTheoNgay[i]!;
          expect(dayRow.ngayDanSu).toBe(day);
          expect(sourceByWork.ngayDanSu).toBe(day);
          expect(gateByWork.ngayDanSu).toBe(day);
          expect(sourceByWork.mucNguon.maMucNguon).toBe(maMucNguon);
          expect(gateByWork.congNguon.maMucNguon).toBe(maMucNguon);
          expect(gateByWork.congNguon.duocPhepPhoChu).toBe(false);
          expect(gateByWork.congNguon.duocKetLuanNgay).toBe(false);

          const seenDay = dayRow.chiTietMucCoChungCuNguon.find(
            (r) => r.maMucNguon === maMucNguon,
          );
          const hasRawEvidence =
            sourceByWork.mucNguon.nenCoChungCu.length > 0 ||
            sourceByWork.mucNguon.kyCoChungCu.length > 0;
          if (hasRawEvidence) {
            // BOTH views must point to the very same source object, not a
            // second independently calculated date-selection evaluator.
            expect(seenDay).toBe(sourceByWork.mucNguon);
            const seenGate = dayRow.congNguonMucCoChungCu.find(
              (r) => r.maMucNguon === maMucNguon,
            );
            expect(seenGate).toBe(gateByWork.congNguon);
          } else {
            expect(seenDay).toBeUndefined();
          }
        }
        factorPass.mockRestore();
      });
    }
  }

  it('does not accept forged Q11 IDs or out-of-order / duplicate dates', () => {
    const service = dichVuMoi();
    expect(() =>
      traChungCuHaiChieuQ11(NGAY, 'Asia/Ho_Chi_Minh', service, 'Q11:SECTION_99'),
    ).toThrow();
    expect(() =>
      traChungCuHaiChieuQ11(
        ['2026-11-29', '2026-11-28'],
        'Asia/Ho_Chi_Minh',
        service,
        MUC_Q11[0],
      ),
    ).toThrow();
    expect(() =>
      traChungCuHaiChieuQ11(
        ['2026-11-29', '2026-11-29'],
        'Asia/Ho_Chi_Minh',
        service,
        MUC_Q11[1],
      ),
    ).toThrow();
    expect(() =>
      traChungCuHaiChieuQ11(['2026-02-30'], 'Asia/Ho_Chi_Minh', service, MUC_Q11[1]),
    ).toThrow();
  });
});
