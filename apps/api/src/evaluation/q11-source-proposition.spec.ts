import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import {
  danhGiaCauNguonCoPhamViQ11,
  docBieuThucDieuKienNguonQ11,
  layCauNguonCoPhamViQ11,
} from './q11-source-proposition';
import type { BieuThucDieuKienNguonQ11 } from './q11-source-proposition';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const sourceId = 'Q11:SECTION_56';
const section = DANH_MUC_73_DUNG_SU_Q11[55]!;
const original = layNguyenVanHanMucQ11(sourceId)!;
const bundle = (d: string, z = zone) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);

describe('D4 source proposition AST: tri-state predicates, not date-selection booleans', () => {
  const can = { loai: 'CAN_NGAY' as const, can: ThienCan.NHAM };
  const chi = { loai: 'CHI_NGAY' as const, chi: DiaChi.MAO };
  const unknown = { loai: 'CHUA_KHOA' as const, maDieuKienNguon: 'Q10:PHO_CHU_23' };
  const evalFor = (a: BieuThucDieuKienNguonQ11, b?: { can: ThienCan; chi: DiaChi }) =>
    docBieuThucDieuKienNguonQ11(a, { canChiNgay: b });
  it('reads atomic stem and branch only from one exact calendar CanChi context', () => {
    expect(evalFor(can, { can: ThienCan.NHAM, chi: DiaChi.MAO })).toBe('KHOP_DIEU_KIEN');
    expect(evalFor(chi, { can: ThienCan.GIAP, chi: DiaChi.MAO })).toBe('KHOP_DIEU_KIEN');
    expect(evalFor(can, { can: ThienCan.GIAP, chi: DiaChi.MAO })).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(evalFor(chi, { can: ThienCan.NHAM, chi: DiaChi.TY })).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(evalFor(can)).toBe('CHUA_DU_CHUNG_CU');
    expect(evalFor(chi)).toBe('CHUA_DU_CHUNG_CU');
    expect(evalFor(unknown, { can: ThienCan.NHAM, chi: DiaChi.MAO })).toBe('CHUA_DU_CHUNG_CU');
  });
  it('generic AND/OR combine TRUE/FALSE/UNKNOWN without converting missing evidence to false', () => {
    const both = { loai: 'VA' as const, cac: [can, chi] };
    const either = { loai: 'HOAC' as const, cac: [can, chi] };
    for (const pair of [
      { p: { can: ThienCan.NHAM, chi: DiaChi.MAO }, all: 'KHOP_DIEU_KIEN', any: 'KHOP_DIEU_KIEN' },
      {
        p: { can: ThienCan.NHAM, chi: DiaChi.TY },
        all: 'KHONG_KHOP_DIEU_KIEN',
        any: 'KHOP_DIEU_KIEN',
      },
      {
        p: { can: ThienCan.GIAP, chi: DiaChi.MAO },
        all: 'KHONG_KHOP_DIEU_KIEN',
        any: 'KHOP_DIEU_KIEN',
      },
      {
        p: { can: ThienCan.GIAP, chi: DiaChi.TY },
        all: 'KHONG_KHOP_DIEU_KIEN',
        any: 'KHONG_KHOP_DIEU_KIEN',
      },
    ] as const) {
      expect(evalFor(both, pair.p)).toBe(pair.all);
      expect(evalFor(either, pair.p)).toBe(pair.any);
    }
    expect(evalFor(both)).toBe('CHUA_DU_CHUNG_CU');
    expect(evalFor(either)).toBe('CHUA_DU_CHUNG_CU');
    expect(
      evalFor({ loai: 'VA', cac: [can, unknown] }, { can: ThienCan.GIAP, chi: DiaChi.MAO }),
    ).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(
      evalFor({ loai: 'VA', cac: [can, unknown] }, { can: ThienCan.NHAM, chi: DiaChi.MAO }),
    ).toBe('CHUA_DU_CHUNG_CU');
    expect(
      evalFor({ loai: 'HOAC', cac: [can, unknown] }, { can: ThienCan.NHAM, chi: DiaChi.MAO }),
    ).toBe('KHOP_DIEU_KIEN');
    expect(
      evalFor({ loai: 'HOAC', cac: [can, unknown] }, { can: ThienCan.GIAP, chi: DiaChi.MAO }),
    ).toBe('CHUA_DU_CHUNG_CU');
    expect(() => evalFor({ loai: 'VA', cac: [] })).toThrow('tập rỗng');
    expect(() => evalFor({ loai: 'HOAC', cac: [] })).toThrow('tập rỗng');
    expect(() => evalFor({ loai: 'CHUA_KHOA', maDieuKienNguon: '  ' })).toThrow('thiếu mã');
  });
  it('§56 has TWO source-scoped Can/Chi predicates, not a generic Ji', () => {
    expect(section.tenHan).toBe('開渠穿井');
    expect(section.coVerticalHienTai).toBe(false);
    expect(section.maVerticalHienTai).toBeUndefined();
    const clauses = layCauNguonCoPhamViQ11(sourceId);
    expect(clauses).toHaveLength(2);
    expect(clauses.map((r) => r.chuHanNguon)).toEqual(['壬日止忌開渠', '卯日止忌穿井']);
    expect(clauses.map((r) => r.tenViecConHan)).toEqual(['開渠', '穿井']);
    expect(clauses.map((r) => r.dieuKien)).toEqual([
      { loai: 'CAN_NGAY', can: ThienCan.NHAM },
      { loai: 'CHI_NGAY', chi: DiaChi.MAO },
    ]);
    for (const clause of clauses) {
      expect(
        original.kyHan.slice(
          clause.viTriTrongDoan,
          clause.viTriTrongDoan + clause.chuHanNguon.length,
        ),
      ).toBe(clause.chuHanNguon);
      expect(clause.phiaVanBanHan).toBe('JI');
      expect(clause.phamVi).toBe('CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC');
      expect(clause).not.toHaveProperty('ngayTot');
    }
    expect(layCauNguonCoPhamViQ11('Q11:SECTION_08')).toHaveLength(1);
    expect(layCauNguonCoPhamViQ11('Q11:SECTION_58')).toHaveLength(1);
    expect(layCauNguonCoPhamViQ11('Q11:SECTION_55')).toEqual([]);
    expect(layCauNguonCoPhamViQ11('Q11:SECTION_74')).toEqual([]);
  });
  it('§8 止宜襲爵受封 and §58 止忌補垣 hold scope WITHOUT an invented day predicate', () => {
    for (const [n, text, job, side] of [
      [8, '止宜襲爵受封', '襲爵受封', 'YI'],
      [58, '止忌補垣', '補垣', 'JI'],
    ] as const) {
      const id = 'Q11:SECTION_' + String(n).padStart(2, '0');
      const source = layNguyenVanHanMucQ11(id)!;
      const clauses = layCauNguonCoPhamViQ11(id);
      expect(clauses).toHaveLength(1);
      const clause = clauses[0]!;
      expect(clause.chuHanNguon).toBe(text);
      expect(clause.tenViecConHan).toBe(job);
      expect(clause.phiaVanBanHan).toBe(side);
      expect(clause.dauHieuPhamVi).toBe(side === 'YI' ? '止宜' : '止忌');
      expect(clause.dieuKien).toEqual({
        loai: 'CHUA_KHOA',
        maDieuKienNguon: id + ':' + job,
      });
      const raw = side === 'YI' ? source.nenHan! : source.kyHan;
      expect(
        raw.slice(clause.viTriTrongDoan, clause.viTriTrongDoan + clause.chuHanNguon.length),
      ).toBe(text);
      for (const pair of [
        { can: ThienCan.NHAM, chi: DiaChi.MAO },
        { can: ThienCan.GIAP, chi: DiaChi.TY },
      ]) {
        expect(danhGiaCauNguonCoPhamViQ11(id, { canChiNgay: pair })[0]?.ketQuaDieuKien).toBe(
          'CHUA_DU_CHUNG_CU',
        );
      }
      const out = bundle('2026-11-29');
      const evidence = out.q11.theoMuc[n - 1]!;
      expect(evidence.menhDeCoPhamVi).toHaveLength(1);
      expect(evidence.menhDeCoPhamVi[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(evidence.nenCoChungCu).toEqual([]);
      expect(evidence.kyCoChungCu).toEqual([]);
      expect(out.q11.maMucCoNenChungCu).not.toContain(id);
      expect(out.q11.maMucCoKyChungCu).not.toContain(id);
    }
  });

  it('independent 60-CanChi oracle: 壬 stem and 卯 branch are DIFFERENT source predicates', () => {
    for (let i = 0; i < 60; i++) {
      const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
      const rows = danhGiaCauNguonCoPhamViQ11(sourceId, { canChiNgay: pair });
      expect(rows).toHaveLength(2);
      expect(rows[0]!.ketQuaDieuKien).toBe(
        i % 10 === 8 ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      );
      expect(rows[1]!.ketQuaDieuKien).toBe(
        i % 12 === 3 ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      );
      expect(rows.every((x) => !x.duocKetLuanNgay)).toBe(true);
      expect(rows.every((x) => x.phiaVanBanHan === 'JI')).toBe(true);
    }
    expect(danhGiaCauNguonCoPhamViQ11(sourceId, {}).map((x) => x.ketQuaDieuKien)).toEqual([
      'CHUA_DU_CHUNG_CU',
      'CHUA_DU_CHUNG_CU',
    ]);
  });
  it('365 real civil days: one shared Q10/Q11 factor pass and NO fake Ji from a scoped clause', () => {
    const shown = new Set<string>();
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const book = bundle(date);
      const canChi = lich.tinhCanChiNgay(date);
      const detail = book.q11.theoMuc[55]!;
      expect(detail.maMucNguon).toBe(sourceId);
      expect(detail.menhDeCoPhamVi.map((x) => x.ketQuaDieuKien)).toEqual([
        canChi.can === ThienCan.NHAM ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        canChi.chi === DiaChi.MAO ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      ]);
      for (const r of detail.menhDeCoPhamVi)
        if (r.ketQuaDieuKien === 'KHOP_DIEU_KIEN') shown.add(r.tenViecConHan);
      expect(detail.nenCoChungCu).toEqual([]);
      expect(detail.kyCoChungCu).toEqual([]);
      expect(detail.daKhoaToanBoMucQ11).toBe(false);
      expect(book.q11.maMucCoKyChungCu).not.toContain(sourceId);
      expect(book.soLanTinhYeuToNgay).toBe(1);
      expect(book).not.toHaveProperty('ngayTot');
    }
    expect(shown).toEqual(new Set(['開渠', '穿井']));
  }, 90000);
  it('both query directions share SAME section row and one factor call/day, no 39th evaluator', () => {
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const r = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sourceId,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(r.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
    expect(r.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
    expect(r.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates);
    for (const selected of r.theoViec!.chiTietChungCuTheoNgay) {
      const byDay = r.theoNgay.find((x) => x.ngayDanSu === selected.ngayDanSu)!;
      expect(byDay.chiTietMucCoMenhDePhamVi).toHaveLength(3);
      expect(byDay.chiTietMucCoMenhDePhamVi.find((x) => x.maMucNguon === sourceId)).toBe(
        selected.mucNguon,
      );
      expect(selected.mucNguon.menhDeCoPhamVi).toHaveLength(2);
      expect(selected.mucNguon.kyCoChungCu).toEqual([]);
      expect(selected.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
  });
  it('a forged scope, missing clause or falsified predicate outcome FAILS the Q10/Q11 consistency guard', () => {
    const date = '2026-11-29';
    const b = bundle(date);
    const sex = lich.tinhCanChiNgay(date);
    const month = lich.tinhChiThangTaiThoiDiem(new Date('2026-11-29T05:00:00Z'));
    const list = factors.tinh({
      chiThang: month,
      canNgay: sex.can,
      chiNgay: sex.chi,
      dangThoVuong: false,
    });
    const expected = b.q11.theoMuc[55]!.menhDeCoPhamVi;
    expect(expected).toHaveLength(2);
    const mutations = [
      [expected[0]!],
      expected.map((x) => ({ ...x, ketQuaDieuKien: 'KHOP_DIEU_KIEN' })),
      expected.map((x) => ({ ...x, tenViecConHan: '穿井' })),
      expected.map((x) => ({ ...x, chuHanNguon: '壬日止忌開渠造假' })),
      expected.map((x) => ({ ...x, duocKetLuanNgay: true })),
    ];
    for (const rows of mutations) {
      const forged = structuredClone(b);
      Object.assign(forged.q11.theoMuc[55]!, { menhDeCoPhamVi: rows });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, sex, list)).toThrow(
        'Q11 bị giả mệnh đề có phạm vi',
      );
    }
  });
});
