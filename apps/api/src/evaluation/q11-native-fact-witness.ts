import { QuyTacDungSu, TacDongDungSu } from '../activities/activity-rule';
import { DungSuService } from '../activities/activities.service';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DINH_NGHIA_O_PHE, DINH_NGHIA_O_PHE_DOI } from '../factors/an-tang-factor-definitions';
import { MaYeuTo } from '../factors/domain/factor-code';
import { YeuToNgay } from '../factors/domain/day-factor';
import {
  DANH_MUC_73_DUNG_SU_Q11,
  MucNguonDungSuQ11,
  kiemTraDanhMuc73Q11,
} from '../sources/hiep-ky-q11-73-sections';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

export interface DauVetYeuToNguonQ11 {
  maRule: string;
  maYeuTo: MaYeuTo;
  tacDong: TacDongDungSu;
  nguonQ11: readonly ThamChieuNguon[];
  nguonYeuTo: readonly ThamChieuNguon[];
}

export interface ChungCuTungRuleQ11 {
  maMucNguon: string;
  tenHan: string;
  /** Proof of individual positive Q11 rule matches ONLY. No full-day yes/no. */
  nenCoChungCu: readonly DauVetYeuToNguonQ11[];
  kyCoChungCu: readonly DauVetYeuToNguonQ11[];
  soRuleChuaDuNguon: number;
  soRuleChuaDuPhuongPhap: number;
  /** A missing match is NOT a verified absence of 宜 or 忌. */
  tinhTrang: 'CHUNG_CU_DUONG_TINH_TUNG_RULE_CHUA_KHOA_PHEP_CAN';
  /** Never construct a DuKienPhoChuQ10 row or a chosen-day verdict here. */
  daKhoaToanBoMucQ11: false;
}

/**
 * Read-only source witness between existing native Q11 rules and Q10.
 *
 * Do NOT use DanhGiaNgayService.danhGia result as "coNenGoc": it already
 * contains Q10 conflict/prioritization. Only independently verified
 * original Q11 rule + original factor proofs are admitted here.
 *
 * This stage intentionally admits ONLY the Q5 independently corroborated
 * fixed Can-Chi factors 鳴吠 and 鳴吠對: even a factor service result must
 * match the registered Q5 day table. It cannot prove NEGATIVE absence,
 * other Q11 rules, completeness, or Q10 weighing/precedence.
 */
export function layChungCuTungRuleNguonQ11(
  muc: MucNguonDungSuQ11,
  quyTac: readonly QuyTacDungSu[],
  yeuTo: readonly YeuToNgay[],
  canChiNgay: CanChi,
): ChungCuTungRuleQ11 {
  const nen: DauVetYeuToNguonQ11[] = [];
  const ky: DauVetYeuToNguonQ11[] = [];
  let soRuleChuaDuNguon = 0;
  let soRuleChuaDuPhuongPhap = 0;
  const maRuleDaXet = new Set<string>();
  const theoMaYeuTo = new Map<MaYeuTo, readonly YeuToNgay[]>();

  for (const rule of quyTac) {
    // No source section / existing vertical -> no invented Q11 identity.
    if (!muc.maVerticalHienTai || rule.congViec !== muc.maVerticalHienTai) continue;
    if (maRuleDaXet.has(rule.ma)) throw new Error('Trùng rule Q11: ' + rule.ma);
    maRuleDaXet.add(rule.ma);

    if (!sourceRuleQ11DaKhoa(rule.nguon, muc.tenHan)) {
      soRuleChuaDuNguon += 1;
      continue;
    }
    if (
      rule.dieuKien.loai !== 'YEU_TO' ||
      ![MaYeuTo.O_PHE, MaYeuTo.O_PHE_DOI].includes(rule.dieuKien.ma)
    ) {
      soRuleChuaDuPhuongPhap += 1;
      continue;
    }

    const code = rule.dieuKien.ma;
    const dinhNghia = code === MaYeuTo.O_PHE ? DINH_NGHIA_O_PHE : DINH_NGHIA_O_PHE_DOI;
    const shouldMatch = dinhNghia.canChiNgay.some(
      (cc) => cc.can === canChiNgay.can && cc.chi === canChiNgay.chi,
    );
    if (!theoMaYeuTo.has(code)) {
      theoMaYeuTo.set(
        code,
        yeuTo.filter((item) => item.ma === code),
      );
    }
    const matching = theoMaYeuTo.get(code)!;
    if (matching.length > 1) throw new Error('Trùng factor Q11: ' + code);
    const factor = matching[0];
    if (Boolean(factor) !== shouldMatch) {
      throw new Error('Factor Q5 không khớp bảng Can Chi gốc: ' + code);
    }
    if (!factor) continue; // UNKNOWN, absolutely NOT a source-proven "not 宜".
    if (
      factor.nguon.length < 2 ||
      !factor.nguon.every((ref) => ref.daXacMinh) ||
      JSON.stringify(factor.nguon) !== JSON.stringify(dinhNghia.nguon)
    ) {
      soRuleChuaDuNguon += 1;
      continue;
    }

    const trace: DauVetYeuToNguonQ11 = {
      maRule: rule.ma,
      maYeuTo: code,
      tacDong: rule.tacDong,
      nguonQ11: rule.nguon,
      nguonYeuTo: factor.nguon,
    };
    if (rule.tacDong === TacDongDungSu.NEN) nen.push(trace);
    else if (rule.tacDong === TacDongDungSu.KY) ky.push(trace);
  }

  return {
    maMucNguon: muc.maMucNguon,
    tenHan: muc.tenHan,
    nenCoChungCu: nen,
    kyCoChungCu: ky,
    soRuleChuaDuNguon,
    soRuleChuaDuPhuongPhap,
    tinhTrang: 'CHUNG_CU_DUONG_TINH_TUNG_RULE_CHUA_KHOA_PHEP_CAN',
    daKhoaToanBoMucQ11: false,
  };
}

function sourceRuleQ11DaKhoa(refs: readonly ThamChieuNguon[], tenHan: string): boolean {
  return (
    refs.length >= 2 &&
    refs.every((ref) => ref.quyen === 11 && ref.daXacMinh && ref.tenGoc === tenHan) &&
    refs.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET) &&
    refs.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
  );
}

/**
 * Date -> book-section source-witness index, ordered by the actual Q11 73
 * headings. The reverse activity -> dates flow can filter this SAME index
 * across days; neither direction is a second activity evaluator.
 *
 * All source-positive evidence remains at the individual-rule level.
 * The 35 sections without an existing rule crosswalk are deliberately empty,
 * NOT false, impossible, unauspicious or "not 宜".
 */
export interface ChiMucChungCuNguonQ11 {
  theoMuc: readonly ChungCuTungRuleQ11[];
  maMucCoNenChungCu: readonly string[];
  maMucCoKyChungCu: readonly string[];
  maMucChuaCoNguonRule: readonly string[];
  phamVi: 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION';
}

export function lapChiMucChungCuNguonQ11(
  nguonRule: Pick<DungSuService, 'layQuyTac'>,
  yeuTo: readonly YeuToNgay[],
  canChiNgay: CanChi,
): ChiMucChungCuNguonQ11 {
  const loi = kiemTraDanhMuc73Q11();
  if (loi.length) throw new Error('Bảng gốc Q11 không hợp lệ: ' + loi.join('; '));

  const theoMuc = DANH_MUC_73_DUNG_SU_Q11.map((muc) =>
    layChungCuTungRuleNguonQ11(
      muc,
      muc.maVerticalHienTai ? nguonRule.layQuyTac(muc.maVerticalHienTai) : [],
      yeuTo,
      canChiNgay,
    ),
  );

  return {
    theoMuc,
    maMucCoNenChungCu: theoMuc
      .filter((row) => row.nenCoChungCu.length > 0)
      .map((row) => row.maMucNguon),
    maMucCoKyChungCu: theoMuc
      .filter((row) => row.kyCoChungCu.length > 0)
      .map((row) => row.maMucNguon),
    maMucChuaCoNguonRule: DANH_MUC_73_DUNG_SU_Q11.filter((muc) => !muc.maVerticalHienTai).map(
      (muc) => muc.maMucNguon,
    ),
    phamVi: 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION',
  };
}
