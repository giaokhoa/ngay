import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { doiChieuPC09PC11TheoNgayNguonQ10Q11 } from './q10-q11-pc09-pc11-source-day-clauses';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const matched = (b: boolean) => (b ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');

describe('D4 Q10 PC09/10/11 source-only subactivity suppression predicates from ONE date kernel', () => {
  it('Q10 PC09/10/11 exact Hán source text, original Q11 Ji stems/branches and source section targets', () => {
    const original09 = DIEU_LE_PHO_CHU_Q10[8]!;
    const original10 = DIEU_LE_PHO_CHU_Q10[9]!;
    const original11 = DIEU_LE_PHO_CHU_Q10[10]!;
    expect(original09).toMatchObject({
      ma: 'Q10:PHO_CHU_09',
      nguyenVanHan: '凡巳日忌出行不註宜出師遣使',
      trangViet: 835,
      trangHan: ['74a'],
    });
    expect(original10).toMatchObject({
      ma: 'Q10:PHO_CHU_10',
      nguyenVanHan: '凡酉日忌宴㑹亦不註宜慶賜賞賀',
      trangViet: 835,
      trangHan: ['74b'],
    });
    expect(original11).toMatchObject({
      ma: 'Q10:PHO_CHU_11',
      nguyenVanHan: '凡丁日忌剃頭亦不註宜整容',
      trangViet: 835,
      trangHan: ['74b'],
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_19')).toMatchObject({
      tieuDeHan: '行幸遣使(出行同/)',
      trangHanMoDau: '11a',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_19')!.kyHan).toMatch(/巳日$/u);
    expect(layNguyenVanHanMucQ11('Q11:SECTION_22')).toMatchObject({
      tieuDeHan: '出師',
      trangHanMoDau: '12a',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_16')).toMatchObject({
      tieuDeHan: '宴會(㑹親友同/)',
      trangHanMoDau: '10b',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_16')!.kyHan).toMatch(/酉日$/u);
    expect(layNguyenVanHanMucQ11('Q11:SECTION_15')).toMatchObject({
      tieuDeHan: '慶賜賞賀',
      trangHanMoDau: '10a',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_34')).toMatchObject({
      tieuDeHan: '整容剃頭',
      trangHanMoDau: '15b',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_34')!.kyHan).toContain('丁日每月十二日十五日');
    const result = doiChieuPC09PC11TheoNgayNguonQ10Q11({
      canChiNgay: { can: ThienCan.DINH, chi: DiaChi.TI },
    });
    expect(result).toHaveLength(4);
    expect(
      result.map((r) => [
        r.maKhoanQ10,
        r.maMucKyNguonQ11,
        r.maMucDichQ11,
        r.viecConKyHan,
        r.viecConDichKhongChuNenHan,
      ]),
    ).toEqual([
      ['Q10:PHO_CHU_09', 'Q11:SECTION_19', 'Q11:SECTION_22', '出行', '出師'],
      ['Q10:PHO_CHU_09', 'Q11:SECTION_19', 'Q11:SECTION_19', '出行', '遣使'],
      ['Q10:PHO_CHU_10', 'Q11:SECTION_16', 'Q11:SECTION_15', '宴㑹', '慶賜賞賀'],
      ['Q10:PHO_CHU_11', 'Q11:SECTION_34', 'Q11:SECTION_34', '剃頭', '整容'],
    ]);
    for (const r of result) {
      const q10 = DIEU_LE_PHO_CHU_Q10.find((x) => x.ma === r.maKhoanQ10)!;
      const q11 = layNguyenVanHanMucQ11(r.maMucKyNguonQ11)!;
      expect(
        q10.nguyenVanHan.slice(
          r.viTriThaoTacTrongKhoanQ10,
          r.viTriThaoTacTrongKhoanQ10 + r.chuThaoTacQ10Han.length,
        ),
      ).toBe(r.chuThaoTacQ10Han);
      expect(
        q11.kyHan.slice(
          r.viTriTrongDoanKyQ11,
          r.viTriTrongDoanKyQ11 + r.chuDieuKienKyQ11Han.length,
        ),
      ).toBe(r.chuDieuKienKyQ11Han);
      expect(r.viTriThaoTacTrongKhoanQ10).toBe(1);
      expect(r.trangVietQ10).toBe(835);
      expect(r.phamVi).toBe('PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU');
      expect(r.duocPhepBoChuNen).toBe(false);
      expect(r.duocKetLuanNgay).toBe(false);
      expect(r).not.toHaveProperty('chuNen');
      expect(r).not.toHaveProperty('ngayTot');
    }
  });

  it('60 original CanChi day-pairs evaluate atomic CHI_TỴ versus CAN_ĐINH independently', () => {
    let ty = 0,
      dau = 0,
      dinh = 0;
    for (let i = 0; i < 60; i++) {
      const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
      const rows = doiChieuPC09PC11TheoNgayNguonQ10Q11({ canChiNgay: pair });
      const t = pair.chi === DiaChi.TI;
      const y = pair.chi === DiaChi.DAU;
      const d = pair.can === ThienCan.DINH;
      expect(rows.map((x) => x.ketQuaDieuKienNgayNguon)).toEqual([
        matched(t),
        matched(t),
        matched(y),
        matched(d),
      ]);
      expect(rows[0]?.dieuKien).toEqual({ loai: 'CHI_NGAY', chi: DiaChi.TI });
      expect(rows[2]?.dieuKien).toEqual({ loai: 'CHI_NGAY', chi: DiaChi.DAU });
      expect(rows[3]?.dieuKien).toEqual({ loai: 'CAN_NGAY', can: ThienCan.DINH });
      expect(rows.every((x) => !x.duocPhepBoChuNen && !x.duocKetLuanNgay)).toBe(true);
      if (t) ty++;
      if (y) dau++;
      if (d) dinh++;
    }
    expect(ty).toBe(5);
    expect(dau).toBe(5);
    expect(dinh).toBe(6);
  });

  it('missing day context stays UNKNOWN; impossible CanChi pairing is rejected', () => {
    expect(doiChieuPC09PC11TheoNgayNguonQ10Q11({}).map((x) => x.ketQuaDieuKienNgayNguon)).toEqual([
      'CHUA_DU_CHUNG_CU',
      'CHUA_DU_CHUNG_CU',
      'CHUA_DU_CHUNG_CU',
      'CHUA_DU_CHUNG_CU',
    ]);
    expect(() =>
      doiChieuPC09PC11TheoNgayNguonQ10Q11({
        canChiNgay: { can: ThienCan.NHAM, chi: DiaChi.MAO },
      }),
    ).toThrow('lục thập hoa giáp');
  });

  it('365 REAL dates: PC09/10/11 share canonical day CanChi, never suppress Yi, never run factor twice', () => {
    let ty = 0,
      dau = 0,
      dinh = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const pair = lich.tinhCanChiNgay(date);
      const source = b.lienHeNgayCanChiQ10Q11;
      expect(source).toHaveLength(4);
      expect(source.map((x) => x.ketQuaDieuKienNgayNguon)).toEqual([
        matched(pair.chi === DiaChi.TI),
        matched(pair.chi === DiaChi.TI),
        matched(pair.chi === DiaChi.DAU),
        matched(pair.can === ThienCan.DINH),
      ]);
      expect(b.lienHePhamViQ10Q11).toHaveLength(2);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(source.every((x) => !x.duocPhepBoChuNen && !x.duocKetLuanNgay)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
      if (pair.chi === DiaChi.TI) ty++;
      if (pair.chi === DiaChi.DAU) dau++;
      if (pair.can === ThienCan.DINH) dinh++;
    }
    expect(ty).toBeGreaterThan(0);
    expect(dau).toBeGreaterThan(0);
    expect(dinh).toBeGreaterThan(0);
  }, 90000);

  it('all three IANA time zones still use canonical same civil-day CanChi with no Q10 annotation', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'Pacific/Auckland', 'America/Los_Angeles']) {
      for (const date of ['2026-02-04', '2026-06-21', '2026-11-29']) {
        const b = bundle(date, z);
        const pair = lich.tinhCanChiNgay(date);
        expect(b.q10.ngay.muiGio).toBe(z);
        expect(b.lienHeNgayCanChiQ10Q11.map((x) => x.ketQuaDieuKienNgayNguon)).toEqual([
          matched(pair.chi === DiaChi.TI),
          matched(pair.chi === DiaChi.TI),
          matched(pair.chi === DiaChi.DAU),
          matched(pair.can === ThienCan.DINH),
        ]);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        expect(b.lienHeNgayCanChiQ10Q11.every((x) => !x.duocPhepBoChuNen)).toBe(true);
      }
    }
  }, 20000);

  it('forged clause, shifted offset, false source identity, fake permission or missing row fail closed', () => {
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const factorList = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const bad = [
      b.lienHeNgayCanChiQ10Q11.slice(0, 2),
      b.lienHeNgayCanChiQ10Q11.map((r) => ({ ...r, duocPhepBoChuNen: true })),
      b.lienHeNgayCanChiQ10Q11.map((r) => ({ ...r, duocKetLuanNgay: true })),
      b.lienHeNgayCanChiQ10Q11.map((r) => ({ ...r, maMucDichQ11: 'Q11:SECTION_37' })),
      b.lienHeNgayCanChiQ10Q11.map((r) => ({ ...r, chuThaoTacQ10Han: '不註宜其他' })),
      b.lienHeNgayCanChiQ10Q11.map((r) => ({ ...r, viTriThaoTacTrongKhoanQ10: 0 })),
      b.lienHeNgayCanChiQ10Q11.map((r) => ({ ...r, chuDieuKienKyQ11Han: '酉日' })),
      b.lienHeNgayCanChiQ10Q11.map((r) => ({ ...r, ketQuaDieuKienNgayNguon: 'KHOP_DIEU_KIEN' })),
      [...b.lienHeNgayCanChiQ10Q11, b.lienHeNgayCanChiQ10Q11[0]!],
    ];
    for (const forged of bad) {
      const copy = structuredClone(b);
      Object.assign(copy, { lienHeNgayCanChiQ10Q11: forged });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, factorList)).toThrow(
        'Q10 PC09/10/11 giả hoặc mất',
      );
    }
  });

  it('date→use and use→dates reuse SAME PC09/10/11 row objects, no new vertical or factor passes', () => {
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const [section, count] of [
      ['Q11:SECTION_19', 1],
      ['Q11:SECTION_22', 1],
      ['Q11:SECTION_15', 1],
      ['Q11:SECTION_34', 1],
      ['Q11:SECTION_56', 0],
    ] as const) {
      const spy = vi.fn((x: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(x));
      const two = traChungCuHaiChieuQ11(
        dates,
        zone,
        {
          lich,
          yeuTo: { tinh: spy },
          quyTac: rules,
        },
        section,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      expect(two.theoViec?.lienHePC09PC11TheoNgay).toHaveLength(dates.length);
      expect(two.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates);
      for (const [i, x] of two.theoNgay.entries()) {
        const byUse = two.theoViec!.lienHePC09PC11TheoNgay[i]!;
        expect(byUse.ngayDanSu).toBe(x.ngayDanSu);
        expect(byUse.lienHe).toHaveLength(count);
        expect(byUse.lienHe.every((r) => x.lienHeNgayCanChiQ10Q11.includes(r))).toBe(true);
        for (const r of byUse.lienHe)
          expect(r).toBe(x.lienHeNgayCanChiQ10Q11.find((x) => x.maMucDichQ11 === section));
      }
    }
  }, 20000);
});
