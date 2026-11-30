import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  layNguyenVanHanMucQ11,
  LOI_KET_CHUNG_HAN_Q11,
} from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

// Q6 災煞/天火: source transcription from the pinned WYG_006-12b..16a
// and Vietnamese Tập I printed p486 circular month→day diagram.
// This is independent of MaYeuTo.TAI_SAT runtime definition.
const TAI_SAT: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.TY,
  [DiaChi.MAO]: DiaChi.DAU,
  [DiaChi.THIN]: DiaChi.NGO,
  [DiaChi.TI]: DiaChi.MAO,
  [DiaChi.NGO]: DiaChi.TY,
  [DiaChi.MUI]: DiaChi.DAU,
  [DiaChi.THAN]: DiaChi.NGO,
  [DiaChi.DAU]: DiaChi.MAO,
  [DiaChi.TUAT]: DiaChi.TY,
  [DiaChi.HOI]: DiaChi.DAU,
  [DiaChi.TY]: DiaChi.NGO,
  [DiaChi.SUU]: DiaChi.MAO,
};
const sec = DANH_MUC_73_DUNG_SU_Q11[47]!;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[47]!;
const jie = [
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

describe('D4 whole source §48 苫蓋: roof covering has Ji 天火(Q6/Q10 災煞) and 午日, never a date verdict', () => {
  it('proves the exact Q11 text and final no-independent-Yi scope plus Hán Q10/Q6 Tianhuo alias', () => {
    expect(sec).toMatchObject({
      so: 48,
      maMucNguon: 'Q11:SECTION_48',
      tenHan: '苫蓋',
      trangHanMoDau: '19b',
      coVerticalHienTai: false,
    });
    expect(sec.maVerticalHienTai).toBeUndefined();
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      trangHanMoDau: '19b',
      tieuDeHan: '苫蓋',
      nenHan: null,
      kyHan: '忌天火午日',
    });
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('鼓鑄苫蓋無宜日與修造同也');
    expect(layDauHieuNguPhapHanMucQ11(sec.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'KHONG_CO_DONG_NEN_RIENG',
        phia: 'LOI_KET_CHUNG',
        chuHanNguon: '鼓鑄苫蓋無宜日',
      }),
    );
    const pinnedQ10 = readFileSync(
      resolve(__dirname, '../sources/source-archive/KR3g0051_010.txt'),
      'utf8',
    );
    expect(pinnedQ10).toContain('災煞(天火/)¶\n　忌同刼煞¶\n　又為天火忌苫葢¶');
    // Q6 has a separately pinned independent 12-month table in
    // han-q6-oracle.spec.ts. Unlike Q10, the raw Q6 volume is not bundled
    // in source-archive at runtime, so never assume a local /tmp path in CI.
    const spec = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.TAI_SAT)!;
    expect(spec).toMatchObject({ ma: MaYeuTo.TAI_SAT, tenHan: '災煞', quyen: 6 });
    const specific = spec.danhMuc.filter((x) => x.ma === MaYeuTo.TAI_SAT);
    expect(specific).toHaveLength(1);
    expect(specific[0]!.tenKhac).toContain('Thiên Hỏa');
    expect(specific[0]!.nguon).toEqual([
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        tap: 1,
        quyen: 6,
        trang: 486,
        tenGoc: '災煞',
        daXacMinh: true,
      }),
      expect.objectContaining({
        loaiNguon: 'HAN_BAN',
        quyen: 6,
        tenGoc: '災煞',
        daXacMinh: true,
      }),
    ]);
    const proof = chungNhanTronMenhDeNguonQ11(sec, [])!;
    expect(proof).toMatchObject({
      maMucNguon: 'Q11:SECTION_48',
      trangViet: 856,
      trangHanMoDau: '19b',
      chuHanNen: null,
      chuHanKy: '忌天火午日',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 2,
      daKhoaVanBanHaiChungBan: true,
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeKy).toEqual([
      {
        chuHan: '天火',
        loai: 'YEU_TO',
        maYeuTo: MaYeuTo.TAI_SAT,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      },
      {
        chuHan: '午日',
        loai: 'CHI_NGAY',
        chi: DiaChi.NGO,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      },
    ]);
    expect(proof).not.toHaveProperty('ngayTot');
  });

  it('12 months × 60 CanChi: original Tai Sát/Tianhuo table and direct Ngọ branch are independent predicates', () => {
    let fire = 0,
      noon = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const matched = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(sec, [], {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay: pair,
          yeuTo: matched,
        })!;
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual([
          pair.chi === TAI_SAT[month] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          pair.chi === DiaChi.NGO ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        ]);
        expect(proof.cacMenhDeNen).toEqual([]);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(proof.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        expect(proof.duocKetLuanNgay).toBe(false);
        if (pair.chi === TAI_SAT[month]) fire++;
        if (pair.chi === DiaChi.NGO) noon++;
      }
    }
    expect(fire).toBe(60);
    expect(noon).toBe(60);
  }, 20000);

  it('365 real 2026 days: only solar-month Tiết boundary makes month-based Tianhuo UNKNOWN, 午日 remains testable', () => {
    let fire = 0,
      noon = 0,
      safeFromNeitherButUnrated = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i);
      const b = bundle(day);
      const item = row(b);
      const proof = item.chungNhanTronMenhDeNguon!;
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(44);
      expect(item.nenCoChungCu).toEqual([]);
      expect(item.kyCoChungCu).toEqual([]);
      expect(item.daKhoaToanBoMucQ11).toBe(false);
      expect(proof.cacMenhDeNen).toEqual([]);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b).not.toHaveProperty('ngayTot');
      const branch = lich.tinhCanChiNgay(day).chi;
      expect(proof.cacMenhDeKy[1]?.ketQuaDieuKien).toBe(
        branch === DiaChi.NGO ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      );
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        unknown++;
        expect(proof.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      } else {
        const month = b.q10.ngay.chiThangTaiGiuaNgay;
        const fireDay = branch === TAI_SAT[month];
        const noonDay = branch === DiaChi.NGO;
        expect(proof.cacMenhDeKy[0]?.ketQuaDieuKien).toBe(
          fireDay ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        if (fireDay) fire++;
        if (noonDay) noon++;
        if (!fireDay && !noonDay) safeFromNeitherButUnrated++;
      }
    }
    expect(fire).toBeGreaterThan(0);
    expect(noon).toBeGreaterThan(0);
    expect(safeFromNeitherButUnrated).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
  }, 20000);

  it('12 Jie × three time zones: Tianhuo is UNKNOWN, Ngọ day is still exact but no whole source proof', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(day, z);
        const proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(proof.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(proof.cacMenhDeKy[1]?.ketQuaDieuKien).toBe(
          lich.tinhCanChiNgay(day).chi === DiaChi.NGO ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);

  it('same source object in two-way query with one factor pass/day, not another roof covering engine', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const query = traChungCuHaiChieuQ11(
      days,
      zone,
      { lich, yeuTo: { tinh: call }, quyTac: rules },
      'Q11:SECTION_48',
    );
    expect(call).toHaveBeenCalledTimes(days.length);
    for (const [i, daily] of query.theoNgay.entries()) {
      const chosen = query.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const source = daily.mucDaKhoaTronNguonQ11.find((x) => x.maMucNguon === 'Q11:SECTION_48');
      if (source) expect(source).toBe(chosen);
      else expect(chosen.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(chosen.nenCoChungCu).toEqual([]);
      expect(chosen.kyCoChungCu).toEqual([]);
      expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 20000);

  it('forged Tai Sát factor, provenance, extra vertical and modified proof all fail closed', () => {
    const month = DiaChi.DAN;
    const day = { can: THIEN_CAN_THEO_THU_TU[0]!, chi: DiaChi.TY };
    const yeuTo = factors.tinh({
      chiThang: month,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: false,
    });
    expect(yeuTo.some((x) => x.ma === MaYeuTo.TAI_SAT)).toBe(true);
    const input = {
      chiThangTheoTiet: month,
      tietKhiDoiChiThangTrongNgay: [],
      canChiNgay: day,
      yeuTo,
    };
    expect(chungNhanTronMenhDeNguonQ11(sec, [], input)?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [], {
        ...input,
        yeuTo: yeuTo.filter((x) => x.ma !== MaYeuTo.TAI_SAT),
      }),
    ).toThrow(/Q11|TAI_SAT|Tai Sát|災煞/);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [], {
        ...input,
        yeuTo: [...yeuTo, ...yeuTo.filter((x) => x.ma === MaYeuTo.TAI_SAT)],
      }),
    ).toThrow(/trùng|Nguồn/);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [], {
        ...input,
        yeuTo: yeuTo.map((x) => (x.ma === MaYeuTo.TAI_SAT ? { ...x, nguon: [] } : x)),
      }),
    ).toThrow(/Nguồn|Q11|Tai Sát/);
    const b = bundle('2026-11-29');
    const canChi = lich.tinhCanChiNgay('2026-11-29');
    const factorsForDay = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const forged = structuredClone(b);
    forged.q11.theoMuc[47]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[1]!.ketQuaDieuKien =
      'CHUA_DU_CHUNG_CU';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChi, factorsForDay, lich)).toThrow(
      'Q11 có chứng nhận toàn mệnh đề giả',
    );
    const forged2 = structuredClone(b);
    forged2.q11.theoMuc[47]!.chungNhanTronMenhDeNguon!.chuHanKy = '忌災煞午日';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged2, canChi, factorsForDay, lich)).toThrow(
      'Q11 có chứng nhận toàn mệnh đề giả',
    );
  }, 20000);
});
