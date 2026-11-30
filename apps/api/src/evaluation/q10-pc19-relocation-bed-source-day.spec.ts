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
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { doiChieuPC19DiChuyenAnGiuongTheoNgay } from './q10-pc19-relocation-bed-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, activities);
const match = (chi: DiaChi) => (chi === DiaChi.THAN ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');

describe('Q10 PC19 搬移(移徙同) ↔ 安牀: two true source directions but no balanced day', () => {
  it('pins WYG_010-75b/Việt p836 and two Q11 original headings p852, never adds a third vertical', () => {
    expect(DIEU_LE_PHO_CHU_Q10[18]).toMatchObject({
      so: 19,
      ma: 'Q10:PHO_CHU_19',
      nguyenVanHan: '凡吉凶相抵不註忌般移亦不註忌安牀不註忌安牀亦不註忌般移如遇徳猶忌之日則仍註忌',
      trangViet: 836,
      trangHan: ['75b'],
    });
    const b = bundle('2026-11-29');
    const proof = b.quanHeDiChuyenAnGiuongPC19;
    expect(proof).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_19',
      ngayDanSu: '2026-11-29',
      idDiChuyen: 'Q11:SECTION_29',
      idAnGiuong: 'Q11:SECTION_31',
      haiChieu: [
        ['Q11:SECTION_29', 'Q11:SECTION_31'],
        ['Q11:SECTION_31', 'Q11:SECTION_29'],
      ],
      chungCuDiChuyen: {
        trangVietQ11: 852,
        trangHanQ11: '14b',
        soNghi: 14,
        soKy: 15,
        coHaiYeuToDichMaThienMaRieng: true,
      },
      chungCuAnGiuong: {
        trangVietQ11: 852,
        trangHanQ11: '15a',
        soNghi: 1,
        soKy: 14,
        ngayThanKyNguon: '申日',
        ketQuaNgayThan: match(b.q10.ngay.chiNgay),
      },
      canBangCatHung: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      ducVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
      duocPhepBoChuKy: false,
      duocKetLuanNgay: false,
    });
    expect(proof).not.toHaveProperty('ngayTot');
    expect(proof).not.toHaveProperty('mucHoatDongThuBa');
  });

  it('12 tháng×60 CanChi: §31 fixed 申日 independent of monthly Jie; §29 驛馬 ≠ 天馬', () => {
    const move = DANH_MUC_73_DUNG_SU_Q11[28]!;
    const bed = DANH_MUC_73_DUNG_SU_Q11[30]!;
    const moveRules = activities.layQuyTac(move.maVerticalHienTai!);
    const bedRules = activities.layQuyTac(bed.maVerticalHienTai!);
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
        const context = { chiThangTheoTiet, tietKhiDoiChiThangTrongNgay: [], canChiNgay, yeuTo };
        const m = chungNhanTronMenhDeNguonQ11(move, moveRules, context)!;
        const b = chungNhanTronMenhDeNguonQ11(bed, bedRules, context)!;
        expect(m.cacMenhDeNen.map((x) => x.chuHan).slice(10, 12)).toEqual(['驛馬', '天馬']);
        expect(m.soMenhDeKyGoc).toBe(15);
        expect(b.soMenhDeKyGoc).toBe(14);
        expect(b.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(match(canChiNgay.chi));
        expect(b.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('365 civil days: two arrows cannot grant two good activities, Chi Thân remains exact', () => {
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const p = b.quanHeDiChuyenAnGiuongPC19;
      expect(p.ngayDanSu).toBe(date);
      expect(p.chungCuAnGiuong.ketQuaNgayThan).toBe(match(b.q10.ngay.chiNgay));
      expect(p.chungCuAnGiuong.soKyDocDuoc).toBeLessThanOrEqual(14);
      expect(p.chungCuDiChuyen.soKyDocDuoc).toBeLessThanOrEqual(15);
      expect(p.duocPhepBoChuKy).toBe(false);
      expect(p.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie×3 IANA zones: Chi Thân is readable, monthly Kị is not day-complete', () => {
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
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = bundle(date, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.quanHeDiChuyenAnGiuongPC19.chungCuAnGiuong.ketQuaNgayThan).toBe(
          match(b.q10.ngay.chiNgay),
        );
        expect(b.quanHeDiChuyenAnGiuongPC19.chungCuAnGiuong.soKyDocDuoc).toBeLessThan(14);
        expect(b.quanHeDiChuyenAnGiuongPC19.duocPhepBoChuKy).toBe(false);
      }
    }
  }, 90000);

  it('rejects forged §29/31 Hán/Viet pages, displaced alias, title and fixed Chi Ji', () => {
    const good = bundle('2026-11-29');
    const edits: Array<(b: typeof good) => void> = [
      (b) => Object.assign(b.q11.theoMuc[28]!.chungNhanTronMenhDeNguon!, { trangViet: 853 }),
      (b) => Object.assign(b.q11.theoMuc[30]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '15b' }),
      (b) =>
        Object.assign(b.q11.theoMuc[28]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[10]!, {
          chuHan: '天馬',
        }),
      (b) =>
        Object.assign(b.q11.theoMuc[30]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '酉日',
        }),
      (b) => Object.assign(b.q11.theoMuc[28]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 16 }),
    ];
    for (const edit of edits) {
      const b = structuredClone(good);
      edit(b);
      expect(() => doiChieuPC19DiChuyenAnGiuongTheoNgay(b)).toThrow('Q10 PC19');
    }
  });

  it('one factor pass, and common consistency gate refuses fake permission to omit Ji', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      activities,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC19DiChuyenAnGiuongTheoNgay(b)).toEqual(b.quanHeDiChuyenAnGiuongPC19);
    expect(spy).toHaveBeenCalledTimes(1);
    const forged = structuredClone(b);
    Object.assign(forged.quanHeDiChuyenAnGiuongPC19, {
      canBangCatHung: 'DA_CAN',
      ducVanKy: 'KHONG_CO',
      duocPhepBoChuKy: true,
      duocKetLuanNgay: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const original = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChi, original)).toThrow(
      'Q10 PC19 có giả chiều',
    );
  });
});
