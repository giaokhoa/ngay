import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_PHA_NHA_HUY_TUONG } from '../activities/pha-nha-huy-tuong-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { laySaiKhacNguonHan } from '../sources/han-source-discrepancies';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const section = DANH_MUC_73_DUNG_SU_Q11[61]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[61]!;
const trueIf = (ok: boolean) => (ok ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const Ji = ['月建', '土府', '劫煞', '災煞', '月煞', '月刑', '月厭', '土符', '地囊', '土王用事後'];
const Jie = [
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

describe('D4 Q11 §62 破屋壊垣: one 月破 Yi, TEN Ji; 土王用事後 UNKNOWN', () => {
  it('pins exact Vietnamese I p860/PDF867 + original Hán WYG_011-23a, including 壊/壞 glyph variant and independent 11 rules', () => {
    expect(section).toMatchObject({
      so: 62,
      maMucNguon: 'Q11:SECTION_62',
      tenHan: '破屋壊垣',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      tieuDeHan: '破屋壊垣',
      trangHanMoDau: '23a',
      nenHan: '宜月破',
      kyHan: '忌月建土府劫煞災煞月煞月刑月厭土符地囊土王用事後',
    });
    expect(laySaiKhacNguonHan('Q11_PHA_NHA_GLYPH_HUAI')).toMatchObject({
      loai: 'TRANSCRIPTION_GLYPH',
      muc: '破屋壊垣',
      anchorHan: 'KR3g0051_WYG_011-23a',
    });
    expect(QUY_TAC_PHA_NHA_HUY_TUONG).toHaveLength(11);
    for (const rule of QUY_TAC_PHA_NHA_HUY_TUONG) {
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        trang: 860,
        tenGoc: '破屋壊垣',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '破屋壊垣',
        daXacMinh: true,
      });
    }
    const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_PHA_NHA_HUY_TUONG)!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_62',
      trangViet: 860,
      trangHanMoDau: '23a',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 10,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['月破']);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(Ji);
    expect(cert.cacMenhDeKy[9]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×CanChi verify 月破 Yi, 月建 and nine original Ji, independent Q4/Q6/Q20 methods; AFTER stays UNKNOWN', () => {
    let yi = 0,
      kien = 0,
      otherJi = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_PHA_NHA_HUY_TUONG, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const opposite =
          DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12] === pair.chi;
        const isKien = pair.chi === month;
        expect(proof.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(trueIf(opposite));
        expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(trueIf(isKien));
        expect(
          proof.cacMenhDeKy.slice(0, 9).every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(proof.cacMenhDeKy[9]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (opposite) yi++;
        if (isKien) kien++;
        if (proof.cacMenhDeKy.slice(1, 9).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
          otherJi++;
      }
    expect(yi).toBe(60);
    expect(kien).toBe(60);
    expect(otherJi).toBeGreaterThan(0);
  }, 20000);

  it('365 real 2026 civil days preserve 40 bilingual Q11 source texts, corrected Q6 Ji, and no AFTER day verdict', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d),
        r = row(b),
        proof = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(52);
      expect(proof.cacMenhDeNen).toHaveLength(1);
      expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(Ji);
      expect(proof.cacMenhDeKy[9]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(r.kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 20000);

  it('36 month-changing Jie across 3 IANA zones: no unknown can turn into fake whole-day Nguyệt Phá Yi or Kị', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of Jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z),
          b = bundle(date, z);
        const proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(proof.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 day→activity and activity→days share ONE certificate, ONE factors pass per day, no good-day list', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((c: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(c));
    const both = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      section.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(29);
    for (let i = 0; i < dates.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeKy[9]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
    expect(both).not.toHaveProperty('ngayTot');
  }, 20000);

  it('source audit is EXACTLY 765 unchanged code rules: 667 proven/657 readable, 98 unrelated/10 unread', () => {
    const audit = kiemKeRuleNguonQ11(rules);
    expect(audit.soRuleTongTrongCode).toBe(765);
    expect(audit.soRuleDaKhoaNguonQ11TrongCode).toBe(697);
    expect(audit.soRuleDaCoPhepDocDieuKien).toBe(687);
    expect(audit.soRuleKhongThuocNguonQ11).toBe(68);
    expect(audit.soRuleChuaCoPhepDocDieuKien).toBe(10);
  });

  it('fail closed: Hán title glyph corruption, deleting AFTER, spoofing Q6 土符/地囊 or forged completed-day certificate', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '破屋壞垣' }, QUY_TAC_PHA_NHA_HUY_TUONG),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(section, QUY_TAC_PHA_NHA_HUY_TUONG.slice(0, 10)),
    ).toThrow();
    const fake = structuredClone(QUY_TAC_PHA_NHA_HUY_TUONG);
    fake[8]!.dieuKien = { loai: 'YEU_TO', ma: MaYeuTo.THO_PHU };
    expect(() => chungNhanTronMenhDeNguonQ11(section, fake)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const sourceFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[61]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[9]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[61]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: true,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[61]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, sourceFactors, lich)).toThrow();
    }
  });
});
