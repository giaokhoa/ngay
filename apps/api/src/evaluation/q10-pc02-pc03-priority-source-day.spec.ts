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
import { UU_TIEN_CHU_NEN_Q10 } from './q10-annotation-priority-proof';
import { doiChieuPC02PC03UuTienNghiTheoNgay } from './q10-pc02-pc03-priority-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
// Original Q5 天恩 circle/list, Việt T1 p404–405/PDF411–412,
// Hán WYG_005-18b..19a; independent from the production factor table.
const THIEN_AN_Q5_ORACLE = new Set([
  'GIAP:TY',
  'AT:SUU',
  'BINH:DAN',
  'DINH:MAO',
  'MAU:THIN',
  'KY:MAO',
  'CANH:THIN',
  'TAN:TI',
  'NHAM:NGO',
  'QUY:MUI',
  'KY:DAU',
  'CANH:TUAT',
  'TAN:HOI',
  'NHAM:TY',
  'QUY:SUU',
]);
// Two independent Q6 驛馬/天馬 day-branch circles (Vietnamese I in
// p481/532, WYG_006-8b/51b); Q4 建 day is Chi day == Chi month.
const MA_Q6_GOC: Readonly<Record<string, readonly [string, string]>> = {
  DAN: ['THAN', 'NGO'],
  MAO: ['TI', 'THAN'],
  THIN: ['DAN', 'TUAT'],
  TI: ['HOI', 'TY'],
  NGO: ['THAN', 'DAN'],
  MUI: ['TI', 'THIN'],
  THAN: ['DAN', 'NGO'],
  DAU: ['HOI', 'THAN'],
  TUAT: ['THAN', 'TUAT'],
  HOI: ['TI', 'TY'],
  TY: ['DAN', 'DAN'],
  SUU: ['HOI', 'THIN'],
};
const ketQuaNghiGhepTheoNgay = (can: string, chi: string, chiThang: string) =>
  !THIEN_AN_Q5_ORACLE.has(can + ':' + chi) ||
  (MA_Q6_GOC[chiThang]!.every((c) => c !== chi) && chi !== chiThang)
    ? 'KHONG_KHOP_DIEU_KIEN'
    : 'CHUA_DU_CHUNG_CU';

const bundle = (d: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, tz, calendar, factors, activities);

describe('Q10 PC02/03 2 preferred-Yi source pairs, never suppress raw Q11 source Yi', () => {
  it('pins two original WYG_010-73b/Viet p835 text and exactly two directions', () => {
    expect(DIEU_LE_PHO_CHU_Q10[1]).toMatchObject({
      so: 2,
      trangHan: ['73b'],
      trangViet: 835,
      nguyenVanHan: '凡宜宣政事布政事之日止註宜宣政事',
    });
    expect(DIEU_LE_PHO_CHU_Q10[2]).toMatchObject({
      so: 3,
      trangHan: ['73b'],
      trangViet: 835,
      nguyenVanHan: '凡宜營建宫室修宫室之日止註宜營建宫室',
    });
    expect(UU_TIEN_CHU_NEN_Q10).toHaveLength(2);
    const proof = bundle('2026-11-29').uuTienChuNenPC02PC03;
    expect(proof.haiUuTien.map((x) => [x.maKhoan, x.maGiu, x.maDuocLuoc])).toEqual([
      ['Q10:PHO_CHU_02', 'Q11:SECTION_12', 'Q11:SECTION_13'],
      ['Q10:PHO_CHU_03', 'Q11:SECTION_40', 'Q11:SECTION_41'],
    ]);
    expect(proof.haiUuTien.map((x) => [x.coDuHaiNghiSauCan, x.duocPhepBoChuNen])).toEqual([
      ['CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN', false],
      ['CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN', false],
    ]);
    expect(
      proof.bonMucNguonQ11.map((x) => [
        x.maMucNguon,
        x.trangViet,
        x.trangHanMoDau,
        x.soNghiGoc,
        x.soKyGoc,
      ]),
    ).toEqual([
      ['Q11:SECTION_12', 847, '9a', 9, 11],
      ['Q11:SECTION_13', 847, '9b', 1, 10],
      ['Q11:SECTION_40', 854, '17a', 6, 18],
      ['Q11:SECTION_41', 854, '17b', 6, 18],
    ]);
    expect(proof.duocKetLuanNgay).toBe(false);
    expect(proof).not.toHaveProperty('chuNen');
  });

  it('12 months×60 CanChi: joined Yi in §12 has necessary negatives; Thổ Vượng SAU in §40/41 remains UNKNOWN', () => {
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
        for (const [index, yi, ji] of [
          [11, 9, 11],
          [12, 1, 10],
          [39, 6, 18],
          [40, 6, 18],
        ] as const) {
          const section = DANH_MUC_73_DUNG_SU_Q11[index]!;
          const production = section.coVerticalHienTai
            ? activities.layQuyTac(section.maVerticalHienTai!)
            : [];
          const cert = chungNhanTronMenhDeNguonQ11(section, production, context)!;
          expect(cert.cacMenhDeNen).toHaveLength(yi);
          expect(cert.cacMenhDeKy).toHaveLength(ji);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (index === 11) {
            expect(cert.cacMenhDeNen.at(-1)).toMatchObject({
              chuHan: '又天恩與驛馬天馬建日併者',
              loai: 'CHUA_KHOA',
              ketQuaDieuKien: ketQuaNghiGhepTheoNgay(
                canChiNgay.can,
                canChiNgay.chi,
                chiThangTheoTiet,
              ),
            });
          }
          if (index === 39 || index === 40) {
            expect(cert.cacMenhDeKy.at(-1)).toMatchObject({
              chuHan: '土王用事後',
              ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
            });
          }
        }
      }
    }
  }, 90000);

  it('365 civil dates: each of four original Q11 source rows present, post-Q10 Yi unproven', () => {
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i);
      const b = bundle(d);
      const proof = b.uuTienChuNenPC02PC03;
      expect(proof.ngayDanSu).toBe(d);
      expect(proof.bonMucNguonQ11).toHaveLength(4);
      for (const row of proof.bonMucNguonQ11) {
        expect(row.nghiNguon).toHaveLength(row.soNghiGoc);
        expect(row.kyNguon).toHaveLength(row.soKyGoc);
        expect(row.duocKetLuanNgay).toBe(false);
      }
      expect(proof.haiUuTien.every((row) => !row.duocPhepBoChuNen)).toBe(true);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie×3 IANA: raw Chi-day Yi may remain readable but both-post-balance Yi stays unknown', () => {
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
        const b = bundle(d, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const proof = b.uuTienChuNenPC02PC03;
        const pair = calendar.tinhCanChiNgay(d);
        // Jian and Q6 horses cannot be assigned a single-month whole-day
        // position on the Jie change date. TianEn's Q5 fixed CanChi is
        // month-independent and remains a valid necessary negative.
        expect(proof.bonMucNguonQ11[0]?.nghiNguon.at(-1)?.ketQua).toBe(
          THIEN_AN_Q5_ORACLE.has(pair.can + ':' + pair.chi)
            ? 'CHUA_DU_CHUNG_CU'
            : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(proof.bonMucNguonQ11[2]?.kyNguon.at(-1)?.ketQua).toBe('CHUA_DU_CHUNG_CU');
        expect(proof.bonMucNguonQ11[3]?.kyNguon.at(-1)?.ketQua).toBe('CHUA_DU_CHUNG_CU');
        expect(
          proof.haiUuTien.every(
            (x) => x.coDuHaiNghiSauCan === 'CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN',
          ),
        ).toBe(true);
      }
    }
  }, 90000);

  it('refuses forged heading, Vietnamese p847/p854, joined Yi and AFTER-earth-reign clauses', () => {
    const b = bundle('2026-11-29');
    const changes: Array<(v: typeof b) => void> = [
      (v) => Object.assign(v.q11.theoMuc[11]!.chungNhanTronMenhDeNguon!, { trangViet: 846 }),
      (v) => Object.assign(v.q11.theoMuc[12]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '9a' }),
      (v) => Object.assign(v.q11.theoMuc[39]!.chungNhanTronMenhDeNguon!, { tenHan: '修宮室' }),
      (v) =>
        Object.assign(v.q11.theoMuc[11]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!, {
          ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        }),
      (v) =>
        Object.assign(v.q11.theoMuc[40]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        }),
      (v) => Object.assign(v.q11.theoMuc[39]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 17 }),
    ];
    for (const change of changes) {
      const fake = structuredClone(b);
      change(fake);
      expect(() => doiChieuPC02PC03UuTienNghiTheoNgay(fake)).toThrow('Q10 PC02/03');
    }
  });

  it('one factor pass and shared consistency gate refuse fake authority to suppress Yi', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const real = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      activities,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC02PC03UuTienNghiTheoNgay(real)).toEqual(real.uuTienChuNenPC02PC03);
    expect(spy).toHaveBeenCalledTimes(1);
    const fake = structuredClone(real);
    Object.assign(fake.uuTienChuNenPC02PC03.haiUuTien[0], {
      coDuHaiNghiSauCan: 'CO',
      duocPhepBoChuNen: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const original = factors.tinh({
      chiThang: real.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, original)).toThrow(
      'Q10 PC02/03 sai nguồn',
    );
  });
});
