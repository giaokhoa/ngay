import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_TU_CUNG, DINH_NGHIA_TU_KY } from '../factors/q5-wedding-blocker-definitions';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const zones = [zone, 'America/Los_Angeles', 'Pacific/Auckland'] as const;
const no = 'KHONG_KHOP_DIEU_KIEN';
const unknown = 'CHUA_DU_CHUNG_CU';
const day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, rules);

const independentQ5 = [
  [Mua.XUAN, ThienCan.GIAP, ThienCan.AT],
  [Mua.HA, ThienCan.BINH, ThienCan.DINH],
  [Mua.THU, ThienCan.CANH, ThienCan.TAN],
  [Mua.DONG, ThienCan.NHAM, ThienCan.QUY],
] as const;

function sourceStatus(b: ReturnType<typeof day>) {
  return b.nguonSauKhoanConLaiQ10.pc28;
}

describe('D4 Q10 PC28 original Q5 四忌/四窮 and 鳴吠/鳴吠對 necessary source-negative only', () => {
  it('independent pinned Hán Q5/Q10/Q11 archive bytes and original Q5 seasonal Chi ALWAYS Tý/Hợi, no silent lexical reassign', () => {
    for (const [vol, sha] of [
      ['005', '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4'],
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const bytes = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + vol + '.txt'),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
    }
    const sourceQ5 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'),
      'utf8',
    ).replace(/<pb:[^>]+>|[\s¶\u3000]/g, '');
    expect(sourceQ5).toContain('神煞起例曰四忌春甲子夏丙子秋庚子冬壬子');
    expect(sourceQ5).toContain('歴例曰春乙亥夏丁亥秋辛亥冬癸亥');
    for (const [season, stemKy, stemCung] of independentQ5) {
      expect(DINH_NGHIA_TU_KY.canChiNgayTheoMua[season]).toEqual({
        can: stemKy,
        chi: DiaChi.TY,
      });
      expect(DINH_NGHIA_TU_CUNG.canChiNgayTheoMua[season]).toEqual({
        can: stemCung,
        chi: DiaChi.HOI,
      });
    }
    expect(DIEU_LE_PHO_CHU_Q10[27]).toMatchObject({
      so: 28,
      trangViet: 837,
      trangHan: ['76b'],
      nguyenVanHan: '凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_71')).toMatchObject({
      tieuDeHan: '破土',
      nenHan: '宜鳴吠鳴吠對',
      trangHanMoDau: '25a',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_73')).toMatchObject({
      tieuDeHan: '啓攢',
      nenHan: '宜鳴吠對',
      trangHanMoDau: '26a',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_72')?.kyHan).toContain('四忌四窮');
  });

  it('12 × 60 sexagenary/month combinations: independent Q5 truth tables have 10/12 day-Chi necessary negatives, never an original Ji annotation', () => {
    let branchNegative = 0;
    let canPossiblyMatch = 0;
    let preciseQ5Matches = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let n = 0; n < 60; n++) {
        const can = THIEN_CAN_THEO_THU_TU[n % 10]!;
        const chi = DIA_CHI_THEO_THU_TU[n % 12]!;
        const result = factors.tinh({
          chiThang: month,
          canNgay: can,
          chiNgay: chi,
          dangThoVuong: false,
        });
        const q5Matches = result.filter((f) => f.ma === MaYeuTo.TU_KY || f.ma === MaYeuTo.TU_CUNG);
        const sourceSeason = independentQ5.find(
          ([season]) => season === tinhMuaTheoChiThang(month),
        )!;
        const expectedFactors = [
          ...(can === sourceSeason[1] && chi === DiaChi.TY ? [MaYeuTo.TU_KY] : []),
          ...(can === sourceSeason[2] && chi === DiaChi.HOI ? [MaYeuTo.TU_CUNG] : []),
        ];
        expect(q5Matches.map((f) => f.ma)).toEqual(expectedFactors);
        expect(q5Matches.length).toBeLessThanOrEqual(1); // Tý and Hợi mutually exclusive
        if (chi !== DiaChi.TY && chi !== DiaChi.HOI) {
          expect(q5Matches).toEqual([]);
          branchNegative++;
        } else {
          canPossiblyMatch++;
        }
        preciseQ5Matches += q5Matches.length;
      }
    }
    expect(branchNegative).toBe(12 * 50);
    expect(canPossiblyMatch).toBe(12 * 10);
    expect(preciseQ5Matches).toBe(24); // two exact original Q5 matches per 60-day cycle × 12 months.
    expect(preciseQ5Matches).toBeLessThan(canPossiblyMatch);
  });

  it('731 actual 2026+2028 leap civil days: both PC28 trigger halves are only necessary-negative or UNKNOWN, never phô chú', () => {
    let kyExcluded = 0;
    let mingFeiExcluded = 0;
    let possibleKy = 0;
    let possibleMingFei = 0;
    let branchOnlyExcluded = 0;
    for (const [start, total] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < total; i++) {
        const date = congNgayDanSu(start, i);
        const result = day(date);
        const pc = sourceStatus(result);
        const dayChi = result.q10.ngay.chiNgay;
        const source72 = result.q11.theoMuc[71]!.chungNhanTronMenhDeNguon!;
        const source71 = result.q11.theoMuc[70]!.chungNhanTronMenhDeNguon!;
        const source73 = result.q11.theoMuc[72]!.chungNhanTronMenhDeNguon!;
        const key = (items: typeof source72.cacMenhDeKy, glyph: string) =>
          items.find((r) => r.chuHan === glyph)!.ketQuaDieuKien;

        const kyA = key(source72.cacMenhDeKy, '四忌');
        const kyB = key(source72.cacMenhDeKy, '四窮');
        const yiA = key(source71.cacMenhDeNen, '鳴吠');
        const yiB = key(source71.cacMenhDeNen, '鳴吠對');
        expect(pc.haiKyNguonQ11Muc72).toEqual([
          { chuHan: '四忌', ketQua: kyA },
          { chuHan: '四窮', ketQua: kyB },
        ]);
        expect(pc.haiNghiNguonQ11Muc71).toEqual([
          { chuHan: '鳴吠', ketQua: yiA },
          { chuHan: '鳴吠對', ketQua: yiB },
        ]);
        expect(pc.nghiNguonQ11Muc73).toEqual({
          chuHan: '鳴吠對',
          ketQua: key(source73.cacMenhDeNen, '鳴吠對'),
        });
        const chiExclude = dayChi !== DiaChi.TY && dayChi !== DiaChi.HOI;
        expect(pc.ketQuaChiCanThietKyAnTang).toBe(chiExclude ? no : unknown);
        const kyImposs = chiExclude || (kyA === no && kyB === no);
        const yiImposs = yiA === no && yiB === no;
        expect(pc.ketQuaCanThietKyAnTang).toBe(kyImposs ? no : unknown);
        expect(pc.ketQuaCanThietNghiPhaThoCaiTang).toBe(yiImposs ? no : unknown);
        if (kyImposs) kyExcluded++;
        else possibleKy++;
        if (yiImposs) mingFeiExcluded++;
        else possibleMingFei++;
        if (chiExclude && (kyA === unknown || kyB === unknown)) branchOnlyExcluded++;
        expect(result.soLanTinhYeuToNgay).toBe(1);
        expect(result.nguonSauKhoanConLaiQ10.pc28.duocPhepGhiKy).toBe(false);
        expect(result.nguonSauKhoanConLaiQ10.pc28.duocPhepBoChuNen).toBe(false);
        expect(result.nguonSauKhoanConLaiQ10.pc28.kyAnTangSauCan).toBe(
          'CHUA_CO_ORACLE_KY_DA_PHEP_CHU_Q10',
        );
        expect(result.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
      }
    }
    expect(kyExcluded + possibleKy).toBe(731);
    expect(mingFeiExcluded + possibleMingFei).toBe(731);
    expect(kyExcluded).toBeGreaterThan(670);
    expect(mingFeiExcluded).toBeGreaterThan(350);
    expect(branchOnlyExcluded).toBeGreaterThanOrEqual(0);
  }, 100_000);

  it('all 12 Jie ×3 IANA: fixed Chi branch negative survives Jie, changing Q5 season stays UNKNOWN on Tý/Hợi', () => {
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
    ] as const;
    let protectedUnknown = 0;
    let provenNegative = 0;
    for (const tz of zones)
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(date, tz);
        const pc = sourceStatus(b);
        const chi = b.q10.ngay.chiNgay;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(pc.haiKyNguonQ11Muc72.map((x) => x.ketQua)).toEqual([unknown, unknown]);
        const necessarilyFalse = chi !== DiaChi.TY && chi !== DiaChi.HOI;
        expect(pc.ketQuaChiCanThietKyAnTang).toBe(necessarilyFalse ? no : unknown);
        expect(pc.ketQuaCanThietKyAnTang).toBe(necessarilyFalse ? no : unknown);
        if (necessarilyFalse) provenNegative++;
        else protectedUnknown++;
        expect(pc.duocPhepBoChuNen).toBe(false);
        expect(pc.duocPhepGhiKy).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
      }
    expect(provenNegative + protectedUnknown).toBe(36);
    expect(provenNegative).toBeGreaterThan(10);
    expect(protectedUnknown).toBeGreaterThan(0);
  }, 90000);

  it('29 bidirectional source-day queries share Q11 certificate, one factor pass per date, never make PC28 executable', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2028-02-01', i));
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const dual = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich: calendar, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_72',
    );
    expect(spy).toHaveBeenCalledTimes(29);
    for (let i = 0; i < dates.length; i++) {
      const date = dates[i]!;
      const b = dual.theoViec!.chiTietChungCuTheoNgay[i]!;
      expect(b.mucNguon.maMucNguon).toBe('Q11:SECTION_72');
      expect(b.mucNguon.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
      const chi = tinhCanChiNgay(date).chi;
      if (chi !== DiaChi.TY && chi !== DiaChi.HOI) {
        const q5 = factors.tinh({
          chiThang: DiaChi.DAN,
          canNgay: tinhCanChiNgay(date).can,
          chiNgay: chi,
          dangThoVuong: false,
        });
        expect(q5.some((f) => f.ma === MaYeuTo.TU_KY || f.ma === MaYeuTo.TU_CUNG)).toBe(false);
      }
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(date);
    }
  }, 90000);

  it('integrity rejects forged original Q11 PC28 source operands, false negative, false positive and both proof+leaf mutations', () => {
    for (const date of ['2026-01-01', '2026-02-04', '2026-11-29']) {
      const original = day(date);
      const canChi = calendar.tinhCanChiNgay(date);
      const sourceFactors = factors.tinh({
        chiThang: original.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: canChi.can,
        chiNgay: canChi.chi,
        dangThoVuong: original.thoVuong.dangThoVuong,
      });
      expect(() =>
        kiemTraTinhNhatQuanNguonQ10Q11(original, canChi, sourceFactors, calendar),
      ).not.toThrow();
      const pc = original.nguonSauKhoanConLaiQ10.pc28;
      const edits = [
        (b: typeof original) =>
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28, {
            ketQuaChiCanThietKyAnTang: pc.ketQuaChiCanThietKyAnTang === no ? unknown : no,
          }),
        (b: typeof original) =>
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28, {
            ketQuaCanThietKyAnTang: 'KHOP_DIEU_KIEN',
          }),
        (b: typeof original) =>
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28, {
            ketQuaCanThietNghiPhaThoCaiTang:
              pc.ketQuaCanThietNghiPhaThoCaiTang === no ? unknown : no,
          }),
        (b: typeof original) =>
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28.haiKyNguonQ11Muc72[0], {
            chuHan: '四窮',
          }),
        (b: typeof original) =>
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28.nghiNguonQ11Muc73, {
            ketQua: 'KHOP_DIEU_KIEN',
          }),
        (b: typeof original) => {
          Object.assign(b.q11.theoMuc[70]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[1]!, {
            ketQuaDieuKien: 'KHOP_DIEU_KIEN',
          });
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28.haiNghiNguonQ11Muc71[1], {
            ketQua: 'KHOP_DIEU_KIEN',
          });
        },
        (b: typeof original) =>
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28, {
            duocPhepBoChuNen: true,
          }),
        (b: typeof original) =>
          Object.assign(b.nguonSauKhoanConLaiQ10.pc28, {
            duocPhepGhiKy: true,
          }),
      ];
      for (const edit of edits) {
        const wrong = structuredClone(original);
        edit(wrong);
        expect(() =>
          kiemTraTinhNhatQuanNguonQ10Q11(wrong, canChi, sourceFactors, calendar),
        ).toThrow();
      }
    }
  }, 30000);
});
