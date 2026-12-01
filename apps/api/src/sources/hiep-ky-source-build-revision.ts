import { kiemTraPhu60DongQ32 } from '../date-selection/q32-all-narrow-hour-coverage';
import {
  NAM_DONG_56_60_Q32,
  kiemTraNamDong56_60Q32,
} from '../date-selection/q32-hours-56-60-source';
import {
  NAM_DONG_51_55_Q32,
  kiemTraNamDong51_55Q32,
} from '../date-selection/q32-hours-51-55-source';
import {
  NAM_DONG_46_50_Q32,
  kiemTraNamDong46_50Q32,
} from '../date-selection/q32-hours-46-50-source';
import {
  NAM_DONG_41_45_Q32,
  kiemTraNamDong41_45Q32,
} from '../date-selection/q32-hours-41-45-source';
import {
  NAM_DONG_37_40_Q32,
  kiemTraNamDong37_40Q32,
} from '../date-selection/q32-hours-37-40-source';
import {
  NAM_DONG_31_35_Q32,
  kiemTraNamDong31_35Q32,
} from '../date-selection/q32-hours-31-35-source';
import {
  NAM_DONG_26_30_Q32,
  kiemTraNamDong26_30Q32,
} from '../date-selection/q32-hours-26-30-source';
import {
  NAM_DONG_21_25_Q32,
  kiemTraNamDong21_25Q32,
} from '../date-selection/q32-hours-21-25-source';
import {
  NAM_DONG_16_20_Q32,
  kiemTraNamDong16_20Q32,
} from '../date-selection/q32-hours-16-20-source';
import {
  NAM_DONG_11_15_Q32,
  kiemTraNamDong11_15Q32,
} from '../date-selection/q32-hours-11-15-source';
import {
  NAM_DONG_TIEP_NHAT_BIEU_Q32,
  kiemTraNamDongTiepQ32,
} from '../date-selection/q32-next-five-hour-rows-source';
import { createHash } from 'node:crypto';
import { MaYeuTo } from '../factors/domain/factor-code';
import {
  NAM_DONG_DAU_NHAT_BIEU_Q32,
  kiemTraNamDongDauQ32,
} from '../date-selection/q32-first-five-hour-rows-source';
import {
  NGUON_MAU_THUONG_Q5,
  kiemTraNguonMauThuongQ5,
} from '../factors/q5-mau-thuong-after-earth-source';
import {
  BON_NGUYET_BIEU_HAU_THO_VUONG,
  kiemTraBonNguyetBieuHauThoVuong,
} from './hiep-ky-q20-q31-after-earth-month-headings';
import {
  HAI_DONG_12_GIO_NGUON_Q32,
  kiemTraHaiDongGioNguonQ32,
} from '../date-selection/q32-two-hour-rows-original-proof';
import {
  BANG_12_THANG_BAT_TUONG_HAN_Q4,
  HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET,
  SAI_KHAC_BAT_TUONG_Q4,
  NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4,
  kiemTraBang12ThangBatTuongHanQ4,
} from '../factors/q4-bat-tuong-12-original-han-months';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { kiemTraNguonSinhKhiQ4 } from '../factors/q4-sinh-khi-original-proof';
import {
  BANG_22_CHUNG_BAN_TRUC_Q4,
  kiemTra22DinhNghiaNguonQ4,
} from '../factors/q4-22-original-han-position-ledger';
import {
  NGOAI_LE_THIEN_CAU_GOC_Q4,
  kiemTraNgoaiLeThienCauTheoQ4,
} from '../factors/q4-thien-cau-not-all-man-source-proof';
import {
  CHUNG_BAN_5_THANG_Q4,
  kiemTraNamChungBanThangQ4,
} from '../factors/q4-five-original-month-positions';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { kiemTraQuyTacDiSanTruocKhoiDong } from '../activities/legacy-source-structure-audit';
import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import { TAP_VIET_HIEP_KY } from './hiep-ky-registry';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from './hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from './hiep-ky-q11-73-sections';
import { BANG_60_CAP_TUONG_CHU_Q33, kiemTraBang60CapQ33 } from './hiep-ky-q33-60-tuong-chu-pairs';
import {
  MENH_DE_MO_BANG_TUONG_CHU_Q33,
  kiemTraMenhDeMoBangQ33,
} from './hiep-ky-q33-opening-conditions';
import { MENH_DE_TU_TAO_Q33, kiemTraMenhDeTuTaoQ33 } from './hiep-ky-q33-construction-scope';
import { MENH_DE_TU_PHUONG_Q33, kiemTraMenhDeTuPhuongQ33 } from './hiep-ky-q33-direction-source';
import { DE_MUC_BIEN_NGUY_Q36, MENH_DE_BI_BAC_BO_Q36 } from './hiep-ky-q36-bien-nguy';

/**
 * D1.7: content-derived build revision for THIS SOURCE REGISTRY and current
 * legacy rule arrays. It is not a cryptographic signature and does not cover
 * executable engine functions or grant an independent Q10 full-day oracle.
 *
 * All objects are static, JSON-only data; never serialize birth years,
 * request bodies, calendar dates or user profiles into a build fingerprint.
 */
export interface PhienBanKhoNguonHiepKy {
  maPhienBan: string;
  fingerprintSha256: string;
  schema: 'HIEP_KY_SOURCE_REGISTRY_V1';
  soQuyen: 36;
  soThanTheoTrucQ4: 22;
  soThangBatTuongQ4: 12;
  soCapHanBatTuongQ4: 150;
  soCapVietBatTuongQ4: 152;
  soSaiKhacBatTuongChuaKhoaQ4: 3;
  soDongGioQ32DaKhoaNguon: 60;
  soOGioQ32DaKhoaNguon: 720;
  soDongGioQ32DaRaSoatHaiBan: 58;
  soOQ32Dau5ChiCoVietHanThieuThan: 1;
  soOQ32Tiep5KhacChuThanHan: 1;
  soOQ32Ngay11Den15KhacChuThanHan: 1;
  soOQ32Ngay16Den20HanThieuBaoQuang: 1;
  soOQ32Ngay21Den25HanBoCucTach: 2;
  soOQ32Ngay26Den30HanBoCucTach: 3;
  soOQ32Ngay31Den35HanBoCucTach: 4;
  soOQ32Ngay31Den35HanThieuBaoQuang: 1;
  soOQ32Ngay37Den40HanBoCucTach: 3;
  soOQ32Ngay41Den45HanBoCucTach: 1;
  soOQ32Ngay46Den50HanBoCucTach: 3;
  soOQ32Ngay51Den55HanBoCucTach: 2;
  soOQ32Ngay51Den55HanGhiVuongDuong: 1;
  soOQ32Ngay56Den60HanBoCucTach: 6;
  soOQ32Ngay56Den60HanThieuNgocDuong: 1;
  soOQ32Ngay46Den50HanKhacThan: 2;
  soOQ32Ngay46Den50HanThieuThan: 1;
  soOQ32Ngay46Den50HanGhiLaVu: 1;
  soNguonMauThuongQ5CoRanhNgayBiChan: 1;
  soOracleNgayMauThuongQ5: 0;
  soTieuDeNguyetBieuSauThoVuongCoNguon: 4;
  soTieuDeNguyetBieuChuaDongNhatMauThuong: 2;
  soOracleRanhNgaySauThoVuongQ20Q31: 0;
  soKhoanQ10: 31;
  soMucQ11: 73;
  soCapTuongChuQ33: 60;
  soMenhDeTruocBangQ33: 4;
  soMenhDeTuTaoQ33: 8;
  soMenhDeTuPhuongQ33: 8;
  soVerticalDiSan: 38;
  /** NEVER infer full-day decision rights from having versioned text. */
  duocPhepKetLuanNgay: false;
}

export function taoPhienBanKhoNguonHiepKy(
  service: Pick<DungSuService, 'layQuyTac'> = new DungSuService(),
): PhienBanKhoNguonHiepKy {
  const legacy = kiemTraQuyTacDiSanTruocKhoiDong(service);
  const errors = [
    ...legacy.loi,
    ...kiemTraBang60CapQ33(),
    ...kiemTraMenhDeMoBangQ33(),
    ...kiemTraMenhDeTuTaoQ33(),
    ...kiemTraMenhDeTuPhuongQ33(),
    ...kiemTraNguonSinhKhiQ4(),
    ...kiemTra22DinhNghiaNguonQ4(),
    ...kiemTraNgoaiLeThienCauTheoQ4(),
    ...kiemTraNamChungBanThangQ4(),
    ...kiemTraBang12ThangBatTuongHanQ4(),
    ...kiemTraHaiDongGioNguonQ32(),
    ...kiemTraNamDongDauQ32(),
    ...kiemTraNamDongTiepQ32(),
    ...kiemTraNamDong11_15Q32(),
    ...kiemTraNamDong16_20Q32(),
    ...kiemTraNamDong21_25Q32(),
    ...kiemTraNamDong26_30Q32(),
    ...kiemTraNamDong31_35Q32(),
    ...kiemTraNamDong37_40Q32(),
    ...kiemTraNamDong41_45Q32(),
    ...kiemTraNamDong46_50Q32(),
    ...kiemTraNamDong51_55Q32(),
    ...kiemTraNamDong56_60Q32(),
    ...kiemTraPhu60DongQ32(),
    ...kiemTraNguonMauThuongQ5(),
    ...kiemTraBonNguyetBieuHauThoVuong(),
  ];
  if (
    errors.length ||
    HAN_CORPUS_MANIFEST.length !== 36 ||
    BANG_22_CHUNG_BAN_TRUC_Q4.length !== 22 ||
    BANG_12_THANG_BAT_TUONG_HAN_Q4.length !== 12 ||
    HAI_DONG_12_GIO_NGUON_Q32.length !== 2 ||
    HAI_DONG_12_GIO_NGUON_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 24 ||
    NAM_DONG_DAU_NHAT_BIEU_Q32.length !== 5 ||
    NAM_DONG_DAU_NHAT_BIEU_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_TIEP_NHAT_BIEU_Q32.length !== 5 ||
    NAM_DONG_TIEP_NHAT_BIEU_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_11_15_Q32.length !== 5 ||
    NAM_DONG_11_15_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_16_20_Q32.length !== 5 ||
    NAM_DONG_16_20_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_21_25_Q32.length !== 5 ||
    NAM_DONG_21_25_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_26_30_Q32.length !== 5 ||
    NAM_DONG_26_30_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_31_35_Q32.length !== 5 ||
    NAM_DONG_31_35_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_37_40_Q32.length !== 4 ||
    NAM_DONG_37_40_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 48 ||
    NAM_DONG_41_45_Q32.length !== 5 ||
    NAM_DONG_41_45_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_46_50_Q32.length !== 4 ||
    NAM_DONG_46_50_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 48 ||
    NAM_DONG_51_55_Q32.length !== 5 ||
    NAM_DONG_51_55_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    NAM_DONG_56_60_Q32.length !== 5 ||
    NAM_DONG_56_60_Q32.reduce((sum, row) => sum + row.oGio.length, 0) !== 60 ||
    DIEU_LE_PHO_CHU_Q10.length !== 31 ||
    MUC_NGUON_PHO_CHU_Q10.length !== 31 ||
    DANH_MUC_73_DUNG_SU_Q11.length !== 73 ||
    BANG_60_CAP_TUONG_CHU_Q33.length !== 60 ||
    MENH_DE_MO_BANG_TUONG_CHU_Q33.length !== 4 ||
    MENH_DE_TU_TAO_Q33.length !== 8 ||
    MENH_DE_TU_PHUONG_Q33.length !== 8 ||
    legacy.soVerticalHienTai !== 38
  ) {
    throw new Error(
      'Không thể tạo sourceRegistryRevision từ registry chưa qua audit: ' + errors.join('; '),
    );
  }
  const canonical = {
    schema: 'HIEP_KY_SOURCE_REGISTRY_V1',
    banViet: TAP_VIET_HIEP_KY,
    banHan: HAN_CORPUS_MANIFEST.map((row) => [
      row.quyen,
      row.tep,
      row.revision,
      row.sha256,
      row.nguon,
      row.trangThai,
    ]),
    dieuLeHanhVanQ10: DIEU_LE_PHO_CHU_Q10,
    trangThaiKhoanQ10: MUC_NGUON_PHO_CHU_Q10,
    deMucQ11: DANH_MUC_73_DUNG_SU_Q11,
    // The Q11 §§63/65/66 individual Ji predicate must invalidate the
    // source registry digest if its original Q4 Trực Khai mapping changes.
    q4SinhKhiTrucKhai: layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.SINH_KHI),
    q4_22OriginalOfficerSourceLedger: BANG_22_CHUNG_BAN_TRUC_Q4,
    // Exception: Q4 Hán WYG_004-16a denies a broad 天狗-on-all-Mãn rule.
    q4ThienCauOnlyShenMonthXuDay: NGOAI_LE_THIEN_CAU_GOC_Q4,
    // 5 typed month-orbits: share coordinates but source names have
    // distinct original auspice vs taboo semantics (Q4 WYG_004-51a).
    q4FiveOriginalMonthPositions: CHUNG_BAN_5_THANG_Q4,
    // 150 ORIGINAL Hán cells, 152 VIỆT. 3 unresolved Hán/Viet
    // discrepancies must be content-addressed instead of falsified as
    // full bilingual day oracles. 六月戊午 is further forbidden by Q4.
    q4BatTuong12MonthsOriginalHan: BANG_12_THANG_BAT_TUONG_HAN_Q4,
    q4BatTuongEmendedHanCharacter: SAI_KHAC_BAT_TUONG_Q4,
    q4BatTuongTwoVietnameseOnlyCells: HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET,
    q4BatTuongForbiddenJuneWuWu: NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4,
    // Q32 operational hour oracle: only 2/60 days x 12 hourly cells.
    // Vietnamese Q32 p667-668,671-672 checked directly, Hán WYG031 has
    // one 巳/己 glyph defect and one entire 壬子 row transcription omission.
    // The source revision MUST NOT advertise a full 60x12 table.
    q32TwoVerifiedVietnameseHourRows: HAI_DONG_12_GIO_NGUON_Q32,
    // Exact direct-source Q32 Tập II p653-654/PDF656-657, 5 x 12
    // Hán WYG_031-2a..4a; Bính Dần/Tuất has Tư Mệnh only in Việt.\n    // 59 bilingual hour-god cells, 1 Vietnamese-only; 84 cells total.
    // Pinned witness vectors, NEVER permission to decide a good hour.
    q32FirstFiveBilingualHourRows: NAM_DONG_DAU_NHAT_BIEU_Q32,
    // Next 5 day rows 己巳..癸酉 / Tập II printed 655–656, Hán
    // WYG_031-4a..6a: 59 god labels bilingual, 1 Han 明空 differs
    // from Vietnamese Minh Đường. Still no day/hour verdict.
    q32NextFiveSourceHourRows: NAM_DONG_TIEP_NHAT_BIEU_Q32,
    // Five MORE original rows, Tập II printed 657–658 / PDF660–661:
    // 60 Việt cells, 56 contiguous Han god names, 3 layout splits,
    // one Hán 旬陳 instead of the Việt Câu Trận 勾陳 at 乙亥巳.
    // Source status remains UNKNOWN for whole-hour/date selection.
    q32Hours11To15SourceLedger: NAM_DONG_11_15_Q32,
    // Five original Q32 rows 16–20: Tập II pp659–660/PDF662–663,
    // Hán WYG_031-8b..10b: 54 contiguous gods, 5 layout splits,
    // one Kỷ Mão/Mùi Bảo Quang only in Vietnamese scan,
    // 7 original Ngũ Bất Ngộ markers. No good-hour verdict.
    q32Hours16To20SourceLedger: NAM_DONG_16_20_Q32,
    // Original Vietnamese printed 661–662/PDF664–665; Han 10b..13a.
    // 58 contiguous names, two layout-split names, five 五不遇.
    // No Q10 full-day permission and no hour verdict.
    q32Hours21To25SourceLedger: NAM_DONG_21_25_Q32,
    // Việt Tập II in663–664/PDF666–667; Hán WYG031-13a..15b.
    // 57 contiguous / 3 original layout-split God names, 7 五不遇.
    // No day/hour verdict, not all hour markers verified.
    q32Hours26To30SourceLedger: NAM_DONG_26_30_Q32,
    // Original Vietnamese Tập II in665–666/PDF668–669;
    // 55 contiguous Hán labels, 4 layout splits, one 甲午丑 missing 寶光,
    // five 五不 and NO right to conclude a good hour/day.
    q32Hours31To35SourceLedger: NAM_DONG_31_35_Q32,
    // 37–40 only: already-verified Q32 day 36 己亥 is NOT double counted.
    // Tập II in667–668/PDF670–671: 48 cells, five 五不, 3 layout splits.
    q32Hours37To40SourceLedger: NAM_DONG_37_40_Q32,
    // Q32 41–45 original Tập II in669–670/PDF672–673;
    // 59 contiguous Hán hour gods, one 乙巳申 split 天刑, five 五不.
    // Source-only, no Xi/Ji hour or day conclusion.
    q32Hours41To45SourceLedger: NAM_DONG_41_45_Q32,
    // Q32 46–50 original Tập II in671–672/PDF674–675;
    // 41 contiguous Hán hour gods, 3 splits, 4 differences, six 五不.
    // Source-only, no Xi/Ji hour or day conclusion.
    q32Hours46To50SourceLedger: NAM_DONG_46_50_Q32,
    // Q32 51–55 original Tập II in673–674/PDF676–677;
    // 57 contiguous Hán labels, 2 layout splits, one 王堂 variant, 5 五不.
    // Source-only, no Xi/Ji hour or day conclusion.
    q32Hours51To55SourceLedger: NAM_DONG_51_55_Q32,
    // 60/60 Q32 day rows, 720/720 hour God and 五不 source cells only.
    // This is NOT full hour-verdict or Q10 civil-day source completeness.
    // Tập II in675–676/PDF678–679; Hán WYG_031-25b..28a
    // 53 Hán contiguous, 6 layout splits, 1 missing 玉堂, 7 五不.
    q32Hours56To60SourceLedger: NAM_DONG_56_60_Q32,
    // The 4 seasonal sets are source-backed, but a legacy DURING flag
    // cannot prove Q5 土王後 for any Q11 Yi. Keep the boundary blocked.
    q5MauThuongOriginalAfterEarthSource: NGUON_MAU_THUONG_Q5,
    q20Q31FourAfterEarthMonthHeadings: BON_NGUYET_BIEU_HAU_THO_VUONG,
    bangQ33: BANG_60_CAP_TUONG_CHU_Q33,
    menhDeQ33TruocBang: MENH_DE_MO_BANG_TUONG_CHU_Q33,
    menhDeQ33TuTao: MENH_DE_TU_TAO_Q33,
    menhDeQ33TuPhuong: MENH_DE_TU_PHUONG_Q33,
    deMucQ36: DE_MUC_BIEN_NGUY_Q36,
    menhDeBiBacQ36: MENH_DE_BI_BAC_BO_Q36,
    legacySourceRules: Object.values(LoaiCongViec)
      .sort()
      .map((ma) => [ma, service.layQuyTac(ma)]),
  };
  const digest = createHash('sha256').update(JSON.stringify(canonical), 'utf8').digest('hex');
  return {
    maPhienBan: 'HIEP_KY_SOURCE_REGISTRY_V1:' + digest,
    fingerprintSha256: digest,
    schema: 'HIEP_KY_SOURCE_REGISTRY_V1',
    soQuyen: 36,
    soThanTheoTrucQ4: 22,
    soThangBatTuongQ4: 12,
    soCapHanBatTuongQ4: 150,
    soCapVietBatTuongQ4: 152,
    soSaiKhacBatTuongChuaKhoaQ4: 3,
    soDongGioQ32DaKhoaNguon: 60,
    soOGioQ32DaKhoaNguon: 720,
    soDongGioQ32DaRaSoatHaiBan: 58,
    soOQ32Dau5ChiCoVietHanThieuThan: 1,
    soOQ32Tiep5KhacChuThanHan: 1,
    soOQ32Ngay11Den15KhacChuThanHan: 1,
    soOQ32Ngay16Den20HanThieuBaoQuang: 1,
    soOQ32Ngay21Den25HanBoCucTach: 2,
    soOQ32Ngay26Den30HanBoCucTach: 3,
    soOQ32Ngay31Den35HanBoCucTach: 4,
    soOQ32Ngay31Den35HanThieuBaoQuang: 1,
    soOQ32Ngay37Den40HanBoCucTach: 3,
    soOQ32Ngay41Den45HanBoCucTach: 1,
    soOQ32Ngay46Den50HanBoCucTach: 3,
    soOQ32Ngay51Den55HanBoCucTach: 2,
    soOQ32Ngay51Den55HanGhiVuongDuong: 1,
    soOQ32Ngay56Den60HanBoCucTach: 6,
    soOQ32Ngay56Den60HanThieuNgocDuong: 1,
    soOQ32Ngay46Den50HanKhacThan: 2,
    soOQ32Ngay46Den50HanThieuThan: 1,
    soOQ32Ngay46Den50HanGhiLaVu: 1,
    soNguonMauThuongQ5CoRanhNgayBiChan: 1,
    soOracleNgayMauThuongQ5: 0,
    soTieuDeNguyetBieuSauThoVuongCoNguon: 4,
    soTieuDeNguyetBieuChuaDongNhatMauThuong: 2,
    soOracleRanhNgaySauThoVuongQ20Q31: 0,
    soKhoanQ10: 31,
    soMucQ11: 73,
    soCapTuongChuQ33: 60,
    soMenhDeTruocBangQ33: 4,
    soMenhDeTuTaoQ33: 8,
    soMenhDeTuPhuongQ33: 8,
    soVerticalDiSan: 38,
    duocPhepKetLuanNgay: false,
  };
}
