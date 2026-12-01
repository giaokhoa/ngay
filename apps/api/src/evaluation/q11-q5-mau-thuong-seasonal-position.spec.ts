import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DungSuService } from '../activities/activities.service';
import {
  NGUON_MAU_THUONG_Q5,
  kiemTraNguonMauThuongQ5,
} from '../factors/q5-mau-thuong-after-earth-source';
import { doiChieuChiMuaMauThuongQ5 } from './q11-q5-mau-thuong-seasonal-position';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';

const sources = [53, 68, 69, 70] as const;
const muas: Readonly<Record<Mua, readonly DiaChi[]>> = {
  [Mua.XUAN]: [DiaChi.HOI, DiaChi.TY],
  [Mua.HA]: [DiaChi.DAN, DiaChi.MAO],
  [Mua.THU]: [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI],
  [Mua.DONG]: [DiaChi.THAN, DiaChi.DAU],
};

const time = new TinhTietKhiService();
const clock = new TinhLichService(time, new TinhThoVuongService(time));
const calendar = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (d: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, 'Asia/Ho_Chi_Minh', clock, calendar, activities);

describe('D4 Q5 母倉: source-union NECESSARY FALSE only; positive Yi and 土王後 still unresolved', () => {
  it('pins exact original Q5 Hán and Vietnamese pp415–416/ PDF422–423, preserving separate AFTER-earth clause', () => {
    const src = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'));
    expect(createHash('sha256').update(src).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const han = src.toString('utf8');
    expect(han).toContain('<pb:KR3g0051_WYG_005-26b>¶');
    expect(han).toContain('春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午');
    expect(han).toContain('如遇土王¶\n後則以巳午為之');
    expect(NGUON_MAU_THUONG_Q5.banViet).toMatchObject({
      tap: 1,
      quyen: 5,
      trangIn: [415, 416],
      trangPdf: [422, 423],
    });
    expect(kiemTraNguonMauThuongQ5()).toEqual([]);
    expect(NGUON_MAU_THUONG_Q5.chiTheoMua).toEqual(muas);
  });

  it('4 Q11 source sections × 12 lunar-month-branch positions × 60 CanChi = 2,880 independent SEASONAL operands, no positive Yi conclusion', () => {
    let n = 0,
      match = 0,
      miss = 0;
    for (let m = 0; m < 12; m++)
      for (let d = 0; d < 60; d++) {
        const chiThangTheoTiet = DIA_CHI_THEO_THU_TU[m]!;
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[d % 10]!,
          chi: DIA_CHI_THEO_THU_TU[d % 12]!,
        };
        const witness = doiChieuChiMuaMauThuongQ5({
          chiThangTheoTiet,
          canChiNgay,
          tietKhiDoiChiThangTrongNgay: [],
        });
        const expected = muas[tinhMuaTheoChiThang(chiThangTheoTiet)].includes(canChiNgay.chi);
        expect(witness.ketQuaViTriChiTheoMua).toBe(
          expected ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(witness.chiTheoMuaNguonQ5).toEqual(muas[tinhMuaTheoChiThang(chiThangTheoTiet)]);
        expect(witness.chiRiengSauThoVuongNguonQ5).toEqual([DiaChi.TI, DiaChi.NGO]);
        expect(witness.ketQuaRanhSauThoVuong).toBe('CHUA_DU_CHUNG_CU');
        const impossible =
          !muas[tinhMuaTheoChiThang(chiThangTheoTiet)].includes(canChiNgay.chi) &&
          ![DiaChi.TI, DiaChi.NGO].includes(canChiNgay.chi);
        expect(witness.ketQuaMenhDeNenQ11).toBe(
          impossible ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU',
        );
        expect(witness.chiNgayXetNguonQ5).toBe(canChiNgay.chi);
        expect(witness.duocKetLuanNgay).toBe(false);
        n += sources.length;
        if (expected) match += sources.length;
        else miss += sources.length;
      }
    expect([n, match, miss]).toEqual([2880, 600, 2280]);
  });

  it('the existing 73-section source kernel attaches the seasonal operand to exactly Q11 §53/68/69/70, source Yi FALSE only outside both source sets', () => {
    for (const date of ['2026-11-29', '2026-02-04', '2028-02-29']) {
      const b = day(date);
      for (const section of sources) {
        const cert = b.q11.theoMuc[section - 1]!.chungNhanTronMenhDeNguon!;
        const clause = cert.cacMenhDeNen.find((x) => x.chuHan === '母倉');
        expect(clause?.loai).toBe('YEU_TO');
        const expected = date === '2026-02-04' ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN';
        expect(clause?.ketQuaDieuKien).toBe(expected);
        expect(clause?.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(clause?.chiMuaNguonMauThuongQ5).toMatchObject({
          maNguon: 'Q5:MAU_THUONG',
          tenHan: '母倉',
          tapViet: 1,
          trangInViet: [415, 416],
          folioHan: 'WYG_005-26b..27a',
          ketQuaRanhSauThoVuong: 'CHUA_DU_CHUNG_CU',
          ketQuaMenhDeNenQ11: expected,
          chiNgayXetNguonQ5: clock.tinhCanChiNgay(date).chi,
          duocKetLuanNgay: false,
          ketQuaViTriChiTheoMua: date === '2026-02-04' ? 'CHUA_DU_CHUNG_CU' : expect.any(String),
        });
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
            (item) => item.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ),
        );
        expect(cert.duocKetLuanNgay).toBe(false);
      }
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
    }
  });

  it('all twelve Jie month boundaries MUST leave Q5 seasonal operand UNKNOWN, not false', () => {
    for (let m = 0; m < 12; m++) {
      const fact = doiChieuChiMuaMauThuongQ5({
        chiThangTheoTiet: DIA_CHI_THEO_THU_TU[m]!,
        canChiNgay: { chi: DIA_CHI_THEO_THU_TU[(m + 5) % 12]! },
        tietKhiDoiChiThangTrongNgay: [{ ma: 'JIE' }],
      });
      expect(fact.ketQuaViTriChiTheoMua).toBe('CHUA_DU_CHUNG_CU');
      expect(fact.ketQuaMenhDeNenQ11).toBe('CHUA_DU_CHUNG_CU');
      expect(fact.chiNgayXetNguonQ5).toBe(DIA_CHI_THEO_THU_TU[(m + 5) % 12]);
    }
    expect(doiChieuChiMuaMauThuongQ5().ketQuaViTriChiTheoMua).toBe('CHUA_DU_CHUNG_CU');
    expect(doiChieuChiMuaMauThuongQ5().chiNgayXetNguonQ5).toBeNull();
  });

  it('2026+leap 2028 all 731 real dates: FOUR Q11 clauses agree with independent Q5 union, never original Yi-positive', () => {
    let falseCount = 0,
      unknownCount = 0;
    for (const [start, days] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let offset = 0; offset < days; offset++) {
        const date = congNgayDanSu(start, offset);
        const b = day(date);
        const sex = clock.tinhCanChiNgay(date);
        const stable = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0;
        const monthBranch = b.q10.ngay.chiThangTaiGiuaNgay;
        const seasonal = muas[tinhMuaTheoChiThang(monthBranch)];
        const noPossibleOriginalYi =
          stable && !seasonal.includes(sex.chi) && ![DiaChi.TI, DiaChi.NGO].includes(sex.chi);
        const expected = noPossibleOriginalYi ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU';
        for (const section of sources) {
          const cert = b.q11.theoMuc[section - 1]!.chungNhanTronMenhDeNguon!;
          const clause = cert.cacMenhDeNen.find((c) => c.chuHan === '母倉')!;
          expect(clause.ketQuaDieuKien).toBe(expected);
          expect(clause.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
          expect(clause.chiMuaNguonMauThuongQ5?.ketQuaMenhDeNenQ11).toBe(expected);
          expect(clause.chiMuaNguonMauThuongQ5?.ketQuaRanhSauThoVuong).toBe('CHUA_DU_CHUNG_CU');
          expect(cert.duocKetLuanNgay).toBe(false);
        }
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (expected === 'KHONG_KHOP_DIEU_KIEN') falseCount++;
        else unknownCount++;
      }
    }
    expect(falseCount).toBeGreaterThan(300);
    expect(unknownCount).toBeGreaterThan(100);
  }, 90000);

  it('36 Jie boundaries in 3 IANA timezones keep ALL 4 Mother original Yi UNKNOWN', () => {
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
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of terms) {
        const date = tinhNgayDanSuTaiMuiGio(time.tinhThoiDiemTietKhi(2026, term), zone);
        const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, clock, calendar, activities);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const section of sources) {
          const cert = b.q11.theoMuc[section - 1]!.chungNhanTronMenhDeNguon!;
          const clause = cert.cacMenhDeNen.find((c) => c.chuHan === '母倉')!;
          expect(clause.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(clause.chiMuaNguonMauThuongQ5?.ketQuaMenhDeNenQ11).toBe('CHUA_DU_CHUNG_CU');
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 30000);

  it('rejects forged TRUE Yi, changed seasonal and 巳午 sets, false→unknown, fake final date even if proof changed together', () => {
    const date = '2026-11-29';
    const baseline = day(date);
    const pair = clock.tinhCanChiNgay(date);
    const f = calendar.tinh({
      chiThang: baseline.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: baseline.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(baseline, pair, f, clock)).not.toThrow();
    for (const n of sources) {
      const fakeCases = [
        (x: ReturnType<typeof day>) => {
          x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
            (v) => v.chuHan === '母倉',
          )!.ketQuaDieuKien = 'KHOP_DIEU_KIEN';
        },
        (x: ReturnType<typeof day>) => {
          const leaf = x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
            (v) => v.chuHan === '母倉',
          )!;
          Object.assign(leaf.chiMuaNguonMauThuongQ5!, { ketQuaMenhDeNenQ11: 'CHUA_DU_CHUNG_CU' });
          leaf.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof day>) => {
          const leaf = x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
            (v) => v.chuHan === '母倉',
          )!;
          Object.assign(leaf.chiMuaNguonMauThuongQ5!, { chiNgayXetNguonQ5: DiaChi.TI });
        },
        (x: ReturnType<typeof day>) => {
          const leaf = x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
            (v) => v.chuHan === '母倉',
          )!;
          Object.assign(leaf.chiMuaNguonMauThuongQ5!, {
            chiRiengSauThoVuongNguonQ5: [DiaChi.MUI, DiaChi.NGO],
          });
        },
        (x: ReturnType<typeof day>) => {
          Object.assign(x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!, {
            duocKetLuanNgay: true,
          });
        },
      ];
      for (const poison of fakeCases) {
        const fake = structuredClone(baseline);
        poison(fake);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, f, clock)).toThrow();
      }
    }
  }, 20000);

  it('rejects source mutation rather than mistaking source table for Q11 permission', () => {
    expect(
      kiemTraNguonMauThuongQ5({
        ...NGUON_MAU_THUONG_Q5,
        duocPhepGhiNhanNhanToQ11: true as never,
      }),
    ).not.toEqual([]);
    expect(
      kiemTraNguonMauThuongQ5({
        ...NGUON_MAU_THUONG_Q5,
        chiSauThoVuong: [DiaChi.TY, DiaChi.NGO] as never,
      }),
    ).not.toEqual([]);
    expect(
      kiemTraNguonMauThuongQ5({
        ...NGUON_MAU_THUONG_Q5,
        chiTheoMua: { ...NGUON_MAU_THUONG_Q5.chiTheoMua, [Mua.HA]: [DiaChi.TY] as never },
      }),
    ).not.toEqual([]);
  });
});
