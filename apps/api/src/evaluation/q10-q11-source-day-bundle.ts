import {
  xetKhongChuNenQ10TheoNgay,
  type KetQuaKhongChuNenQ10TheoNgay,
} from './q10-no-yi-day-annotations';
import {
  lapChungCuPhuChuThoVuongQ20Q31,
  type ChungCuPhuChuThoVuongQ20Q31,
} from './q11-after-earth-four-month-month-table';
import {
  phuDinhVoLocNgoaiMuoUngVienQ5Q9,
  type ChungCuUngVienVoLocQ5Q9AmTinh,
} from './q11-q5-q9-vo-loc-candidate-negative';
import {
  lapChungCuThuongSocQ6Q9TheoNgay,
  type ChungCuThuongSocQ6Q9Nguon,
} from './q11-q6-q9-shangshuo-original-source';
import {
  doiChieuHaiCanNamGiaDinhThuongSocQ6Q9,
  type ChungCuHaiCanNamGiaDinhThuongSocQ6Q9,
} from './q11-q6-q9-shangshuo-epoch-counterfactual';
import {
  doiChieuBonYeuToNguonQ5ChoPC31,
  type ChungCuBonYeuToQ5PC31,
} from './q10-pc31-four-factor-source-presence';
import {
  phuDinhKySocHuyenVongNgoaiPhaNguonQ10Q11,
  type ChungCuPhaTrangQ10Q11AmTinh,
} from './q11-q10-lunar-phase-negative';
import {
  phuDinhPhucXaNgoaiKhoangNguonQ12,
  type ChungCuPhuDinhPhucXaQ12,
} from './q11-q12-fu-she-negative';
import {
  lapGioiHanNguonBatTuongQ4TheoNgay,
  GioiHanNguonBatTuongQ4TheoNgay,
} from '../factors/q4-bat-tuong-12-original-han-months';
import {
  ChungCuRanhSauThoVuongQ5,
  xetRanhSauThoVuongNguonQ5,
} from '../factors/q5-mau-thuong-after-earth-source';
import {
  doiChieuThuTuMauThuongQ10TheoNgay,
  type ChungCuUuTienMauThuongQ10,
} from './q10-q5-mau-thuong-relative-source';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { NgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { YeuToNgay } from '../factors/domain/day-factor';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { ChungCuPhoChuQ10TuNgay, lapChungCuPhoChuQ10TuNgay } from './q10-calendar-evidence';
import {
  doiChieuPC09PC11TheoNgayNguonQ10Q11,
  QuanHeNgayKhongChuNenQ10Q11,
} from './q10-q11-pc09-pc11-source-day-clauses';
import {
  ChungCuKhoangTietNguonQ11,
  lapChungCuKhoangTietNguonQ11,
} from './q11-seasonal-source-interval';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import {
  ChungCuPhuDinhNghiMuaVuQ11,
  phuDinhNghiMuaVuQ11TheoNguon,
} from './q11-seasonal-necessary-predicate';
import {
  ChungCuSauKhoanQ10ConLai,
  doiChieuSauKhoanNguonConLaiQ10TheoNgay,
} from './q10-remaining-source-day-bridges';
import {
  ChungCuPC21XayDungTheoNgay,
  doiChieuPC21XayDungNguonTheoNgay,
} from './q10-pc21-construction-source-day';
import {
  ChungCuPC04PC06NgoaiLeNguonTheoNgay,
  doiChieuPC04PC06NgoaiLeNguonTheoNgay,
} from './q10-pc04-pc06-exception-source-day';
import {
  type ChungCuBinhThangHoiQ10,
  doiChieuBinhThangHoiQ10,
} from './q10-ping-hai-month-balanced-source-day';
import {
  lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay,
  type ChungCuChuyenKyKhacQ10TheoNgay,
} from './q10-other-nonwaivable-ji-source-day';
import {
  type ChungCuKyKhongHoaGiaiQ10TheoNgay,
  lapChungCuKyKhongHoaGiaiQ10TheoNgay,
} from './q10-scoped-nonwaivable-ji-source-day';
import {
  ChungCuPC18NgoaiLeCuoiHoiTheoNgay,
  doiChieuPC18NgoaiLeCuoiHoiTheoNgay,
} from './q10-pc18-wedding-exception-source-day';
import {
  ChungCuPC02PC03UuTienNghi,
  doiChieuPC02PC03UuTienNghiTheoNgay,
} from './q10-pc02-pc03-priority-source-day';
import {
  ChungCuPC26TuongVaLo,
  doiChieuPC26BoTuongLapLoTheoNgay,
} from './q10-pc26-wall-activity-scope-day';
import {
  ChungCuPC22ThuongMai,
  doiChieuPC22ThuongMaiTheoNgay,
} from './q10-pc22-commercial-source-day';
import {
  ChungCuPC24PC25TheoNgay,
  doiChieuPC24PC25NguonTheoNgay,
} from './q10-pc24-pc25-livestock-burial-source-day';
import {
  ChungCuPC19DiChuyenAnGiuong,
  doiChieuPC19DiChuyenAnGiuongTheoNgay,
} from './q10-pc19-relocation-bed-source-day';
import {
  ChungCuPC17PC20TheoNgay,
  doiChieuPC17PC20NguonTheoNgay,
} from './q10-pc17-pc20-source-day-bridge';
import {
  ChungCuPC13PC14HanhChinhTheoNgay,
  doiChieuPC13PC14HanhChinhTheoNgay,
} from './q10-pc13-pc14-administrative-source-day';
import {
  ChungCuPC10YenHoiKhanhThuongTheoNgay,
  doiChieuPC10YenHoiKhanhThuongTheoNgay,
} from './q10-pc10-q11-banquet-awards-source-day';
import {
  ChungCuPC07TeTuCauPhucCauTu,
  doiChieuPC07TeTuCauPhucCauTuTheoNgay,
} from './q10-pc07-q11-prayer-source-day';
import {
  ChungCuPC12CauPhucCauTuTrongNgay,
  doiChieuPC12CauPhucCauTuTheoNgayNguon,
} from './q10-pc12-q11-day-source-bridge';
import {
  doiChieuQuanHePhamViQ10Q11,
  QuanHeNguonCoPhamViQ10Q11,
} from './q10-q11-scoped-clause-crosswalk';
import {
  ChiMucChungCuNguonQ11,
  ChungCuNgayAmQ11,
  ChungCuThoVuongQ11,
  lapChiMucChungCuNguonQ11,
} from './q11-native-fact-witness';

export interface BoChungCuQ10Q11TheoNgay {
  /** Direct Q10 PC08/09/10/11/27 no-Yi annotations on actual days, not full Yi/Ji. */
  khongChuNenQ10: Readonly<KetQuaKhongChuNenQ10TheoNgay>;
  /** Q4/Q6 calendar + date-dependent Q10 guards; NOT Q10 annotated Yi/Ji. */
  q10: ChungCuPhoChuQ10TuNgay;
  /** All 73 source sections, with POSITIVE original-rule witnesses only. */
  q11: ChiMucChungCuNguonQ11;
  /** PC01, PC23, PC28–31 finish Q10 TEXT/partial-source inventory; never day verdicts. */
  nguonSauKhoanConLaiQ10: Readonly<ChungCuSauKhoanQ10ConLai>;
  /** Q10 PC31 four independent Q5 factors, from ONE Q10/Q11 snapshot.
   * Missing directional month/day cells must be UNKNOWN, not false.
   */
  bonYeuToNguonQ5ChoPC31: Readonly<ChungCuBonYeuToQ5PC31>;
  /** PC21: two-source grouped Hán clause, 14 lexical destinations but 13 Q11 sections. */
  nhomXayDungPC21: Readonly<ChungCuPC21XayDungTheoNgay>;
  /** PC04/05/06: opposite balance preconditions, 8 Q11 scope names, exceptions unresolved. */
  ngoaiLeGiuKyPC04PC06: Readonly<ChungCuPC04PC06NgoaiLeNguonTheoNgay>;
  /** Verified, narrow Q10 nonwaivable taboos for 7 Q11×factor edges, NOT a day verdict. */
  kyChuyenBietKhongHoaGiaiQ10: Readonly<ChungCuKyKhongHoaGiaiQ10TheoNgay>;
  /** 50 original other Q10 special-Ji witnesses: 2 Quy-Ki + 15x2 earthwork; only §58 wall repair sub-use. */
  kyChuyenBietBoSungQ10: Readonly<ChungCuChuyenKyKhacQ10TheoNgay>;
  /** Actual Hợi-month 平日(死神) scoped Yi/Ji precedence from Q10 (not whole-day balance). */
  binhThangHoiCanKyQ10: Readonly<ChungCuBinhThangHoiQ10>;
  /** PC18: wedding §27 to six target sections, three unresolved source exceptions. */
  ngoaiLeCuoiHoiPC18: Readonly<ChungCuPC18NgoaiLeCuoiHoiTheoNgay>;
  /** PC02/03: named Yi precedence only if both post-Q10 annotations exist, not from raw Yi. */
  uuTienChuNenPC02PC03: Readonly<ChungCuPC02PC03UuTienNghi>;
  /** PC26: subactivity wall/holes Q11 §58 scoped grammar remains UNKNOWN. */
  phamViTuongVaLoPC26: Readonly<ChungCuPC26TuongVaLo>;
  /** PC22: six commercial links and THREE original Yi/Ji lines, never PC23. */
  quanHeThuongMaiPC22: Readonly<ChungCuPC22ThuongMai>;
  /** PC24/25: livestock no-Ji balancing vs burial WITH-Yi balancing, both UNKNOWN. */
  quanHePC24PC25: Readonly<ChungCuPC24PC25TheoNgay>;
  /** PC19: §29↔§31 both source directions, no balancing or Đức-override permission. */
  quanHeDiChuyenAnGiuongPC19: Readonly<ChungCuPC19DiChuyenAnGiuong>;
  /** PC17/20: six one-way source links, no Q10 cát–hung balance or Đức exception oracle. */
  quanHePC17PC20: Readonly<ChungCuPC17PC20TheoNgay>;
  /** PC13/14: §8, §9, §10 source-only; alias not a third source; no full Kị/Yi ranking. */
  quanHePhongChucPC13PC14: Readonly<ChungCuPC13PC14HanhChinhTheoNgay>;
  /** PC10: original fixed Dậu Ji §16 → awards Yi §15, but no Q10 annotation allowed. */
  quanHeYenHoiKhanhThuongPC10: Readonly<ChungCuPC10YenHoiKhanhThuongTheoNgay>;
  /** PC07: two separate original §1 operands, combination unparsed, Yi remains untouched. */
  quanHeTeTuCauPhucCauTuPC07: Readonly<ChungCuPC07TeTuCauPhucCauTu>;
  /** Q10 PC12 + Q11 §2/§3 one-way link; no Q10 day-balancing oracle. */
  quanHeCauPhucCauTuPC12: Readonly<ChungCuPC12CauPhucCauTuTrongNgay>;
  /** Q10 PC08 cross-usage original grammar, NOT a Yi/Ji annotation. */
  lienHePhamViQ10Q11: readonly QuanHeNguonCoPhamViQ10Q11[];
  /** Q10 PC09/PC11 scoped day source evidence, never authorized to suppress Yi. */
  lienHeNgayCanChiQ10Q11: readonly QuanHeNgayKhongChuNenQ10Q11[];
  /** Three exact original Q11 seasonal source operands, NOT admitted original Yi. */
  khoangTietNguonQ11: readonly ChungCuKhoangTietNguonQ11[];
  /** Narrow Q11 seasonal Yi non-match proof, NEVER a positive date verdict. */
  phuDinhNghiMuaVuQ11: readonly ChungCuPhuDinhNghiMuaVuQ11[];
  /** Q12 only proves an off-season NEGATIVE for §33 浴, never Ji-positive. */
  phuDinhPhucXaQ12: Readonly<ChungCuPhuDinhPhucXaQ12>;
  /** All 12 Q20–31 month headers: four have AFTER-earth notes.
   * Notes are NOT Q11 day-specific proof or Q10 balancing.
   */
  phuChuThoVuongNguyetBieu: Readonly<ChungCuPhuChuThoVuongQ20Q31>;
  /** Q5/Q9 ten Vô Lộc candidates: FALSE outside the ten, never positive calendar Ji. */
  voLocUngVienQ5Q9: Readonly<ChungCuUngVienVoLocQ5Q9AmTinh>;
  /** Q6/Q9 上朔 is a source-level 10-year-stem/day table, NEVER Q11 §2 complete. */
  thuongSocQ6Q9: Readonly<ChungCuThuongSocQ6Q9Nguon>;
  /** Two Jan–Feb year-stem counterfactuals, NEVER the original rollover date. */
  giaDinhRanhCanNamThuongSocQ6Q9: Readonly<ChungCuHaiCanNamGiaDinhThuongSocQ6Q9> | null;
  /** Q10/Q11 lunar-phase source-only nonmatch, never an all-day health decision. */
  phuDinhKyPhaQ10: Readonly<ChungCuPhaTrangQ10Q11AmTinh>;
  /** Q11 §27 disputed Q4 source cells, not a source-approved positive Yi. */
  gioiHanBatTuongQ4: GioiHanNguonBatTuongQ4TheoNgay | null;
  /** Q5 母倉: Q1's 18-day window is known, but 土王後 day predicate is UNKNOWN. */
  ranhMauThuongQ5: ChungCuRanhSauThoVuongQ5;
  /** Source Q10 p771/772 ranks Hợi>Tý, Dần>Mão, Thân>Dậu ONLY as relative
   * Mother positions; Q5 AFTER-earth, Q10 autumn discrepancy and final Yi/Ji UNKNOWN.
   */
  thuTuMauThuongQ10: Readonly<ChungCuUuTienMauThuongQ10>;
  /** Source of the Q11 lunar-day rule match: new moon on LOCAL civil date. */
  ngayAm: Readonly<ChungCuNgayAmQ11>;
  /** Q1 four 18-day periods, existing project civil-date convention. */
  thoVuong: Readonly<ChungCuThoVuongQ11>;
  /** One factor service pass used by BOTH Q10 guards and Q11 raw witnesses. */
  soLanTinhYeuToNgay: 1;
  phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT';
}

/**
 * ONE date -> evidence kernel with two book-led projections:
 *  - Q10 contextual annotation witnesses (PC15/16/27), and
 *  - Q11 original individual-rule witnesses ordered by 73 source sections.
 *
 * Neither side is input inferred from the output of the other: they reuse
 * EXACTLY ONE immutable factor-service result, avoiding Q10->Q11 circularity.
 * The missing Q10 balancing, special exceptions, and incomplete Q11 rules
 * prohibit conversion of this bundle into a day-selection verdict.
 */
export function lapBoChungCuNguonQ10Q11TheoNgay(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: Pick<
    TinhLichService,
    | 'tinhCanChiNgay'
    | 'tinhChiThangTaiThoiDiem'
    | 'tinhTruc'
    | 'tinhThoiDiemTietKhi'
    | 'tinhTietKhiTrongNgay'
    | 'tinhThongTinNgayAm'
    | 'tinhCacKhoangThoVuong'
    | 'dangThoVuong'
  >,
  nguonYeuTo: Pick<TinhYeuToNgayService, 'tinh'>,
  nguonQuyTac: Pick<DungSuService, 'layQuyTac'>,
): BoChungCuQ10Q11TheoNgay {
  let sourceFactors: readonly YeuToNgay[] | undefined;
  const serviceOnePass: Pick<TinhYeuToNgayService, 'tinh'> = {
    tinh(boiCanh) {
      if (sourceFactors) throw new Error('Tính thần sát cho Q10/Q11 lặp lại trong cùng ngày');
      const evaluated = nguonYeuTo.tinh(boiCanh);
      sourceFactors = evaluated;
      return evaluated;
    },
  };

  const q10 = lapChungCuPhoChuQ10TuNgay(ngayDanSu, muiGio, lich, serviceOnePass);
  if (!sourceFactors) throw new Error('Thiếu dữ liệu thần sát Q10/Q11 cùng ngày');

  const canChiNgay = lich.tinhCanChiNgay(ngayDanSu);
  if (q10.ngay.chiNgay !== canChiNgay.chi) {
    throw new Error('Can Chi ngày của nguồn Q10/Q11 không nhất quán');
  }

  const ngayAmTheoLich = lich.tinhThongTinNgayAm(ngayDanSu, muiGio);
  const ngayAm: ChungCuNgayAmQ11 = {
    ngayDanSu,
    ngayTrongThang: ngayAmTheoLich.ngayTrongThang,
    ngaySoc: ngayAmTheoLich.ngaySoc,
    ngaySocKeTiep: ngayAmTheoLich.ngaySocKeTiep,
    muiGio,
  };
  const nam = Number(ngayDanSu.slice(0, 4));
  const khoangThoVuong = lich.tinhCacKhoangThoVuong(nam, muiGio);
  const dangThoVuong = lich.dangThoVuong(ngayDanSu, muiGio);
  const tuKhoangLich = khoangThoVuong.some(
    (khoang) =>
      soSanhNgayDanSu(ngayDanSu, khoang.tuNgay) >= 0 &&
      soSanhNgayDanSu(ngayDanSu, khoang.denTruocNgay) < 0,
  );
  if (dangThoVuong !== tuKhoangLich) {
    throw new Error('Thổ Vượng không khớp các khoảng từ lịch chung');
  }
  const thoVuong: ChungCuThoVuongQ11 = {
    ngayDanSu,
    muiGio,
    dangThoVuong,
    khoangThoVuong,
  };
  // Reuse the very same Q1 intervals already computed above; this is
  // a source *explanation*, never a second date evaluator or Yi result.
  const ranhMauThuongQ5 = xetRanhSauThoVuongNguonQ5(ngayDanSu, muiGio, {
    tinhCacKhoangThoVuong: () => khoangThoVuong,
  });
  if (ranhMauThuongQ5.dangThoVuongQ1 !== dangThoVuong) {
    throw new Error('Q1/Q5 không thống nhất mốc Thổ Vượng tại ngày nguồn');
  }
  const bonYeuToNguonQ5ChoPC31 = doiChieuBonYeuToNguonQ5ChoPC31(
    q10.ngay.chiThangTaiGiuaNgay,
    canChiNgay,
    q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
    sourceFactors,
  );
  const thuTuMauThuongQ10 = doiChieuThuTuMauThuongQ10TheoNgay(
    ngayDanSu,
    q10.ngay.chiThangTaiGiuaNgay,
    canChiNgay.chi,
    q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
    ranhMauThuongQ5,
  );
  const khoangTietNguonQ11 = lapChungCuKhoangTietNguonQ11(ngayDanSu, muiGio, lich);
  const gioiHanBatTuongQ4 = lapGioiHanNguonBatTuongQ4TheoNgay(
    q10.ngay.chiThangTaiGiuaNgay,
    canChiNgay.can,
    canChiNgay.chi,
    q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
  );
  const phuDinhNghiMuaVuQ11 = phuDinhNghiMuaVuQ11TheoNguon(
    khoangTietNguonQ11,
    canChiNgay,
    q10.ngay.chiThangTaiGiuaNgay,
    q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
  );
  const phuChuThoVuongNguyetBieu = lapChungCuPhuChuThoVuongQ20Q31(
    q10.ngay.chiThangTaiGiuaNgay,
    q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
  );
  const phuDinhPhucXaQ12 = phuDinhPhucXaNgoaiKhoangNguonQ12(ngayDanSu, muiGio, lich);
  const phuDinhKyPhaQ10 = phuDinhKySocHuyenVongNgoaiPhaNguonQ10Q11(ngayDanSu, muiGio);
  const voLocUngVienQ5Q9 = phuDinhVoLocNgoaiMuoUngVienQ5Q9(ngayDanSu, muiGio, canChiNgay);
  const thuongSocQ6Q9 = lapChungCuThuongSocQ6Q9TheoNgay(ngayDanSu, muiGio, canChiNgay, lich);
  const giaDinhRanhCanNamThuongSocQ6Q9 = doiChieuHaiCanNamGiaDinhThuongSocQ6Q9(
    ngayDanSu,
    muiGio,
    canChiNgay,
  );
  const q11 = lapChiMucChungCuNguonQ11(
    nguonQuyTac,
    sourceFactors,
    canChiNgay,
    {
      chiThangTheoTiet: q10.ngay.chiThangTaiGiuaNgay,
      tietKhiDoiChiThangTrongNgay: q10.ngay.tietKhiDoiChiThangTrongNgay,
    },
    ngayAm,
    thoVuong,
    phuDinhNghiMuaVuQ11,
    phuDinhPhucXaQ12,
    phuDinhKyPhaQ10,
  );

  const q11Scope = q11.theoMuc[55];
  if (q11Scope?.maMucNguon !== 'Q11:SECTION_56') {
    throw new Error('Q10 PC08 không tìm được mục Q11 §56 nguyên thư');
  }
  const lienHePhamViQ10Q11 = doiChieuQuanHePhamViQ10Q11({ canChiNgay }, q11Scope.menhDeCoPhamVi);
  const lienHeNgayCanChiQ10Q11 = doiChieuPC09PC11TheoNgayNguonQ10Q11({ canChiNgay });
  const phamViTuongVaLoPC26 = doiChieuPC26BoTuongLapLoTheoNgay({
    q10,
    q11,
    soLanTinhYeuToNgay: 1,
    phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
  });
  const khongChuNenQ10 = xetKhongChuNenQ10TheoNgay({
    q10,
    lienHePhamViQ10Q11,
    lienHeNgayCanChiQ10Q11,
    bonYeuToNguonQ5ChoPC31,
    phamViTuongVaLoPC26,
    soLanTinhYeuToNgay: 1,
    phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
  });
  const sourceBundle: BoChungCuQ10Q11TheoNgay = {
    khongChuNenQ10,
    q10,
    q11,
    bonYeuToNguonQ5ChoPC31,
    lienHePhamViQ10Q11,
    lienHeNgayCanChiQ10Q11,
    khoangTietNguonQ11,
    phuDinhNghiMuaVuQ11,
    phuDinhPhucXaQ12,
    phuChuThoVuongNguyetBieu,
    phuDinhKyPhaQ10,
    thuongSocQ6Q9,
    giaDinhRanhCanNamThuongSocQ6Q9,
    voLocUngVienQ5Q9,
    gioiHanBatTuongQ4,
    ranhMauThuongQ5,
    thuTuMauThuongQ10,
    ngayAm,
    thoVuong,
    soLanTinhYeuToNgay: 1,
    phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    nguonSauKhoanConLaiQ10: doiChieuSauKhoanNguonConLaiQ10TheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    nhomXayDungPC21: doiChieuPC21XayDungNguonTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    binhThangHoiCanKyQ10: doiChieuBinhThangHoiQ10({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    kyChuyenBietBoSungQ10: lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    kyChuyenBietKhongHoaGiaiQ10: lapChungCuKyKhongHoaGiaiQ10TheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    ngoaiLeGiuKyPC04PC06: doiChieuPC04PC06NgoaiLeNguonTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    ngoaiLeCuoiHoiPC18: doiChieuPC18NgoaiLeCuoiHoiTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    uuTienChuNenPC02PC03: doiChieuPC02PC03UuTienNghiTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    phamViTuongVaLoPC26,
    quanHeThuongMaiPC22: doiChieuPC22ThuongMaiTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    quanHePC24PC25: doiChieuPC24PC25NguonTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    quanHeDiChuyenAnGiuongPC19: doiChieuPC19DiChuyenAnGiuongTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    quanHePC17PC20: doiChieuPC17PC20NguonTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    quanHePhongChucPC13PC14: doiChieuPC13PC14HanhChinhTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    quanHeYenHoiKhanhThuongPC10: doiChieuPC10YenHoiKhanhThuongTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    quanHeTeTuCauPhucCauTuPC07: doiChieuPC07TeTuCauPhucCauTuTheoNgay({
      q10,
      q11,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
    quanHeCauPhucCauTuPC12: doiChieuPC12CauPhucCauTuTheoNgayNguon({
      q10,
      q11,
      thuongSocQ6Q9,
      voLocUngVienQ5Q9,
      soLanTinhYeuToNgay: 1,
      phamVi: 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT',
    }),
  };
  // Fail closed if any Q10 date condition and Q11 original-rule witness
  // disagree. This does NOT promote raw witnesses into annotated Yi/Ji.
  kiemTraTinhNhatQuanNguonQ10Q11(sourceBundle, canChiNgay, sourceFactors, lich);
  return sourceBundle;
}
