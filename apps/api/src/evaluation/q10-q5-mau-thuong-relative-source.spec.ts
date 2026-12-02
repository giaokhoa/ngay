import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { xetRanhSauThoVuongNguonQ5 } from '../factors/q5-mau-thuong-after-earth-source';
import { doiChieuThuTuMauThuongQ10TheoNgay } from './q10-q5-mau-thuong-relative-source';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';

// Hand transcribed INDEPENDENT of the production seasonal Q5 list:
// Việt I Q10 printed 771/PDF778 (MẪU THƯƠNG) through printed 772/PDF779;
// Hán Q10 WYG_010-10b..11a. Not a source for a whole-day Yi verdict.
const originalRank: readonly [Mua, readonly DiaChi[], DiaChi, DiaChi, string][] = [
  [Mua.XUAN, [DiaChi.DAN, DiaChi.MAO, DiaChi.THIN], DiaChi.HOI, DiaChi.TY, '春月亥日吉子日次之'],
  [Mua.HA, [DiaChi.TI, DiaChi.NGO, DiaChi.MUI], DiaChi.DAN, DiaChi.MAO, '夏月寅日吉卯日次之'],
  [Mua.DONG, [DiaChi.HOI, DiaChi.TY, DiaChi.SUU], DiaChi.THAN, DiaChi.DAU, '冬月申日吉酉日次之'],
] as const;

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const defaultZone = 'Asia/Ho_Chi_Minh';
const src = (date: string, zone = defaultZone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);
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
] as const;

describe('Q10 母倉 original relative branch rank, not Q5 positive Yi or a day ranking', () => {
  it('pins original Q10/Q5 Hán SHA and EXACT distinct 己午 vs 巳午, Vietnamese Tị Ngọ witnessed at print 772', () => {
    const archive = resolve(process.cwd(), 'src/sources/source-archive');
    const h10 = readFileSync(resolve(archive, 'KR3g0051_010.txt'));
    const h5 = readFileSync(resolve(archive, 'KR3g0051_005.txt'));
    expect(createHash('sha256').update(h10).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    expect(createHash('sha256').update(h5).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const q10 = h10
      .toString('utf8')
      .replace(/[¶\s\u3000]/g, '')
      .replace(/<pb:[^>]+>/g, '');
    const q5 = h5
      .toString('utf8')
      .replace(/[¶\s\u3000]/g, '')
      .replace(/<pb:[^>]+>/g, '');
    expect(q10).toContain(originalRank.map((r) => r[4]).join(''));
    expect(q10).toContain('至秋月之辰戌丑未日土王後之己午日則衰旺各有不同是又不可以不辨');
    expect(q5).toContain('如遇土王後則以巳午為之');
    // The glyph mismatch must remain VISIBLE; neither 己 nor 巳 is silently corrected.
    expect('己午').not.toBe('巳午');
    const b = src('2026-11-29');
    const a = b.thuTuMauThuongQ10;
    expect(a.banHanQ10).toBe('Q10:WYG_010-10b..11a');
    expect(a.banVietQ10).toBe('T1_Q10_IN771_772_PDF778_779');
    expect(a.banHanQ5).toBe('Q5:WYG_005-26b');
    expect(a.kyHanQ10).toBe('己午');
    expect(a.kyHanQ5).toBe('巳午');
    expect(a.chuVietQ10).toBe('Tị Ngọ');
    expect(a.tinhTrangSaiKhacChu).toBe('CHUA_PHAN_XU_KHAC_CHU_KY_HAN_Q10_VA_SI_HAN_Q5_VIET');
    expect(a.duocPhepCanCatHungQ10).toBe(false);
    expect(a.duocPhepGhiNhanMauThuongQ11).toBe(false);
    expect(a.duocKetLuanNgay).toBe(false);
  });

  it('12 original month branches ×60 days: exactly 45 first +45 second original source positions', () => {
    const count = { first: 0, second: 0, outside: 0, autumn: 0 };
    const allMonth = new Set(DIA_CHI_THEO_THU_TU);
    expect(allMonth.size).toBe(12);
    for (const month of DIA_CHI_THEO_THU_TU) {
      const original = originalRank.find((x) => x[1].includes(month));
      for (let offset = 0; offset < 60; offset++) {
        const day = congNgayDanSu('1949-10-01', offset);
        const chi = tinhCanChiNgay(day).chi;
        // Unit source comparator requires the still-UNKNOWN original Q5
        // boundary, not Q1 DURING reinterpreted as Q5 AFTER.
        const q5 = xetRanhSauThoVuongNguonQ5(day, defaultZone, {
          tinhCacKhoangThoVuong: () => [],
        });
        const got = doiChieuThuTuMauThuongQ10TheoNgay(day, month, chi, false, q5);
        expect(got.chiThangTheoTietTaiGiuaNgay).toBe(month);
        expect(got.chiNgay).toBe(chi);
        expect(got.muaTaiGiuaNgay).toBe(original?.[0] ?? Mua.THU);
        expect(got.capChuHanTheoMua).toBe(original?.[4] ?? null);
        expect(got.haiChiTheoThuTu).toEqual(original ? [original[2], original[3]] : null);
        const expected = original
          ? chi === original[2]
            ? 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON'
            : chi === original[3]
              ? 'CHI_GIAI_SAU_TRONG_CAP_NGUON'
              : 'NGOAI_CAP_CHI_NGUON'
          : 'CHUA_DU_CHUNG_CU';
        expect(got.ketQuaToaDoNguonCaNgay).toBe(expected);
        expect(got.chuHangTaiGiuaNgay).toBe(
          expected === 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON'
            ? '吉'
            : expected === 'CHI_GIAI_SAU_TRONG_CAP_NGUON'
              ? '次之'
              : null,
        );
        if (expected === 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON') count.first++;
        else if (expected === 'CHI_GIAI_SAU_TRONG_CAP_NGUON') count.second++;
        else if (expected === 'NGOAI_CAP_CHI_NGUON') count.outside++;
        else count.autumn++;
        expect(got.duocPhepGhiNhanMauThuongQ11).toBe(false);
        expect(got.duocPhepCanCatHungQ10).toBe(false);
        expect(got.duocKetLuanNgay).toBe(false);
      }
    }
    expect(count).toEqual({ first: 45, second: 45, outside: 450, autumn: 180 });
  });

  it('731 actual 2026/2028 civil days: same one-factor Q10/Q11 bundle, rank cannot be promoted to Q11 Yi', () => {
    let matched = 0;
    let autumn = 0;
    for (const [year, days] of [
      [2026, 365],
      [2028, 366],
    ] as const) {
      for (let i = 0; i < days; i++) {
        const date = congNgayDanSu(year + '-01-01', i);
        const bundle = src(date);
        const q10 = bundle.thuTuMauThuongQ10;
        const expected = originalRank.find((r) =>
          r[1].includes(bundle.q10.ngay.chiThangTaiGiuaNgay),
        );
        const change = bundle.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
        if (change || !expected) {
          expect(q10.ketQuaToaDoNguonCaNgay).toBe('CHUA_DU_CHUNG_CU');
        } else if (q10.chiNgay === expected[2]) {
          expect(q10.ketQuaToaDoNguonCaNgay).toBe('CHI_GIAI_TRUOC_TRONG_CAP_NGUON');
        } else if (q10.chiNgay === expected[3]) {
          expect(q10.ketQuaToaDoNguonCaNgay).toBe('CHI_GIAI_SAU_TRONG_CAP_NGUON');
        } else {
          expect(q10.ketQuaToaDoNguonCaNgay).toBe('NGOAI_CAP_CHI_NGUON');
        }
        if (q10.chuHangTaiGiuaNgay) matched++;
        if (q10.muaTaiGiuaNgay === Mua.THU) autumn++;
        expect(q10.tinhTrangMauThuong).toBe('Q5_SAU_THO_VUONG_CHUA_KHOA_TOAN_NGAY');
        expect(bundle.ranhMauThuongQ5.ketQuaMenhDeMauThuong).toBe('CHUA_DU_CHUNG_CU');
        expect(q10.duocPhepGhiNhanMauThuongQ11).toBe(false);
        expect(q10.duocPhepCanCatHungQ10).toBe(false);
        expect(q10.duocKetLuanNgay).toBe(false);
        expect(bundle.soLanTinhYeuToNgay).toBe(1);
      }
    }
    expect(matched).toBeGreaterThan(60);
    expect(autumn).toBeGreaterThan(150);
  }, 60_000);

  it('12 month-changing Jie×3 IANA zones always whole-day UNKNOWN, even if midday ranked Hợi/Tý etc', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of Jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = src(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.thuTuMauThuongQ10.ketQuaToaDoNguonCaNgay).toBe('CHUA_DU_CHUNG_CU');
        expect(b.thuTuMauThuongQ10.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
      }
    }
  });

  it('same consistency gate rejects forged day priority, forged Hán glyph fix, source and fake Yi/Ji permission', () => {
    for (const date of ['2026-11-29', '2026-02-04', '2026-06-21']) {
      const b = src(date);
      const sex = calendar.tinhCanChiNgay(date);
      const factorsOnDay = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: sex.can,
        chiNgay: sex.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, sex, factorsOnDay, calendar)).not.toThrow();
      const poison: readonly Record<string, unknown>[] = [
        { chiThangTheoTietTaiGiuaNgay: DiaChi.TY },
        { chuHangTaiGiuaNgay: '吉' },
        { ketQuaToaDoNguonCaNgay: 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON' },
        { capChuHanTheoMua: '春月子日吉亥日次之' },
        { haiChiTheoThuTu: [DiaChi.TY, DiaChi.HOI] },
        { kyHanQ10: '巳午' },
        { kyHanQ5: '己午' },
        { chuVietQ10: 'Kỷ Ngọ' },
        { tinhTrangSaiKhacChu: 'DA_DONG_THUAN' },
        { tinhTrangMauThuong: 'DA_KHOA_NGAY' },
        { duocPhepGhiNhanMauThuongQ11: true },
        { duocPhepCanCatHungQ10: true },
        { duocKetLuanNgay: true },
      ];
      for (const edit of poison) {
        const fake = structuredClone(b);
        Object.assign(fake.thuTuMauThuongQ10, edit);
        // A fixed poison literal can equal the original field on one date;
        // that is not a tampering attack and cannot cause a gate failure.
        if (JSON.stringify(fake.thuTuMauThuongQ10) === JSON.stringify(b.thuTuMauThuongQ10))
          continue;
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, sex, factorsOnDay, calendar)).toThrow(
          'Q10/Q5 Mẫu Thương',
        );
      }
      expect(() =>
        doiChieuThuTuMauThuongQ10TheoNgay(
          date,
          b.q10.ngay.chiThangTaiGiuaNgay,
          DiaChi.TY === sex.chi ? DiaChi.HOI : DiaChi.TY,
          false,
          b.ranhMauThuongQ5,
        ),
      ).toThrow('Chi ngày');
      expect(b.nguonSauKhoanConLaiQ10.pc01.daKhoaPhepCanCuoi).toBe(false);
    }
  });
});
