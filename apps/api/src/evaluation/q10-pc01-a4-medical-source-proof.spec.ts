import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { docChuoiChungCuA4PC01CauY } from './q10-pc01-a4-medical-source-proof';

interface FixtureA4 {
  nguonHan: Record<string, string>;
  doiChung: readonly {
    loaiCanChung: string;
    ngayDanSu: string | null;
    trangThaiOracleNgay: string;
    ketLuanPhoChu: string;
    thieu: readonly string[];
  }[];
}

const fixture: FixtureA4 = JSON.parse(
  readFileSync(
    resolve(process.cwd(), 'src/evaluation/q10-pc01-a4-medical-oracle-candidates.json'),
    'utf8',
  ),
) as FixtureA4;

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (date: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(
    date,
    'Asia/Ho_Chi_Minh',
    calendar,
    factors,
    activities,
  );

describe('A4 #443: Q10 PC01 / Q11 §36 source-only chain, independent original witness', () => {
  it('locks source SHA and Hán wording from the original, NOT from the implementation', () => {
    const corpus = (vol: '010' | '011') =>
      readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + vol + '.txt'));
    const q10 = corpus('010');
    const q11 = corpus('011');
    expect(createHash('sha256').update(q10).digest('hex')).toBe(
      fixture.nguonHan.quyen10Sha256,
    );
    expect(createHash('sha256').update(q11).digest('hex')).toBe(
      fixture.nguonHan.quyen11Sha256,
    );
    const text10 = q10.toString('utf8').replace(/[¶\s]/g, '');
    const text11 = q11.toString('utf8').replace(/[¶\s]/g, '');
    for (const key of [
      'q10Pc01',
      'q10BinhHoi',
      'q10CanKy',
      'q10SauDangNgoaiTru',
      'q10PC04NgoaiLe',
      'q10PC05NgoaiLe',
    ] as const)
      expect(text10).toContain(fixture.nguonHan[key]);
    for (const key of ['q11TieuDe', 'q11NghiDau', 'q11KyDau'] as const)
      expect(text11).toContain(fixture.nguonHan[key]);
    expect(q10.toString('utf8')).toContain('<pb:KR3g0051_WYG_010-73b>');
    expect(q10.toString('utf8')).toContain('<pb:KR3g0051_WYG_010-32a>');
    expect(q11.toString('utf8')).toContain('<pb:KR3g0051_WYG_011-16b>');
  });

  it('keeps three required counterfactual types BLOCKED without independent civil-day oracles', () => {
    expect(fixture.doiChung.map((c) => c.loaiCanChung)).toEqual([
      'CHI_NGHI_Q11',
      'DONG_THOI_NGHI_KY_Q11',
      'KY_NGUON_BINH_HOI_KHONG_DUOC_GIAI',
    ]);
    for (const c of fixture.doiChung) {
      expect(c.ngayDanSu).toBeNull();
      expect(c.trangThaiOracleNgay).toBe('BLOCKED');
      expect(c.ketLuanPhoChu).toBe('CHUA_DU_CHUNG_CU');
      expect(c.thieu.length).toBeGreaterThan(0);
    }
  });

  it.each(['2026-11-29', '2026-02-04'] as const)(
    '%s: reads one real source-day bundle, but NEVER promotes Q11 or scoped Ji into a day verdict',
    (date) => {
      const b = day(date);
      const r = docChuoiChungCuA4PC01CauY(b);
      const cert = b.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!;
      expect(r.ngayDanSu).toBe(date);
      expect(r.maMucNguon).toBe('Q11:SECTION_36');
      expect(r.tenHan).toBe('求醫療病');
      expect(r.soMenhDeQ11ChuaKhoa).toBe(
        [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].filter(
          (clause) => clause.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ).length,
      );
      expect(r.kyBinhTuThanDuocGiaiRieng).toBe(false);
      expect(r.sauDangCanCatHung).toBe('CHUA_CO_ORACLE_GAN_DANG_CHO_NGAY_VA_VIEC');
      expect(r.phoChu).toBe('CHUA_DU_CHUNG_CU');
      expect(r.duocPhepPhoChu).toBe(false);
      expect(r.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    },
  );

  it('rejects a forged removal of one original §36 平日/死神 Ji', () => {
    const b = day('2026-11-29');
    const fake = {
      ...b,
      binhThangHoiCanKyQ10: {
        ...b.binhThangHoiCanKyQ10,
        cacMenhDeKy: b.binhThangHoiCanKyQ10.cacMenhDeKy.filter(
          (x) => !(x.maMucNguon === 'Q11:SECTION_36' && x.maNhanToKy === '死神'),
        ),
      },
    };
    expect(() => docChuoiChungCuA4PC01CauY(fake)).toThrow(
      'hai Kị nguyên bản',
    );
  });

  it('rejects a forged single-day factor pass and unrecognized source identity', () => {
    const b = day('2026-11-29');
    expect(() =>
      docChuoiChungCuA4PC01CauY({ ...b, soLanTinhYeuToNgay: 2 as never }),
    ).toThrow('không nhất quán');
    expect(() =>
      docChuoiChungCuA4PC01CauY({
        ...b,
        q11: { ...b.q11, theoMuc: b.q11.theoMuc.slice(1) },
      }),
    ).toThrow('không nhất quán');
    expect(() =>
      docChuoiChungCuA4PC01CauY({
        ...b,
        binhThangHoiCanKyQ10: {
          ...b.binhThangHoiCanKyQ10,
          phepCan: 'CHUA_DU_CHUNG_CU_GIAO_TIET',
        },
      }),
    ).toThrow('nhánh Bình/Hợi');
  });
});
