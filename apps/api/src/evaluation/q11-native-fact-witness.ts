import type { ChungCuPhuDinhNghiMuaVuQ11 } from './q11-seasonal-necessary-predicate';
import type { ChungCuPhuDinhPhucXaQ12 } from './q11-q12-fu-she-negative';
import type { ChungCuPhaTrangQ10Q11AmTinh } from './q11-q10-lunar-phase-negative';
import { QuyTacDungSu, TacDongDungSu } from '../activities/activity-rule';
import { DungSuService } from '../activities/activities.service';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { NgayDanSu, congNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { KhoangThoVuong } from '../calendar/earth-reign.service';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { DINH_NGHIA_O_PHE, DINH_NGHIA_O_PHE_DOI } from '../factors/an-tang-factor-definitions';
import { kiemTraYeuToTheoChiThangDaKhoa } from '../factors/monthly-source-proof';
import {
  kiemTraTapCanChiTheoChiThangQ11,
  layDacTaTapCanChiTheoChiThangQ11,
} from '../factors/q4-monthly-can-chi-set-source-proof';
import { nguonBatTuongQ4ChuaDuPhepNoiNen } from '../factors/q4-bat-tuong-12-original-han-months';
import { kiemTraYeuToTheoTrucDaKhoa } from '../factors/officer-source-proof';
import {
  kiemTraDiaNangQ6TheoBangDinhChinh,
  layDacTaDiaNangQ6DaKhoa,
} from '../factors/q6-dianang-corrected-source-proof';
import { kiemTraNguonQ5MoRong, layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import {
  kiemTraNguyetPhaTheoNguyetBieuQ20,
  layDacTaNguyetPhaLienQuyenQ11,
} from '../factors/q20-cross-volume-monthly-break-proof';
import {
  kiemTraYeuToTheoCanChiQ5DaKhoa,
  layDacTaCanChiQ5DaKhoaQ11,
} from '../factors/q5-source-can-chi-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import {
  layDacTaYeuToThangDaKhoaQ11,
  layDinhNghiaChiNgayQ5DaKhoaQ11,
} from '../factors/q11-monthly-verified-registry';
import { MaYeuTo } from '../factors/domain/factor-code';
import { YeuToNgay } from '../factors/domain/day-factor';
import {
  DANH_MUC_73_DUNG_SU_Q11,
  MucNguonDungSuQ11,
  kiemTraDanhMuc73Q11,
} from '../sources/hiep-ky-q11-73-sections';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { DoanChungCuVanBanHanQ11, timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import {
  ChungCuMenhDeCoPhamViNguonQ11,
  danhGiaCauNguonCoPhamViQ11,
} from './q11-source-proposition';
import { layCauGhepNguonQ11, CauGhepNguonQ11 } from './q11-compound-source-proposition';
import { timLyDoChuaDuNguPhapChoRuleNguonQ11 } from './q11-source-grammar-boundary';
import {
  chungNhanTronMenhDeNguonQ11,
  gopDiDanhDuongTinhNguonQ11,
  laMaRulePhoChuQ10CauPhucCauTu,
  ChungNhanTronMenhDeNguonQ11,
} from './q11-original-section-closure';

/**
 * Month branch witness MUST be supplied by a source-locked solar-term
 * calendar. No monthly factor may be asserted for an ENTIRE local date
 * that contains a month-changing Jie (節).
 */
export interface ChungCuChiThangQ11 {
  chiThangTheoTiet: DiaChi;
  tietKhiDoiChiThangTrongNgay: readonly TietKhi[];
}

/**
 * Lunar day-of-month from the SHARED civil-date new-moon ephemeris.
 * The local civil day containing sóc is day 1 even when sóc is after noon.
 * No independent lunar calendar or month/year prediction is introduced.
 */
export interface ChungCuNgayAmQ11 {
  ngayDanSu: NgayDanSu;
  ngayTrongThang: number;
  ngaySoc: NgayDanSu;
  ngaySocKeTiep: NgayDanSu;
  muiGio: string;
}

/** 18 civil days before each of the four Lập (Q1 土王), project timezone convention. */
export interface ChungCuThoVuongQ11 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  dangThoVuong: boolean;
  khoangThoVuong: readonly KhoangThoVuong[];
}

/**
 * A single independently matched Q11 condition, not a final 宜/忌 verdict.
 * Q4 建除 twelve-officer witnesses intentionally do not invent factor refs.
 */
export interface DauVetDieuKienNguonQ11 {
  maRule: string;
  loaiDieuKien: 'YEU_TO' | 'TRUC' | 'CHI_NGAY' | 'CAN_NGAY' | 'NGAY_AM' | 'THO_VUONG';
  maYeuTo?: MaYeuTo;
  maTruc?: ThapNhiTruc;
  maChiNgay?: DiaChi;
  maCanNgay?: ThienCan;
  maNgayAm?: number;
  dangThoVuong?: true;
  tacDong: TacDongDungSu;
  nguonQ11: readonly ThamChieuNguon[];
  /** The ACTUAL matched Yi or Ji Hán lexeme, not just a Q11 section label. */
  chuHanCuaDieuKien: DoanChungCuVanBanHanQ11;
  nguonYeuTo: readonly ThamChieuNguon[];
  nguonLich?:
    | readonly ['Q4:建除十二神']
    | readonly ['LICH:CAN_CHI_NGAY_DAN_SU']
    | readonly ['LICH:NGAY_AM_THEO_SOC_MUI_GIO']
    | readonly ['LICH:THO_VUONG_18_NGAY_TRUOC_TU_LAP'];
}

/** Prior API name retained for existing witness consumers. */
export type DauVetYeuToNguonQ11 = DauVetDieuKienNguonQ11;

export interface ChungCuTungRuleQ11 {
  maMucNguon: string;
  tenHan: string;
  /** Source text *with subactivity scopes*; not promoted to raw Yi/Ji. */
  menhDeCoPhamVi: readonly ChungCuMenhDeCoPhamViNguonQ11[];
  /** 原書 又…與…併者: both grouped sources preserved, not an admitted Yi. */
  menhDeToHop: readonly CauGhepNguonQ11[];
  /** Whole ORIGINAL Q11 source section when independently certified; Q10 NOT yet annotated. */
  chungNhanTronMenhDeNguon: ChungNhanTronMenhDeNguonQ11 | null;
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
 * This stage admits independently checked Q5 fixed Can-Chi factors
 * 鳴吠/鳴吠對. With a verified solar-term month witness, it can ALSO
 * admit Q4 月厭, Q6 往亡, 11 Q6 monthly tables and 22 Q4 建除 factors. Even with
 * both classes, it admits Q4 建除 twelve-officer source rules only when
 * the entire day's solar-term month branch is stable. It also admits
 * original Q11 rules for a fixed day stem/branch from the SAME shared
 * civil-date Can-Chi calculation. Lunar-month day-number rules are
 * sourced from the SAME local new-moon ephemeris when a lunar witness
 * is supplied. Q1's 18 days BEFORE each Lập are NOT the original
 * Q11 土王用事後 AFTER marker: this ambiguous source grammar is held
 * UNKNOWN, never admitted as raw Ji. It cannot prove NEGATIVE
 * absence, remaining complex Q11 rules, completeness or Q10 precedence.
 */
export function layChungCuTungRuleNguonQ11(
  muc: MucNguonDungSuQ11,
  quyTac: readonly QuyTacDungSu[],
  yeuTo: readonly YeuToNgay[],
  canChiNgay: CanChi,
  chiThang?: Readonly<ChungCuChiThangQ11>,
  ngayAm?: Readonly<ChungCuNgayAmQ11>,
  thoVuong?: Readonly<ChungCuThoVuongQ11>,
  phuDinhNghiMuaVuQ11?: readonly ChungCuPhuDinhNghiMuaVuQ11[],
  phuDinhPhucXaQ12?: Readonly<ChungCuPhuDinhPhucXaQ12>,
  phuDinhKyPhaQ10?: Readonly<ChungCuPhaTrangQ10Q11AmTinh>,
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
    // A verified section reference alone does NOT prove the rule's factor
    // occurs on the original Yi/Ji side. Lexical matching is independent
    // from the Q4/Q5/Q6 formula oracle, and still NOT compound-rule logic.
    const chuHanCuaDieuKien = timChuHanChoRuleNguonQ11(muc.maMucNguon, rule);
    if (!chuHanCuaDieuKien) {
      soRuleChuaDuNguon += 1;
      continue;
    }
    const chanNguPhap = timLyDoChuaDuNguPhapChoRuleNguonQ11(
      muc.maMucNguon,
      rule,
      chuHanCuaDieuKien,
    );
    if (chanNguPhap && rule.dieuKien.loai !== 'THO_VUONG') {
      // Conjunction/scoped subactivity/seasonal interval/PC10 note is
      // not a standalone positive original-book Yi or Ji proposition.
      soRuleChuaDuPhuongPhap += 1;
      continue;
    }
    // Q4 建除 (Twelve Officers): source-verified Q11 TRUC rules are
    // day-specific only when the month branch does NOT change at Jie.
    if (rule.dieuKien.loai === 'TRUC') {
      if (!chiThang || chiThang.tietKhiDoiChiThangTrongNgay.length > 0) {
        soRuleChuaDuPhuongPhap += 1;
        continue;
      }
      const truc = tinhThapNhiTruc(chiThang.chiThangTheoTiet, canChiNgay.chi);
      if (truc !== rule.dieuKien.truc) continue;
      const trace: DauVetDieuKienNguonQ11 = {
        maRule: rule.ma,
        chuHanCuaDieuKien,
        loaiDieuKien: 'TRUC',
        maTruc: truc,
        tacDong: rule.tacDong,
        nguonQ11: rule.nguon,
        nguonYeuTo: [],
        nguonLich: ['Q4:建除十二神'],
      };
      if (rule.tacDong === TacDongDungSu.NEN) nen.push(trace);
      else if (rule.tacDong === TacDongDungSu.KY) ky.push(trace);
      continue;
    }
    // Fixed Can/Chi day conditions from the ORIGINAL Q11 usage text.
    // This uses the same TinhLichService.tinhCanChiNgay(date) evidence
    // as the Q10/Q11 shared bundle; not the month branch or a star.
    if (rule.dieuKien.loai === 'CHI_NGAY' || rule.dieuKien.loai === 'CAN_NGAY') {
      const match =
        rule.dieuKien.loai === 'CHI_NGAY'
          ? rule.dieuKien.chi === canChiNgay.chi
          : rule.dieuKien.can === canChiNgay.can;
      if (!match) continue;
      const trace: DauVetDieuKienNguonQ11 = {
        maRule: rule.ma,
        chuHanCuaDieuKien,
        loaiDieuKien: rule.dieuKien.loai,
        ...(rule.dieuKien.loai === 'CHI_NGAY'
          ? { maChiNgay: canChiNgay.chi }
          : { maCanNgay: canChiNgay.can }),
        tacDong: rule.tacDong,
        nguonQ11: rule.nguon,
        nguonYeuTo: [],
        nguonLich: ['LICH:CAN_CHI_NGAY_DAN_SU'],
      };
      if (rule.tacDong === TacDongDungSu.NEN) nen.push(trace);
      else if (rule.tacDong === TacDongDungSu.KY) ky.push(trace);
      continue;
    }
    // Source Q11 lunar day-of-month conditions (每月十二日/十五日 etc).
    // The calendar treats the civil day containing astronomical sóc as 1,
    // NOT the last moon instant relative to noon. Here only one ALREADY
    // established lunar witness can be used; no astronomical recalculation.
    if (rule.dieuKien.loai === 'NGAY_AM') {
      if (!ngayAm) {
        soRuleChuaDuPhuongPhap += 1;
        continue;
      }
      if (
        !Number.isInteger(ngayAm.ngayTrongThang) ||
        ngayAm.ngayTrongThang < 1 ||
        ngayAm.ngayTrongThang > 30 ||
        !ngayAm.muiGio ||
        !ngayAm.ngayDanSu ||
        !ngayAm.ngaySoc ||
        !ngayAm.ngaySocKeTiep ||
        soSanhNgayDanSu(ngayAm.ngayDanSu, ngayAm.ngaySoc) + 1 !== ngayAm.ngayTrongThang ||
        soSanhNgayDanSu(ngayAm.ngayDanSu, ngayAm.ngaySocKeTiep) >= 0
      ) {
        throw new Error('Chứng cứ ngày âm Q11 không hợp lệ');
      }
      if (rule.dieuKien.ngay !== ngayAm.ngayTrongThang) continue;
      const trace: DauVetDieuKienNguonQ11 = {
        maRule: rule.ma,
        chuHanCuaDieuKien,
        loaiDieuKien: 'NGAY_AM',
        maNgayAm: ngayAm.ngayTrongThang,
        tacDong: rule.tacDong,
        nguonQ11: rule.nguon,
        nguonYeuTo: [],
        nguonLich: ['LICH:NGAY_AM_THEO_SOC_MUI_GIO'],
      };
      if (rule.tacDong === TacDongDungSu.NEN) nen.push(trace);
      else if (rule.tacDong === TacDongDungSu.KY) ky.push(trace);
      continue;
    }
    // Q1 source-locked civil-day 18-day intervals BEFORE the four Lập.
    // Q11's 土王用事後 is explicitly AFTER; this Q1 witness must NEVER
    // be automatically promoted to Q11 Ji. Keep validating the claimed
    // Q1 intervals, but withhold Q11 source interpretation until the
    // AFTER boundary and all local-day edge cases are independently proved.
    if (rule.dieuKien.loai === 'THO_VUONG') {
      if (!thoVuong) {
        soRuleChuaDuPhuongPhap += 1;
        continue;
      }
      const fourLaps = [
        TietKhi.LAP_XUAN,
        TietKhi.LAP_HA,
        TietKhi.LAP_THU,
        TietKhi.LAP_DONG,
      ] as const;
      if (
        !thoVuong.muiGio ||
        !thoVuong.ngayDanSu ||
        thoVuong.khoangThoVuong.length !== 4 ||
        fourLaps.some(
          (tiet, i) =>
            thoVuong.khoangThoVuong[i]?.tietKetThuc !== tiet ||
            !thoVuong.khoangThoVuong[i]?.tuNgay ||
            !thoVuong.khoangThoVuong[i]?.denTruocNgay ||
            congNgayDanSu(thoVuong.khoangThoVuong[i]!.denTruocNgay, -18) !==
              thoVuong.khoangThoVuong[i]!.tuNgay,
        )
      ) {
        throw new Error('Chứng cứ Thổ Vượng Q11 không hợp lệ');
      }
      const batDau18Ngay = thoVuong.khoangThoVuong.some(
        (khoang) =>
          soSanhNgayDanSu(thoVuong.ngayDanSu, khoang.tuNgay) >= 0 &&
          soSanhNgayDanSu(thoVuong.ngayDanSu, khoang.denTruocNgay) < 0,
      );
      if (batDau18Ngay !== thoVuong.dangThoVuong) {
        throw new Error('Thổ Vượng Q11 không khớp các khoảng bốn Lập');
      }
      if (chanNguPhap === 'AFTER_EARTH_REIGN_NOT_DURING_18_DAYS') {
        // The 18 days BEFORE a Lập are verified Q1 calendar data, but the
        // original Q11 wording is 土王用事後 (AFTER that period).
        // Do not label the wrong days as original-book Ji.
        soRuleChuaDuPhuongPhap += 1;
        continue;
      }
      if (!batDau18Ngay) continue;
      const trace: DauVetDieuKienNguonQ11 = {
        maRule: rule.ma,
        chuHanCuaDieuKien,
        loaiDieuKien: 'THO_VUONG',
        dangThoVuong: true,
        tacDong: rule.tacDong,
        nguonQ11: rule.nguon,
        nguonYeuTo: [],
        nguonLich: ['LICH:THO_VUONG_18_NGAY_TRUOC_TU_LAP'],
      };
      if (rule.tacDong === TacDongDungSu.NEN) nen.push(trace);
      else if (rule.tacDong === TacDongDungSu.KY) ky.push(trace);
      continue;
    }
    if (rule.dieuKien.loai !== 'YEU_TO') {
      soRuleChuaDuPhuongPhap += 1;
      continue;
    }

    const code = rule.dieuKien.ma;
    const q5CanChi = code === MaYeuTo.O_PHE || code === MaYeuTo.O_PHE_DOI;
    const q5ChiNgay = layDinhNghiaChiNgayQ5DaKhoaQ11(code);
    const monthlySpec = layDacTaYeuToThangDaKhoaQ11(code);
    const officerSpec = layDacTaYeuToTrucDaKhoaQ11(code);
    const q5CanChiSpec = layDacTaCanChiQ5DaKhoaQ11(code);
    const nguyetPhaQ20 = layDacTaNguyetPhaLienQuyenQ11(code);
    const q5Extended = layDacTaNguonQ5MoRong(code);
    const diaNangQ6 = layDacTaDiaNangQ6DaKhoa(code);
    const q4CanChiSet = layDacTaTapCanChiTheoChiThangQ11(code);
    if (
      !q5CanChi &&
      !q5ChiNgay &&
      !monthlySpec &&
      !officerSpec &&
      !q5CanChiSpec &&
      !nguyetPhaQ20 &&
      !q5Extended &&
      !diaNangQ6 &&
      !q4CanChiSet
    ) {
      soRuleChuaDuPhuongPhap += 1;
      continue;
    }
    if (
      (monthlySpec ||
        officerSpec ||
        q5CanChiSpec?.canChiThangRequired ||
        nguyetPhaQ20 ||
        q5Extended?.canChiThangRequired ||
        diaNangQ6 ||
        q4CanChiSet) &&
      (!chiThang || chiThang.tietKhiDoiChiThangTrongNgay.length)
    ) {
      // A month-changing Jie invalidates EVERY whole-day monthly witness,
      // not only 月厭 and 往亡. Fixed Q5 Can-Chi witnesses remain independent.
      soRuleChuaDuPhuongPhap += 1;
      continue;
    }

    if (!theoMaYeuTo.has(code)) {
      theoMaYeuTo.set(
        code,
        yeuTo.filter((item) => item.ma === code),
      );
    }
    const matching = theoMaYeuTo.get(code)!;
    if (matching.length > 1) throw new Error('Trùng factor Q11: ' + code);
    const factor = matching[0];

    if (q5CanChi || q5ChiNgay) {
      const dinhNghia =
        q5ChiNgay ?? (code === MaYeuTo.O_PHE ? DINH_NGHIA_O_PHE : DINH_NGHIA_O_PHE_DOI);
      const shouldMatch = q5ChiNgay
        ? q5ChiNgay.chiNgay.includes(canChiNgay.chi)
        : (code === MaYeuTo.O_PHE ? DINH_NGHIA_O_PHE : DINH_NGHIA_O_PHE_DOI).canChiNgay.some(
            (cc) => cc.can === canChiNgay.can && cc.chi === canChiNgay.chi,
          );
      if (Boolean(factor) !== shouldMatch) {
        throw new Error('Factor Q5 không khớp bảng Can Chi gốc: ' + code);
      }
      if (!factor) continue; // NO witness, NOT a claim of "not 宜".
      if (
        factor.nguon.length < 2 ||
        !factor.nguon.every((ref) => ref.daXacMinh) ||
        JSON.stringify(factor.nguon) !== JSON.stringify(dinhNghia.nguon)
      ) {
        soRuleChuaDuNguon += 1;
        continue;
      }
    } else {
      // One verified fact path per source family: Q6 month table, Q4 month
      // relations or Q4 建除 officer position. No Q11-specific star formula.
      const proof = q4CanChiSet
        ? kiemTraTapCanChiTheoChiThangQ11(
            q4CanChiSet,
            yeuTo,
            chiThang!.chiThangTheoTiet,
            canChiNgay,
          )
        : diaNangQ6
          ? kiemTraDiaNangQ6TheoBangDinhChinh(
              diaNangQ6,
              yeuTo,
              chiThang!.chiThangTheoTiet,
              canChiNgay,
            )
          : q5Extended
            ? kiemTraNguonQ5MoRong(q5Extended, yeuTo, canChiNgay, chiThang?.chiThangTheoTiet)
            : nguyetPhaQ20
              ? kiemTraNguyetPhaTheoNguyetBieuQ20(
                  nguyetPhaQ20,
                  yeuTo,
                  chiThang!.chiThangTheoTiet,
                  canChiNgay.chi,
                )
              : q5CanChiSpec
                ? kiemTraYeuToTheoCanChiQ5DaKhoa(
                    q5CanChiSpec,
                    yeuTo,
                    canChiNgay,
                    chiThang?.chiThangTheoTiet,
                  )
                : monthlySpec
                  ? kiemTraYeuToTheoChiThangDaKhoa(
                      monthlySpec,
                      yeuTo,
                      chiThang!.chiThangTheoTiet,
                      canChiNgay.chi,
                    )
                  : kiemTraYeuToTheoTrucDaKhoa(
                      officerSpec!,
                      yeuTo,
                      chiThang!.chiThangTheoTiet,
                      canChiNgay.chi,
                    );
      if (q5Extended && 'coPhepDocNgay' in proof && !proof.coPhepDocNgay) {
        // 四仲 month positions of 天德 are quẻ directions, not date facts.
        soRuleChuaDuPhuongPhap += 1;
        continue;
      }
      if (!proof.coYeuTo) continue;
      if (!proof.daKhoaNguon || !factor) {
        soRuleChuaDuNguon += 1;
        continue;
      }
      if (
        code === MaYeuTo.BAT_TUONG &&
        chiThang &&
        nguonBatTuongQ4ChuaDuPhepNoiNen(chiThang.chiThangTheoTiet, canChiNgay.can, canChiNgay.chi)
      ) {
        // Source Q4 explicitly prohibits 六月戊午 and leaves THREE
        // ambiguous 八月 source cells (one malformed Hán graph and two
        // Vietnamese-only pairs). Preserve table membership, but do
        // not emit a raw Q11 NÊN trace that would disagree with the
        // independent original-book clause certificate (UNKNOWN).
        soRuleChuaDuPhuongPhap += 1;
        continue;
      }
    }

    const trace: DauVetYeuToNguonQ11 = {
      maRule: rule.ma,
      chuHanCuaDieuKien,
      loaiDieuKien: 'YEU_TO',
      maYeuTo: code,
      tacDong: rule.tacDong,
      nguonQ11: rule.nguon,
      nguonYeuTo: factor.nguon,
    };
    if (rule.tacDong === TacDongDungSu.NEN) nen.push(trace);
    else if (rule.tacDong === TacDongDungSu.KY) ky.push(trace);
  }

  const chungNhanTronMenhDeNguon = chungNhanTronMenhDeNguonQ11(muc, quyTac, {
    chiThangTheoTiet: chiThang?.chiThangTheoTiet ?? canChiNgay.chi,
    tietKhiDoiChiThangTrongNgay: chiThang?.tietKhiDoiChiThangTrongNgay ?? ['THIEU_NGUON_CHI_THANG'],
    canChiNgay,
    yeuTo,
    ngayAm, // SAME verified lunar civil-day witness as original raw source rules,
    phuDinhNghiMuaVuQ11,
    phuDinhPhucXaQ12,
    phuDinhKyPhaQ10,
  });
  if (chungNhanTronMenhDeNguon) {
    // Completeness is a FULL original-source claim: compare EACH admitted
    // raw Yi/Ji witness to the independent clause predicate for this day.
    // No factor name match may create an extra (or missing) Yi/Ji clause.
    const expectedFor = (
      clauses: readonly import('./q11-original-section-closure').MenhDeDaDoiChieuGocQ11[],
    ) =>
      gopDiDanhDuongTinhNguonQ11(
        muc.maMucNguon,
        clauses
          .filter((clause) => clause.ketQuaDieuKien === 'KHOP_DIEU_KIEN')
          .map((clause) =>
            clause.loai === 'TRUC'
              ? 'TRUC:' + clause.truc
              : clause.loai === 'YEU_TO'
                ? 'YEU_TO:' + clause.maYeuTo
                : clause.loai === 'CHI_NGAY'
                  ? 'CHI_NGAY:' + clause.chi
                  : clause.loai === 'CAN_NGAY'
                    ? 'CAN_NGAY:' + clause.can
                    : clause.loai === 'NGAY_AM'
                      ? 'NGAY_AM:' + clause.ngay
                      : 'CHUA_KHOA:' + clause.maDieuKienNguon,
          ),
      );
    const actualFor = (traces: readonly DauVetYeuToNguonQ11[]) =>
      traces
        // A Q10 carryover or preceding-note token is not a standalone
        // original Q11 clause. Its exact identity/provenance is already
        // checked by the whole-text compiler before this comparison.
        .filter((trace) => !laMaRulePhoChuQ10CauPhucCauTu(muc.maMucNguon, trace.maRule))
        .map((trace) =>
          trace.loaiDieuKien === 'TRUC'
            ? 'TRUC:' + trace.maTruc
            : trace.loaiDieuKien === 'YEU_TO'
              ? 'YEU_TO:' + trace.maYeuTo
              : trace.loaiDieuKien === 'CHI_NGAY'
                ? 'CHI_NGAY:' + trace.maChiNgay
                : trace.loaiDieuKien === 'CAN_NGAY'
                  ? 'CAN_NGAY:' + trace.maCanNgay
                  : trace.loaiDieuKien === 'NGAY_AM'
                    ? 'NGAY_AM:' + trace.maNgayAm
                    : 'OTHER:' + trace.maRule,
        )
        .sort();
    if (!muc.maVerticalHienTai) {
      // Source-only original §4/§5/§7/§10/§11/§13/§14/§23/§24/§25/§26/§28/§30/§38/§45/§47/§48/§49/§50 have NO legacy 38-vertical adapter.
      // §30 can fully check two monthly Ji source predicates, but neither
      // may appear as invented raw rule witnesses or Q10/day verdicts.
      if (
        quyTac.length ||
        nen.length ||
        ky.length ||
        (muc.maMucNguon === 'Q11:SECTION_38' &&
          chungNhanTronMenhDeNguon.daKhoaToanBoMucQ11TrongNgay)
      ) {
        throw new Error(
          'Q11 mục gốc chưa có vertical không được tự tạo rule hoặc xác nhận đủ ngày',
        );
      }
    } else if (
      JSON.stringify(actualFor(nen)) !==
        JSON.stringify(expectedFor(chungNhanTronMenhDeNguon.cacMenhDeNen)) ||
      JSON.stringify(actualFor(ky)) !==
        JSON.stringify(expectedFor(chungNhanTronMenhDeNguon.cacMenhDeKy)) ||
      soRuleChuaDuNguon !==
        (muc.maMucNguon === 'Q11:SECTION_02'
          ? 3 // Tứ Ly/Tứ Tuyệt/Hối: only Q10 supplements, never original Q11 words
          : muc.maMucNguon === 'Q11:SECTION_03'
            ? 5 // all five inherited from the preceding §2 note, absent from §3 own text
            : 0) ||
      (chungNhanTronMenhDeNguon.daKhoaToanBoMucQ11TrongNgay &&
        soRuleChuaDuPhuongPhap !==
          (muc.maMucNguon === 'Q11:SECTION_33' &&
          phuDinhPhucXaQ12?.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN' &&
          chungNhanTronMenhDeNguon.cacMenhDeKy[0]?.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
            ? 1 // The legacy 伏社 Ji still has NO positive source oracle.
            : muc.maMucNguon === 'Q11:SECTION_36' &&
                phuDinhKyPhaQ10?.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN' &&
                chungNhanTronMenhDeNguon.cacMenhDeKy.find((c) => c.chuHan === '朔弦望')
                  ?.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
              ? 1 // Q10 phase evidence is NEGATIVE only; legacy phase Ji is still method-incomplete.
              : ['Q11:SECTION_53', 'Q11:SECTION_68', 'Q11:SECTION_69', 'Q11:SECTION_70'].includes(
                    muc.maMucNguon,
                  ) &&
                  chungNhanTronMenhDeNguon.cacMenhDeNen.some(
                    (c) => c.chuHan === '母倉' && c.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN',
                  )
                ? 1 // Only a necessary Q5 branch union FALSE; legacy 母倉 is NEVER an admitted positive Yi.
                : 0))
    ) {
      throw new Error(
        'Nguồn Q11 đã khóa toàn mục khác dấu vết Nên/Kị và oracle điều kiện cùng ngày',
      );
    }
  }

  return {
    maMucNguon: muc.maMucNguon,
    tenHan: muc.tenHan,
    chungNhanTronMenhDeNguon,
    menhDeCoPhamVi: danhGiaCauNguonCoPhamViQ11(muc.maMucNguon, { canChiNgay }),
    menhDeToHop: layCauGhepNguonQ11(muc.maMucNguon),
    nenCoChungCu: nen,
    kyCoChungCu: ky,
    soRuleChuaDuNguon,
    soRuleChuaDuPhuongPhap,
    tinhTrang: 'CHUNG_CU_DUONG_TINH_TUNG_RULE_CHUA_KHOA_PHEP_CAN',
    daKhoaToanBoMucQ11: false,
  };
}

export function sourceRuleQ11DaKhoa(refs: readonly ThamChieuNguon[], tenHan: string): boolean {
  const originalRefs = refs.filter((ref) => ref.quyen === 11);
  const extraRefs = refs.filter((ref) => ref.quyen !== 11);
  // §18 冠帶 additionally cites Q10 百忌日 for the literal 丑日 Ji.
  // Keep that independent cross-volume witness, but never let an arbitrary
  // third reference bypass the exact original bilingual Q11 requirement.
  const extraQ10Suu =
    tenHan === '冠帶' &&
    extraRefs.length === 1 &&
    extraRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
    extraRefs[0]?.quyen === 10 &&
    extraRefs[0]?.muc === '百忌日' &&
    extraRefs[0]?.tenGoc === '丑日忌冠帶' &&
    extraRefs[0]?.daXacMinh === true;
  // §1 祭祀 福生 appears in original Hán Q11 p6a and has an
  // independent original Q6 method, but Việt T1 p844 omits it.
  // Exactly these two Hán refs are legitimate, never a fake Việt Yi.
  const phucSinh01HaiHan =
    tenHan === '祭祀' &&
    refs.length === 2 &&
    originalRefs.length === 1 &&
    extraRefs.length === 1 &&
    originalRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
    originalRefs[0]?.tenGoc === '祭祀' &&
    originalRefs[0]?.daXacMinh === true &&
    originalRefs[0]?.ghiChu?.includes('WYG_011-6a') === true &&
    extraRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
    extraRefs[0]?.quyen === 6 &&
    extraRefs[0]?.muc === '福生' &&
    extraRefs[0]?.tenGoc === '福生' &&
    extraRefs[0]?.daXacMinh === true &&
    extraRefs[0]?.ghiChu?.includes('WYG_006-40b..41a') === true;
  // §60 平日 Yi is uniquely omitted by the Vietnamese Q11 p859.
  // Original Hán Q11 and an INDEPENDENT Q10 平日 instruction both
  // expressly permit 修飾垣墻; keep the omission, DO NOT fake Việt Yi.
  // Exactly §19 行幸遣使: Hán Q11 WYG_011-11a prints 月厭 Ji,
  // Việt Q11 p849 omits it. Genuine Q10 Việt p806 and Hán Q10
  // independently attest the SAME prohibition; require all 3 real
  // sources. Never fake a Vietnamese Q11 ref just to pass 2-ref gate.
  const nguyetYem19HanQ11Q10 =
    tenHan === '行幸遣使' &&
    refs.length === 3 &&
    originalRefs.length === 1 &&
    extraRefs.length === 2 &&
    originalRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
    originalRefs[0]?.quyen === 11 &&
    originalRefs[0]?.muc === '行幸遣使〈出行同〉' &&
    originalRefs[0]?.tenGoc === tenHan &&
    originalRefs[0]?.daXacMinh === true &&
    originalRefs[0]?.ghiChu?.includes('WYG_011-11a: 忌月厭') === true &&
    extraRefs.every((ref) => ref.daXacMinh && ref.quyen === 10 && ref.tenGoc === '月厭') &&
    extraRefs.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.BAN_VIET &&
        ref.tap === 1 &&
        ref.trang === 806 &&
        ref.muc === 'Nguyệt Yếm - Địa Hỏa',
    ) &&
    extraRefs.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.muc === '月厭');
  const yi60ChiCoHaiHan =
    tenHan === '修飾垣墻' &&
    refs.length === 2 &&
    originalRefs.length === 1 &&
    extraRefs.length === 1 &&
    originalRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
    originalRefs[0]?.tenGoc === '修飾垣墻' &&
    originalRefs[0]?.daXacMinh === true &&
    originalRefs[0]?.ghiChu?.includes('WYG_011-22b') === true &&
    extraRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
    extraRefs[0]?.quyen === 10 &&
    extraRefs[0]?.muc === '平日' &&
    extraRefs[0]?.tenGoc === '平日' &&
    extraRefs[0]?.daXacMinh === true &&
    extraRefs[0]?.ghiChu?.includes('WYG_010-19a') === true;
  return (
    nguyetYem19HanQ11Q10 ||
    yi60ChiCoHaiHan ||
    phucSinh01HaiHan ||
    (originalRefs.length >= 2 &&
      (extraRefs.length === 0 || extraQ10Suu) &&
      originalRefs.every((ref) => ref.daXacMinh && ref.tenGoc === tenHan) &&
      originalRefs.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET) &&
      originalRefs.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN))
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
  chiThang?: Readonly<ChungCuChiThangQ11>,
  ngayAm?: Readonly<ChungCuNgayAmQ11>,
  thoVuong?: Readonly<ChungCuThoVuongQ11>,
  phuDinhNghiMuaVuQ11?: readonly ChungCuPhuDinhNghiMuaVuQ11[],
  phuDinhPhucXaQ12?: Readonly<ChungCuPhuDinhPhucXaQ12>,
  phuDinhKyPhaQ10?: Readonly<ChungCuPhaTrangQ10Q11AmTinh>,
): ChiMucChungCuNguonQ11 {
  const loi = kiemTraDanhMuc73Q11();
  if (loi.length) throw new Error('Bảng gốc Q11 không hợp lệ: ' + loi.join('; '));

  const theoMuc = DANH_MUC_73_DUNG_SU_Q11.map((muc) =>
    layChungCuTungRuleNguonQ11(
      muc,
      muc.maVerticalHienTai ? nguonRule.layQuyTac(muc.maVerticalHienTai) : [],
      yeuTo,
      canChiNgay,
      chiThang,
      ngayAm,
      thoVuong,
      phuDinhNghiMuaVuQ11,
      phuDinhPhucXaQ12,
      phuDinhKyPhaQ10,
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
