import type { VetChuyenKyKhacKhongHoaGiaiQ10 } from './q10-other-nonwaivable-ji-source-day';
import {
  tinhNhanhSauDangGiaDinhQ10TheoNgay,
  type PhepCanSauDangGiaDinhQ10TheoNgay,
} from './q10-six-grade-conditional-day';
import type { LoaiTruSauDangNguonQ10TheoViec } from './q10-six-grade-source-admission-day';
import type {
  KetQuaKhongChuNenQ10TheoNgay,
  VetKhongChuNenQ10TheoNgay,
} from './q10-no-yi-day-annotations';
import type { ChungCuUuTienMauThuongQ10 } from './q10-q5-mau-thuong-relative-source';
import type { ChungCuBonYeuToQ5PC31 } from './q10-pc31-four-factor-source-presence';
import type { ChungCuBinhThangHoiQ10 } from './q10-ping-hai-month-balanced-source-day';
import type {
  ChungCuKyKhongHoaGiaiQ10TheoNgay,
  VetKyGiuNguyenTheoViecQ10,
} from './q10-scoped-nonwaivable-ji-source-day';
import type { ChungCuPhuChuThoVuongQ20Q31 } from './q11-after-earth-four-month-month-table';
import { GioiHanNguonBatTuongQ4TheoNgay } from '../factors/q4-bat-tuong-12-original-han-months';
import {
  ChungCuRanhSauThoVuongQ5,
  NGUON_MAU_THUONG_Q5,
} from '../factors/q5-mau-thuong-after-earth-source';
import { NgayDanSu, phanTichNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { tomTatNguonNgayPC01, type TomTatNguonNgayPC01 } from './q10-pc01-day-source-readiness';
import { QuanHeNguonCoPhamViQ10Q11 } from './q10-q11-scoped-clause-crosswalk';
import { QuanHeNgayKhongChuNenQ10Q11 } from './q10-q11-pc09-pc11-source-day-clauses';
import { ChungCuKhoangTietNguonQ11 } from './q11-seasonal-source-interval';
import { ChungCuPhuDinhNghiMuaVuQ11 } from './q11-seasonal-necessary-predicate';
import { ChungCuTungRuleQ11 } from './q11-native-fact-witness';
import { ChungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { lapCongNguonKetLuanQ10Q11, TinhTrangDuNguonTheoMucQ10Q11 } from './q10-q11-readiness-gate';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

/**
 * Date→book activities and book activity→candidate dates are TWO VIEWS
 * of one Q10/Q11 source bundle, not 73 activity-specific evaluators.
 *
 * The source-positive fields are NOT book-annotated 宜/忌 and no date can
 * be marked auspicious, ineligible, safe or source-complete by this query.
 */
export interface ChungCuNguonTheoNgayQ11 {
  ngayDanSu: NgayDanSu;
  /** Actual Q10 no-Yi annotation restrictions, never a good/bad day. */
  khongChuNenQ10: Readonly<KetQuaKhongChuNenQ10TheoNgay>;
  /** At least one independently source-verified Q11 original Yi rule matched. */
  maMucCoChungCuNenNguon: readonly string[];
  /** At least one independently source-verified Q11 original Ji rule matched. */
  maMucCoChungCuKyNguon: readonly string[];
  /** Sparse book-ordered source traces. These are RAW matched Yi/Ji rules, not annotations. */
  chiTietMucCoChungCuNguon: readonly ChungCuTungRuleQ11[];
  /** Source/readiness blockers for the same sparse source-positive Q11 sections. */
  congNguonMucCoChungCu: readonly TinhTrangDuNguonTheoMucQ10Q11[];
  /** Distinct from raw Yi/Ji: original scoped source clauses needing semantics. */
  chiTietMucCoMenhDePhamVi: readonly ChungCuTungRuleQ11[];
  /** Four source-only grouped Yi clauses; no inferred positive Yi. */
  chiTietMucCoCauGhep: readonly ChungCuTungRuleQ11[];
  /** Q11 §63/65/66 source-only temporal operands, not Yi/Ji matches. */
  chiTietKhoangTietNguon: readonly ChungCuKhoangTietNguonQ11[];
  /** Three source-only NEGATIVE necessary-condition proofs, NEVER a positive Yi. */
  chiTietPhuDinhNghiMuaVu: readonly ChungCuPhuDinhNghiMuaVuQ11[];
  /** Source-only Q4 Bất Tương dispute/exception (Q11 §27), not a bad-day verdict. */
  gioiHanBatTuongQ4: GioiHanNguonBatTuongQ4TheoNgay | null;
  /** Q5 Mother Storehouse: Q1 fact is known, but AFTER-earth Yi stays UNKNOWN. */
  ranhMauThuongQ5: ChungCuRanhSauThoVuongQ5;
  /** The same Q10 mother rank source, never a Q11 Yi or selected day. */
  thuTuMauThuongQ10: Readonly<ChungCuUuTienMauThuongQ10>;
  /** Q20–31 monthly HEADER source only; never Q11 AFTER Ji or Q10 day verdict. */
  phuChuThoVuongNguyetBieu: Readonly<ChungCuPhuChuThoVuongQ20Q31>;
  /** Source-only Q10 PC31 × Q5 four separately attested factors; no waiver. */
  bonYeuToNguonQ5ChoPC31: Readonly<ChungCuBonYeuToQ5PC31>;
  /** Original Q10 scoped taboos: cannot cancel the matching source Ji merely by virtue. */
  kyChuyenBietKhongHoaGiaiQ10: Readonly<ChungCuKyKhongHoaGiaiQ10TheoNgay>;
  /** Actual Q10 平日 Hợi-month rule for scoped source Ji, not whole-day grade. */
  binhThangHoiCanKyQ10: Readonly<ChungCuBinhThangHoiQ10>;
  /** Q10 PC01: all 73 source TEXTS exist, fewer source PREDICATES resolve on the day. */
  trangThaiNguonNgayPC01: Readonly<TomTatNguonNgayPC01>;
  /** Whole original Q11 section source certificates; Q10 remains UNVERIFIED. */
  mucDaKhoaTronNguonQ11: readonly ChungCuTungRuleQ11[];
  /** PC08 original Hán Q10→Q11 §56 link, never applied as an annotation. */
  lienHeNguonCoPhamViQ10Q11: readonly QuanHeNguonCoPhamViQ10Q11[];
  /** Q10 PC09/11 calendar-day predicates and original Q11 scope, not final annotation. */
  lienHeNgayCanChiQ10Q11: readonly QuanHeNgayKhongChuNenQ10Q11[];
  /** Crosswalk absence is UNKNOWN, never a verified absence of auspiciousness. */
  soMucChuaCoQuyTacNguon: number;
  /** The status is never a calendar/day-selection verdict. */
  trangThai: 'CHUNG_CU_TUNG_RULE_Q11_CHUA_CAN_Q10';
}

export interface ChungCuNguonTheoViecQ11 {
  maMucNguon: string;
  tenHan: string;
  /** Actual Q10 restrictions for this use, preserving subactivity scope. */
  /** Executed Q10 six-grade EXCLUSION on one original work, never eligibility. */
  /** Executed Q10 six-grade conditional 6×2 table per ORIGINAL use/day. */
  phepCanSauDangGiaDinhQ10TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: Readonly<PhepCanSauDangGiaDinhQ10TheoNgay>;
  }[];
  loaiTruSauDangQ10TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: Readonly<LoaiTruSauDangNguonQ10TheoViec>;
  }[];
  khongChuNenQ10TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    quyTac: readonly VetKhongChuNenQ10TheoNgay[];
  }[];
  /** Dates with at least one matching raw source-positive Yi witness. */
  ngayCoChungCuNenNguon: readonly NgayDanSu[];
  /** Dates with at least one matching raw source-positive Ji witness. */
  ngayCoChungCuKyNguon: readonly NgayDanSu[];
  /**
   * Every input day, including days WITHOUT matched witnesses, keeps its
   * original Q11 row with rule/source/condition trace and explicit unknowns.
   * This is a projection of the SAME daily index; no second evaluator.
   */
  chiTietChungCuTheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    mucNguon: ChungCuTungRuleQ11;
  }[];
  /** All dates retain the source-admission blockers for this ONE Q11 section. */
  congNguonTheoNgay: readonly { ngayDanSu: NgayDanSu; congNguon: TinhTrangDuNguonTheoMucQ10Q11 }[];
  /** Same source link rows as date→use, no recomputed conditions/factors. */
  /** Same PC09/PC11 evidence objects as day→use for THIS ORIGINAL heading. */
  lienHePC09PC11TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    lienHe: readonly QuanHeNgayKhongChuNenQ10Q11[];
  }[];
  lienHeNguonQ10TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    lienHeNguonQ10: readonly QuanHeNguonCoPhamViQ10Q11[];
  }[];
  /** Exact same Q11 full-source certificates as date→activity view. */
  /** Q10 source-specific Kị non-waiver per matching original Q11 activity. */
  /** 32 source-backed other non-waivable Q10 Ji; §58 limited to 補垣. */
  kyChuyenBietBoSungTheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: readonly VetChuyenKyKhacKhongHoaGiaiQ10[];
  }[];
  kyChuyenBietKhongHoaGiaiTheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: readonly VetKyGiuNguyenTheoViecQ10[];
  }[];
  /** Same temporal operands as date→source, no second calendar or factor computation. */
  khoangTietNguonTheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: ChungCuKhoangTietNguonQ11 | null;
  }[];
  phuDinhNghiMuaVuTheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: ChungCuPhuDinhNghiMuaVuQ11 | null;
  }[];
  gioiHanBatTuongQ4TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: GioiHanNguonBatTuongQ4TheoNgay | null;
  }[];
  ranhMauThuongQ5TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: ChungCuRanhSauThoVuongQ5 | null;
  }[];
  /** Exactly four native Mother Q11 sections; all others have NULL evidence. */
  thuTuMauThuongQ10TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungCu: Readonly<ChungCuUuTienMauThuongQ10> | null;
  }[];
  chungNhanNguonQ11TheoNgay: readonly {
    ngayDanSu: NgayDanSu;
    chungNhan: ChungNhanTronMenhDeNguonQ11 | null;
  }[];
  /**
   * ALL dates stay undecided: a matching raw Yi rule is NOT a verified
   * auspicious date, and a missing Yi witness is NOT a verified negative.
   */
  ngayChuaDuChungCuKetLuan: readonly NgayDanSu[];
}

export interface KetQuaHaiChieuChungCuQ11 {
  theoNgay: readonly ChungCuNguonTheoNgayQ11[];
  theoViec: ChungCuNguonTheoViecQ11 | null;
  phamVi: 'SHADOW_HAI_CHIEU_Q11_CHUNG_CU_NGUON_KHONG_CHON_NGAY';
}

/**
 * Pure source-only lookup for one UI calendar page (up to 31 dates).
 * Uses the SAME lapBoChungCuNguonQ10Q11TheoNgay for both projections,
 * including its Q10/Q11 consistency checks. No controller/route added.
 *
 * An optional maMucNguon must be one of the original 73 book headings,
 * including the 35 without current code crosswalk; those remain UNKNOWN.
 */
export function traChungCuHaiChieuQ11(
  ngayDanSu: readonly NgayDanSu[],
  muiGio: string,
  dichVu: {
    lich: Parameters<typeof lapBoChungCuNguonQ10Q11TheoNgay>[2];
    yeuTo: Parameters<typeof lapBoChungCuNguonQ10Q11TheoNgay>[3];
    quyTac: Parameters<typeof lapBoChungCuNguonQ10Q11TheoNgay>[4];
  },
  maMucNguon?: string,
): KetQuaHaiChieuChungCuQ11 {
  if (!ngayDanSu.length || ngayDanSu.length > 31) {
    throw new RangeError('Chỉ nhận 1–31 ngày dân sự cho một trang tra nguồn Q11');
  }
  if (!muiGio.trim()) throw new RangeError('Thiếu múi giờ IANA cho tra nguồn Q11');
  const muc =
    maMucNguon === undefined
      ? null
      : DANH_MUC_73_DUNG_SU_Q11.find((row) => row.maMucNguon === maMucNguon);
  if (maMucNguon !== undefined && !muc) {
    throw new RangeError('Mục nguồn Q11 không thuộc 73 đề mục nguyên bản: ' + maMucNguon);
  }

  let ngayTruoc: NgayDanSu | undefined;
  for (const ngay of ngayDanSu) {
    phanTichNgayDanSu(ngay);
    if (ngayTruoc !== undefined && soSanhNgayDanSu(ngayTruoc, ngay) >= 0) {
      throw new RangeError('Ngày phải tăng dần, không trùng, không đảo chiều');
    }
    ngayTruoc = ngay;
  }

  const bundles = ngayDanSu.map((ngay) =>
    lapBoChungCuNguonQ10Q11TheoNgay(ngay, muiGio, dichVu.lich, dichVu.yeuTo, dichVu.quyTac),
  );

  // One rule inventory for the entire range, NOT 73 independent evaluators
  // and NOT a second factor/calendar pass per activity.
  const audit = kiemKeRuleNguonQ11(dichVu.quyTac);
  const gates = bundles.map((bundle) => lapCongNguonKetLuanQ10Q11(bundle, audit));

  const theoNgay: ChungCuNguonTheoNgayQ11[] = bundles.map((bundle, i) => ({
    ngayDanSu: ngayDanSu[i]!,
    khongChuNenQ10: bundle.khongChuNenQ10,
    maMucCoChungCuNenNguon: bundle.q11.maMucCoNenChungCu,
    maMucCoChungCuKyNguon: bundle.q11.maMucCoKyChungCu,
    chiTietMucCoChungCuNguon: bundle.q11.theoMuc.filter(
      (row) => row.nenCoChungCu.length > 0 || row.kyCoChungCu.length > 0,
    ),
    chiTietMucCoMenhDePhamVi: bundle.q11.theoMuc.filter((row) => row.menhDeCoPhamVi.length > 0),
    chiTietMucCoCauGhep: bundle.q11.theoMuc.filter((row) => row.menhDeToHop.length > 0),
    chiTietKhoangTietNguon: bundle.khoangTietNguonQ11,
    chiTietPhuDinhNghiMuaVu: bundle.phuDinhNghiMuaVuQ11,
    gioiHanBatTuongQ4: bundle.gioiHanBatTuongQ4,
    ranhMauThuongQ5: bundle.ranhMauThuongQ5,
    thuTuMauThuongQ10: bundle.thuTuMauThuongQ10,
    phuChuThoVuongNguyetBieu: bundle.phuChuThoVuongNguyetBieu,
    bonYeuToNguonQ5ChoPC31: bundle.bonYeuToNguonQ5ChoPC31,
    kyChuyenBietKhongHoaGiaiQ10: bundle.kyChuyenBietKhongHoaGiaiQ10,
    binhThangHoiCanKyQ10: bundle.binhThangHoiCanKyQ10,
    trangThaiNguonNgayPC01: tomTatNguonNgayPC01(
      bundle.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay,
    ),
    mucDaKhoaTronNguonQ11: bundle.q11.theoMuc.filter(
      (row) => row.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay === true,
    ),
    lienHeNguonCoPhamViQ10Q11: bundle.lienHePhamViQ10Q11,
    lienHeNgayCanChiQ10Q11: bundle.lienHeNgayCanChiQ10Q11,
    congNguonMucCoChungCu: gates[i]!.theoMuc.filter(
      (row) => row.soRuleCoNenNguonTungDieuKien > 0 || row.soRuleCoKyNguonTungDieuKien > 0,
    ),
    soMucChuaCoQuyTacNguon: bundle.q11.maMucChuaCoNguonRule.length,
    trangThai: 'CHUNG_CU_TUNG_RULE_Q11_CHUA_CAN_Q10',
  }));

  const giaiThichSauDang = muc
    ? bundles.map((bundle) => tinhNhanhSauDangGiaDinhQ10TheoNgay(bundle, muc.maMucNguon))
    : [];
  const theoViec: ChungCuNguonTheoViecQ11 | null = muc
    ? {
        maMucNguon: muc.maMucNguon,
        tenHan: muc.tenHan,
        phepCanSauDangGiaDinhQ10TheoNgay: giaiThichSauDang.map((row, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu: row,
        })),
        loaiTruSauDangQ10TheoNgay: giaiThichSauDang.map((row, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu: row.loaiTru,
        })),
        khongChuNenQ10TheoNgay: theoNgay.map((row) => ({
          ngayDanSu: row.ngayDanSu,
          quyTac: row.khongChuNenQ10.cacQuyTac.filter((q) => q.maMucNguonQ11 === muc.maMucNguon),
        })),
        ngayCoChungCuNenNguon: theoNgay
          .filter((row) => row.maMucCoChungCuNenNguon.includes(muc.maMucNguon))
          .map((row) => row.ngayDanSu),
        ngayCoChungCuKyNguon: theoNgay
          .filter((row) => row.maMucCoChungCuKyNguon.includes(muc.maMucNguon))
          .map((row) => row.ngayDanSu),
        chiTietChungCuTheoNgay: bundles.map((bundle, i) => {
          const mucNguon = bundle.q11.theoMuc.find((row) => row.maMucNguon === muc.maMucNguon);
          if (!mucNguon) throw new Error('Mục Q11 biến mất khỏi chỉ mục nguồn');
          return { ngayDanSu: ngayDanSu[i]!, mucNguon };
        }),
        congNguonTheoNgay: gates.map((gate, i) => {
          const congNguon = gate.theoMuc.find((row) => row.maMucNguon === muc.maMucNguon);
          if (!congNguon) throw new Error('Mục Q11 mất cổng kiểm chứng nguồn');
          return { ngayDanSu: ngayDanSu[i]!, congNguon };
        }),
        kyChuyenBietBoSungTheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu: bundle.kyChuyenBietBoSungQ10.cacChuyenKyTheoViec.filter(
            (row) => row.maMucNguonQ11 === muc.maMucNguon,
          ),
        })),
        kyChuyenBietKhongHoaGiaiTheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu: bundle.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien.filter(
            (row) => row.maMucNguon === muc.maMucNguon,
          ),
        })),
        khoangTietNguonTheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu:
            bundle.khoangTietNguonQ11.find((row) => row.maMucNguon === muc.maMucNguon) ?? null,
        })),
        phuDinhNghiMuaVuTheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu:
            bundle.phuDinhNghiMuaVuQ11.find((row) => row.maMucNguon === muc.maMucNguon) ?? null,
        })),
        gioiHanBatTuongQ4TheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu: muc.maMucNguon === 'Q11:SECTION_27' ? bundle.gioiHanBatTuongQ4 : null,
        })),
        ranhMauThuongQ5TheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu: NGUON_MAU_THUONG_Q5.mucQ11DangChan.some((id) => id === muc.maMucNguon)
            ? bundle.ranhMauThuongQ5
            : null,
        })),
        thuTuMauThuongQ10TheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungCu: NGUON_MAU_THUONG_Q5.mucQ11DangChan.some((id) => id === muc.maMucNguon)
            ? bundle.thuTuMauThuongQ10
            : null,
        })),
        chungNhanNguonQ11TheoNgay: bundles.map((bundle, i) => ({
          ngayDanSu: ngayDanSu[i]!,
          chungNhan:
            bundle.q11.theoMuc.find((row) => row.maMucNguon === muc.maMucNguon)
              ?.chungNhanTronMenhDeNguon ?? null,
        })),
        lienHePC09PC11TheoNgay: theoNgay.map((row) => ({
          ngayDanSu: row.ngayDanSu,
          lienHe: row.lienHeNgayCanChiQ10Q11.filter((edge) => edge.maMucDichQ11 === muc.maMucNguon),
        })),
        lienHeNguonQ10TheoNgay: theoNgay.map((row) => ({
          ngayDanSu: row.ngayDanSu,
          lienHeNguonQ10: muc.maMucNguon === 'Q11:SECTION_56' ? row.lienHeNguonCoPhamViQ10Q11 : [],
        })),
        ngayChuaDuChungCuKetLuan: [...ngayDanSu],
      }
    : null;

  return {
    theoNgay,
    theoViec,
    phamVi: 'SHADOW_HAI_CHIEU_Q11_CHUNG_CU_NGUON_KHONG_CHON_NGAY',
  };
}
