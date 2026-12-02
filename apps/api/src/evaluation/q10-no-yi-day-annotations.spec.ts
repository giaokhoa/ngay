import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { xetKhongChuNenQ10TheoNgay } from './q10-no-yi-day-annotations';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, activities);

describe('Q10 actual per-day no-Yi restriction: 7 clauses, 14 scoped operations, NOT a selected day', () => {
  it('60 real days: verifies 8/9/10/11 CanChi, 16 Nguyet-Yem PC26 scoped hole-fill and 27 full-day Trực Khai independently', () => {
    const hits = new Map<string, number>();
    for (let index = 0; index < 60; index++) {
      const b = day(congNgayDanSu('2026-03-01', index));
      const proof = b.khongChuNenQ10;
      const can = b.bonYeuToNguonQ5ChoPC31.canChiNgay.can;
      const chi = b.q10.ngay.chiNgay;
      expect(proof.cacQuyTac).toHaveLength(14);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(proof.duocPhepChonNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(proof.cacQuyTac.every((r) => r.hanChe === 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY')).toBe(
        true,
      );
      const expected = (id: string, sub: string | null) =>
        proof.cacQuyTac.find((r) => r.maMucNguonQ11 === id && r.viecConHan === sub)!;
      expect(expected('Q11:SECTION_56', '開渠').trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10').toBe(
        chi === DiaChi.MAO,
      );
      expect(expected('Q11:SECTION_56', '穿井').trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10').toBe(
        can === ThienCan.NHAM,
      );
      expect(expected('Q11:SECTION_22', '出師').trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10').toBe(
        chi === DiaChi.TI,
      );
      expect(expected('Q11:SECTION_19', '遣使').trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10').toBe(
        chi === DiaChi.TI,
      );
      expect(
        expected('Q11:SECTION_15', '慶賜賞賀').trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10',
      ).toBe(chi === DiaChi.DAU);
      expect(expected('Q11:SECTION_34', '整容').trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10').toBe(
        can === ThienCan.DINH,
      );
      const q16 = b.q10.nguCan.nguyetYemPC16?.tinhTrang;
      const expected16 =
        q16 === 'CHUA_XAC_MINH'
          ? 'CHUA_DU_CHUNG_CU_CA_NGAY'
          : q16 === 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN'
            ? 'KHONG_DUOC_CHU_NEN_THEO_Q10'
            : 'QUY_TAC_NAY_KHONG_AP_DUNG';
      for (const id of ['Q11:SECTION_06', 'Q11:SECTION_08', 'Q11:SECTION_09', 'Q11:SECTION_10']) {
        expect(expected(id, null).trangThai).toBe(expected16);
      }
      // §58 source has independent Q4/Q6 factor witnesses and exact
      // subactivity scope: 補垣 (Kị) must not be relabeled 塞穴 (Yi).
      const pc26 = b.phamViTuongVaLoPC26;
      expect(pc26.chiKyBoTuong.ketQuaYeuToKy.map((r) => r.chuHan)).toEqual([
        '土府',
        '土符',
        '地囊',
      ]);
      const q26 = pc26.chiKyBoTuong.ketQuaYeuToKy.map((r) => r.ketQua);
      const status26 = q26.includes('KHOP_DIEU_KIEN')
        ? 'KHONG_DUOC_CHU_NEN_THEO_Q10'
        : q26.includes('CHUA_DU_CHUNG_CU')
          ? 'CHUA_DU_CHUNG_CU_CA_NGAY'
          : 'QUY_TAC_NAY_KHONG_AP_DUNG';
      const actual26 = expected('Q11:SECTION_58', '塞穴');
      expect(actual26.maKhoanQ10).toBe('Q10:PHO_CHU_26');
      expect(actual26.trangThai).toBe(status26);
      expect(actual26.duocKetLuanNgay).toBe(false);
      expect(
        proof.cacQuyTac.some((r) => r.maKhoanQ10 === 'Q10:PHO_CHU_26' && r.viecConHan === '補垣'),
      ).toBe(false);
      for (const id of ['Q11:SECTION_71', 'Q11:SECTION_72', 'Q11:SECTION_73']) {
        const result = expected(id, null);
        const verified = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0;
        expect(result.trangThai).toBe(
          verified
            ? b.q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.KHAI
              ? 'KHONG_DUOC_CHU_NEN_THEO_Q10'
              : 'QUY_TAC_NAY_KHONG_AP_DUNG'
            : 'CHUA_DU_CHUNG_CU_CA_NGAY',
        );
      }
      for (const row of proof.viecBiChanChuNen) {
        hits.set(row.maKhoanQ10, (hits.get(row.maKhoanQ10) ?? 0) + 1);
      }
    }
    expect([...hits.keys()].sort()).toEqual([
      'Q10:PHO_CHU_08',
      'Q10:PHO_CHU_09',
      'Q10:PHO_CHU_10',
      'Q10:PHO_CHU_11',
      'Q10:PHO_CHU_16',
      'Q10:PHO_CHU_26',
      'Q10:PHO_CHU_27',
    ]);
  }, 20000);

  it('tampering with original Q10/Q11 date facts fails closed, never becomes a day or Ji verdict', () => {
    const b = day('2026-03-01');
    const valid = xetKhongChuNenQ10TheoNgay(b);
    expect(valid).toEqual(b.khongChuNenQ10);
    const forged = {
      ...b,
      lienHePhamViQ10Q11: b.lienHePhamViQ10Q11.map((r, i) =>
        i === 0 ? { ...r, ketQuaDieuKienNguon: 'CHUA_DU_CHUNG_CU' as const } : r,
      ),
    };
    expect(() => xetKhongChuNenQ10TheoNgay(forged)).toThrow('Q10 PC08');
    const bad26 = structuredClone(b);
    Object.assign(bad26.phamViTuongVaLoPC26.khongNenLapLo, { viecCon: '補垣' });
    expect(() => xetKhongChuNenQ10TheoNgay(bad26)).toThrow('Q10 PC26');
    const bad26Day = structuredClone(b);
    Object.assign(bad26Day.phamViTuongVaLoPC26, { ngayDanSu: '2026-03-02' });
    expect(() => xetKhongChuNenQ10TheoNgay(bad26Day)).toThrow('Q10 PC26');

    expect(b.khongChuNenQ10.cacQuyTac.every((r) => r.duocKetLuanNgay === false)).toBe(true);
  });
});
