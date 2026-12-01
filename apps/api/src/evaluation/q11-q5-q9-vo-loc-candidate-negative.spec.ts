import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { CAC_NGAY_CANDIDATE_VO_LOC } from '../factors/vo-loc-definition';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import {
  phuDinhVoLocNgoaiMuoUngVienQ5Q9,
  layMuoNgayUngVienVoLocGocQ5Q9,
} from './q11-q5-q9-vo-loc-candidate-negative';

const srcTen = [
  [ThienCan.GIAP, DiaChi.THIN],
  [ThienCan.AT, DiaChi.TI],
  [ThienCan.BINH, DiaChi.THAN],
  [ThienCan.DINH, DiaChi.HOI],
  [ThienCan.MAU, DiaChi.TUAT],
  [ThienCan.KY, DiaChi.SUU],
  [ThienCan.CANH, DiaChi.THIN],
  [ThienCan.TAN, DiaChi.TI],
  [ThienCan.NHAM, DiaChi.THAN],
  [ThienCan.QUY, DiaChi.HOI],
] as const;

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, rules);
const UNKNOWN = 'CHUA_DU_CHUNG_CU';
const FALSE = 'KHONG_KHOP_DIEU_KIEN';

describe('D4 Q5/Q9 無禄 10 necessary candidates only, Q11 §2 note always UNKNOWN', () => {
  it('four pinned Hán SHA, Q5 and Q9 10 source CanChi, Q10 exceptions, Q11 open-ended note', () => {
    for (const [file, sha] of [
      ['005', '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4'],
      ['009', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const raw = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + file + '.txt'),
      );
      expect(createHash('sha256').update(raw).digest('hex')).toBe(sha);
      const han = raw.toString('utf8');
      if (file === '005') {
        expect(han).toContain('<pb:KR3g0051_WYG_005-54b>');
        expect(han).toContain('通書云甲辰乙巳庚辰辛巳丙申戊戌丁亥己丑壬申');
        expect(han).toContain('癸亥此十日禄皆落空故云無禄');
        expect(han).toContain('填實則不空非不論年月而概以此十日為禄空也');
      } else if (file === '009') {
        expect(han).toContain('<pb:KR3g0051_WYG_009-33a>');
        expect(han).toContain('無禄　　　　　　甲辰　乙巳　丙申　丁亥　戊戌　己丑　庚辰');
        expect(han).toContain('辛巳　壬申　癸亥');
      } else if (file === '010') {
        expect(han).toContain('無禄日¶');
        expect(han).toContain('與天德月德併則不以無禄論');
        expect(han).toContain('惟癸亥為干支俱盡日雖值天月二徳歳月太陽填');
      } else {
        expect(han).toContain('(又忌禄空上朔等日/見鋪註條例餘倣此)');
      }
    }
  });

  it('ten exact SOURCE candidates, all 10x60 sexagenary-day proofs never become positive Vô Lộc', () => {
    const source = layMuoNgayUngVienVoLocGocQ5Q9();
    expect(source).toHaveLength(10);
    expect(Object.isFrozen(source)).toBe(true);
    for (let i = 0; i < 10; i++)
      expect(source[i]).toEqual({ can: srcTen[i]![0], chi: srcTen[i]![1] });
    expect(CAC_NGAY_CANDIDATE_VO_LOC.map(({ can, chi }) => can + ':' + chi).sort()).toEqual(
      srcTen.map(([can, chi]) => can + ':' + chi).sort(),
    );
    let possible = 0,
      refuted = 0;
    for (let i = 0; i < 60; i++) {
      const can = THIEN_CAN_THEO_THU_TU[i % 10]!;
      const chi = [
        DiaChi.TY,
        DiaChi.SUU,
        DiaChi.DAN,
        DiaChi.MAO,
        DiaChi.THIN,
        DiaChi.TI,
        DiaChi.NGO,
        DiaChi.MUI,
        DiaChi.THAN,
        DiaChi.DAU,
        DiaChi.TUAT,
        DiaChi.HOI,
      ][i % 12]!;
      const expected = srcTen.some(([c, b]) => c === can && b === chi);
      const proof = phuDinhVoLocNgoaiMuoUngVienQ5Q9('2026-11-29', zone, { can, chi });
      expect(proof.ketQuaDieuKien).toBe(expected ? UNKNOWN : FALSE);
      expect(proof.ngoaiLeDienThucTheoNamThang).toBe(UNKNOWN);
      expect(proof.phuChuGocQ11Muc02).toBe(UNKNOWN);
      expect(proof.duocPhepPhoChu).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      if (expected) possible++;
      else refuted++;
    }
    expect(possible).toBe(10);
    expect(refuted).toBe(50);
    expect(() => Object.assign(source[0]!, { can: ThienCan.QUY })).toThrow();
  });

  it('731 real 2026+2028 leap civil dates: necessary-only Q5 exclusion, one factor pass, PC12 same immutable source', () => {
    let candidates = 0,
      off = 0;
    for (const [start, days] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < days; i++) {
        const date = congNgayDanSu(start, i),
          b = day(date),
          pair = calendar.tinhCanChiNgay(date);
        const expected = srcTen.some(([c, chi]) => c === pair.can && chi === pair.chi)
          ? UNKNOWN
          : FALSE;
        expect(b.voLocUngVienQ5Q9.ketQuaDieuKien).toBe(expected);
        expect(b.voLocUngVienQ5Q9.canChiNgay).toEqual(pair);
        expect(b.voLocUngVienQ5Q9.phuChuGocQ11Muc02).toBe(UNKNOWN);
        expect(b.quanHeCauPhucCauTuPC12.voLocNguon).toBe(b.voLocUngVienQ5Q9);
        expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(
          UNKNOWN,
        );
        expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
        expect(b.quanHeCauPhucCauTuPC12.duocPhepPhoChu).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (expected === FALSE) off++;
        else candidates++;
      }
    }
    expect(off).toBeGreaterThan(590);
    expect(candidates).toBeGreaterThan(100);
  }, 90000);

  it('12 original Jie × three IANA zones, original fixed day CanChi remains independent of ambiguous solar month', () => {
    const terms = [
      TietKhi.LAP_XUAN,
      TietKhi.KINH_TRAP,
      TietKhi.THANH_MINH,
      TietKhi.LAP_HA,
      TietKhi.MANG_CHUNG,
      TietKhi.TIEU_THU,
      TietKhi.LAP_THU,
      TietKhi.BACH_LO,
      TietKhi.HAN_LO,
      TietKhi.LAP_DONG,
      TietKhi.DAI_TUYET,
      TietKhi.TIEU_HAN,
    ];
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of terms) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(date, tz);
        const pair = calendar.tinhCanChiNgay(date);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const expected = srcTen.some(([can, chi]) => can === pair.can && chi === pair.chi)
          ? UNKNOWN
          : FALSE;
        expect(b.voLocUngVienQ5Q9.ketQuaDieuKien).toBe(expected);
        expect(b.voLocUngVienQ5Q9.ngoaiLeDienThucTheoNamThang).toBe(UNKNOWN);
        expect(b.voLocUngVienQ5Q9.duocKetLuanNgay).toBe(false);
        expect(b.quanHeCauPhucCauTuPC12.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 distinct PC12 one-day entries reuse VoLoc and Shangshuo source objects, no second factors pass', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2026-11-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, { tinh: spy }, rules);
      expect(b.quanHeCauPhucCauTuPC12.voLocNguon).toBe(b.voLocUngVienQ5Q9);
      expect(b.quanHeCauPhucCauTuPC12.thuongSocNguon).toBe(b.thuongSocQ6Q9);
      expect(b.quanHeCauPhucCauTuPC12.tinhTrangCanBang).toBe('CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10');
      expect(b.quanHeCauPhucCauTuPC12.duocPhepPhoChu).toBe(false);
      expect(b.voLocUngVienQ5Q9.phuChuGocQ11Muc02).toBe(UNKNOWN);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 30000);

  it('anti-tamper: day/source/10-candidate/false→unknown/positive/exception/Q10 day release/PC12 mirror', () => {
    const date = '2026-11-29',
      good = day(date),
      pair = calendar.tinhCanChiNgay(date);
    expect(good.voLocUngVienQ5Q9.ketQuaDieuKien).toBe(FALSE);
    const context = factors.tinh({
      chiThang: good.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(good, pair, context, calendar)).not.toThrow();
    const poison: Array<(b: ReturnType<typeof day>) => void> = [
      (b) => Object.assign(b.voLocUngVienQ5Q9, { ketQuaDieuKien: UNKNOWN }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { ketQuaDieuKien: 'KHOP_DIEU_KIEN' }),
      (b) =>
        Object.assign(b.voLocUngVienQ5Q9, { canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.THIN } }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { maNguon: 'Q5:FAKE' }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { banViet: 'T1_Q5_455' }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { bangHanQ9: 'WYG_009-32b' }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { ngoaiLeDienThucTheoNamThang: 'KHOP_DIEU_KIEN' }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { phamVi: 'TUYEN_NGAY_HUNG' }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { duocPhepPhoChu: true }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { duocKetLuanNgay: true }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { phuChuGocQ11Muc02: FALSE }),
      (b) =>
        Object.assign(b.quanHeCauPhucCauTuPC12, {
          voLocNguon: { ...b.voLocUngVienQ5Q9, ketQuaDieuKien: UNKNOWN },
        }),
      (b) => Object.assign(b.quanHeCauPhucCauTuPC12, { duocKetLuanNgay: true }),
    ];
    for (const patch of poison) {
      const bad = structuredClone(good);
      patch(bad);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(bad, pair, context, calendar)).toThrow();
    }
  });

  it('candidate on 癸亥 still UNKNOWN, source outside 1900–2100 UNKNOWN, invalid timezone refused', () => {
    for (const [date, can, chi] of [
      ['2026-05-01', ThienCan.QUY, DiaChi.HOI],
      ['2026-11-29', ThienCan.GIAP, DiaChi.THIN],
    ] as const) {
      const proof = phuDinhVoLocNgoaiMuoUngVienQ5Q9(date, zone, { can, chi });
      expect(proof.ketQuaDieuKien).toBe(UNKNOWN);
      expect(proof.ngoaiLeDienThucTheoNamThang).toBe(UNKNOWN);
      expect(proof.duocKetLuanNgay).toBe(false);
    }
    for (const date of ['1800-01-01', '2200-02-15']) {
      expect(
        phuDinhVoLocNgoaiMuoUngVienQ5Q9(date, zone, { can: ThienCan.GIAP, chi: DiaChi.TY })
          .ketQuaDieuKien,
      ).toBe(UNKNOWN);
    }
    expect(() =>
      phuDinhVoLocNgoaiMuoUngVienQ5Q9('2026-11-29', '', { can: ThienCan.GIAP, chi: DiaChi.TY }),
    ).toThrow('múi giờ');
  });
});
