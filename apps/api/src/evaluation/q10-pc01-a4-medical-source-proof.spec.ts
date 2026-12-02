import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { docChuoiChungCuA4PC01CauY } from './q10-pc01-a4-medical-source-proof';

interface FixtureA4 {
  ngayUngVienKyThuatKhongPhaiOracle: readonly {
    ngayDanSu: string;
    vaiTroKiem: string;
    nguonNgay: string;
    trangThai: 'CHUA_DU_CHUNG_CU';
  }[];
  nguonHan: Record<string, string>;
  oracleDieuKienTheoLoaiNgay: {
    nguonViet: string;
    chuVietTrongO: string;
    nhanhNguon: {
      chiThang: string;
      truc: string;
      catThan: readonly string[];
      hang: string;
      cot: string;
    };
    q11NghiRieng: readonly string[];
    q11KyRieng: readonly string[];
    nguonDoiChung: string;
    duocKetLuanNgay: false;
  };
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
  lapBoChungCuNguonQ10Q11TheoNgay(date, 'Asia/Ho_Chi_Minh', calendar, factors, activities);

describe('A4 #443: Q10 PC01 / Q11 §36 source-only chain, independent original witness', () => {
  it('locks source SHA and Hán wording from the original, NOT from the implementation', () => {
    const corpus = (vol: '010' | '011') =>
      readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + vol + '.txt'));
    const q10 = corpus('010');
    const q11 = corpus('011');
    expect(createHash('sha256').update(q10).digest('hex')).toBe(fixture.nguonHan.quyen10Sha256);
    expect(createHash('sha256').update(q11).digest('hex')).toBe(fixture.nguonHan.quyen11Sha256);
    // The six-grade phrase spans WYG_010-33b→34a. Strip only folio
    // metadata and original line separators, NOT actual source glyphs.
    const compact = (source: Buffer) =>
      source
        .toString('utf8')
        .replace(/<pb:[^>]+>/g, '')
        .replace(/[¶\s]/g, '');
    const text10 = compact(q10);
    const text11 = compact(q11);
    for (const key of [
      'q10Pc01',
      'q10BinhHoi',
      'q10CanKy',
      'q10NhanhHoiThangHang',
      'q10DangTren',
      'q10SauDangNgoaiTru',
      'q10PC04NgoaiLe',
      'q10PC05NgoaiLe',
    ] as const)
      expect(text10).toContain(fixture.nguonHan[key]);
    for (const key of [
      'q11TieuDe',
      'q11NghiDau',
      'q11KyDau',
      'q11NghiToanVan',
      'q11KyToanVan',
    ] as const)
      expect(text11).toContain(fixture.nguonHan[key]);
    const originalQ11Section = layNguyenVanHanMucQ11('Q11:SECTION_36');
    expect(originalQ11Section?.nenHan).toBe(fixture.nguonHan.q11NghiToanVan);
    expect(originalQ11Section?.kyHan).toBe(fixture.nguonHan.q11KyToanVan);
    expect(q10.toString('utf8')).toContain('<pb:KR3g0051_WYG_010-73b>');
    expect(q10.toString('utf8')).toContain('<pb:KR3g0051_WYG_010-32a>');
    expect(q11.toString('utf8')).toContain('<pb:KR3g0051_WYG_011-16b>');
  });

  it('locks an independent original table grade for a Hợi/Bình class, not a date', () => {
    // Literal transcription read from the user-provided PDF scan, T1 in831/PDF838.
    // Never derive this expected source table cell from the implementation.
    const o = fixture.oracleDieuKienTheoLoaiNgay;
    expect(o.nguonViet).toContain('trang in 831/PDF 838');
    expect(o.chuVietTrongO).toBe('Tháng Hợi: ngày Tương - Thời đức Lục hợp');
    expect(o.nhanhNguon).toEqual({
      chiThang: '亥',
      truc: '平日',
      catThan: ['時徳', '六合'],
      hang: 'NGAY_BINH',
      cot: 'THUONG',
    });
    expect(o.q11NghiRieng).toEqual(['時徳']);
    expect(o.q11KyRieng).toEqual(['平日', '死神']);
    expect(o.nguonDoiChung).toBe('CHUNG_DUOC_QUAN_HE_THEO_LOAI_NGAY_CHUA_CHUNG_DUOC_NGAY_DAN_SU');
    expect(o.duocKetLuanNgay).toBe(false);
  });

  it('compares original grade with shared day context but never publishes a verdict', () => {
    // Dates merely exercise the EXISTING date bundle. They are not original-book
    // day oracles; the classification expectation is from the PDF table ABOVE.
    let matched = 0;
    for (let i = 0; i < 35; i++) {
      const b = day(congNgayDanSu('2026-11-06', i));
      const r = docChuoiChungCuA4PC01CauY(b);
      const sourceDay = b.q10.ngay;
      const matchesOriginalTableClass =
        sourceDay.tietKhiDoiChiThangTrongNgay.length === 0 &&
        sourceDay.chiThangTaiGiuaNgay === DiaChi.HOI &&
        sourceDay.trucTaiGiuaNgay === ThapNhiTruc.BINH;
      if (matchesOriginalTableClass) {
        matched++;
        expect(r.dangNhanhTheoBangNguon).toBe('THUONG_THEO_BANG_NGUON_BINH_THANG_HOI');
        expect(r.phamViKyRieng).toBe('BINH_HOI_GIU_KY_CAU_Y_DO_BINH_TU_THAN');
        expect(r.kyQ11DaKhop).toContain('平日');
        expect(r.kyQ11DaKhop).toContain('死神');
      } else {
        expect(r.dangNhanhTheoBangNguon).toBe('CHUA_CHUNG_DUOC_DANG_BANG_NGUON_CHO_NHANH_KHAC');
      }
      expect(r.sauDangCanCatHung).toBe('CHUA_CO_ORACLE_GAN_DANG_CHO_NGAY_VA_VIEC');
      expect(r.phoChu).toBe('CHUA_DU_CHUNG_CU');
      expect(r.duocPhepPhoChu).toBe(false);
      expect(r.duocKetLuanNgay).toBe(false);
    }
    expect(matched).toBeGreaterThan(0);
  }, 90000);

  it('records three REAL calendar candidates but NEVER counts them as independent book-day oracles', () => {
    const [yiCandidate, yinJiCandidate, retainedJiCandidate] =
      fixture.ngayUngVienKyThuatKhongPhaiOracle;
    expect([
      yiCandidate?.ngayDanSu,
      yinJiCandidate?.ngayDanSu,
      retainedJiCandidate?.ngayDanSu,
    ]).toEqual(['2026-05-01', '2026-11-24', '2028-11-25']);
    for (const item of fixture.ngayUngVienKyThuatKhongPhaiOracle) {
      expect(item.nguonNgay).toBe('DU_LIEU_LICH_CHUNG_UNG_VIEN_KHONG_CO_ORACLE_DOC_LAP');
      expect(item.trangThai).toBe('CHUA_DU_CHUNG_CU');
    }
    for (const d of ['2026-11-24', '2028-11-25'] as const) {
      const snapshot = day(d);
      const result = docChuoiChungCuA4PC01CauY(snapshot);
      // Test only the book's CLASS CONDITIONAL against the technical calendar;
      // Gregorian date itself has not been independently attested by the book.
      expect(snapshot.q10.ngay.chiThangTaiGiuaNgay).toBe(DiaChi.HOI);
      expect(snapshot.q10.ngay.trucTaiGiuaNgay).toBe(ThapNhiTruc.BINH);
      expect(result.dangNhanhTheoBangNguon).toBe('THUONG_THEO_BANG_NGUON_BINH_THANG_HOI');
      expect(result.phamViKyRieng).toBe('BINH_HOI_GIU_KY_CAU_Y_DO_BINH_TU_THAN');
      expect(result.phoChu).toBe('CHUA_DU_CHUNG_CU');
      expect(result.duocKetLuanNgay).toBe(false);
      expect(snapshot.soLanTinhYeuToNgay).toBe(1);
    }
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
    expect(() => docChuoiChungCuA4PC01CauY(fake)).toThrow('hai Kị nguyên bản');
  });

  it('rejects altered Q11 §36 original Yi and Ji text even when section name and day agree', () => {
    const b = day('2026-11-29');
    const original = b.q11.theoMuc[35]!;
    const cert = original.chungNhanTronMenhDeNguon!;
    for (const forgedCert of [
      { ...cert, chuHanNen: '宜時徳' },
      { ...cert, chuHanKy: '忌平日死神' },
      { ...cert, trangViet: 854 },
    ]) {
      const forged = {
        ...b,
        q11: {
          ...b.q11,
          theoMuc: b.q11.theoMuc.map((row, i) =>
            i === 35 ? { ...row, chungNhanTronMenhDeNguon: forgedCert } : row,
          ),
        },
      };
      expect(() => docChuoiChungCuA4PC01CauY(forged)).toThrow(
        'chứng thư Q10/Q11 ngày/cầu y không nhất quán',
      );
    }
  });

  it('rejects forged Q11 Ping/Death Spirit matches in a Hợi/Bình source-day branch', () => {
    let witnessed: ReturnType<typeof day> | null = null;
    for (let i = 0; i < 35; i++) {
      const b = day(congNgayDanSu('2026-11-06', i));
      if (b.binhThangHoiCanKyQ10.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG') {
        witnessed = b;
        break;
      }
    }
    expect(witnessed).not.toBeNull();
    const b = witnessed!;
    const original = b.q11.theoMuc[35]!;
    const cert = original.chungNhanTronMenhDeNguon!;
    for (const name of ['平日', '死神'] as const) {
      const forged = {
        ...b,
        q11: {
          ...b.q11,
          theoMuc: b.q11.theoMuc.map((row, i) =>
            i === 35
              ? {
                  ...row,
                  chungNhanTronMenhDeNguon: {
                    ...cert,
                    cacMenhDeKy: cert.cacMenhDeKy.map((c) =>
                      c.chuHan === name
                        ? { ...c, ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' as const }
                        : c,
                    ),
                  },
                }
              : row,
          ),
        },
      };
      expect(() => docChuoiChungCuA4PC01CauY(forged)).toThrow('Q11 chưa chứng Kị Bình/Tử Thần');
    }
  }, 90000);

  it('rejects a forged single-day factor pass and unrecognized source identity', () => {
    const b = day('2026-11-29');
    expect(() => docChuoiChungCuA4PC01CauY({ ...b, soLanTinhYeuToNgay: 2 as never })).toThrow(
      'không nhất quán',
    );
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
