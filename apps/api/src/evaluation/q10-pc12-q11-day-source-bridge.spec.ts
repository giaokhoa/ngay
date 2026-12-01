import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { doiChieuPC12CauPhucCauTuTheoNgayNguon } from './q10-pc12-q11-day-source-bridge';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const vn = 'Asia/Ho_Chi_Minh';
const day = (date: string, zone = vn) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);

describe('Q10 PC12 one-day original-source bridge: 祈福 → 求嗣, NO annotation', () => {
  it('anchors PC12 Hán WYG_010-74b/Viet p836 to Q11 §2 and §3 p844, one direction only', () => {
    const proof = day('2026-11-29');
    expect(proof.quanHeCauPhucCauTuPC12).toEqual({
      ngayDanSu: '2026-11-29',
      maKhoan: 'Q10:PHO_CHU_12',
      trangVietQ10: 836,
      trangHanQ10: '74b',
      maMucNguon: 'Q11:SECTION_02',
      maMucDich: 'Q11:SECTION_03',
      daKhoaVanBanNguonDichQ11: true,
      thuongSocNguon: proof.thuongSocQ6Q9,
      voLocNguon: proof.voLocUngVienQ5Q9,
      tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      chuKyCauTu: 'GIU_NGUYEN_CHUA_DU_CHUNG_CU_PHO_CHU',
      duocPhepPhoChu: false,
      duocKetLuanNgay: false,
    });
    expect(proof.q11.theoMuc[1]!.chungNhanTronMenhDeNguon?.cacMenhDeKy[14]?.ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
    expect(proof.q11.theoMuc[2]!.chungNhanTronMenhDeNguon?.cacMenhDeKy).toHaveLength(14);
    expect(proof.quanHeCauPhucCauTuPC12).not.toHaveProperty('coNgayTot');
    expect(proof.soLanTinhYeuToNgay).toBe(1);
  });

  it('365 genuine 2026 civil dates preserve source identity and never infer balanced day', () => {
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const source = day(date);
      expect(source.quanHeCauPhucCauTuPC12.ngayDanSu).toBe(date);
      expect(source.quanHeCauPhucCauTuPC12.maMucNguon).toBe('Q11:SECTION_02');
      expect(source.quanHeCauPhucCauTuPC12.maMucDich).toBe('Q11:SECTION_03');
      expect(source.quanHeCauPhucCauTuPC12.duocPhepPhoChu).toBe(false);
      expect(source.quanHeCauPhucCauTuPC12.duocKetLuanNgay).toBe(false);
      expect(source.quanHeCauPhucCauTuPC12.tinhTrangCanBang).toBe(
        'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      );
      expect(source.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie × 3 zones: incomplete whole-day month facts cannot yield balanced Kị omission', () => {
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
        const source = day(date, zone);
        expect(source.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(source.quanHeCauPhucCauTuPC12.tinhTrangCanBang).toBe(
          'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
        );
        expect(source.quanHeCauPhucCauTuPC12.duocPhepPhoChu).toBe(false);
        expect(source.quanHeCauPhucCauTuPC12.duocKetLuanNgay).toBe(false);
        expect(source.q11.theoMuc[1]!.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
          false,
        );
      }
    }
  }, 90000);

  it('one date query has only ONE shared calendar/factor calculation despite PC12 cross-usage', () => {
    const called = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) =>
      factors.tinh(...args),
    );
    const result = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      vn,
      calendar,
      { tinh: called },
      rules,
    );
    expect(called).toHaveBeenCalledTimes(1);
    expect(doiChieuPC12CauPhucCauTuTheoNgayNguon(result)).toEqual(result.quanHeCauPhucCauTuPC12);
    expect(called).toHaveBeenCalledTimes(1);
  });

  it('rejects forged §2 or §3 source certificates and reversed PC12 direction', () => {
    const good = day('2026-11-29');
    const wrongPage = structuredClone(good);
    Object.assign(wrongPage.q11.theoMuc[2]!.chungNhanTronMenhDeNguon!, { trangViet: 845 });
    expect(() => doiChieuPC12CauPhucCauTuTheoNgayNguon(wrongPage)).toThrow('Q10 PC12');
    const swapped = structuredClone(good);
    const original = swapped.q11.theoMuc[1]!;
    Object.assign(swapped.q11, {
      theoMuc: swapped.q11.theoMuc.map((row, i) =>
        i === 1 ? swapped.q11.theoMuc[2]! : i === 2 ? original : row,
      ),
    });
    expect(() => doiChieuPC12CauPhucCauTuTheoNgayNguon(swapped)).toThrow('Q10 PC12');
    const stolenNote = structuredClone(good);
    Object.assign(stolenNote.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[14]!, {
      ketQuaDieuKien: 'KHOP_DIEU_KIEN',
    });
    expect(() => doiChieuPC12CauPhucCauTuTheoNgayNguon(stolenNote)).toThrow('Q10 PC12');
  });

  it('rejects forged PC12 annotation or selection in the single-bundle consistency gate', () => {
    const clean = day('2026-11-29');
    const bad = structuredClone(clean);
    Object.assign(bad.quanHeCauPhucCauTuPC12, {
      chuKyCauTu: 'LUOC_CHU_KY',
      duocPhepPhoChu: true,
      duocKetLuanNgay: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const month = clean.q10.ngay.chiThangTaiGiuaNgay;
    const rawFactors = factors.tinh({
      chiThang: month,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(bad, canChi, rawFactors)).toThrow(
      'Q10 PC12 có quan hệ nguồn',
    );
  });
});
