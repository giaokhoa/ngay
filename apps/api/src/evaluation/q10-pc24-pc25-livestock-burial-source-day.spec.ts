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
import { doiChieuPC24PC25NguonTheoNgay } from './q10-pc24-pc25-livestock-burial-source-day';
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

describe('Q10 PC24/25: livestock no-Ji ≠ burial WITH-Yi, raw original source only', () => {
  it('pins exact Hán Q10 PC24 p76a, PC25 p76b, Viet p837 and four Q11 headings', () => {
    expect(DIEU_LE_PHO_CHU_Q10[23]).toMatchObject({
      so: 24,
      trangViet: 837,
      trangHan: ['76a'],
      nguyenVanHan: '凡吉凶相抵不註忌牧養亦不註忌納畜不註忌納畜亦不註忌牧養',
    });
    expect(DIEU_LE_PHO_CHU_Q10[24]).toMatchObject({
      so: 25,
      trangViet: 837,
      trangHan: ['76b'],
      nguyenVanHan: '凡吉凶相抵有宜安葬不註忌啟攢有宜啟攢不註忌安葬',
    });
    const source = day('2026-11-29');
    const proof = source.quanHePC24PC25;
    expect(proof.pc24).toEqual({
      maKhoan: 'Q10:PHO_CHU_24',
      trangVietQ10: 837,
      trangHanQ10: '76a',
      haiChieu: [
        ['Q11:SECTION_69', 'Q11:SECTION_70'],
        ['Q11:SECTION_70', 'Q11:SECTION_69'],
      ],
      dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      trangThaiCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      duocPhepBoChuKy: false,
    });
    expect(proof.pc25).toEqual({
      maKhoan: 'Q10:PHO_CHU_25',
      trangVietQ10: 837,
      trangHanQ10: '76b',
      haiChieu: [
        ['Q11:SECTION_72', 'Q11:SECTION_73'],
        ['Q11:SECTION_73', 'Q11:SECTION_72'],
      ],
      dieuKien: 'CAT_HUNG_CAN_BANG_CO_NEN',
      tuNguonYiAnTang: '鳴吠',
      tuNguonYiKhaiToan: '鳴吠對',
      trangThaiCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      duocPhepBoChuKy: false,
    });
    expect(
      proof.cacMucNguonQ11.map((r) => [
        r.maMucNguon,
        r.trangViet,
        r.trangHanMoDau,
        r.soNghiGoc,
        r.soKyGoc,
      ]),
    ).toEqual([
      ['Q11:SECTION_69', 861, '24b', 13, 13],
      ['Q11:SECTION_70', 861, '25a', 13, 13],
      ['Q11:SECTION_72', 862, '25b', 8, 16],
      ['Q11:SECTION_73', 862, '26a', 1, 14],
    ]);
    expect(proof.cacMucNguonQ11[2]?.cacNghiNguon.at(-1)?.chuHan).toBe('鳴吠');
    expect(proof.cacMucNguonQ11[3]?.cacNghiNguon[0]?.chuHan).toBe('鳴吠對');
    expect(proof).not.toHaveProperty('ngayTot');
    expect(proof.duocKetLuanNgay).toBe(false);
    expect(source.soLanTinhYeuToNgay).toBe(1);
  });

  it('12 months ×60 CanChi: 母倉 source Q5 and 鳴吠 / 鳴吠對 do not become aliases', () => {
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
        const context = {
          chiThangTheoTiet,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay,
          yeuTo,
        };
        for (const [index, count] of [
          [68, 13],
          [69, 13],
          [71, 16],
          [72, 14],
        ] as const) {
          const section = DANH_MUC_73_DUNG_SU_Q11[index]!;
          const production = section.coVerticalHienTai
            ? rules.layQuyTac(section.maVerticalHienTai!)
            : [];
          const certificate = chungNhanTronMenhDeNguonQ11(section, production, context)!;
          expect(certificate.daKhoaVanBanHaiChungBan).toBe(true);
          expect(certificate.soMenhDeKyGoc).toBe(count);
          expect(certificate.cacMenhDeKy).toHaveLength(count);
          expect(certificate.duocKetLuanNgay).toBe(false);
          if (index === 68 || index === 69) {
            const mother = certificate.cacMenhDeNen.find((r) => r.chuHan === '母倉')!;
            expect(mother.ketQuaDieuKien).toBe(mother.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11);
            expect(mother.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
          }
          if (index === 71) {
            expect(certificate.cacMenhDeNen.at(-1)?.chuHan).toBe('鳴吠');
            expect(certificate.cacMenhDeNen.map((r) => r.chuHan)).not.toContain('鳴吠對');
          }
          if (index === 72) {
            expect(certificate.cacMenhDeNen.map((r) => r.chuHan)).toEqual(['鳴吠對']);
          }
        }
      }
    }
  }, 90000);

  it('365 real civil days: 4 source texts exact, two different Q10 conditions remain unknown', () => {
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const source = day(date);
      const proof = source.quanHePC24PC25;
      expect(proof.ngayDanSu).toBe(date);
      expect(proof.pc24.dieuKien).toBe('CAT_HUNG_CAN_BANG_KHONG_CHU_KY');
      expect(proof.pc25.dieuKien).toBe('CAT_HUNG_CAN_BANG_CO_NEN');
      expect(proof.pc24.duocPhepBoChuKy).toBe(false);
      expect(proof.pc25.duocPhepBoChuKy).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(proof.cacMucNguonQ11).toHaveLength(4);
      for (const row of proof.cacMucNguonQ11) {
        expect(row.cacNghiNguon).toHaveLength(row.soNghiGoc);
        expect(row.cacKyNguon).toHaveLength(row.soKyGoc);
        expect(row.soKyDocDuoc).toBeLessThanOrEqual(row.soKyGoc);
      }
      expect(source.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie ×3 IANA timezones: monthly Ji UNKNOWN; verified fixed CanChi Yi may stay readable', () => {
    const terms = [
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
      for (const term of terms) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const source = day(d, tz);
        expect(source.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const proof = source.quanHePC24PC25;
        expect(proof.cacMucNguonQ11).toHaveLength(4);
        for (const row of proof.cacMucNguonQ11) {
          expect(row.cacKyNguon.some((r) => r.ketQua === 'CHUA_DU_CHUNG_CU')).toBe(true);
        }
        expect(proof.pc24.duocPhepBoChuKy).toBe(false);
        expect(proof.pc25.duocPhepBoChuKy).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('rejects forged Q11 page, heading, Yi star, missing Ji and fake source factor verdict', () => {
    const good = day('2026-11-29');
    const edits: Array<(b: typeof good) => void> = [
      (b) => Object.assign(b.q11.theoMuc[68]!.chungNhanTronMenhDeNguon!, { trangViet: 862 }),
      (b) => Object.assign(b.q11.theoMuc[69]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '24b' }),
      (b) =>
        Object.assign(b.q11.theoMuc[71]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!, {
          chuHan: '鳴吠對',
        }),
      (b) => Object.assign(b.q11.theoMuc[72]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 16 }),
      (b) =>
        Object.assign(b.q11.theoMuc[71]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '假煞',
        }),
    ];
    for (const edit of edits) {
      const fake = structuredClone(good);
      edit(fake);
      expect(() => doiChieuPC24PC25NguonTheoNgay(fake)).toThrow('Q10 PC24/25');
    }
  });

  it('shared one-factor-pass gate refuses fabricated PC24/25 balance or omitted Ji', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const source = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      rules,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC24PC25NguonTheoNgay(source)).toEqual(source.quanHePC24PC25);
    expect(spy).toHaveBeenCalledTimes(1);
    const fake = structuredClone(source);
    Object.assign(fake.quanHePC24PC25.pc25, {
      dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      trangThaiCanBang: 'DA_CAN',
      duocPhepBoChuKy: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const input = factors.tinh({
      chiThang: source.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, input)).toThrow(
      'Q10 PC24/25 bị giả Nghi/Kị',
    );
  });
});
