import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { doiChieuPC26BoTuongLapLoTheoNgay } from './q10-pc26-wall-activity-scope-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, rules);

describe('Q10 PC26: 土府土符地囊 Ji only 補垣, no Yi 塞穴, UNKNOWN source grammar', () => {
  it('pins original Q10 WYG_010-76b / Viet p837 and Q11 §58 WYG_011-22a p859', () => {
    expect(DIEU_LE_PHO_CHU_Q10[25]).toMatchObject({
      so: 26,
      ma: 'Q10:PHO_CHU_26',
      trangViet: 837,
      trangHan: ['76b'],
      nguyenVanHan: '凡土府土符地囊止註忌補垣亦不註宜塞穴',
    });
    const b = day('2026-11-29');
    const proof = b.phamViTuongVaLoPC26;
    expect(proof).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_26',
      trangVietQ10: 837,
      trangHanQ10: '76b',
      maMucNguonQ11: 'Q11:SECTION_58',
      trangVietQ11: 859,
      trangHanQ11: '22a',
      chiKyBoTuong: {
        cauHanQ10: '土府土符地囊止註忌補垣',
        cauHanQ11: '止忌補垣',
        viecCon: '補垣',
        nguonYeuToKy: ['土府', '土符', '地囊'],
        nguPhapPhamVi: 'CHUA_KHOA_GIOI_HAN_VIEC_CON',
        duocPhepGhiKy: false,
      },
      khongNenLapLo: {
        cauHanQ10: '亦不註宜塞穴',
        viecCon: '塞穴',
        duocPhepBoChuNen: false,
      },
      nguonMucGop: {
        soNghiGoc: 2,
        soKyGoc: 12,
        thoVuongSau: '土王用事後',
        ketQuaThoVuongSau: 'CHUA_DU_CHUNG_CU',
        maDieuKienThoVuongSau: 'Q11:SECTION_58:AFTER_EARTH_REIGN',
      },
      duocKetLuanNgay: false,
    });
    expect(proof).not.toHaveProperty('mucViecMoi');
    expect(proof).not.toHaveProperty('ngayTot');
    expect(b.q11.theoMuc[57]?.menhDeCoPhamVi).toHaveLength(1);
    expect(b.soLanTinhYeuToNgay).toBe(1);
  });

  it('12 months ×60 CanChi: §58 exact 2 Yi/12 Ji; unknown AFTER vs Q1 DURING', () => {
    const section = DANH_MUC_73_DUNG_SU_Q11[57]!;
    expect(section).toMatchObject({
      so: 58,
      maMucNguon: 'Q11:SECTION_58',
      tieuDeHan: '補垣塞穴',
      coVerticalHienTai: false,
    });
    for (const chiThangTheoTiet of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: chiThangTheoTiet,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        const c = chungNhanTronMenhDeNguonQ11(section, [], {
          chiThangTheoTiet,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay,
          yeuTo,
        })!;
        expect(c.cacMenhDeNen.map((r) => r.chuHan)).toEqual(['滿日', '閉日']);
        expect(c.cacMenhDeKy).toHaveLength(12);
        expect(c.soMenhDeKyGoc).toBe(12);
        expect(c.cacMenhDeKy.slice(-4, -1).map((r) => r.chuHan)).toEqual(['土府', '土符', '地囊']);
        expect(c.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(c.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('365 civil days: scoped subactivity never authorizes annotation, Ji context retains three separate factors', () => {
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i);
      const b = day(d);
      const c = b.phamViTuongVaLoPC26;
      expect(c.ngayDanSu).toBe(d);
      expect(c.chiKyBoTuong.ketQuaYeuToKy).toHaveLength(3);
      expect(c.chiKyBoTuong.duocPhepGhiKy).toBe(false);
      expect(c.khongNenLapLo.duocPhepBoChuNen).toBe(false);
      expect(c.nguonMucGop.ketQuaThoVuongSau).toBe('CHUA_DU_CHUNG_CU');
      expect(c.nguonMucGop.soKyDocDuoc).toBeLessThan(12);
      expect(c.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie ×3 zones: monthly 土 factors cannot become an invented whole-day taboo', () => {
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
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(d, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const proof = b.phamViTuongVaLoPC26;
        expect(proof.chiKyBoTuong.ketQuaYeuToKy.every((r) => r.ketQua === 'CHUA_DU_CHUNG_CU')).toBe(
          true,
        );
        expect(proof.nguonMucGop.ketQuaThoVuongSau).toBe('CHUA_DU_CHUNG_CU');
        expect(proof.chiKyBoTuong.duocPhepGhiKy).toBe(false);
        expect(proof.khongNenLapLo.duocPhepBoChuNen).toBe(false);
      }
    }
  }, 90000);

  it('rejects forged §58 original source, fake wall scope, false Q1 AFTER day', () => {
    const source = day('2026-11-29');
    const edits: Array<(b: typeof source) => void> = [
      (b) => Object.assign(b.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!, { trangViet: 858 }),
      (b) => Object.assign(b.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '22b' }),
      (b) =>
        Object.assign(b.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        }),
      (b) =>
        Object.assign(b.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-2)!, {
          chuHan: '土府',
        }),
      (b) => Object.assign(b.q11.theoMuc[57]!.menhDeCoPhamVi[0]!, { tenViecConHan: '塞穴' }),
    ];
    for (const edit of edits) {
      const fake = structuredClone(source);
      edit(fake);
      expect(() => doiChieuPC26BoTuongLapLoTheoNgay(fake)).toThrow('Q10 PC26');
    }
  });

  it('same single factor pass and anti-forgery cross-book consistency gate', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const clean = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      rules,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC26BoTuongLapLoTheoNgay(clean)).toEqual(clean.phamViTuongVaLoPC26);
    expect(spy).toHaveBeenCalledTimes(1);
    const fake = structuredClone(clean);
    Object.assign(fake.phamViTuongVaLoPC26.chiKyBoTuong, {
      nguPhapPhamVi: 'KHONG_DIEU_KIEN',
      duocPhepGhiKy: true,
    });
    Object.assign(fake.phamViTuongVaLoPC26.khongNenLapLo, { duocPhepBoChuNen: true });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const raw = factors.tinh({
      chiThang: clean.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, raw)).toThrow(
      'Q10 PC26 bị giả phạm vi',
    );
  });
});
