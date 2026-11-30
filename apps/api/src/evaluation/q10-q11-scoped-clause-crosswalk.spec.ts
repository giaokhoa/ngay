import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { doiChieuQuanHePhamViQ10Q11 } from './q10-q11-scoped-clause-crosswalk';
import { danhGiaCauNguonCoPhamViQ11 } from './q11-source-proposition';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { docBieuThucDieuKienNguon } from './source-condition';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const pc08 = DIEU_LE_PHO_CHU_Q10[7]!;
const q11 = layNguyenVanHanMucQ11('Q11:SECTION_56')!;
const bundle = (day: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, z, lich, factors, rules);

describe('D4 one common Q10/Q11 tri-state expression algebra: PC08 scoped cross-usage relation', () => {
  it('two cross-usage clauses are EXACT original Hán text and §56 scoped Ji, no invented business', () => {
    expect(pc08.ma).toBe('Q10:PHO_CHU_08');
    expect(pc08.trangHan).toEqual(['74a']);
    expect(pc08.nguyenVanHan).toBe('凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井');
    expect(q11.tieuDeHan).toBe('開渠穿井');
    expect(q11.trangHanMoDau).toBe('21b');
    expect(q11.kyHan).toContain('壬日止忌開渠卯日止忌穿井');
    const pair = { can: ThienCan.AT, chi: DiaChi.MAO };
    const scopes = danhGiaCauNguonCoPhamViQ11('Q11:SECTION_56', { canChiNgay: pair });
    const edges = doiChieuQuanHePhamViQ10Q11({ canChiNgay: pair }, scopes);
    expect(edges).toHaveLength(2);
    expect(edges.map((x) => [x.viecConNguonKyHan, x.viecConDichKhongChuNenHan])).toEqual([
      ['穿井', '開渠'],
      ['開渠', '穿井'],
    ]);
    expect(edges.map((x) => x.chuHanKhoanQ10)).toEqual([
      '夘日忌穿井不註宜開渠',
      '壬日忌開渠不註宜穿井',
    ]);
    expect(edges.map((x) => x.chuHanMucQ11)).toEqual(['卯日止忌穿井', '壬日止忌開渠']);
    for (const edge of edges) {
      expect(
        pc08.nguyenVanHan.slice(
          edge.viTriTrongKhoanQ10,
          edge.viTriTrongKhoanQ10 + edge.chuHanKhoanQ10.length,
        ),
      ).toBe(edge.chuHanKhoanQ10);
      expect(
        q11.kyHan.slice(
          edge.viTriTrongDoanKyQ11,
          edge.viTriTrongDoanKyQ11 + edge.chuHanMucQ11.length,
        ),
      ).toBe(edge.chuHanMucQ11);
      expect(edge.phamVi).toBe('Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU');
      expect(edge.maKhoanQ10).toBe(pc08.ma);
      expect(edge.maMucNguonQ11).toBe(q11.maMucNguon);
      expect(edge.duocPhepBoChuNen).toBe(false);
      expect(edge.duocKetLuanNgay).toBe(false);
      expect(edge).not.toHaveProperty('ngayTot');
      expect(edge).not.toHaveProperty('chuNen');
      expect(edge).not.toHaveProperty('chuKy');
    }
    // The source retains the Q10 夘 glyph, not a silent global 卯 replacement.
    expect(edges[0]!.chuHanKhoanQ10.startsWith('夘')).toBe(true);
    expect(edges[0]!.chuHanMucQ11.startsWith('卯')).toBe(true);
  });

  it('independent 60 canonical CanChi: two trigger predicates use the SAME engine as §56', () => {
    let seenBranch = 0,
      seenStem = 0;
    for (let i = 0; i < 60; i++) {
      const datePair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
      const scopes = danhGiaCauNguonCoPhamViQ11('Q11:SECTION_56', { canChiNgay: datePair });
      const edges = doiChieuQuanHePhamViQ10Q11({ canChiNgay: datePair }, scopes);
      const branch = datePair.chi === DiaChi.MAO;
      const stem = datePair.can === ThienCan.NHAM;
      expect(edges.map((x) => x.ketQuaDieuKienNguon)).toEqual([
        branch ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        stem ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      ]);
      expect(scopes[1]!.ketQuaDieuKien).toBe(edges[0]!.ketQuaDieuKienNguon);
      expect(scopes[0]!.ketQuaDieuKien).toBe(edges[1]!.ketQuaDieuKienNguon);
      if (branch) seenBranch++;
      if (stem) seenStem++;
      // A valid 60-year cycle alternates stem and branch parity, so a Mão
      // branch cannot occur with a Nhâm stem at the same time.
      expect(branch && stem).toBe(false);
      expect(edges.every((x) => !x.duocPhepBoChuNen && !x.duocKetLuanNgay)).toBe(true);
    }
    expect(seenBranch).toBe(5);
    expect(seenStem).toBe(6);
  });

  it('rejects impossible day pair NHAM/MAO before Q10 cross-use conditions', () => {
    const impossible = { can: ThienCan.NHAM, chi: DiaChi.MAO };
    const computed = danhGiaCauNguonCoPhamViQ11('Q11:SECTION_56', {
      canChiNgay: impossible,
    });
    expect(() => doiChieuQuanHePhamViQ10Q11({ canChiNgay: impossible }, computed)).toThrow(
      'lục thập hoa giáp',
    );
  });

  it('MISSING calendar context stays UNKNOWN for both source predicates; no Q10 annotation', () => {
    const rows = danhGiaCauNguonCoPhamViQ11('Q11:SECTION_56', {});
    expect(doiChieuQuanHePhamViQ10Q11({}, rows).map((x) => x.ketQuaDieuKienNguon)).toEqual([
      'CHUA_DU_CHUNG_CU',
      'CHUA_DU_CHUNG_CU',
    ]);
    expect(
      docBieuThucDieuKienNguon(
        {
          loai: 'VA',
          cac: [
            { loai: 'CAN_NGAY', can: ThienCan.NHAM },
            { loai: 'CHUA_KHOA', maDieuKienNguon: 'Q10:PHO_CHU_08' },
          ],
        },
        {},
      ),
    ).toBe('CHUA_DU_CHUNG_CU');
    expect(
      docBieuThucDieuKienNguon(
        {
          loai: 'HOAC',
          cac: [
            { loai: 'CHI_NGAY', chi: DiaChi.MAO },
            { loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SECTION_56' },
          ],
        },
        { canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.MAO } },
      ),
    ).toBe('KHOP_DIEU_KIEN');
  });

  it('one 2026 full-year date bundle: Q10 cross scope and Q11 §56 share the same CanChi/one factor pass', () => {
    let branchMatches = 0,
      stemMatches = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const source = bundle(date);
      const pair = lich.tinhCanChiNgay(date);
      const edges = source.lienHePhamViQ10Q11;
      expect(edges).toHaveLength(2);
      expect(edges.map((x) => x.ketQuaDieuKienNguon)).toEqual([
        pair.chi === DiaChi.MAO ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        pair.can === ThienCan.NHAM ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      ]);
      expect(source.q11.theoMuc[55]!.menhDeCoPhamVi.map((x) => x.ketQuaDieuKien)).toEqual([
        edges[1]!.ketQuaDieuKienNguon,
        edges[0]!.ketQuaDieuKienNguon,
      ]);
      expect(source.soLanTinhYeuToNgay).toBe(1);
      expect(source.q11.theoMuc[55]!.nenCoChungCu).toEqual([]);
      expect(source.q11.theoMuc[55]!.kyCoChungCu).toEqual([]);
      expect(source.q11.theoMuc[55]!.daKhoaToanBoMucQ11).toBe(false);
      expect(source).not.toHaveProperty('ngayTot');
      expect(source).not.toHaveProperty('chuKy');
      if (pair.chi === DiaChi.MAO) branchMatches++;
      if (pair.can === ThienCan.NHAM) stemMatches++;
    }
    expect(branchMatches).toBeGreaterThan(0);
    expect(stemMatches).toBeGreaterThan(0);
  }, 40000);

  it('three IANA timezones, same date-specific source relation, still no real Yi/Ji annotation', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'Pacific/Auckland', 'America/Los_Angeles']) {
      const date = '2026-11-29';
      const b = bundle(date, tz);
      expect(b.q10.ngay.muiGio).toBe(tz);
      expect(b.lienHePhamViQ10Q11).toHaveLength(2);
      expect(b.lienHePhamViQ10Q11.every((r) => r.duocPhepBoChuNen === false)).toBe(true);
      expect(b.q11.theoMuc[55]!.daKhoaToanBoMucQ11).toBe(false);
    }
  });

  it('forged/missing/Q11 wrong-scope facts are rejected before source annotation', () => {
    const pair = { can: ThienCan.AT, chi: DiaChi.MAO };
    const original = danhGiaCauNguonCoPhamViQ11('Q11:SECTION_56', { canChiNgay: pair });
    const bad = [
      original.slice(0, 1),
      original.map((x) => ({ ...x, duocKetLuanNgay: true })),
      original.map((x) => ({ ...x, tenViecConHan: '開渠' })),
      original.map((x) => ({ ...x, chuHanNguon: '卯日止忌開渠' })),
      original.map((x) => ({ ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' })),
      original.map((x) => ({ ...x, dieuKien: { loai: 'CAN_NGAY', can: ThienCan.NHAM } })),
    ];
    for (const fake of bad) {
      expect(() =>
        doiChieuQuanHePhamViQ10Q11({ canChiNgay: pair }, fake as typeof original),
      ).toThrow(/Q10 PC08/);
    }
  });

  it('both date→use and use→dates share one PC08 source cross-link object and one factor pass/day', () => {
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const factSpy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const two = traChungCuHaiChieuQ11(
      dates,
      zone,
      {
        lich,
        yeuTo: { tinh: factSpy },
        quyTac: rules,
      },
      'Q11:SECTION_56',
    );
    expect(factSpy).toHaveBeenCalledTimes(dates.length);
    expect(two.theoViec?.lienHeNguonQ10TheoNgay).toHaveLength(dates.length);
    for (const [i, byUse] of two.theoViec!.lienHeNguonQ10TheoNgay.entries()) {
      const byDate = two.theoNgay[i]!;
      expect(byUse.ngayDanSu).toBe(byDate.ngayDanSu);
      expect(byUse.lienHeNguonQ10).toBe(byDate.lienHeNguonCoPhamViQ10Q11);
      expect(byUse.lienHeNguonQ10).toHaveLength(2);
      expect(byUse.lienHeNguonQ10.every((r) => !r.duocPhepBoChuNen)).toBe(true);
      expect(two.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(dates);
    }
    const another = traChungCuHaiChieuQ11(
      [dates[0]!],
      zone,
      {
        lich,
        yeuTo: factors,
        quyTac: rules,
      },
      'Q11:SECTION_08',
    );
    expect(another.theoViec?.lienHeNguonQ10TheoNgay[0]?.lienHeNguonQ10).toEqual([]);
    expect(another.theoNgay[0]?.lienHeNguonCoPhamViQ10Q11).toHaveLength(2);
  });

  it('a forged cross-volume link cannot bypass single Q10/Q11 consistency gate', () => {
    const date = '2026-11-29';
    const original = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const month = lich.tinhChiThangTaiThoiDiem(new Date('2026-11-29T05:00:00Z'));
    const factorList = factors.tinh({
      chiThang: month,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: false,
    });
    const attempts = [
      original.lienHePhamViQ10Q11.slice(0, 1),
      original.lienHePhamViQ10Q11.map((x) => ({ ...x, duocPhepBoChuNen: true })),
      original.lienHePhamViQ10Q11.map((x) => ({ ...x, duocKetLuanNgay: true })),
      original.lienHePhamViQ10Q11.map((x) => ({ ...x, chuHanKhoanQ10: '夘日忌穿井不註宜穿井' })),
      original.lienHePhamViQ10Q11.map((x) => ({ ...x, viecConNguonKyHan: '開渠' })),
      original.lienHePhamViQ10Q11.map((x) => ({ ...x, ketQuaDieuKienNguon: 'KHOP_DIEU_KIEN' })),
    ];
    for (const forged of attempts) {
      const attack = structuredClone(original);
      Object.assign(attack, { lienHePhamViQ10Q11: forged });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(attack, pair, factorList)).toThrow(
        'Q10/Q11 thiếu hoặc giả mạo liên hệ nguồn PC08',
      );
    }
  });

  it('only source-predicate comparison is supported: PC08 still has no full original Ji or Q10 balance oracle', () => {
    const b = bundle('2026-11-29');
    expect(b.q10).not.toHaveProperty('chuNen');
    expect(b.q10).not.toHaveProperty('chuKy');
    expect(b.q11.maMucCoKyChungCu).not.toContain('Q11:SECTION_56');
    expect(b.lienHePhamViQ10Q11.every((x) => !x.duocPhepBoChuNen && !x.duocKetLuanNgay)).toBe(true);
    expect(b).not.toHaveProperty('ngayTot');
  });
});
