import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  lapChungCuCumThoVuongMauThuongA1,
  traChungCuMucTheoNgayA1,
  traChungCuCacNgayTheoMucA1,
} from './a1-temporal-cluster-source-proof';
import { BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU } from './q11-after-earth-four-month-month-table';
import { NGUON_MAU_THUONG_Q5 } from '../factors/q5-mau-thuong-after-earth-source';

const solar = new TinhTietKhiService();
const clock = new TinhLichService(solar, new TinhThoVuongService(solar));
const rules = new DungSuService();
const factors = new TinhYeuToNgayService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (day: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, z, clock, factors, rules);

describe('A1 M2–M4 original Q1/Q5/Q11/Q20–31 temporal source proof from one shared bundle', () => {
  it('15 Ji + 4 Mother Yi share ONE original source kernel, distinct TRUE/FALSE/UNKNOWN operands', () => {
    const run = vi.spyOn(factors, 'tinh');
    try {
      const b = bundle('2026-11-29');
      const proof = lapChungCuCumThoVuongMauThuongA1(b);
      expect(run).toHaveBeenCalledTimes(1);
      expect(proof.soLanTinhYeuToNgay).toBe(1);
      expect(proof.cacKy.map((x) => x.so)).toEqual([
        40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71,
      ]);
      expect(proof.cacNghiMauThuong.map((x) => x.so)).toEqual([53, 68, 69, 70]);
      expect(
        proof.cacKy.every((x) => x.ketQuaKyNguonQ11 === 'CHUA_DU_CHUNG_CU' && !x.duocPhatKy),
      ).toBe(true);
      expect(
        proof.cacNghiMauThuong.every(
          (x) => x.ketQuaNghiNguonQ11 === 'KHONG_KHOP_DIEU_KIEN' && !x.duocPhatNghi,
        ),
      ).toBe(true);
      expect(proof.cacNghiMauThuong.every((x) => x.chiSauThoVuong.join(',') === 'TI,NGO')).toBe(
        true,
      );
      expect(
        proof.cacNghiMauThuong.every(
          (x) => x.nguonQ5 === 'Q5:MAU_THUONG' && x.trangVietQ5.join(',') === '415,416',
        ),
      ).toBe(true);
      expect(proof.viecCon56).toBe(b.lienHePhamViQ10Q11);
      expect(proof.viecCon58).toBe(b.q11.theoMuc[57]!.menhDeCoPhamVi);
      expect(proof.duocKetLuanNgay).toBe(false);
      const both = traChungCuMucTheoNgayA1(proof, 68);
      expect(both.ky).toBe(proof.cacKy.find((x) => x.so === 68));
      expect(both.nghi).toBe(proof.cacNghiMauThuong.find((x) => x.so === 68));
      expect(traChungCuMucTheoNgayA1(proof, 53).ky).toBeNull();
    } finally {
      run.mockRestore();
    }
  });

  it('four original Q5 seasonal branch sets + separate 巳午 fallback never promote book Yi', () => {
    const sets = [
      { m: DiaChi.DAN, seasonal: [DiaChi.HOI, DiaChi.TY] },
      { m: DiaChi.TI, seasonal: [DiaChi.DAN, DiaChi.MAO] },
      { m: DiaChi.THAN, seasonal: [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI] },
      { m: DiaChi.HOI, seasonal: [DiaChi.THAN, DiaChi.DAU] },
    ];
    for (const { m, seasonal } of sets) {
      expect(
        NGUON_MAU_THUONG_Q5.chiTheoMua[
          m === DiaChi.DAN ? 'XUAN' : m === DiaChi.TI ? 'HA' : m === DiaChi.THAN ? 'THU' : 'DONG'
        ],
      ).toEqual(seasonal);
    }
    for (const m of BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU) {
      expect(m.chuHan).toContain('土王用事後忌修造動土');
    }
    expect(BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.map((x) => x.mauThuongBanHan)).toEqual([
      '巳午',
      '巳午',
      '己午',
      '巳午',
    ]);
    expect(BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.map((x) => x.mauThuongBanViet)).toEqual([
      'Tị, Ngọ',
      'Tị, Ngọ',
      null,
      null,
    ]);
  });

  it('Q5 book-branch pair: winter Mùi explicitly EXCLUDED, next-day Thân is seasonal candidate but not a proved Mother Yi', () => {
    // Fixed original-book set 冬申酉 vs alternative 巳午; not inferred from
    // Q11 existing Yi implementation. Civil day/Chi follows shared calendar.
    const outside = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-29'));
    const inside = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-30'));
    expect([outside.chiNgay, inside.chiNgay]).toEqual([DiaChi.MUI, DiaChi.THAN]);
    expect(outside.coJieDoiChiThangTrongNgay).toBe(false);
    expect(inside.coJieDoiChiThangTrongNgay).toBe(false);
    for (const n of [53, 68, 69, 70]) {
      const excluded = traChungCuMucTheoNgayA1(outside, n).nghi!;
      const candidate = traChungCuMucTheoNgayA1(inside, n).nghi!;
      expect(excluded.chiTheoMua).toEqual([DiaChi.THAN, DiaChi.DAU]);
      expect(candidate.chiTheoMua).toEqual([DiaChi.THAN, DiaChi.DAU]);
      expect(excluded.ketQuaChiTheoMua).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(candidate.ketQuaChiTheoMua).toBe('KHOP_DIEU_KIEN');
      expect(excluded.ketQuaNghiNguonQ11).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(candidate.ketQuaNghiNguonQ11).toBe('CHUA_DU_CHUNG_CU');
      expect(candidate.duocPhatNghi).toBe(false);
    }
    expect(traChungCuMucTheoNgayA1(inside, 68).ky?.ketQuaKyNguonQ11).toBe('CHUA_DU_CHUNG_CU');
    expect(inside.duocKetLuanNgay).toBe(false);
  });

  it('month header absent in other months DOES NOT imply Q11 Ji FALSE; first Jie is UNKNOWN', () => {
    const november = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-29'));
    expect(november.ghiChuThang.coGhiChuTrongDauThang).toBe('KHONG_CO_GHI_CHU_O_DAU_THANG');
    expect(november.cacKy.every((x) => x.ketQuaKyNguonQ11 === 'CHUA_DU_CHUNG_CU')).toBe(true);
    const ingress = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
    const jie = lapChungCuCumThoVuongMauThuongA1(bundle(ingress));
    expect(jie.coJieDoiChiThangTrongNgay).toBe(true);
    expect(jie.ghiChuThang.coGhiChuTrongDauThang).toBe('CHUA_XAC_DINH_CA_NGAY_GIAO_TIET');
    expect(jie.cacNghiMauThuong.every((x) => x.ketQuaNghiNguonQ11 === 'CHUA_DU_CHUNG_CU')).toBe(
      true,
    );
  });

  it('4 Lập × 3 IANA × 6 positions × 2026+leap-2028: 144 days, all 15 Ji UNKNOWN, Q5 never TRUE', () => {
    const terms = [TietKhi.LAP_XUAN, TietKhi.LAP_HA, TietKhi.LAP_THU, TietKhi.LAP_DONG];
    const zones = ['Asia/Ho_Chi_Minh', 'Asia/Shanghai', 'America/Los_Angeles'];
    const offsets = [-19, -18, -17, -1, 0, 1];
    const q1 = [false, true, true, true, false, false];
    let days = 0,
      unknownJi = 0,
      possibleYi = 0;
    for (const year of [2026, 2028]) {
      for (const z of zones)
        for (const term of terms) {
          const lap = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(year, term), z);
          for (const [ix, offset] of offsets.entries()) {
            const p = lapChungCuCumThoVuongMauThuongA1(bundle(congNgayDanSu(lap, offset), z));
            expect(p.q1DangThoVuong).toBe(q1[ix]);
            expect(p.cacKy).toHaveLength(15);
            expect(p.cacNghiMauThuong).toHaveLength(4);
            for (const ji of p.cacKy) {
              expect(ji.ketQuaKyNguonQ11).toBe('CHUA_DU_CHUNG_CU');
              unknownJi++;
            }
            for (const yi of p.cacNghiMauThuong) {
              expect(yi.ketQuaNghiNguonQ11).not.toBe('KHOP_DIEU_KIEN');
              if (yi.ketQuaNghiNguonQ11 === 'CHUA_DU_CHUNG_CU') possibleYi++;
            }
            expect(p.duocKetLuanNgay).toBe(false);
            days++;
          }
        }
    }
    expect([days, unknownJi]).toEqual([144, 2160]);
    expect(possibleYi).toBeGreaterThan(0);
  }, 180000);

  it('original §56 two scoped day predicates remain independent from unresolved AFTER; §58 is WALL not HOLES', () => {
    const jan = lapChungCuCumThoVuongMauThuongA1(bundle('2026-01-12'));
    const scope = jan.viecCon56.map((x) => [
      x.chuHanMucQ11,
      x.viecConNguonKyHan,
      x.ketQuaDieuKienNguon,
    ]);
    expect(scope.map((x) => x.slice(0, 2))).toEqual([
      ['卯日止忌穿井', '穿井'],
      ['壬日止忌開渠', '開渠'],
    ]);
    expect(jan.viecCon58).toHaveLength(1);
    expect(jan.viecCon58[0]!.tenViecConHan).toBe('補垣');
    expect(jan.cacKy.find((x) => x.so === 58)?.hanCheViecHan).toBe('止忌補垣');
    expect(jan.cacKy.find((x) => x.so === 56)?.hanCheViecHan).toBe('壬日止忌開渠卯日止忌穿井');
    expect(jan.cacKy.find((x) => x.so === 56)?.ketQuaKyNguonQ11).toBe('CHUA_DU_CHUNG_CU');
  });

  it('29 day→activity and activity→day Q11 queries share the SAME proof entries, ZERO extra factor passes', () => {
    const spy = vi.spyOn(factors, 'tinh');
    try {
      const dates = Array.from({ length: 29 }, (_, n) => congNgayDanSu('2026-11-01', n));
      const rows = dates.map((date) => {
        const proof = lapChungCuCumThoVuongMauThuongA1(bundle(date));
        return { date, proof };
      });
      expect(spy).toHaveBeenCalledTimes(29);
      const proofs = rows.map((x) => x.proof);
      for (const section of [53, 68, 69, 70]) {
        const forward = rows.map(({ proof }) => traChungCuMucTheoNgayA1(proof, section).nghi);
        const reverse = rows.map(({ proof }) =>
          proof.cacNghiMauThuong.find((x) => x.so === section)!,
        );
        expect(forward).toEqual(reverse);
        const readBack = traChungCuCacNgayTheoMucA1(proofs, section);
        expect(readBack).toHaveLength(29);
        for (let i = 0; i < rows.length; i++) {
          expect(forward[i]).toBe(reverse[i]);
          expect(readBack[i]!.nghi).toBe(forward[i]);
          expect(readBack[i]!.ngayDanSu).toBe(rows[i]!.date);
          expect(readBack[i]!.duocKetLuanNgay).toBe(false);
        }
      }
      for (const section of [40, 44, 56, 58, 68, 71]) {
        const forward = rows.map(({ proof }) => traChungCuMucTheoNgayA1(proof, section).ky);
        const reverse = rows.map(({ proof }) => proof.cacKy.find((x) => x.so === section)!);
        for (let i = 0; i < rows.length; i++) {
          expect(forward[i]).toBe(reverse[i]);
          expect(forward[i]!.ketQuaKyNguonQ11).toBe('CHUA_DU_CHUNG_CU');
          expect(traChungCuCacNgayTheoMucA1(proofs, section)[i]!.ky).toBe(forward[i]);
        }
      }
      expect(rows.every((row) => row.proof.duocKetLuanNgay === false)).toBe(true);
      expect(spy).toHaveBeenCalledTimes(29);
    } finally {
      spy.mockRestore();
    }
  }, 120000);

  it('reverse view refuses duplicate, unsorted, mixed-zone days and forged original Yi/Ji verdicts', () => {
    const first = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-29'));
    const next = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-30'));
    const sh = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-30', 'Asia/Shanghai'));
    expect(() => traChungCuCacNgayTheoMucA1([], 68)).toThrow();
    expect(() => traChungCuCacNgayTheoMucA1([first], 999)).toThrow();
    expect(() => traChungCuCacNgayTheoMucA1([first, first], 68)).toThrow();
    expect(() => traChungCuCacNgayTheoMucA1([next, first], 68)).toThrow();
    expect(() => traChungCuCacNgayTheoMucA1([first, sh], 68)).toThrow();
    const bidirectional = traChungCuCacNgayTheoMucA1([first, next], 68);
    expect(bidirectional.map((row) => row.nghi?.ketQuaNghiNguonQ11)).toEqual([
      'KHONG_KHOP_DIEU_KIEN',
      'CHUA_DU_CHUNG_CU',
    ]);
    expect(bidirectional.every((row) => row.ky?.ketQuaKyNguonQ11 === 'CHUA_DU_CHUNG_CU')).toBe(
      true,
    );
    expect(bidirectional[0]!.nghi).toBe(first.cacNghiMauThuong.find((x) => x.so === 68));
    expect(bidirectional[1]!.ky).toBe(next.cacKy.find((x) => x.so === 68));

    const forged = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-30'));
    Object.assign(
      forged.cacNghiMauThuong.find((x) => x.so === 68)!,
      {
        ketQuaNghiNguonQ11: 'KHOP_DIEU_KIEN',
      },
    );
    expect(() => traChungCuCacNgayTheoMucA1([first, forged], 68)).toThrow();

    const forgedId = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-30'));
    Object.assign(
      forgedId.cacNghiMauThuong.find((x) => x.so === 68)!,
      {
        maMucNguon: 'Q11:SECTION_69',
      },
    );
    expect(() => traChungCuCacNgayTheoMucA1([first, forgedId], 68)).toThrow();

    const forgedSource = lapChungCuCumThoVuongMauThuongA1(bundle('2026-11-30'));
    Object.assign(
      forgedSource.cacKy.find((x) => x.so === 68)!,
      {
        chuHanMenhDe: '土王用事中',
      },
    );
    expect(() => traChungCuCacNgayTheoMucA1([first, forgedSource], 68)).toThrow();
  });

  it('§56 Q10_PC08 source Can Nhâm / Chi Mão conditions can be TRUE/FALSE independently but AFTER stays UNKNOWN', () => {
    const examples: Record<'壬日止忌開渠' | '卯日止忌穿井', string> = {
      壬日止忌開渠: '',
      卯日止忌穿井: '',
    };
    // Find dates by civil Can Chi only. Expected predicate glyphs are
    // original Q10_PC08 + Q11_56, never sourced from a generated Q11 Ji.
    for (let i = 0; i < 60; i++) {
      const day = congNgayDanSu('2026-03-01', i);
      const sex = clock.tinhCanChiNgay(day);
      if (sex.can === 'NHAM' && !examples['壬日止忌開渠']) examples['壬日止忌開渠'] = day;
      if (sex.chi === DiaChi.MAO && !examples['卯日止忌穿井']) examples['卯日止忌穿井'] = day;
    }
    expect(Object.values(examples).every(Boolean)).toBe(true);
    for (const [clause, date] of Object.entries(examples)) {
      const p = lapChungCuCumThoVuongMauThuongA1(bundle(date));
      expect(p.viecCon56.find((x) => x.chuHanMucQ11 === clause)?.ketQuaDieuKienNguon).toBe(
        'KHOP_DIEU_KIEN',
      );
      expect(p.cacKy.find((x) => x.so === 56)?.ketQuaKyNguonQ11).toBe('CHUA_DU_CHUNG_CU');
      expect(p.duocKetLuanNgay).toBe(false);
    }
  });

  it('rejects forged positive Yi, artificial Ji, missing header, wrong Q5 source and fake factor count', () => {
    const tests: readonly ((b: ReturnType<typeof bundle>) => void)[] = [
      (b) => {
        Object.assign(b, { soLanTinhYeuToNgay: 2 });
      },
      (b) => {
        Object.assign(b.thoVuong, { dangThoVuong: !b.thoVuong.dangThoVuong });
      },
      (b) => {
        Object.assign(b.ranhMauThuongQ5, { vungRanh: 'NGAY_DAU_18_NGAY' });
      },
      (b) => {
        Object.assign(b.phuChuThoVuongNguyetBieu, { duocPhepGanMauThuongQ5: true });
      },
      (b) => {
        b.q11.theoMuc[67]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
          (x) => x.chuHan === '土王用事後',
        )!.ketQuaDieuKien = 'KHOP_DIEU_KIEN';
      },
      (b) => {
        b.q11.theoMuc[52]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
          (x) => x.chuHan === '母倉',
        )!.ketQuaDieuKien = 'KHOP_DIEU_KIEN';
      },
      (b) => {
        Object.assign(b.q11.theoMuc[57]!.menhDeCoPhamVi[0]!, { tenViecConHan: '塞穴' });
      },
      (b) => {
        Object.assign(b.lienHePhamViQ10Q11[0]!, { viecConNguonKyHan: '塞穴' });
      },
    ];
    for (const change of tests) {
      const b = bundle('2026-11-29');
      change(b);
      expect(() => lapChungCuCumThoVuongMauThuongA1(b)).toThrow();
    }
  });
});
