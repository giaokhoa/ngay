import { describe, expect, it } from 'vitest';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { DungSuService } from '../activities/activities.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { expectedQ5Yi, FOUR_TRIGRAM_MONTHS, Q5_YI_CODES } from './q11-q5-seven-yi-test-helper';

const TARGETS = [6, 10, 13] as const;
const Q5_OFFSETS = [0, 1, 2, 3, 5, 6, -1] as const;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (day: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, z, lich, factors, rules);
const statuses = (source: ReturnType<typeof chungNhanTronMenhDeNguonQ11>) =>
  source?.cacMenhDeNen.map((x) => x.ketQuaDieuKien);
const JIE = [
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
const Q5_INDEX = (index: number, code: MaYeuTo): number => {
  if (code === MaYeuTo.VUONG_NHAT) return index === 6 ? 7 : 9;
  const map: Readonly<Record<string, number>> = {
    [MaYeuTo.THIEN_DUC]: 0,
    [MaYeuTo.NGUYET_DUC]: 1,
    [MaYeuTo.THIEN_DUC_HOP]: 2,
    [MaYeuTo.NGUYET_DUC_HOP]: 3,
    [MaYeuTo.THIEN_XA]: 5,
    [MaYeuTo.THIEN_NGUYEN]: 6,
  };
  return map[code]!;
};

describe('Q5 seven independent Yi sources via the shared whole-original-Q11 compiler', () => {
  it('all seven original Q5 source headers/pages are pinned as independently certified proofs', () => {
    const pages = [387, 395, 398, 400, 407, 411, 426];
    const han = ['天德', '月德', '天德合', '月德合', '天赦', '天願', '王日'];
    const methods = [
      'CAN_NGAY_VA_PHUONG_QUAI',
      'CAN_NGAY_THEO_CHI_THANG',
      'CAN_NGAY_THEO_CHI_THANG',
      'CAN_NGAY_THEO_CHI_THANG',
      'CAN_CHI_THEO_MUA',
      'CAN_CHI_THEO_CHI_THANG',
      'CHI_NGAY_THEO_MUA',
    ];
    for (const [i, code] of Q5_YI_CODES.entries()) {
      const ref = layDacTaNguonQ5MoRong(code)!;
      expect(ref).toMatchObject({
        tenHan: han[i],
        phuongPhap: methods[i],
        canChiThangRequired: true,
      });
      expect(ref.dinhNghia.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 5,
          trang: pages[i],
          tenGoc: han[i],
          daXacMinh: true,
        }),
        expect.objectContaining({
          loaiNguon: 'HAN_BAN',
          quyen: 5,
          tenGoc: han[i],
          daXacMinh: true,
        }),
      ]);
    }
    expect(Q5_OFFSETS).toHaveLength(7);
  });

  it('720 Chi-month×CanChi cases: 7/11/14 are complete only outside four trigram months', () => {
    let completeMonths = 0;
    let directionalMonths = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      const directional = FOUR_TRIGRAM_MONTHS.includes(month);
      for (let i = 0; i < 60; i++) {
        const pair = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const y = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        for (const sectionIndex of TARGETS) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[sectionIndex]!, [], {
            chiThangTheoTiet: month,
            canChiNgay: pair,
            tietKhiDoiChiThangTrongNgay: [],
            yeuTo: y,
          })!;
          expect(cert.cacMenhDeKy).toEqual([]);
          for (const code of Q5_YI_CODES) {
            const pos = Q5_INDEX(sectionIndex, code);
            expect(cert.cacMenhDeNen[pos]?.ketQuaDieuKien).toBe(
              expectedQ5Yi(code, month, pair, y, false),
            );
          }
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!directional);
          expect(cert.trangThai).toBe(
            directional ? 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO' : 'DA_KHOA_MENH_DE_TRONG_NGAY',
          );
          expect(cert.duocKetLuanNgay).toBe(false);
          const unknown = statuses(cert)!.filter((s) => s === 'CHUA_DU_CHUNG_CU');
          expect(unknown).toHaveLength(directional ? 2 : 0);
          if (directional) {
            expect(cert.cacMenhDeNen[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
            expect(cert.cacMenhDeNen[2]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          }
        }
        if (directional) directionalMonths++;
        else completeMonths++;
      }
    }
    expect(directionalMonths).toBe(240);
    expect(completeMonths).toBe(480);
  }, 20000);

  it('365 actual dates have 14 source texts; 10 universally stable + 3 conditionally full Q11 source rows', () => {
    let added = 0,
      directional = 0,
      jie = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const changed = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const complete = !changed && !FOUR_TRIGRAM_MONTHS.includes(month);
      const root = b.q11.theoMuc.filter(
        (x) => x.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay,
      );
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(22);
      for (const idx of TARGETS) {
        const cert = b.q11.theoMuc[idx]!.chungNhanTronMenhDeNguon!;
        expect(cert.daKhoaVanBanHaiChungBan).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(complete);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(
          root.map((x) => x.maMucNguon).includes(DANH_MUC_73_DUNG_SU_Q11[idx]!.maMucNguon),
        ).toBe(complete);
      }
      expect(b.soLanTinhYeuToNgay).toBe(1);
      if (complete) added++;
      else if (changed) jie++;
      else directional++;
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(added).toBeGreaterThan(0);
    expect(directional).toBeGreaterThan(0);
    expect(jie).toBeGreaterThan(0);
  }, 20000);

  it('12 changing solar-month Jie × 3 IANA timezones keep all monthly Yi UNKNOWN, not Q5 天恩', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(date, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const sectionIndex of TARGETS) {
          const cert = b.q11.theoMuc[sectionIndex]!.chungNhanTronMenhDeNguon!;
          expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
          expect(cert.cacMenhDeNen[4]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
          expect(
            cert.cacMenhDeNen.every((x, i) => i === 4 || x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
          ).toBe(true);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 20000);
});
