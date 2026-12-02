import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { type YeuToNgay } from '../factors/domain/day-factor';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factorService = new TinhYeuToNgayService();
const quyTac = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factorService, quyTac);
const unknown = 'CHUA_DU_CHUNG_CU';
const negative = 'KHONG_KHOP_DIEU_KIEN';

// Original Q6 source circles, inspected from Việt I printed 481/PDF488
// (驛馬 / 天后) and printed 532/PDF539 (天馬), Hán WYG_006-8b/51b.
// Two independent month-branch tables; never collapse 驛馬 into 天馬.
const HAI_MA_Q6: Readonly<Record<DiaChi, readonly [DiaChi, DiaChi]>> = {
  [DiaChi.DAN]: [DiaChi.THAN, DiaChi.NGO],
  [DiaChi.MAO]: [DiaChi.TI, DiaChi.THAN],
  [DiaChi.THIN]: [DiaChi.DAN, DiaChi.TUAT],
  [DiaChi.TI]: [DiaChi.HOI, DiaChi.TY],
  [DiaChi.NGO]: [DiaChi.THAN, DiaChi.DAN],
  [DiaChi.MUI]: [DiaChi.TI, DiaChi.THIN],
  [DiaChi.THAN]: [DiaChi.DAN, DiaChi.NGO],
  [DiaChi.DAU]: [DiaChi.HOI, DiaChi.THAN],
  [DiaChi.TUAT]: [DiaChi.THAN, DiaChi.TUAT],
  [DiaChi.HOI]: [DiaChi.TI, DiaChi.TY],
  [DiaChi.TY]: [DiaChi.DAN, DiaChi.DAN],
  [DiaChi.SUU]: [DiaChi.HOI, DiaChi.THIN],
};

// Q5 Việt T1 in417/PDF424 月恩, 420/PDF427 四相,
// 422/PDF429 時德; Q4 in306 吉期=除, in323 天喜=成.
// Independent source fixture: not imported from the factor definitions.
const CAN_NGUYET_AN_Q5: Readonly<Record<DiaChi, ThienCan>> = {
  DAN: ThienCan.BINH,
  MAO: ThienCan.DINH,
  THIN: ThienCan.CANH,
  TI: ThienCan.KY,
  NGO: ThienCan.MAU,
  MUI: ThienCan.TAN,
  THAN: ThienCan.NHAM,
  DAU: ThienCan.QUY,
  TUAT: ThienCan.CANH,
  HOI: ThienCan.AT,
  TY: ThienCan.GIAP,
  SUU: ThienCan.TAN,
};
const MUA_GOC: Readonly<Record<DiaChi, 'XUAN' | 'HA' | 'THU' | 'DONG'>> = {
  DAN: 'XUAN',
  MAO: 'XUAN',
  THIN: 'XUAN',
  TI: 'HA',
  NGO: 'HA',
  MUI: 'HA',
  THAN: 'THU',
  DAU: 'THU',
  TUAT: 'THU',
  HOI: 'DONG',
  TY: 'DONG',
  SUU: 'DONG',
};
const TU_TUONG_Q5: Readonly<Record<'XUAN' | 'HA' | 'THU' | 'DONG', readonly ThienCan[]>> = {
  XUAN: [ThienCan.BINH, ThienCan.DINH],
  HA: [ThienCan.MAU, ThienCan.KY],
  THU: [ThienCan.NHAM, ThienCan.QUY],
  DONG: [ThienCan.GIAP, ThienCan.AT],
};
const THOI_DUC_Q5: Readonly<Record<'XUAN' | 'HA' | 'THU' | 'DONG', DiaChi>> = {
  XUAN: DiaChi.NGO,
  HA: DiaChi.THIN,
  THU: DiaChi.TY,
  DONG: DiaChi.DAN,
};
function canPhuDinhTruocCau09(
  thang: DiaChi,
  can: ThienCan,
  chi: DiaChi,
  truc: ThapNhiTruc,
  dayStable: boolean,
): boolean {
  const mua = MUA_GOC[thang];
  return (
    dayStable &&
    can !== CAN_NGUYET_AN_Q5[thang] &&
    !TU_TUONG_Q5[mua].includes(can) &&
    chi !== THOI_DUC_Q5[mua] &&
    truc !== ThapNhiTruc.TRU && // Q4 吉期
    truc !== ThapNhiTruc.THANH
  ); // Q4 天喜
}

function canPhuDinhSauCau09(thang: DiaChi, ngay: DiaChi, dayStable: boolean): boolean {
  return dayStable && HAI_MA_Q6[thang].every((chi) => chi !== ngay);
}

// Q5 月徳/四相/時徳 each has a separately pinned bilingual source oracle.
// The test uses their already oracle-validated SINGLE factor pass to test
// the integration; it does not assign an AND/OR operator inside this B group.
function canPhuDinhSauCau46(
  yeuTo: readonly YeuToNgay[],
  truc: ThapNhiTruc,
  dayStable: boolean,
): boolean {
  return (
    dayStable &&
    [MaYeuTo.NGUYET_DUC, MaYeuTo.TU_TUONG, MaYeuTo.THOI_DUC].every(
      (code) => !yeuTo.some((item) => item.ma === code),
    ) &&
    truc !== ThapNhiTruc.KHAI
  );
}

const original = [
  {
    n: 9,
    page: '8a',
    viet: 846,
    phrase: '又月恩四相時徳吉期天喜與驛馬天馬併者',
    left: ['月恩', '四相', '時徳', '吉期', '天喜'],
    right: ['驛馬', '天馬'],
  },
  {
    n: 46,
    page: '19a',
    viet: 856,
    phrase: '又收日母倉六合五富天倉與月徳四相時徳開日併者',
    left: ['收日', '母倉', '六合', '五富', '天倉'],
    right: ['月徳', '四相', '時徳', '開日'],
  },
] as const;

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

describe('Q11 §§9/46 two mandatory groups: source-negative either proven side, NEVER a positive Yi', () => {
  it('locks both exact original Chinese clauses, bilingual page anchors and group operands', () => {
    for (const row of original) {
      const id = source(row.n).maMucNguon;
      const full = layNguyenVanHanMucQ11(id)!;
      const joined = layCauGhepNguonQ11(id);
      expect(full.trangHanMoDau).toBe(row.page);
      expect(full.nenHan).toContain(row.phrase);
      expect(joined).toHaveLength(1);
      expect(joined[0]).toMatchObject({
        maMucNguon: id,
        trangViet: row.viet,
        trangHanMoDau: row.page,
        chuHanNguon: row.phrase,
        nhomTruoc: { cacThanhPhanHan: [...row.left] },
        nhomSau: { cacThanhPhanHan: [...row.right] },
        ketQuaDieuKien: unknown,
        duocKetLuanNgay: false,
      });
      // Source grammar is unparsed intra-group even where necessary negatives
      // can be verified in the day certificate.
      expect(
        chungNhanTronMenhDeNguonQ11(source(row.n), [])!.cacMenhDeNen.at(-1)!.ketQuaDieuKien,
      ).toBe(unknown);
    }
    expect(HAI_MA_Q6[DiaChi.DAN]).toEqual([DiaChi.THAN, DiaChi.NGO]);
    expect(HAI_MA_Q6[DiaChi.HOI]).toEqual([DiaChi.TI, DiaChi.TY]);
  });

  it('12 Q6 months × 60 original CanChi: either Q5/Q4 left or Q6 horse right absence refutes §9; §46 still only right', () => {
    let negatives9 = 0;
    let additionalLeft9 = 0;
    let negatives46 = 0;
    let unknown46 = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const factors = factorService.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors,
        };
        const officer = tinhThapNhiTruc(month, pair.chi);
        for (const n of [9, 46]) {
          const cert = chungNhanTronMenhDeNguonQ11(source(n), [], ctx)!;
          const eligibleFalse =
            n === 9
              ? canPhuDinhSauCau09(month, pair.chi, true) ||
                canPhuDinhTruocCau09(month, pair.can, pair.chi, officer, true)
              : canPhuDinhSauCau46(factors, officer, true);
          const result = cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien;
          expect(result).toBe(eligibleFalse ? negative : unknown);
          expect(result).not.toBe('KHOP_DIEU_KIEN');
          expect(cert.duocKetLuanNgay).toBe(false);
          if (eligibleFalse && n === 9) negatives9++;
          if (
            n === 9 &&
            !canPhuDinhSauCau09(month, pair.chi, true) &&
            canPhuDinhTruocCau09(month, pair.can, pair.chi, officer, true)
          )
            additionalLeft9++;
          if (eligibleFalse && n === 46) negatives46++;
          if (!eligibleFalse && n === 46) unknown46++;
        }
      }
    expect(negatives9).toBeGreaterThan(500);
    expect(additionalLeft9).toBeGreaterThan(0);
    expect(negatives46).toBeGreaterThan(0);
    expect(unknown46).toBeGreaterThan(0);
  }, 45000);

  it('Q11 §9: even when its Q6 Dịch Mã is PRESENT, all five Q5/Q4 left-source factors being absent disproves only this joined Yi', () => {
    const month = DiaChi.DAN,
      stem = ThienCan.GIAP,
      branch = DiaChi.THAN;
    // Q6 Dần: 驛馬=申, 天馬=午. The right group is NOT absent.
    expect(HAI_MA_Q6[month]).toEqual([DiaChi.THAN, DiaChi.NGO]);
    expect(canPhuDinhSauCau09(month, branch, true)).toBe(false);
    const officer = tinhThapNhiTruc(month, branch);
    expect(canPhuDinhTruocCau09(month, stem, branch, officer, true)).toBe(true);
    const pair = { can: stem, chi: branch };
    const cert = chungNhanTronMenhDeNguonQ11(source(9), [], {
      chiThangTheoTiet: month,
      canChiNgay: pair,
      tietKhiDoiChiThangTrongNgay: [],
      yeuTo: factorService.tinh({
        chiThang: month,
        canNgay: stem,
        chiNgay: branch,
        dangThoVuong: false,
      }),
    })!;
    expect(cert.cacMenhDeNen.at(-1)?.chuHan).toBe('又月恩四相時徳吉期天喜與驛馬天馬併者');
    expect(cert.cacMenhDeNen.at(-1)?.ketQuaDieuKien).toBe(negative);
    expect(cert.duocKetLuanNgay).toBe(false);
  });

  it('365 real dates: never grant Yi; §46 keeps a separate UNKNOWN earth-reign Ji even on source-negative days', () => {
    let negatives09 = 0;
    let extraLeft09 = 0;
    let negatives46 = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i);
      const b = bundle(day);
      const canChi = lich.tinhCanChiNgay(day);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const dayStable = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0;
      const proof9 = b.q11.theoMuc[8]!.chungNhanTronMenhDeNguon!;
      const proof46 = b.q11.theoMuc[45]!.chungNhanTronMenhDeNguon!;
      const factors = factorService.tinh({
        chiThang: month,
        canNgay: canChi.can,
        chiNgay: canChi.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      const should9 =
        canPhuDinhSauCau09(month, canChi.chi, dayStable) ||
        canPhuDinhTruocCau09(month, canChi.can, canChi.chi, b.q10.ngay.trucTaiGiuaNgay, dayStable);
      const should46 = canPhuDinhSauCau46(factors, b.q10.ngay.trucTaiGiuaNgay, dayStable);
      if (
        dayStable &&
        !canPhuDinhSauCau09(month, canChi.chi, true) &&
        canPhuDinhTruocCau09(month, canChi.can, canChi.chi, b.q10.ngay.trucTaiGiuaNgay, true)
      )
        extraLeft09++;
      expect(proof9.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(should9 ? negative : unknown);
      expect(proof46.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(should46 ? negative : unknown);
      expect(proof46.cacMenhDeKy.at(-1)!.chuHan).toBe('土王用事後');
      expect(proof46.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
      expect(proof46.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(proof9.duocKetLuanNgay).toBe(false);
      expect(proof46.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      if (should9) negatives09++;
      if (should46) negatives46++;
    }
    expect(negatives09).toBeGreaterThan(200);
    expect(extraLeft09).toBeGreaterThan(0);
    expect(negatives46).toBeGreaterThan(0);
  }, 90000);

  it('12 month-changing Jie ×3 IANA zones: BOTH right-hand groups remain UNKNOWN for the whole day', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(day, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const n of [9, 46]) {
          const proof = b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!;
          expect(proof.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(unknown);
          expect(proof.duocKetLuanNgay).toBe(false);
        }
      }
  }, 45000);

  it('29 bidirectional lookups preserve the SAME original certificate with one factor pass per date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const n of [9, 46]) {
      const spy = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
        factorService.tinh(input),
      );
      const two = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac },
        source(n).maMucNguon,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      for (let i = 0; i < dates.length; i++) {
        const evidence = two.theoNgay[i]!.chiTietMucCoCauGhep.find(
          (x) => x.maMucNguon === source(n).maMucNguon,
        )!;
        expect(two.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan).toBe(
          evidence.chungNhanTronMenhDeNguon,
        );
        expect(two.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
        expect(['KHONG_KHOP_DIEU_KIEN', unknown]).toContain(
          evidence.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!.ketQuaDieuKien,
        );
      }
    }
  }, 45000);

  it('29/11/2026 source negatives cannot be deleted, promoted to positive Yi, or made a day verdict', () => {
    const date = '2026-11-29';
    const b = bundle(date);
    const pair = lich.tinhCanChiNgay(date);
    const factors = factorService.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, factors, lich)).not.toThrow();
    for (const n of [9, 46]) {
      expect(
        b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!.ketQuaDieuKien,
      ).toBe(negative);
      for (const mutation of [unknown, 'KHOP_DIEU_KIEN'] as const) {
        const forged = structuredClone(b);
        forged.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!.ketQuaDieuKien =
          mutation;
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, factors, lich)).toThrow();
      }
      const forgedVerdict = structuredClone(b);
      Object.assign(forgedVerdict.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!, {
        duocKetLuanNgay: true,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forgedVerdict, pair, factors, lich)).toThrow();
    }
  });
});
