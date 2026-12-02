import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapChungCuA2TuKernelQ10Q11 } from './q11-a2-source-day-adapter';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factor = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, factor, rules);

describe('A2 M4: ONE source-first adapter over the existing Q10/Q11 kernel, not a separate engine', () => {
  it('one real day: §2 one Q10 note + 73 clause rows + three scoped conjunctions, no date verdict', () => {
    const b = day('2026-11-29');
    const w = lapChungCuA2TuKernelQ10Q11(b);
    expect(w.ngayDanSu).toBe(b.q10.ngay.ngayDanSu);
    expect(w.muiGio).toBe(b.q10.ngay.muiGio);
    expect(w.soLanTinhYeuToNgay).toBe(1);
    expect(w.manifest73.theoMuc).toHaveLength(73);
    expect(w.manifest73.soMucCoCrosswalk).toBe(38);
    expect(w.manifest73.soMucChuaCrosswalk).toBe(35);
    expect(w.phuChuCauPhucMuc02.trangThaiToanPhuChu).toBe('CHUA_DU_CHUNG_CU');
    expect(w.phuChuCauPhucMuc02.dieuKhoanPhoChuLienQuan.map((x) => x.maKhoan)).toEqual([
      'Q10:PHO_CHU_01',
      'Q10:PHO_CHU_04',
      'Q10:PHO_CHU_05',
      'Q10:PHO_CHU_06',
      'Q10:PHO_CHU_12',
    ]);
    expect(w.toHopThienAnMuc06Muc12.map((x) => x.maMucNguon)).toEqual([
      'Q11:SECTION_06',
      'Q11:SECTION_12',
    ]);
    expect(w.toHopNamYeuToMuc09.maMucNguon).toBe('Q11:SECTION_09');
    expect(w.manifest73.theoMuc[1]!.cacMenhDe.at(-1)).toEqual(
      expect.objectContaining({
        chuHan: '(又忌禄空上朔等日/見鋪註條例餘倣此)',
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      }),
    );
    expect(w.ketQuaPhoChuQ10).toBe('CHUA_DU_CHUNG_CU');
    expect(w.duocPhepPhoChu).toBe(false);
    expect(w.duocKetLuanNgay).toBe(false);
    expect(w).not.toHaveProperty('ngayTot');
    expect(w).not.toHaveProperty('chuNen');
    expect(w).not.toHaveProperty('chuKy');
    expect(Object.isFrozen(w)).toBe(true);
  });

  it('single input bundle per day covers one, 31-day page, cross-month and 12 original Jie ×3 IANA', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factor.tinh(...args));
    let counter = 0;
    const check = (date: string, tz: string) => {
      const bundle = lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, { tinh: spy }, rules);
      const proof = lapChungCuA2TuKernelQ10Q11(bundle);
      expect(proof.ngayDanSu).toBe(date);
      expect(proof.muiGio).toBe(tz);
      expect(proof.soLanTinhYeuToNgay).toBe(1);
      expect(proof.manifest73.theoMuc).toHaveLength(73);
      expect(proof.phuChuCauPhucMuc02.duocKetLuanNgay).toBe(false);
      expect(proof.toHopNamYeuToMuc09.duocKetLuanNgay).toBe(false);
      expect(proof.toHopThienAnMuc06Muc12.every((w) => !w.duocKetLuanNgay)).toBe(true);
      expect(proof.duocKetLuanNgay).toBe(false);
      counter++;
    };
    check('2026-11-29', zone);
    for (let i = 0; i < 31; i++) check(congNgayDanSu('2026-10-01', i), zone);
    for (let i = 0; i < 41; i += 3) check(congNgayDanSu('2026-12-15', i), zone);
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of [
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
      ]) {
        check(tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz), tz);
      }
    }
    expect(spy).toHaveBeenCalledTimes(counter);
    expect(counter).toBe(82);
  }, 120000);

  it('fail closed on dishonest source-day edits before exposing a composed certificate', () => {
    const attacks: Array<(b: ReturnType<typeof day>) => void> = [
      (b) => Object.assign(b, { soLanTinhYeuToNgay: 2 }),
      (b) => Object.assign(b.q10.ngay, { ngayDanSu: '2026-11-30' }),
      (b) => Object.assign(b.q11, { phamVi: 'FULL_Q10_ORACLE' }),
      (b) => Object.assign(b.q11.theoMuc[8]!, { menhDeToHop: [] }),
      (b) => Object.assign(b.q11.theoMuc[10]!.chungNhanTronMenhDeNguon!, { chuHanNen: '宜偽' }),
      (b) => Object.assign(b.quanHeCauPhucCauTuPC12, { duocPhepPhoChu: true }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { phuChuGocQ11Muc02: 'KHONG_KHOP_DIEU_KIEN' }),
    ];
    for (const modify of attacks) {
      const b = day('2026-11-29');
      modify(b);
      expect(() => lapChungCuA2TuKernelQ10Q11(b)).toThrow();
    }
  }, 120000);
});
