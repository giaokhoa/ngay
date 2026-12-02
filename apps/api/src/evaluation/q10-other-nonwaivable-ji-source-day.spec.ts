import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { xetLoaiTruSauDangQ10TheoViec } from './q10-six-grade-source-admission-day';
import { lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay } from './q10-other-nonwaivable-ji-source-day';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';

const terms = new TinhTietKhiService();
const calendar = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, activities);
const earthSections = [40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71] as const;
// Independently transcribed Q6 歸忌: 四孟丑, 四仲寅, 四季子 (Viet I p547).
const quyKyMonth: Readonly<Record<DiaChi, DiaChi>> = {
  DAN: DiaChi.SUU,
  MAO: DiaChi.DAN,
  THIN: DiaChi.TY,
  TI: DiaChi.SUU,
  NGO: DiaChi.DAN,
  MUI: DiaChi.TY,
  THAN: DiaChi.SUU,
  DAU: DiaChi.DAN,
  TUAT: DiaChi.TY,
  HOI: DiaChi.SUU,
  TY: DiaChi.DAN,
  SUU: DiaChi.TY,
};
describe('Q10 original 50 more specialized nonwaivable source taboos by day and use', () => {
  it('pins the exact Hán Q10 62a..64a and 15 earthwork scopes, not 土府 or §58 塞穴', () => {
    const book = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(book).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const original = book.toString('utf8');
    expect(original).toContain('土符　地囊¶\n　忌營建宮室修宫室繕城郭築隄防興造動土修倉');
    expect(original).toContain('<pb:KR3g0051_WYG_010-62b>¶\n　與德合赦願併猶忌');
    expect(original).toContain('歸忌¶\n　忌般移逺廻¶\n　與德合赦願併猶忌');
    expect(original).toContain('徃亡　氣徃亡');
    expect(original).toContain('忌上册進表章頒詔詔命公卿招賢宣政事');
    const b = day('2026-01-06');
    const proof = b.kyChuyenBietBoSungQ10;
    expect(proof.cacChuyenKyTheoViec).toHaveLength(50);
    expect(
      proof.cacChuyenKyTheoViec.map((x) => x.nhanToKy).filter((x) => x === '歸忌'),
    ).toHaveLength(2);
    for (const factor of ['土符', '地囊'] as const) {
      const group = proof.cacChuyenKyTheoViec.filter((x) => x.nhanToKy === factor);
      expect(group.map((x) => Number(x.maMucNguonQ11.slice(-2)))).toEqual(earthSections);
      expect(group.filter((x) => x.viecConHan !== null)).toEqual([
        expect.objectContaining({ maMucNguonQ11: 'Q11:SECTION_58', viecConHan: '補垣' }),
      ]);
      expect(
        group.every(
          (x) =>
            x.duocPhepBoKy === false && x.duocPhepPhoChu === false && x.duocKetLuanNgay === false,
        ),
      ).toBe(true);
    }
    expect(
      proof.cacChuyenKyTheoViec
        .filter((x) => x.nhanToKy === '往亡')
        .map((x) => Number(x.maMucNguonQ11.slice(-2))),
    ).toEqual([4, 5, 6, 9, 12, 19, 20, 21, 22, 23, 24, 27, 28, 29, 36, 64, 65, 66]);
    // Original Q10 §9 招賢 / §12 宣政事 are taboo; §8 施恩封拜
    // is explicitly removed in the author's correction, WYG_010-64a.
    expect(
      proof.cacChuyenKyTheoViec.some(
        (x) => x.nhanToKy === '往亡' && x.maMucNguonQ11 === 'Q11:SECTION_08',
      ),
    ).toBe(false);
    expect(proof.cacChuyenKyTheoViec.some((x) => String(x.nhanToKy) === '土府')).toBe(false);
    expect(proof.cacChuyenKyTheoViec.some((x) => String(x.viecConHan) === '塞穴')).toBe(false);
    expect(proof.duocKetLuanNgay).toBe(false);
    expect(b.soLanTinhYeuToNgay).toBe(1);
  });

  it('365 real days: each Quy-Ki matches independent Q6 branch month; each earth factor mirrors ORIGINAL Q11 Ji leaves; no verdict', () => {
    let matches = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = day(date);
      const proof = b.kyChuyenBietBoSungQ10;
      expect(proof).toEqual(lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay(b));
      expect(proof.cacChuyenKyTheoViec).toHaveLength(50);
      expect(proof.soKhopNguon + proof.soKhongKhopNguon + proof.soChuaDuNguon).toBe(50);
      const uncertain = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const expectedQuy = uncertain
        ? 'CHUA_DU_CHUNG_CU'
        : b.q10.ngay.chiNgay === quyKyMonth[b.q10.ngay.chiThangTaiGiuaNgay]
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
      for (const id of [29, 30]) {
        const x = proof.cacChuyenKyTheoViec.find((r) => r.maMucNguonQ11 === 'Q11:SECTION_' + id)!;
        expect(x.nhanToKy).toBe('歸忌');
        expect(x.ketQuaMenhDeQ11).toBe(expectedQuy);
      }
      for (const x of proof.cacChuyenKyTheoViec) {
        const n = Number(x.maMucNguonQ11.slice(-2));
        const matching = b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.filter(
          (y) => y.chuHan === x.nhanToKy,
        );
        expect(matching).toHaveLength(1);
        expect(matching[0]!.ketQuaDieuKien).toBe(x.ketQuaMenhDeQ11);
      }
      if (proof.soKhopNguon) matches++;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(proof.duocKetLuanNgay).toBe(false);
    }
    expect(matches).toBeGreaterThan(20);
  }, 35000);

  it('all 12 month-changing Jie × 3 IANA: no monthly Q6 factor leaks across the day boundary', () => {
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
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, term), zone);
        const b = day(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.kyChuyenBietBoSungQ10.soChuaDuNguon).toBe(50);
        expect(b.kyChuyenBietBoSungQ10.soKhopNguon).toBe(0);
        expect(b.kyChuyenBietBoSungQ10.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
      }
  }, 20000);

  it('§58 wall-only Ji does NOT turn §58 塞穴 into a general six-grade exclusion', () => {
    let found = false;
    for (let i = 0; i < 120; i++) {
      const b = day(congNgayDanSu('2026-03-01', i));
      const scoped = b.kyChuyenBietBoSungQ10.cacChuyenKyTheoViec.filter(
        (x) => x.maMucNguonQ11 === 'Q11:SECTION_58' && x.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN',
      );
      if (!scoped.length) continue;
      found = true;
      const gate = xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_58');
      expect(gate.chuyenKyChiViecCon.map((x) => x.viecConHan)).toEqual(scoped.map(() => '補垣'));
      expect(gate.nhanToKyChuyenBietTrungNgay.some((x) => x === '土符' || x === '地囊')).toBe(
        false,
      );
      expect(gate.duocPhepBoKyChuyenBiet).toBe(false);
    }
    expect(found).toBe(true);
  }, 16000);

  it('Q10 §§29/30 Quy-Ki and construction exact factor blocking do not leak to unrelated use', () => {
    for (const id of ['Q11:SECTION_29', 'Q11:SECTION_30', 'Q11:SECTION_40', 'Q11:SECTION_44']) {
      let matched = false;
      for (let i = 0; i < 45; i++) {
        const b = day(congNgayDanSu('2026-01-01', i));
        const rows = b.kyChuyenBietBoSungQ10.cacChuyenKyTheoViec.filter(
          (r) => r.maMucNguonQ11 === id && r.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN',
        );
        if (!rows.length) continue;
        matched = true;
        const grade = xetLoaiTruSauDangQ10TheoViec(b, id);
        expect(grade.nhanToKyChuyenBietTrungNgay).toEqual(
          expect.arrayContaining(rows.map((r) => r.nhanToKy)),
        );
        expect(grade.lyDoLoTrinhSauDangBiChan).toContain('KY_CHUYEN_BIET_GAP_DUC_VAN_KY');
        const unrelated = xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_51');
        expect(unrelated.nhanToKyChuyenBietTrungNgay).toHaveLength(0);
        break;
      }
      expect(matched).toBe(true);
    }
  }, 20000);

  it('tampered 32 source rows and Q11 §58 scope are rejected at the common Q10/Q11 gate', () => {
    const b = day('2026-03-04'),
      pair = calendar.tinhCanChiNgay('2026-03-04');
    const root = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: false,
    });
    const forged = structuredClone(b);
    const originalStatus = b.kyChuyenBietBoSungQ10.cacChuyenKyTheoViec[0]!.ketQuaMenhDeQ11;
    Object.assign(forged.kyChuyenBietBoSungQ10.cacChuyenKyTheoViec[0]!, {
      ketQuaMenhDeQ11:
        originalStatus === 'KHOP_DIEU_KIEN' ? 'KHONG_KHOP_DIEU_KIEN' : 'KHOP_DIEU_KIEN',
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, root)).toThrow('giả 32 chứng thư');
    const scope = structuredClone(b);
    Object.assign(scope.q11.theoMuc[57]!.menhDeCoPhamVi[0]!, { tenViecConHan: '塞穴' });
    expect(() => lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay(scope)).toThrow('Q10 Chuyên Kị');
  });
});
