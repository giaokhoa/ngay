import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_TE_TU } from '../activities/te-tu-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { doiChieuPC07TeTuCauPhucCauTuTheoNgay } from './q10-pc07-q11-prayer-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);

const match = (b: boolean) => (b ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');

describe('PC07 天狗寅日 Q10: independent Q4 and fixed-day operands, NO inferred AND/OR', () => {
  it('pins full original Hán Q10 WYG_010-74a and Q11 6a, §1 → §§2,3 only', () => {
    expect(DIEU_LE_PHO_CHU_Q10[6]).toMatchObject({
      so: 7,
      ma: 'Q10:PHO_CHU_07',
      nguyenVanHan: '凡天狗寅日忌祭祀不註宜求福祈嗣',
      trangViet: 835,
      trangHan: ['74a'],
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_01')).toMatchObject({
      tieuDeHan: '祭祀',
      kyHan: '忌天狗寅日',
      trangHanMoDau: '6a',
    });
    const b = bundle('2026-11-29');
    const proof = b.quanHeTeTuCauPhucCauTuPC07;
    expect(proof).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_07',
      maNguonKyTeTu: 'Q11:SECTION_01',
      maDichCauPhuc: 'Q11:SECTION_02',
      maDichCauTu: 'Q11:SECTION_03',
      trangVietQ10: 835,
      trangHanQ10: '74a',
      trangVietQ11: 844,
      chuNguonKy: '天狗寅日',
      nguPhapKetHop: 'CHUA_KHOA_TO_HOP_THIEN_CAU_VA_NGAY_DAN',
      duocPhepBoChuNen: false,
      duocKetLuanNgay: false,
    });
    expect(proof).not.toHaveProperty('phepAND');
    expect(proof).not.toHaveProperty('phepOR');
    expect(proof).not.toHaveProperty('ngayTot');
    expect(b.soLanTinhYeuToNgay).toBe(1);
  });

  it('720 month × 60 CanChi: Q11 祭祀 reads 天狗 (申月戌日) separately from 寅日', () => {
    const original = DANH_MUC_73_DUNG_SU_Q11[0]!;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        const c = chungNhanTronMenhDeNguonQ11(original, QUY_TAC_TE_TU, {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay,
          yeuTo,
        })!;
        expect(c.cacMenhDeKy.map((row) => row.chuHan)).toEqual(['天狗', '寅日']);
        expect(c.cacMenhDeKy[0]?.ketQuaDieuKien).toBe(
          match(month === DiaChi.THAN && canChiNgay.chi === DiaChi.TUAT),
        );
        expect(c.cacMenhDeKy[1]?.ketQuaDieuKien).toBe(match(canChiNgay.chi === DiaChi.DAN));
        expect(c.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('365 real civil dates: both day operands are independently grounded, no suppression', () => {
    let thienCauMatch = 0;
    let danMatch = 0;
    for (let i = 0; i < 365; i++) {
      const b = bundle(congNgayDanSu('2026-01-01', i));
      const proof = b.quanHeTeTuCauPhucCauTuPC07;
      const day = b.q10.ngay;
      const thienCau =
        day.tietKhiDoiChiThangTrongNgay.length > 0
          ? 'CHUA_DU_CHUNG_CU'
          : match(day.chiThangTaiGiuaNgay === DiaChi.THAN && day.chiNgay === DiaChi.TUAT);
      const dan = match(day.chiNgay === DiaChi.DAN);
      expect(proof.dieuKienThienCau).toBe(thienCau);
      expect(proof.dieuKienNgayDan).toBe(dan);
      if (thienCau === 'KHOP_DIEU_KIEN') thienCauMatch++;
      if (dan === 'KHOP_DIEU_KIEN') danMatch++;
      expect(proof.nguPhapKetHop).toBe('CHUA_KHOA_TO_HOP_THIEN_CAU_VA_NGAY_DAN');
      expect(proof.duocPhepBoChuNen).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(thienCauMatch).toBeGreaterThan(0);
    expect(danMatch).toBeGreaterThan(0);
  }, 90000);

  it('12 Jie ×3 IANA zones: Tian Gou monthly UNKNOWN; separate Dan day remains decidable', () => {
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
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.quanHeTeTuCauPhucCauTuPC07.dieuKienThienCau).toBe('CHUA_DU_CHUNG_CU');
        expect(b.quanHeTeTuCauPhucCauTuPC07.dieuKienNgayDan).toBe(
          match(b.q10.ngay.chiNgay === DiaChi.DAN),
        );
        expect(b.quanHeTeTuCauPhucCauTuPC07.duocPhepBoChuNen).toBe(false);
      }
    }
  }, 90000);

  it('refuses forged original §1 Ji, section direction, Q4 month/day predicates or §3 source page', () => {
    const clean = bundle('2026-11-29');
    const edits: Array<(x: typeof clean) => void> = [
      (x) => Object.assign(x.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!, { trangViet: 845 }),
      (x) => Object.assign(x.q11.theoMuc[2]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '6a' }),
      (x) =>
        Object.assign(x.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!, {
          chuHan: '寅日',
        }),
      (x) =>
        Object.assign(x.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!, {
          ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        }),
      (x) =>
        Object.assign(x.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!, {
          soMenhDeKyGoc: 15,
        }),
    ];
    for (const edit of edits) {
      const copy = structuredClone(clean);
      edit(copy);
      expect(() => doiChieuPC07TeTuCauPhucCauTuTheoNgay(copy)).toThrow('Q10 PC07');
    }
  });

  it('rejects a forged PC07 suppression/verdict via the common consistency gate, one factor pass', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const clean = lapBoChungCuNguonQ10Q11TheoNgay('2026-11-29', tz, calendar, { tinh: spy }, rules);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC07TeTuCauPhucCauTuTheoNgay(clean)).toEqual(clean.quanHeTeTuCauPhucCauTuPC07);
    expect(spy).toHaveBeenCalledTimes(1);
    const forged = structuredClone(clean);
    Object.assign(forged.quanHeTeTuCauPhucCauTuPC07, {
      nguPhapKetHop: 'HOAC',
      duocPhepBoChuNen: true,
      duocKetLuanNgay: true,
    });
    const canChiNgay = calendar.tinhCanChiNgay('2026-11-29');
    const rawFactors = factors.tinh({
      chiThang: clean.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChiNgay.can,
      chiNgay: canChiNgay.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChiNgay, rawFactors)).toThrow(
      'Q10 PC07 bị giả điều kiện',
    );
  });
});
