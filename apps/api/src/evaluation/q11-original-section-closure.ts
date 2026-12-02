import { doiChieuViTriHuyetKiQ6Q9ChoMuc38 } from './q11-q6-q9-huyet-ki-source-position';
import { QuyTacDungSu, TacDongDungSu } from '../activities/activity-rule';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { soSanhNgayDanSu } from '../calendar/civil-date';
import type { ChungCuNgayAmQ11 } from './q11-native-fact-witness';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import {
  layDinhNghiaChiNgayQ5DaKhoaQ11,
  layDacTaYeuToThangDaKhoaQ11,
} from '../factors/q11-monthly-verified-registry';
import { kiemTraYeuToTheoChiThangDaKhoa } from '../factors/monthly-source-proof';
import { layDacTaNguonQ5MoRong, kiemTraNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import {
  layDacTaCanChiQ5DaKhoaQ11,
  kiemTraYeuToTheoCanChiQ5DaKhoa,
} from '../factors/q5-source-can-chi-proof';
import {
  layDacTaNguyetPhaLienQuyenQ11,
  kiemTraNguyetPhaTheoNguyetBieuQ20,
} from '../factors/q20-cross-volume-monthly-break-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { DINH_NGHIA_O_PHE, DINH_NGHIA_O_PHE_DOI } from '../factors/an-tang-factor-definitions';
import {
  layDacTaTapCanChiTheoChiThangQ11,
  kiemTraTapCanChiTheoChiThangQ11,
} from '../factors/q4-monthly-can-chi-set-source-proof';
import { nguonBatTuongQ4ChuaDuPhepNoiNen } from '../factors/q4-bat-tuong-12-original-han-months';
import { DINH_NGHIA_THIEN_MA } from '../factors/moving-factor-definitions';
import {
  layDacTaDiaNangQ6DaKhoa,
  kiemTraDiaNangQ6TheoBangDinhChinh,
} from '../factors/q6-dianang-corrected-source-proof';
import { kiemTraYeuToTheoTrucDaKhoa } from '../factors/officer-source-proof';
import { doiChieuSinhKhiQ4TheoTruc } from '../factors/q4-sinh-khi-original-proof';
import { MucNguonDungSuQ11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import { layCauNguonCoPhamViQ11 } from './q11-source-proposition';
import { canhBaoNguPhapNguonQ11, layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { docBieuThucDieuKienNguon, KetQuaDieuKienNguon } from './source-condition';
import { doiChieuTuKichNguonQ5 } from '../factors/q5-four-strikes-military-source';
import { doiChieuThuNhatHieuDinhQ5 } from '../factors/q5-guard-day-corrected-source';
import { doiChieuQuanNhatKhongDaoQ5 } from '../factors/q5-official-day-source';
import { doiChieuTuongNhatNguonQ5 } from '../factors/q5-minister-day-original-source';
import { doiChieuLamNhatNguonQ6 } from '../factors/q6-lam-nhat-original-source';
import { doiChieuBinhCatNguonQ6 } from '../factors/q6-binh-cat-original-military-source';
import { doiChieuBinhCamNguonQ6Q10 } from '../factors/q6-binh-cam-q10-nonwaivable-military-ji';
import type { ChungCuPhuDinhNghiMuaVuQ11 } from './q11-seasonal-necessary-predicate';
import type { ChungCuPhuDinhPhucXaQ12 } from './q11-q12-fu-she-negative';
import type { ChungCuPhaTrangQ10Q11AmTinh } from './q11-q10-lunar-phase-negative';
import { doiChieuDaiSatNguonQ6Q10 } from '../factors/q6-dai-sat-q10-original-military-ji';
import { doiChieuChuyenPhatNguonQ5Q10 } from '../factors/q5-chuyen-phat-original-military-ji';
import {
  chungNhanViTriGocQ4ChoQuanSuQ11,
  type ViTriGocQuanSuQ4,
} from './q11-military-q4-position-witness';
import {
  doiChieuChiMuaMauThuongQ5,
  type ChiTheoMuaMauThuongQ5,
} from './q11-q5-mau-thuong-seasonal-position';

/**
 * ONE generic whole-section compiler for the original Q11 source clauses.
 * The section contracts below are explicit bilingual evidence, NOT 73
 * independently implemented selectors. Absence of a contract is UNKNOWN.
 */
export type MenhDeGocQ11 =
  | { chuHan: string; loai: 'TRUC'; truc: ThapNhiTruc }
  | { chuHan: string; loai: 'YEU_TO'; maYeuTo: MaYeuTo }
  | { chuHan: string; loai: 'CHI_NGAY'; chi: DiaChi }
  | { chuHan: string; loai: 'CAN_NGAY'; can: ThienCan }
  | { chuHan: string; loai: 'NGAY_AM'; ngay: number }
  | { chuHan: string; loai: 'THO_VUONG'; maDieuKienNguon: string }
  | { chuHan: string; loai: 'CHUA_KHOA'; maDieuKienNguon: string };

interface MucNguonDaKhoaBienDichQ11 {
  maMucNguon: string;
  tieuDeHan: string;
  /** Short display name only; original bracketed source heading MUST still match in full. */
  tenHanMucHienThi?: string;
  trangHanMoDau: string;
  trangViet: number;
  nenHan: string | null;
  kyHan: string;
  /** Source-first original heading has no legacy rule adapter. */
  phepBienDich: 'RULE_GOC' | 'VAN_BAN_KHONG_VERTICAL';
  dieuKienNen: readonly MenhDeGocQ11[];
  dieuKienKy: readonly MenhDeGocQ11[];
}

/**
 * Exact WHOLE original Hán/Vietnamese source text, independently checked:
 * - §10 Việt I p846, Hán WYG_011-8b: 14 original Yi and 13 Ji.
 * - §11, §14 Việt I p847, Hán WYG_011-9a/9b:
 *   same eleven Yi, 忌無; the seven Q5 and two Q6 oracles admitted,
 *   except TianDe/TianDeHop directional-trigram months UNKNOWN.
 * - §37 Việt I p854, Hán WYG_011-16b (không có 宜, 忌閉日)
 * - §38 Việt I p854, Hán WYG_011-16b (không có 宜, 忌血支血忌):
 *   血支 checked Q4 p329 / 閉日, 血忌 source calendar oracle MISSING.
 * - §17 Việt I p848, Hán WYG_011-10b (成日/開日; 忌無)
 * - §59 Việt I p859, Hán WYG_011-22b (除日/除神; 忌無)
 * - §64 Việt I p860, Hán WYG_011-23b (執日/收日; 忌往亡)
 * Every other section must explicitly be null, not silently "complete"
 * merely because the existing 614 coded rules have a factor method.
 */
// Q11 §11 and §14 print the SAME exact eleven Yi factors and 忌無.
// All are transcribed from the Vietnamese T1 p847 and Hán WYG_011-9a/9b.
// Q6 陽徳/隂徳 have TWO independently pinned 12-month oracles;
// seven Q5 Yi have source-day oracles except four directional-trigram
// TianDe/TianDeHop months, which stay UNKNOWN and never become false.
const NGUON_NEN_CHAN_CAP_VA_HINH_NGUC: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '天徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC },
  { chuHan: '月徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC },
  { chuHan: '天徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC_HOP },
  { chuHan: '月徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC_HOP },
  { chuHan: '天恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_AN },
  { chuHan: '天赦', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_XA },
  { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
  { chuHan: '陽徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.DUONG_DUC },
  { chuHan: '隂徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.AM_DUC },
  { chuHan: '王日', loai: 'YEU_TO', maYeuTo: MaYeuTo.VUONG_NHAT },
  { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
]);

// Q11 §7 WYG_011-7b / Việt Tập I p845 is the exact NINE-element
// source subset (without the two 陽徳/隂徳 names) of §11/§14.
// An identical character list is a text fact, NOT proof of nine day oracles.
const NGUON_NEN_AN_SAU_DAI_XA: readonly MenhDeGocQ11[] = Object.freeze(
  NGUON_NEN_CHAN_CAP_VA_HINH_NGUC.filter(
    (item) => item.chuHan !== '陽徳' && item.chuHan !== '隂徳',
  ),
);

// §10 and §§23/24 share the exact base fourteen Yi and thirteen Ji
// in Q11. §23/24 insert FOUR own Yi identities after 王日, and
// append 五墓/往亡 Ji. No alternate evaluator or day-rule alias.
const NGUON_NEN_HANH_CHINH_CHUNG_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '天徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC },
  { chuHan: '月徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC },
  { chuHan: '天徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC_HOP },
  { chuHan: '月徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC_HOP },
  { chuHan: '天赦', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_XA },
  { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
  { chuHan: '月恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_AN },
  { chuHan: '四相', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_TUONG },
  { chuHan: '時徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THOI_DUC },
  { chuHan: '王日', loai: 'YEU_TO', maYeuTo: MaYeuTo.VUONG_NHAT },
  { chuHan: '建日', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
  { chuHan: '吉期', loai: 'YEU_TO', maYeuTo: MaYeuTo.CAT_KY },
  { chuHan: '天喜', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_HY },
  { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
]);
const NGUON_KY_HANH_CHINH_CHUNG_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
  { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
  { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
  { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
  { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
  { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
  { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
  { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
  { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
  { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
  { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
  { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
  { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
]);
// Reusable exact original Q11 earthwork Ji sequence (before the
// per-heading final 土王用事後): ordering and distinct 土府 vs 土符 are
// source clauses, not generic good/bad-day rankings.
const NGUON_KY_XAY_DUNG_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
  { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
  { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
  { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
  { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
  { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
  { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
  { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
  { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
  { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
  { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
  { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
  { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
  { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
  { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
  { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
  { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
]);

/** Source-only military Ji, exact original Q11 §§20/21; §22 alone has 閉日
 * immediately after 收日. No production military vertical; military-only
 * 四擊 has Q5 seasonal Ji oracle; the remaining unverified military names
 * retain CHUA_KHOA, never treated as the absence of a taboo. */
const NGUON_KY_QUAN_SU_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
  { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
  { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
  { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
  { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
  { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
  { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
  { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
  { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
  { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
  { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
  { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
  { chuHan: '死氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KHI },
  { chuHan: '四擊', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:四擊' },
  { chuHan: '四耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_HAO },
  { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
  { chuHan: '四忌', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KY },
  { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
  { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
  { chuHan: '兵禁', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:兵禁' },
  { chuHan: '大煞', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:大煞' },
  { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
  { chuHan: '八專', loai: 'YEU_TO', maYeuTo: MaYeuTo.BAT_CHUYEN },
  { chuHan: '專日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:專日' },
  { chuHan: '伐日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:伐日' },
]);

/** §20 source Yi list. 守日/兵吉 now have narrow Q5/Q6 source membership;
 * 兵福/兵寶 Q4 建/除 aliases are not silently promoted from Q10 use
 * without an independently checked clause predicate. */
const NGUON_NEN_QUAN_SU_20_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
  { chuHan: '王日', loai: 'YEU_TO', maYeuTo: MaYeuTo.VUONG_NHAT },
  { chuHan: '守日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:守日' },
  { chuHan: '兵福', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:兵福' },
  { chuHan: '兵寶', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:兵寶' },
  { chuHan: '兵吉', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:MILITARY:兵吉' },
  { chuHan: '危日', loai: 'TRUC', truc: ThapNhiTruc.NGUY },
  { chuHan: '成日', loai: 'TRUC', truc: ThapNhiTruc.THANH },
]);
const NGUON_NEN_QUAN_NHIEM_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 10),
  { chuHan: '官日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SOURCE:官日' },
  { chuHan: '守日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SOURCE:守日' },
  { chuHan: '相日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SOURCE:相日' },
  { chuHan: '臨日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SOURCE:臨日' },
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(10),
]);
const NGUON_KY_QUAN_NHIEM_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11,
  { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
  { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
]);

// Q11 §§4/5: memorial-presentation headings share 9/11 Yi
// and 15 Ji. 臨日 keeps its own original name and UNKNOWN oracle:
// never substitute Q5 王日 or another military/official source day.
const NEN_DANG_SO_CO_BAN_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
  { chuHan: '臨日', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SOURCE:臨日' },
  { chuHan: '福徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_DUC },
  { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
]);
const KY_DANG_SO_CHUNG_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(0, 3),
  { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(5, 9),
  { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(9),
  { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
]);

// §§15/16: fifteen common 宜, twelve common 忌. Banquet adds
// 民日, 六合, 五合 宜 and fixed day-branch 酉日 忌. Q10 PC10
// is an independent cross-section suppression annotation, NOT
// a new raw Kị or a date verdict.
const CHUC_MUNG_NEN_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 4),
  { chuHan: '天恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_AN },
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(4, 10),
  { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
  { chuHan: '福徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_DUC },
  { chuHan: '天喜', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_HY },
  { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
]);
const CHUC_MUNG_KY_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(0, 3),
  { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(5, 9),
  { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
  { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
  { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
  { chuHan: '五離', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
]);

// Q11 §25 納采結婚姻 and §26 納采問名 share nine Q5 Yi,
// 民日/三合/天喜, and 20 original Ji. §25 alone adds 六合/五合.
const HON_NHAN_NEN_CO_BAN_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 9),
  { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
  { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
  { chuHan: '天喜', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_HY },
]);
const HON_NHAN_KY_CO_BAN_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(0, 9),
  { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
  ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(9),
  { chuHan: '四忌', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KY },
  { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
  { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
  { chuHan: '五離', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
  { chuHan: '八專', loai: 'YEU_TO', maYeuTo: MaYeuTo.BAT_CHUYEN },
]);

// §34 / §35: same original three Yi; seven shared Ji, with
// different 丁 stem and lunar-calendar-day suffixes.
const NGUON_NEN_CHAM_SOC_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '除日', loai: 'TRUC', truc: ThapNhiTruc.TRU },
  { chuHan: '解神', loai: 'YEU_TO', maYeuTo: MaYeuTo.GIAI_THAN },
  { chuHan: '除神', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
]);
const NGUON_KY_CHAM_SOC_CHUNG_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
  { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
  { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
  { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
  { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
  { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
  { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
]);

const NGUON_NEN_CUNG_TE_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 9),
  { chuHan: '天巫', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_VU },
  { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
  { chuHan: '普護', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHO_HO },
  { chuHan: '福生', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_SINH },
  { chuHan: '聖心', loai: 'YEU_TO', maYeuTo: MaYeuTo.THANH_TAM },
  { chuHan: '益後', loai: 'YEU_TO', maYeuTo: MaYeuTo.ICH_HAU },
  { chuHan: '續世', loai: 'YEU_TO', maYeuTo: MaYeuTo.TUC_THE },
]);

// §2/§3 share precisely fourteen ORIGINAL Ji. Their five existing
// Q10/preceding-note additions are NOT extra standalone original Q11 Ji.
// §2's parenthetical cross-reference remains an UNKNOWN source clause.
const NGUON_KY_CAU_PHUC_CAU_TU_GOC_Q11: readonly MenhDeGocQ11[] = Object.freeze([
  { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
  { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
  { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
  { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
  { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
  { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
  { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
  { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
  { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
  { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
  { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
  { chuHan: '遊禍', loai: 'YEU_TO', maYeuTo: MaYeuTo.DU_HOA },
  { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
  { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
]);
const PHU_CHU_Q10_CAU_PHUC_HAN = '(又忌禄空上朔等日/見鋪註條例餘倣此)';

const MUC_DA_DOI_CHIEU_VAN_BAN: readonly MucNguonDaKhoaBienDichQ11[] = Object.freeze([
  {
    // Việt T1 p844/PDF851, Hán WYG_011-6a. 16 Yi and 14 named Ji.
    // The parenthesis is a Q10 cross-reference, NOT five extra Q11 Ji.
    maMucNguon: 'Q11:SECTION_02',
    tieuDeHan: '祈福',
    trangHanMoDau: '6a',
    trangViet: 844,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳天巫開日普護福生聖心益後續世',
    kyHan: '忌月建月破平日收日劫煞災煞月煞月刑月害月厭大時遊禍天吏四廢' + PHU_CHU_Q10_CAU_PHUC_HAN,
    phepBienDich: 'RULE_GOC',
    dieuKienNen: NGUON_NEN_CUNG_TE_Q11,
    dieuKienKy: [
      ...NGUON_KY_CAU_PHUC_CAU_TU_GOC_Q11,
      {
        chuHan: PHU_CHU_Q10_CAU_PHUC_HAN,
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_02:PHU_CHU_Q10_CHUA_KHOA',
      },
    ],
  },
  {
    // §3 Việt T1 p844/PDF851 (NOT p845), Hán WYG_011-6b.
    // Exactly twelve original Yi and fourteen Ji. The phrase 餘倣此 is
    // printed only in §2; inherited Q10 operations are NOT original §3 Ji.
    maMucNguon: 'Q11:SECTION_03',
    tieuDeHan: '求嗣',
    trangHanMoDau: '6b',
    trangViet: 844,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳開日益後續世',
    kyHan: '忌月建月破平日收日劫煞災煞月煞月刑月害月厭大時遊禍天吏四廢',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 9),
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      { chuHan: '益後', loai: 'YEU_TO', maYeuTo: MaYeuTo.ICH_HAU },
      { chuHan: '續世', loai: 'YEU_TO', maYeuTo: MaYeuTo.TUC_THE },
    ],
    dieuKienKy: NGUON_KY_CAU_PHUC_CAU_TU_GOC_Q11,
  },
  {
    // Việt I p844/PDF851 explicitly omits 福生 in Yi, while
    // Hán Q11 WYG_011-6a includes it. The existing source rule
    // holds TWO Hán refs (Q11+independent Q6), NEVER fake Việt Yi.
    maMucNguon: 'Q11:SECTION_01',
    tieuDeHan: '祭祀',
    trangHanMoDau: '6a',
    trangViet: 844,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳天巫開日普護福生聖心益後續世',
    kyHan: '忌天狗寅日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: NGUON_NEN_CUNG_TE_Q11,
    dieuKienKy: [
      { chuHan: '天狗', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_CAU },
      { chuHan: '寅日', loai: 'CHI_NGAY', chi: DiaChi.DAN },
    ],
  },
  {
    // Việt I p861/PDF868, Hán WYG_011-24a. §68 栽種
    // has original 母倉 Q5 Yi and 土王用事後 final Ji;
    // two independent unknown source methods, not missing stars.
    maMucNguon: 'Q11:SECTION_68',
    tieuDeHan: '栽種',
    trangHanMoDau: '24a',
    trangViet: 861,
    nenHan: '宜天徳月徳天徳合月徳合天赦母倉天願月恩四相時徳民日開日五富',
    kyHan:
      '忌月建土府月破平日死神劫煞災煞月煞月刑月厭地火大時天吏死氣四廢五墓九焦土符地囊乙日土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 5),
      { chuHan: '母倉', loai: 'YEU_TO', maYeuTo: MaYeuTo.MAU_THUONG },
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '月恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_AN },
      { chuHan: '四相', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_TUONG },
      { chuHan: '時徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THOI_DUC },
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '地火', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_HOA },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '死氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KHI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '九焦', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHAM },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      { chuHan: '乙日', loai: 'CAN_NGAY', can: ThienCan.AT },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_68:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Việt T1 printed p862/PDF869, Hán WYG_011-25a.
    // Distinct §71 破土 with BOTH 鳴吠 and 鳴吠對, 18 original Ji.
    // Last 土王用事後 is AFTER Thổ Vượng, never Q1 DURING flag.
    maMucNguon: 'Q11:SECTION_71',
    tieuDeHan: '破土',
    trangHanMoDau: '25a',
    trangViet: 862,
    nenHan: '宜鳴吠鳴吠對',
    kyHan: '忌月建土府月破平日收日劫煞災煞月煞月刑月害月厭四廢五墓土符地囊復日重日土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '鳴吠', loai: 'YEU_TO', maYeuTo: MaYeuTo.O_PHE },
      { chuHan: '鳴吠對', loai: 'YEU_TO', maYeuTo: MaYeuTo.O_PHE_DOI },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      { chuHan: '復日', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_NHAT },
      { chuHan: '重日', loai: 'YEU_TO', maYeuTo: MaYeuTo.TRONG_NHAT },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_71:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Việt T1 p862/PDF869, Hán WYG_011-25b. Burial has TWO
    // more Yi than generic virtues: 六合 (Q6) and original 鳴吠
    // (Q5 thirteen CanChi), not the §73 11-day 鳴吠對 name.
    maMucNguon: 'Q11:SECTION_72',
    tieuDeHan: '安葬',
    trangHanMoDau: '25b',
    trangViet: 862,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願六合鳴吠',
    kyHan: '忌月建月破平日收日劫煞災煞月煞月刑月害月厭四廢四忌四窮五墓復日重日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '鳴吠', loai: 'YEU_TO', maYeuTo: MaYeuTo.O_PHE },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四忌', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KY },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '復日', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_NHAT },
      { chuHan: '重日', loai: 'YEU_TO', maYeuTo: MaYeuTo.TRONG_NHAT },
    ],
  },
  {
    // Việt T1 p862/PDF869 / Hán WYG_011-26a: ONE Yi
    // 鳴吠對 and 14 Ji, including separate 復日 and 重日.
    maMucNguon: 'Q11:SECTION_73',
    tieuDeHan: '啓攢',
    trangHanMoDau: '26a',
    trangViet: 862,
    nenHan: '宜鳴吠對',
    kyHan: '忌月建月破平日收日劫煞災煞月煞月刑月害月厭四廢五墓復日重日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [{ chuHan: '鳴吠對', loai: 'YEU_TO', maYeuTo: MaYeuTo.O_PHE_DOI }],
    dieuKienKy: [
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '復日', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_NHAT },
      { chuHan: '重日', loai: 'YEU_TO', maYeuTo: MaYeuTo.TRONG_NHAT },
    ],
  },
  {
    // Hán Q11 WYG_011-15a, Việt T1 p852–853/PDF859–860.
    // Việt printed one EXTRA 天願 Yi, absent in the original Hán
    // Q11; preserve discrepancy and the 12-source-rule production set.
    maMucNguon: 'Q11:SECTION_32',
    tieuDeHan: '解除',
    trangHanMoDau: '15a',
    trangViet: 852,
    nenHan: '宜天徳月徳天徳合月徳合天赦月恩四相時徳除日開日解神除神',
    kyHan: '忌月建平日死神收日劫煞災煞月煞月刑月厭大時遊禍天吏死氣四廢五墓',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 5),
      { chuHan: '月恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_AN },
      { chuHan: '四相', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_TUONG },
      { chuHan: '時徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THOI_DUC },
      { chuHan: '除日', loai: 'TRUC', truc: ThapNhiTruc.TRU },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      { chuHan: '解神', loai: 'YEU_TO', maYeuTo: MaYeuTo.GIAI_THAN },
      { chuHan: '除神', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '遊禍', loai: 'YEU_TO', maYeuTo: MaYeuTo.DU_HOA },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '死氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KHI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
    ],
  },
  {
    // §36 original Hán Q11 WYG_011-16a and Việt vol I p853/PDF860.
    // 天后 is the Q6 alias of 驛馬 (NOT a second separate factor).
    // 朔弦望 is NOT to be guessed from a generic lunar 15-day predicate.
    maMucNguon: 'Q11:SECTION_36',
    tieuDeHan: '求醫療病',
    trangHanMoDau: '16a',
    trangViet: 853,
    nenHan: '宜天徳月徳天徳合月徳合天赦月恩四相時徳天后除日破日天醫開日解神除神',
    kyHan:
      '忌月建平日死神收日滿日閉日劫煞災煞月煞月刑月害月厭大時遊禍天吏死氣四廢五墓往亡未日每月十五日朔弦望日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '天徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC },
      { chuHan: '月徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC },
      { chuHan: '天徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC_HOP },
      { chuHan: '月徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC_HOP },
      { chuHan: '天赦', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_XA },
      { chuHan: '月恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_AN },
      { chuHan: '四相', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_TUONG },
      { chuHan: '時徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THOI_DUC },
      { chuHan: '天后', loai: 'YEU_TO', maYeuTo: MaYeuTo.DICH_MA },
      { chuHan: '除日', loai: 'TRUC', truc: ThapNhiTruc.TRU },
      { chuHan: '破日', loai: 'TRUC', truc: ThapNhiTruc.PHA },
      { chuHan: '天醫', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_Y },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      { chuHan: '解神', loai: 'YEU_TO', maYeuTo: MaYeuTo.GIAI_THAN },
      { chuHan: '除神', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '遊禍', loai: 'YEU_TO', maYeuTo: MaYeuTo.DU_HOA },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '死氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KHI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
      { chuHan: '未日', loai: 'CHI_NGAY', chi: DiaChi.MUI },
      { chuHan: '十五日', loai: 'NGAY_AM', ngay: 15 },
      { chuHan: '朔弦望', loai: 'YEU_TO', maYeuTo: MaYeuTo.SOC_HUYEN_VONG },
    ],
  },
  {
    // Hán WYG_011-15b and Việt vol I p853/PDF860.
    maMucNguon: 'Q11:SECTION_34',
    tieuDeHan: '整容剃頭',
    trangHanMoDau: '15b',
    trangViet: 853,
    nenHan: '宜除日解神除神',
    kyHan: '忌月建月破劫煞災煞月煞月刑月厭丁日每月十二日十五日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: NGUON_NEN_CHAM_SOC_Q11,
    dieuKienKy: [
      ...NGUON_KY_CHAM_SOC_CHUNG_Q11,
      { chuHan: '丁日', loai: 'CAN_NGAY', can: ThienCan.DINH },
      { chuHan: '十二日', loai: 'NGAY_AM', ngay: 12 },
      { chuHan: '十五日', loai: 'NGAY_AM', ngay: 15 },
    ],
  },
  {
    // Hán WYG_011-16a and Việt vol I p853/PDF860.
    maMucNguon: 'Q11:SECTION_35',
    tieuDeHan: '整手足甲',
    trangHanMoDau: '16a',
    trangViet: 853,
    nenHan: '宜除日解神除神',
    kyHan: '忌月建月破劫煞災煞月煞月刑月厭每月一日六日十五日十九日二十一日二十三日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: NGUON_NEN_CHAM_SOC_Q11,
    dieuKienKy: [
      ...NGUON_KY_CHAM_SOC_CHUNG_Q11,
      ...([1, 6, 15, 19, 21, 23] as const).map((day, index) => ({
        chuHan: (['一日', '六日', '十五日', '十九日', '二十一日', '二十三日'] as const)[index]!,
        loai: 'NGAY_AM' as const,
        ngay: day,
      })),
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_04',
    tieuDeHan: '上冊進表章(上冊受封同/)',
    tenHanMucHienThi: '上冊進表章',
    trangHanMoDau: '6b',
    trangViet: 845,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願臨日福徳開日',
    kyHan: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NEN_DANG_SO_CO_BAN_Q11,
    dieuKienKy: KY_DANG_SO_CHUNG_Q11,
  },
  {
    maMucNguon: 'Q11:SECTION_05',
    tieuDeHan: '上表章',
    trangHanMoDau: '7a',
    trangViet: 845,
    nenHan: '宜天徳月徳天徳合月徳合月空天赦天願臨日福徳開日解神',
    kyHan: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NEN_DANG_SO_CO_BAN_Q11.slice(0, 4),
      { chuHan: '月空', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KHONG },
      ...NEN_DANG_SO_CO_BAN_Q11.slice(4),
      { chuHan: '解神', loai: 'YEU_TO', maYeuTo: MaYeuTo.GIAI_THAN },
    ],
    dieuKienKy: KY_DANG_SO_CHUNG_Q11,
  },

  {
    // Exact Việt T1 p845/PDF852, Hán WYG_011-7b. Two levels:
    // 8 individual Yi + ONE original joined 又/與/併者 Yi, UNKNOWN.
    maMucNguon: 'Q11:SECTION_06',
    tieuDeHan: '頒詔',
    trangHanMoDau: '7b',
    trangViet: 845,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願王日開日又天恩與驛馬天馬建日併者',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
      { chuHan: '王日', loai: 'YEU_TO', maYeuTo: MaYeuTo.VUONG_NHAT },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      {
        chuHan: '又天恩與驛馬天馬建日併者',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_06:JOINED_YI',
      },
    ],
    dieuKienKy: [
      ...NGUON_KY_HANH_CHINH_CHUNG_Q11.filter((x) => !['滿日', '大時', '天吏'].includes(x.chuHan)),
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
    ],
  },
  {
    // Exact Việt T1 p846/PDF853, Hán WYG_011-8a.
    // 官日守日相日止宜襲爵受封 = scoped appointment Yi, not 3
    // general independent permissions for 施恩封拜.
    maMucNguon: 'Q11:SECTION_08',
    tieuDeHan: '施恩封拜(襲爵受封同/)',
    tenHanMucHienThi: '施恩封拜',
    trangHanMoDau: '8a',
    trangViet: 846,
    nenHan:
      '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日官日守日相日止宜襲爵受封',
    kyHan: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11,
      {
        chuHan: '官日守日相日止宜襲爵受封',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_08:SCOPED_YI',
      },
    ],
    dieuKienKy: NGUON_KY_HANH_CHINH_CHUNG_Q11,
  },
  {
    // Exact Việt T1 p846/PDF853, Hán WYG_011-8a.
    // 9 independent Yi + ONE original 又/與/併者 Yi group.
    maMucNguon: 'Q11:SECTION_09',
    tieuDeHan: '詔命公卿招賢',
    trangHanMoDau: '8a',
    trangViet: 846,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願王日建日開日又月恩四相時徳吉期天喜與驛馬天馬併者',
    kyHan: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
      { chuHan: '王日', loai: 'YEU_TO', maYeuTo: MaYeuTo.VUONG_NHAT },
      { chuHan: '建日', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      {
        chuHan: '又月恩四相時徳吉期天喜與驛馬天馬併者',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_09:JOINED_YI',
      },
    ],
    dieuKienKy: [
      ...NGUON_KY_HANH_CHINH_CHUNG_Q11,
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
    ],
  },
  {
    // Exact Việt T1 p847/PDF854, Hán WYG_011-9a.
    // 同 §06 lexical content but own Hán/Viet provenance and §12 ID.
    maMucNguon: 'Q11:SECTION_12',
    tieuDeHan: '宣政事',
    trangHanMoDau: '9a',
    trangViet: 847,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願王日開日又天恩與驛馬天馬建日併者',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
      { chuHan: '王日', loai: 'YEU_TO', maYeuTo: MaYeuTo.VUONG_NHAT },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      {
        chuHan: '又天恩與驛馬天馬建日併者',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_12:JOINED_YI',
      },
    ],
    dieuKienKy: [
      ...NGUON_KY_HANH_CHINH_CHUNG_Q11.filter((x) => !['滿日', '大時', '天吏'].includes(x.chuHan)),
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_07',
    tieuDeHan: '覃恩肆赦',
    trangHanMoDau: '7b',
    trangViet: 845,
    nenHan: '宜天徳月徳天徳合月徳合天恩天赦天願王日開日',
    kyHan: '忌無',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_AN_SAU_DAI_XA,
    dieuKienKy: [],
  },
  {
    maMucNguon: 'Q11:SECTION_10',
    tieuDeHan: '舉正直',
    trangHanMoDau: '8b',
    trangViet: 846,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日',
    kyHan: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_HANH_CHINH_CHUNG_Q11,
    dieuKienKy: NGUON_KY_HANH_CHINH_CHUNG_Q11,
  },
  {
    maMucNguon: 'Q11:SECTION_11',
    tieuDeHan: '施恩惠恤孤惸',
    trangHanMoDau: '9a',
    trangViet: 847,
    nenHan: '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
    kyHan: '忌無',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_CHAN_CAP_VA_HINH_NGUC,
    dieuKienKy: [],
  },
  {
    maMucNguon: 'Q11:SECTION_13',
    tieuDeHan: '布政事',
    trangHanMoDau: '9b',
    trangViet: 847,
    nenHan: '宜天恩',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      // Q5 WYG_005-18b/19a, Việt I p404:
      // fixed 15 CanChi 天恩, independent of the changing Jie month.
      { chuHan: '天恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_AN },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_14',
    tieuDeHan: '行惠愛雪寃枉緩刑獄',
    trangHanMoDau: '9b',
    trangViet: 847,
    nenHan: '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
    kyHan: '忌無',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_CHAN_CAP_VA_HINH_NGUC,
    dieuKienKy: [],
  },
  {
    maMucNguon: 'Q11:SECTION_15',
    tieuDeHan: '慶賜賞賀',
    trangHanMoDau: '10a',
    trangViet: 848,
    nenHan: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日三合福徳天喜開日',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: CHUC_MUNG_NEN_Q11,
    dieuKienKy: CHUC_MUNG_KY_Q11,
  },
  {
    maMucNguon: 'Q11:SECTION_16',
    tieuDeHan: '宴會(㑹親友同/)',
    tenHanMucHienThi: '宴會',
    trangHanMoDau: '10b',
    trangViet: 848,
    nenHan: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日民日三合福徳天喜開日六合五合',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...CHUC_MUNG_NEN_Q11.slice(0, 11),
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      ...CHUC_MUNG_NEN_Q11.slice(11),
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '五合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_HOP },
    ],
    dieuKienKy: [...CHUC_MUNG_KY_Q11, { chuHan: '酉日', loai: 'CHI_NGAY', chi: DiaChi.DAU }],
  },
  {
    maMucNguon: 'Q11:SECTION_39',
    tieuDeHan: '裁製(裁衣同/)',
    tenHanMucHienThi: '裁製',
    trangHanMoDau: '17a',
    trangViet: 854,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日三合滿日開日復日',
    kyHan: '忌月破平日收日劫煞災煞月煞月刑月厭四廢',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 10),
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      { chuHan: '復日', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_NHAT },
    ],
    dieuKienKy: [
      ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(0, 3),
      ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(5, 9),
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
    ],
  },
  {
    // Việt I p854/PDF861 & Hán WYG_011-17a, exactly 6 Yi/18 Ji.
    // No production vertical. The LAST Ji 土王用事後 remains UNKNOWN.
    maMucNguon: 'Q11:SECTION_40',
    tieuDeHan: '營建宮室',
    trangHanMoDau: '17a',
    trangViet: 854,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願',
    kyHan: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
    dieuKienKy: [
      ...NGUON_KY_XAY_DUNG_Q11,
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_40:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Việt I p855/PDF862 & Hán WYG_011-17b: 12 Yi/17 Ji.
    // One original Ji 閉日 is ABSENT here, unlike §40 and §44.
    maMucNguon: 'Q11:SECTION_42',
    tieuDeHan: '繕城郭',
    trangHanMoDau: '17b',
    trangViet: 855,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合福徳開日',
    kyHan: '忌月建土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 9),
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '福徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_DUC },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [
      ...NGUON_KY_XAY_DUNG_Q11.filter((x) => x.chuHan !== '閉日'),
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_42:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Việt I p855/PDF862 & Hán WYG_011-18a: two Q4 officer Yi
    // 成日/Bế and fifteen Ji; not one AND operator or a date verdict.
    maMucNguon: 'Q11:SECTION_43',
    tieuDeHan: '築隄防',
    trangHanMoDau: '18a',
    trangViet: 855,
    nenHan: '宜成日閉日',
    kyHan: '忌土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢土符地囊土王用事後',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      { chuHan: '成日', loai: 'TRUC', truc: ThapNhiTruc.THANH },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
    ],
    dieuKienKy: [
      ...NGUON_KY_XAY_DUNG_Q11.filter((x) => !['月建', '閉日', '五墓'].includes(x.chuHan)),
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_43:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Việt I p854/PDF861, Hán WYG_011-17b: 修宮室 6 Yi, 18 Ji.
    // Last 土王用事後 is AFTER and ALWAYS unknown without a source oracle.
    maMucNguon: 'Q11:SECTION_41',
    tieuDeHan: '修宮室',
    trangHanMoDau: '17b',
    trangViet: 854,
    nenHan: '宜月恩四相時徳三合福徳開日',
    kyHan: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(6, 9),
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '福徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_DUC },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [
      // Legacy production implements Q4 月建 through its verified
      // monthly officer-factor alias (not the explicit TRUC literal).
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      ...NGUON_KY_XAY_DUNG_Q11.slice(1),
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_41:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Việt I p855/PDF862, Hán WYG_011-18a. Original header
    // 興造動土(修造同/) is LONGER than activity display name 興造動土.
    maMucNguon: 'Q11:SECTION_44',
    tieuDeHan: '興造動土(修造同/)',
    tenHanMucHienThi: '興造動土',
    trangHanMoDau: '18a',
    trangViet: 855,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日',
    kyHan: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 9),
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [
      // Legacy production implements Q4 月建 through its verified
      // monthly officer-factor alias (not the explicit TRUC literal).
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      ...NGUON_KY_XAY_DUNG_Q11.slice(1),
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_44:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Q11 Hán WYG_011-19a, Việt T1 p856/PDF863 directly read.
    // First 8 Yi are atomic; 又...與...併者 is ONE joined Yi,
    // not 10 independent unconditional permissions.
    // 24 original Ji include TWO names 月煞/月虚 for ONE Q6 position
    // (Q10 WYG_010-41b 月煞(月虛/)), but no production vertical here.
    maMucNguon: 'Q11:SECTION_46',
    tieuDeHan: '修倉庫',
    trangHanMoDau: '19a',
    trangViet: 856,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願三合滿日又收日母倉六合五富天倉與月徳四相時徳開日併者',
    kyHan:
      '忌月建土府月破大耗平日劫煞災煞月煞月虚月刑月害月厭大時天吏小耗天賊四耗四廢四窮五虚九空土符地囊土王用事後',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      {
        chuHan: '又收日母倉六合五富天倉與月徳四相時徳開日併者',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_46:CONJUNCTIVE_YI',
      },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '大耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_HAO },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月虚', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '小耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TIEU_HAO },
      { chuHan: '天賊', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_TAC },
      { chuHan: '四耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_HAO },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '五虚', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_HU },
      { chuHan: '九空', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHONG },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_46:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Q11 Hán WYG_011-21b, Việt T1 p858/PDF865 exactly inspected.
    // 壬日止忌開渠 and 卯日止忌穿井 are scoped subactivity Ji,
    // not two more blanket root Ji. A separate Q11 source proposition
    // already pins both original substrings and their source offsets.
    maMucNguon: 'Q11:SECTION_56',
    tieuDeHan: '開渠穿井',
    trangHanMoDau: '21b',
    trangViet: 858,
    nenHan: '宜開日',
    kyHan:
      '忌土府月破平日收日閉日劫煞災煞月煞月刑月厭四廢土符地囊土王用事後壬日止忌開渠卯日止忌穿井',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [{ chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI }],
    dieuKienKy: [
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_56:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_45',
    tieuDeHan: '豎柱上梁',
    trangHanMoDau: '18b',
    trangViet: 855,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日',
    kyHan: '忌月建月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 9),
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
      ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(0, 3),
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      ...NGUON_KY_HANH_CHINH_CHUNG_Q11.slice(5),
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_51',
    tieuDeHan: '開市',
    trangHanMoDau: '20a',
    trangViet: 857,
    nenHan: '宜天願民日滿日成日開日五富',
    kyHan: '忌月破大耗平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '成日', loai: 'TRUC', truc: ThapNhiTruc.THANH },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '大耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_HAO },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '小耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TIEU_HAO },
      { chuHan: '四耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_HAO },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '九空', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHONG },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_52',
    tieuDeHan: '立劵交易',
    trangHanMoDau: '20b',
    trangViet: 857,
    nenHan: '宜天願民日三合滿日六合五富五合',
    kyHan: '忌月破大耗平日收日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空五離',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
      { chuHan: '五合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_HOP },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '大耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_HAO },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '小耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TIEU_HAO },
      { chuHan: '四耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_HAO },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '九空', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHONG },
      { chuHan: '五離', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
    ],
  },
  {
    // Exact Việt I p858/PDF865 and Q11 Hán WYG_011-21a.
    // Q11 prints 月煞 then 月虚 separately, but original Q10 WYG_010-41b
    // identifies 月煞(月虛/) at ONE factor position (and preserves the
    // additional warehouse-specific Ji). Preserve BOTH original lexemes
    // without introducing a second code rule or double-counting the Ji.
    maMucNguon: 'Q11:SECTION_54',
    tieuDeHan: '開倉庫出貨財',
    trangHanMoDau: '21a',
    trangViet: 858,
    nenHan: '宜月恩四相時徳滿日五富',
    kyHan:
      '忌月建月破大耗平日收日閉日劫煞災煞月煞月虚月刑月害月厭大時天吏小耗天賊四耗四廢四窮五虚九空甲日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '月恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_AN },
      { chuHan: '四相', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_TUONG },
      { chuHan: '時徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THOI_DUC },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '大耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_HAO },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月虚', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '小耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TIEU_HAO },
      { chuHan: '天賊', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_TAC },
      { chuHan: '四耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_HAO },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '五虚', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_HU },
      { chuHan: '九空', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHONG },
      { chuHan: '甲日', loai: 'CAN_NGAY', can: ThienCan.GIAP },
    ],
  },
  {
    // Việt T1 p857–858/PDF864–865 and Hán WYG_011-20b..21a:
    // all 12 Yi and 16 Ji are bilingual text certified. 母倉 stays UNKNOWN
    // because Q5 土王後 has no admitted independent whole-day oracle (ADR).
    maMucNguon: 'Q11:SECTION_53',
    tieuDeHan: '納財',
    trangHanMoDau: '20b',
    trangViet: 857,
    nenHan: '宜母倉天願月恩四相時徳民日三合滿日收日六合五富天倉',
    kyHan: '忌月破大耗平日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮九空',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '母倉', loai: 'YEU_TO', maYeuTo: MaYeuTo.MAU_THUONG },
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '月恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_AN },
      { chuHan: '四相', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_TUONG },
      { chuHan: '時徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THOI_DUC },
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
      { chuHan: '天倉', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_THUONG },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '大耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_HAO },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '小耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TIEU_HAO },
      { chuHan: '四耗', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_HAO },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '九空', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHONG },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_49',
    tieuDeHan: '經絡',
    trangHanMoDau: '19b',
    trangViet: 856,
    nenHan: '宜天願三合滿日六合五富',
    kyHan: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢庚日',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '庚日', loai: 'CAN_NGAY', can: ThienCan.CANH },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_50',
    tieuDeHan: '醞釀',
    trangHanMoDau: '20a',
    trangViet: 857,
    nenHan: '宜天願三合六合五富',
    kyHan: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢辛日',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '辛日', loai: 'CAN_NGAY', can: ThienCan.TAN },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_17',
    tieuDeHan: '入學',
    trangHanMoDau: '10b',
    trangViet: 848,
    nenHan: '宜成日開日',
    kyHan: '忌無',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '成日', loai: 'TRUC', truc: ThapNhiTruc.THANH },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [],
  },
  {
    // Hán WYG_011-11a differs from Việt I p848: the latter has an
    // ADDITIONAL Bế nhật Ji, absent from Hán Q11 and from Q10's Bế section.
    // The discrepancy is catalogued, NOT silently inserted in production.
    maMucNguon: 'Q11:SECTION_18',
    tieuDeHan: '冠帶',
    trangHanMoDau: '11a',
    trangViet: 848,
    nenHan: '宜定日',
    kyHan: '忌月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢五墓丑日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [{ chuHan: '定日', loai: 'TRUC', truc: ThapNhiTruc.DINH }],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '丑日', loai: 'CHI_NGAY', chi: DiaChi.SUU },
    ],
  },
  {
    // Q11 Hán WYG_011-11b, Việt T1 printed p849/PDF856:
    // frontier pacification has 守日 and 成日 unique to §20.
    maMucNguon: 'Q11:SECTION_20',
    tieuDeHan: '安撫邊境',
    trangHanMoDau: '11b',
    trangViet: 849,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願王日守日兵福兵寶兵吉危日成日',
    kyHan:
      '忌月破平日死神收日劫煞災煞月煞月刑月害月厭大時天吏死氣四擊四耗四廢四忌四窮五墓兵禁大煞往亡八專專日伐日',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_QUAN_SU_20_Q11,
    dieuKienKy: NGUON_KY_QUAN_SU_Q11,
  },
  {
    // Original Q11 Hán WYG_011-11b and Việt p849/PDF856:
    // selecting generals omits 守日 and 成日 versus §20.
    maMucNguon: 'Q11:SECTION_21',
    tieuDeHan: '選將訓兵',
    trangHanMoDau: '11b',
    trangViet: 849,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願王日兵福兵寶兵吉危日',
    kyHan:
      '忌月破平日死神收日劫煞災煞月煞月刑月害月厭大時天吏死氣四擊四耗四廢四忌四窮五墓兵禁大煞往亡八專專日伐日',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_QUAN_SU_20_Q11.filter((x) => !['守日', '成日'].includes(x.chuHan)),
    dieuKienKy: NGUON_KY_QUAN_SU_Q11,
  },
  {
    // Original Q11 Hán WYG_011-12a and Việt p850/PDF857:
    // deployment §22 adds unique 閉日 Ji, omits several Yi.
    maMucNguon: 'Q11:SECTION_22',
    tieuDeHan: '出師',
    trangHanMoDau: '12a',
    trangViet: 850,
    nenHan: '宜天徳月徳天徳合月徳合兵福兵寶兵吉',
    kyHan:
      '忌月破平日死神收日閉日劫煞災煞月煞月刑月害月厭大時天吏死氣四擊四耗四廢四忌四窮五墓兵禁大煞往亡八專專日伐日',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_QUAN_SU_20_Q11.filter((x) =>
      ['天徳', '月徳', '天徳合', '月徳合', '兵福', '兵寶', '兵吉'].includes(x.chuHan),
    ),
    dieuKienKy: [
      ...NGUON_KY_QUAN_SU_Q11.slice(0, 4),
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      ...NGUON_KY_QUAN_SU_Q11.slice(4),
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_23',
    tieuDeHan: '上官赴任',
    trangHanMoDau: '12b',
    trangViet: 850,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日',
    kyHan: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: NGUON_NEN_QUAN_NHIEM_Q11,
    dieuKienKy: NGUON_KY_QUAN_NHIEM_Q11,
  },
  {
    maMucNguon: 'Q11:SECTION_24',
    tieuDeHan: '臨政親民',
    trangHanMoDau: '12b',
    trangViet: 850,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日六儀',
    kyHan: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...NGUON_NEN_QUAN_NHIEM_Q11,
      { chuHan: '六儀', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_NGHI },
    ],
    dieuKienKy: NGUON_KY_QUAN_NHIEM_Q11,
  },
  {
    maMucNguon: 'Q11:SECTION_25',
    tieuDeHan: '結婚姻',
    trangHanMoDau: '13a',
    trangViet: 850,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜六合五合',
    kyHan: '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      ...HON_NHAN_NEN_CO_BAN_Q11,
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '五合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_HOP },
    ],
    dieuKienKy: HON_NHAN_KY_CO_BAN_Q11,
  },
  {
    maMucNguon: 'Q11:SECTION_26',
    tieuDeHan: '納采問名',
    trangHanMoDau: '13b',
    trangViet: 851,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜',
    kyHan: '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: HON_NHAN_NEN_CO_BAN_Q11,
    dieuKienKy: HON_NHAN_KY_CO_BAN_Q11,
  },
  {
    // Hán Q11 WYG_011-11a: 16 Yi/16 Ji includes 月厭.
    // Việt Q11 p849/PDF856 omits 月厭; Q10 Việt p806 and
    // Q10 Hán 月厭 independently prohibit royal travel.
    maMucNguon: 'Q11:SECTION_19',
    tieuDeHan: '行幸遣使(出行同/)',
    tenHanMucHienThi: '行幸遣使',
    trangHanMoDau: '11a',
    trangViet: 849,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日驛馬天馬建日吉期天喜開日',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 10),
      { chuHan: '驛馬', loai: 'YEU_TO', maYeuTo: MaYeuTo.DICH_MA },
      { chuHan: '天馬', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_MA },
      { chuHan: '建日', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
      { chuHan: '吉期', loai: 'YEU_TO', maYeuTo: MaYeuTo.CAT_KY },
      { chuHan: '天喜', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_HY },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '天賊', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_TAC },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
      { chuHan: '巳日', loai: 'CHI_NGAY', chi: DiaChi.TI },
    ],
  },
  {
    // Hán Q11 WYG_011-14a / Việt T1 p851 PDF858. The original
    // 不將 Yi is Q4 陰陽不將 (12×60 CanChi), not an invented
    // lucky-day override. 亥日 final Ji is a fixed branch day.
    maMucNguon: 'Q11:SECTION_27',
    tieuDeHan: '嫁娶',
    trangHanMoDau: '14a',
    trangViet: 851,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願三合天喜六合不將',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭厭對大時天吏四廢四忌四窮五墓往亡八專亥日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 6),
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '天喜', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_HY },
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '不將', loai: 'YEU_TO', maYeuTo: MaYeuTo.BAT_TUONG },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '厭對', loai: 'YEU_TO', maYeuTo: MaYeuTo.YEM_DOI },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四忌', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KY },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
      { chuHan: '八專', loai: 'YEU_TO', maYeuTo: MaYeuTo.BAT_CHUYEN },
      { chuHan: '亥日', loai: 'CHI_NGAY', chi: DiaChi.HOI },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_28',
    tieuDeHan: '進人口',
    trangHanMoDau: '14a',
    trangViet: 851,
    nenHan: '宜天願民日三合滿日收日六合天倉',
    kyHan: '忌月破平日死神閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四窮五墓九空往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '天倉', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_THUONG },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '四窮', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_CUNG },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '九空', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHONG },
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
    ],
  },
  {
    // Hán WYG_011-14b, Việt I printed p852/PDF859.
    // 般移(移徙同/) is one heading and one current DI_CHUYEN vertical.
    // Distinct 驛馬 (Q6) and 天馬 (Q6) Yi, never an alias.
    maMucNguon: 'Q11:SECTION_29',
    tieuDeHan: '般移(移徙同/)',
    tenHanMucHienThi: '般移',
    trangHanMoDau: '14b',
    trangViet: 852,
    nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日驛馬天馬成日開日',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓歸忌往亡',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      ...NGUON_NEN_HANH_CHINH_CHUNG_Q11.slice(0, 9),
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '驛馬', loai: 'YEU_TO', maYeuTo: MaYeuTo.DICH_MA },
      { chuHan: '天馬', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_MA },
      { chuHan: '成日', loai: 'TRUC', truc: ThapNhiTruc.THANH },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '歸忌', loai: 'YEU_TO', maYeuTo: MaYeuTo.QUY_KY },
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_30',
    tieuDeHan: '遠迴',
    trangHanMoDau: '15a',
    trangViet: 852,
    nenHan: null,
    kyHan: '忌月厭歸忌',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [],
    dieuKienKy: [
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '歸忌', loai: 'YEU_TO', maYeuTo: MaYeuTo.QUY_KY },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_31',
    tieuDeHan: '安牀',
    trangHanMoDau: '15a',
    trangViet: 852,
    nenHan: '宜危日',
    kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [{ chuHan: '危日', loai: 'TRUC', truc: ThapNhiTruc.NGUY }],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '申日', loai: 'CHI_NGAY', chi: DiaChi.THAN },
    ],
  },
  {
    // Hán WYG_011-15b / Việt T1 p853, PDF860: exactly five Yi and
    // one Ji. 伏社日 has an original Q12 source-order disagreement;
    // do NOT convert the legacy Phục/Xã factor into a Q11 day oracle.
    maMucNguon: 'Q11:SECTION_33',
    tieuDeHan: '沐浴',
    trangHanMoDau: '15b',
    trangViet: 853,
    nenHan: '宜除日解神除神亥子日',
    kyHan: '忌伏社日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '除日', loai: 'TRUC', truc: ThapNhiTruc.TRU },
      { chuHan: '解神', loai: 'YEU_TO', maYeuTo: MaYeuTo.GIAI_THAN },
      { chuHan: '除神', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
      { chuHan: '亥子日', loai: 'CHI_NGAY', chi: DiaChi.HOI },
      { chuHan: '子日', loai: 'CHI_NGAY', chi: DiaChi.TY },
    ],
    dieuKienKy: [{ chuHan: '伏社', loai: 'YEU_TO', maYeuTo: MaYeuTo.PHUC_XA }],
  },
  {
    maMucNguon: 'Q11:SECTION_37',
    tieuDeHan: '療目',
    trangHanMoDau: '16b',
    trangViet: 854,
    nenHan: null,
    kyHan: '忌閉日',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [],
    dieuKienKy: [{ chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE }],
  },
  {
    maMucNguon: 'Q11:SECTION_38',
    tieuDeHan: '針刺',
    trangHanMoDau: '16b',
    trangViet: 854,
    nenHan: null,
    kyHan: '忌血支血忌',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [],
    dieuKienKy: [
      { chuHan: '血支', loai: 'YEU_TO', maYeuTo: MaYeuTo.HUYET_CHI },
      { chuHan: '血忌', loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SECTION_38:血忌' },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_47',
    tieuDeHan: '鼓鑄',
    trangHanMoDau: '19b',
    trangViet: 856,
    nenHan: null,
    kyHan: '忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '九焦', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHAM },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_48',
    tieuDeHan: '苫蓋',
    trangHanMoDau: '19b',
    trangViet: 856,
    nenHan: null,
    kyHan: '忌天火午日',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [],
    dieuKienKy: [
      // Q10 WYG_010-40b: 災煞(天火/) 又為天火忌苫葢.
      // Q6 WYG_006-12b..16a: the monthly day factor is 災煞,
      // NOT Q3's annual spatial Tai Sát.
      { chuHan: '天火', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '午日', loai: 'CHI_NGAY', chi: DiaChi.NGO },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_59',
    tieuDeHan: '掃舍宇',
    trangHanMoDau: '22b',
    trangViet: 859,
    nenHan: '宜除日除神',
    kyHan: '忌無',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '除日', loai: 'TRUC', truc: ThapNhiTruc.TRU },
      { chuHan: '除神', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_LY },
    ],
    dieuKienKy: [],
  },
  {
    // Việt T1 p861/PDF868 and Hán WYG_011-24b..25a: all 13 Yi
    // and 13 Ji, with 母倉 Q5 土王後 still UNKNOWN on any date.
    maMucNguon: 'Q11:SECTION_69',
    tieuDeHan: '牧養',
    trangHanMoDau: '24b',
    trangViet: 861,
    nenHan: '宜天徳月徳天徳合月徳合天赦母倉天願月恩四相時徳民日開日五富',
    kyHan: '忌月破平日死神劫煞災煞月煞月刑月害月厭大時天吏四廢五墓',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '天徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC },
      { chuHan: '月徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC },
      { chuHan: '天徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC_HOP },
      { chuHan: '月徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC_HOP },
      { chuHan: '天赦', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_XA },
      { chuHan: '母倉', loai: 'YEU_TO', maYeuTo: MaYeuTo.MAU_THUONG },
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '月恩', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_AN },
      { chuHan: '四相', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_TUONG },
      { chuHan: '時徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THOI_DUC },
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
    ],
  },
  {
    // Việt T1 p861–862/PDF868–869 and Hán WYG_011-25a: all 13 Yi
    // and 13 Ji, with 母倉 Q5 土王後 still UNKNOWN on any date.
    maMucNguon: 'Q11:SECTION_70',
    tieuDeHan: '納畜',
    trangHanMoDau: '25a',
    trangViet: 861,
    nenHan: '宜天徳月徳天徳合月徳合天赦母倉天願民日三合收日六合五富天倉',
    kyHan: '忌月破平日死神劫煞災煞月煞月刑月害月厭大時天吏四廢五墓',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '天徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC },
      { chuHan: '月徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC },
      { chuHan: '天徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC_HOP },
      { chuHan: '月徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC_HOP },
      { chuHan: '天赦', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_XA },
      { chuHan: '母倉', loai: 'YEU_TO', maYeuTo: MaYeuTo.MAU_THUONG },
      { chuHan: '天願', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_NGUYEN },
      { chuHan: '民日', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAN_NHAT },
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '六合', loai: 'YEU_TO', maYeuTo: MaYeuTo.LUC_HOP },
      { chuHan: '五富', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_PHU },
      { chuHan: '天倉', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_THUONG },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
    ],
  },
  {
    // Q11 Hán WYG_011-21b / Việt T1 printed p858, PDF865.
    // Original has 1 Yi Khai and 21 Ji. 死神 vs 死氣 and 土府
    // vs 土符 are different factors; 土王用事後 is AFTER, UNKNOWN.
    maMucNguon: 'Q11:SECTION_55',
    tieuDeHan: '修置産室',
    trangHanMoDau: '21b',
    trangViet: 858,
    nenHan: '宜開日',
    kyHan:
      '忌月建土府月破平日死神收日閉日劫煞災煞月煞月刑月害月厭大時天吏死氣四廢五墓土符地囊土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [{ chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI }],
    dieuKienKy: [
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH },
      { chuHan: '死神', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月害', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HAI },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '大時', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '天吏', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_LAI },
      { chuHan: '死氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_KHI },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '五墓', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGU_MO },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_55:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Q11 Hán WYG_011-22a + Việt T1 printed p859/PDF866.
    // 土王用事後 is AFTER Thổ Vượng, not Q1's DURING calendar flag.
    maMucNguon: 'Q11:SECTION_57',
    tieuDeHan: '安碓磑',
    trangHanMoDau: '22a',
    trangViet: 859,
    nenHan: '宜三合開日',
    kyHan: '忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '三合', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAM_HOP },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
    dieuKienKy: [
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_57:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Hán WYG_011-22a / Việt T1 printed p859/PDF866. 止忌補垣
    // is a SUBACTIVITY scope, not a thirteenth Ji or blanket prohibition.
    // The 12th Ji 土王用事後 is AFTER Q1's DURING period, UNKNOWN.
    maMucNguon: 'Q11:SECTION_58',
    tieuDeHan: '補垣塞穴',
    trangHanMoDau: '22a',
    trangViet: 859,
    nenHan: '宜滿日閉日',
    kyHan: '忌月破劫煞災煞月煞月刑月厭四廢九坎土府土符地囊土王用事後止忌補垣',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      { chuHan: '滿日', loai: 'TRUC', truc: ThapNhiTruc.MAN },
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE },
    ],
    dieuKienKy: [
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '九坎', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHAM },
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_58:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Hán WYG_011-23a / Việt I p859, PDF866. Original Q11
    // 土王用事後 is AFTER, not Q1's 18 days DURING Thổ Vượng.
    maMucNguon: 'Q11:SECTION_61',
    tieuDeHan: '平治道塗',
    trangHanMoDau: '23a',
    trangViet: 859,
    nenHan: '宜平日',
    kyHan: '忌土府月厭土符地囊土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [{ chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH }],
    dieuKienKy: [
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_61:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Hán Q11 WYG_011-22b..23a has 1 Yi 平日, 11 Ji; Việt I
    // p859/PDF866 omits the Yi line completely. This exact discrepancy
    // is already locked in Q11_TRANG_TRI_TUONG_VIET_THIEU_BINH_NHAT.
    // Hán Q10 WYG_010-19a independently confirms 宜修飾垣墻平治道塗.
    // NEVER fabricate Vietnamese Yi provenance; only the §60 Yi can
    // use precisely these TWO Hán ref witnesses; 11 Ji remain bilingual.
    maMucNguon: 'Q11:SECTION_60',
    tieuDeHan: '修飾垣墻',
    trangHanMoDau: '22b',
    trangViet: 859,
    nenHan: '宜平日',
    kyHan: '忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [{ chuHan: '平日', loai: 'TRUC', truc: ThapNhiTruc.BINH }],
    dieuKienKy: [
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '四廢', loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_PHE },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_60:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Original Hán WYG_011-23a spells the heading with 壊, while
    // older legacy/Q10 text often has 壞. One Q11 source identity.
    // Last Ji 土王用事後 is AFTER Q1's period, deliberately UNKNOWN.
    maMucNguon: 'Q11:SECTION_62',
    tieuDeHan: '破屋壊垣',
    trangHanMoDau: '23a',
    trangViet: 860,
    nenHan: '宜月破',
    kyHan: '忌月建土府劫煞災煞月煞月刑月厭土符地囊土王用事後',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [{ chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA }],
    dieuKienKy: [
      { chuHan: '月建', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_KIEN },
      { chuHan: '土府', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU },
      { chuHan: '劫煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.KIEP_SAT },
      { chuHan: '災煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.TAI_SAT },
      { chuHan: '月煞', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT },
      { chuHan: '月刑', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_HINH },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '土符', loai: 'YEU_TO', maYeuTo: MaYeuTo.THO_PHU_TIN },
      { chuHan: '地囊', loai: 'YEU_TO', maYeuTo: MaYeuTo.DIA_NANG },
      {
        chuHan: '土王用事後',
        loai: 'THO_VUONG',
        maDieuKienNguon: 'Q11:SECTION_62:AFTER_EARTH_REIGN',
      },
    ],
  },
  {
    // Hán WYG_011-23b / Việt T1 p860, PDF867. The seasonal
    // interval and 危/午/申 form ONE joined Yi, not three unguarded days.
    // Q11 生氣 still lacks an independently locked source-day oracle.
    maMucNguon: 'Q11:SECTION_63',
    tieuDeHan: '伐木',
    trangHanMoDau: '23b',
    trangViet: 860,
    nenHan: '宜立冬後立春前危日午日申日',
    kyHan: '忌月建月破月厭生氣',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      {
        chuHan: '立冬後立春前危日午日申日',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_63:WINDOW_AND_OFFICER_BRANCHES',
      },
    ],
    dieuKienKy: [
      { chuHan: '月建', loai: 'TRUC', truc: ThapNhiTruc.KIEN },
      { chuHan: '月破', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_PHA },
      { chuHan: '月厭', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_YEM },
      { chuHan: '生氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.SINH_KHI },
    ],
  },
  {
    // Hán WYG_011-23b, Việt T1 p860/PDF867. One seasonal
    // conjunctive Yi clause, NOT independent Yi for 執/危/收 days.
    // Existing q11-seasonal-source-interval proves only the time window.
    maMucNguon: 'Q11:SECTION_65',
    tieuDeHan: '畋獵',
    trangHanMoDau: '23b',
    trangViet: 860,
    nenHan: '宜霜降後立春前執日危日收日',
    kyHan: '忌天徳月徳天徳合月徳合天赦生氣往亡',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      {
        chuHan: '霜降後立春前執日危日收日',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_65:WINDOW_AND_OFFICERS',
      },
    ],
    dieuKienKy: [
      { chuHan: '天徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC },
      { chuHan: '月徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC },
      { chuHan: '天徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC_HOP },
      { chuHan: '月徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC_HOP },
      { chuHan: '天赦', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_XA },
      { chuHan: '生氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.SINH_KHI },
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
    ],
  },
  {
    // Hán WYG_011-24a, Việt T1 p860–861/PDF867–868:
    // the entire 雨水後立夏前 and 執/危/收 Yi is ONE seasonal conjunction.
    // Q11 original has 12 Ji; 生氣 remains UNKNOWN in source-day admission.
    maMucNguon: 'Q11:SECTION_66',
    tieuDeHan: '取魚',
    trangHanMoDau: '24a',
    trangViet: 860,
    nenHan: '宜雨水後立夏前執日危日收日',
    kyHan: '忌天徳月徳天徳合月徳合天赦生氣招搖咸池八風九坎往亡觸水龍',
    phepBienDich: 'VAN_BAN_KHONG_VERTICAL',
    dieuKienNen: [
      {
        chuHan: '雨水後立夏前執日危日收日',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_66:WINDOW_AND_OFFICERS',
      },
    ],
    dieuKienKy: [
      { chuHan: '天徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC },
      { chuHan: '月徳', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC },
      { chuHan: '天徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_DUC_HOP },
      { chuHan: '月徳合', loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_DUC_HOP },
      { chuHan: '天赦', loai: 'YEU_TO', maYeuTo: MaYeuTo.THIEN_XA },
      { chuHan: '生氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.SINH_KHI },
      { chuHan: '招搖', loai: 'YEU_TO', maYeuTo: MaYeuTo.CHIEU_DIEU },
      { chuHan: '咸池', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '八風', loai: 'YEU_TO', maYeuTo: MaYeuTo.BAT_PHONG },
      { chuHan: '九坎', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHAM },
      { chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG },
      { chuHan: '觸水龍', loai: 'YEU_TO', maYeuTo: MaYeuTo.XUC_THUY_LONG },
    ],
  },
  {
    maMucNguon: 'Q11:SECTION_64',
    tieuDeHan: '捕捉',
    trangHanMoDau: '23b',
    trangViet: 860,
    nenHan: '宜執日收日',
    kyHan: '忌往亡',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [
      { chuHan: '執日', loai: 'TRUC', truc: ThapNhiTruc.CHAP },
      { chuHan: '收日', loai: 'TRUC', truc: ThapNhiTruc.THU },
    ],
    dieuKienKy: [{ chuHan: '往亡', loai: 'YEU_TO', maYeuTo: MaYeuTo.VANG_VONG }],
  },
  {
    maMucNguon: 'Q11:SECTION_67',
    tieuDeHan: '乘船渡水',
    trangHanMoDau: '24a',
    trangViet: 861,
    nenHan: null,
    kyHan: '忌招搖咸池八風九坎觸水龍',
    phepBienDich: 'RULE_GOC',
    dieuKienNen: [],
    dieuKienKy: [
      { chuHan: '招搖', loai: 'YEU_TO', maYeuTo: MaYeuTo.CHIEU_DIEU },
      { chuHan: '咸池', loai: 'YEU_TO', maYeuTo: MaYeuTo.DAI_THOI },
      { chuHan: '八風', loai: 'YEU_TO', maYeuTo: MaYeuTo.BAT_PHONG },
      { chuHan: '九坎', loai: 'YEU_TO', maYeuTo: MaYeuTo.CUU_KHAM },
      { chuHan: '觸水龍', loai: 'YEU_TO', maYeuTo: MaYeuTo.XUC_THUY_LONG },
    ],
  },
]);

export type TrangThaiMenhDeNguonQ11 =
  | 'DA_KHOA_MENH_DE_TRONG_NGAY'
  | 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET'
  | 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO';

export type MenhDeDaDoiChieuGocQ11 = MenhDeGocQ11 & {
  ketQuaDieuKien: KetQuaDieuKienNguon;
  /** Only for 兵福/兵寶: Q4 position is verifiable; Q11 military Yi remains UNKNOWN. */
  viTriNguonQ4?: Readonly<ViTriGocQuanSuQ4>;
  /** Narrow Q5 four-season branch position only, never Q11 Yi. */
  chiMuaNguonMauThuongQ5?: Readonly<ChiTheoMuaMauThuongQ5>;
};

export interface ChungNhanTronMenhDeNguonQ11 {
  maMucNguon: string;
  tenHan: string;
  trangHanMoDau: string;
  trangViet: number;
  chuHanNen: string | null;
  chuHanKy: string;
  cacMenhDeNen: readonly MenhDeDaDoiChieuGocQ11[];
  cacMenhDeKy: readonly MenhDeDaDoiChieuGocQ11[];
  soMenhDeKyGoc: number;
  daKhoaVanBanHaiChungBan: true;
  /** True means original Q11 source conditions evaluated for entire civil day.
   *  It NEVER means Q10 annotated Yi/Ji or a safe/selectable day. */
  trangThai: TrangThaiMenhDeNguonQ11;
  daKhoaToanBoMucQ11TrongNgay: boolean;
  duocKetLuanNgay: false;
}

export interface BoiCanhChungNhanGocQ11 {
  chiThangTheoTiet: DiaChi;
  tietKhiDoiChiThangTrongNgay: readonly unknown[];
  canChiNgay: Readonly<CanChi>;
  /** Canonical ONE factor pass reused from the same Q10/Q11 day bundle. */
  yeuTo?: readonly YeuToNgay[];
  ngayAm?: Readonly<ChungCuNgayAmQ11>; // SAME local sóc-derived calendar witness; no new lunar engine
  /** Negative-only proof from the SAME Q1 solar terms and Q4 month/officer; never a positive Yi. */
  phuDinhNghiMuaVuQ11?: readonly ChungCuPhuDinhNghiMuaVuQ11[];
  /** Very broad, negative-only Q12 date envelopes, NEVER a proved 伏社 Ji. */
  phuDinhPhucXaQ12?: Readonly<ChungCuPhuDinhPhucXaQ12>;
  /** Q10 朔弦朢 is a negative-only broad ±3 local-civil-day phase envelope. */
  phuDinhKyPhaQ10?: Readonly<ChungCuPhaTrangQ10Q11AmTinh>;
}

/** Verify both a positive and a NEGATIVE factor predicate from source
 * tables, never by assuming a missing factor means false. */
function chungNhanDungYeuToNguon(
  code: MaYeuTo,
  context: BoiCanhChungNhanGocQ11 | undefined,
): boolean | undefined {
  if (!context?.yeuTo) return undefined;
  const { chiThangTheoTiet, canChiNgay, yeuTo } = context;
  const found = yeuTo.filter((x) => x.ma === code);
  if (found.length > 1) throw new Error('Q11 trùng yếu tố khi chứng nhận toàn mệnh đề nguồn');

  if (code === MaYeuTo.DU_HOA) {
    // Q6 遊禍: 正月起巳逆行四孟, monthly one-of-four孟 sequence.
    // Hán WYG_006-22b..23a, Việt T1 p499; independent 12-month
    // oracle pinned in sources/han-q6-oracle.spec.ts.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    const entries = spec?.danhMuc.filter((x) => x.ma === code);
    const entry = entries?.[0];
    if (
      !spec ||
      spec.quyen !== 6 ||
      spec.tenHan !== '遊禍' ||
      entries?.length !== 1 ||
      entry?.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === '遊禍') ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 499,
      ) ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('WYG_006-22b..23a'),
      )
    )
      throw new Error('Q11 §32 遊禍 không có đủ nguồn Q6 499/Hán 22b song bản');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §32 遊禍 trái bảng tháng–chi Q6');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.O_PHE || code === MaYeuTo.O_PHE_DOI) {
    // Q5 鳴吠 exactly THIRTEEN CanChi (burial §72), while
    // Q5 鳴吠對 exactly ELEVEN CanChi (reinterment §73). NEVER
    // alias the two original Lập thành corrected source tables.
    // (Việt T1 p470 + Hán Q5 起例/立成), not popular older ten-day
    // lists. Q11 §73 ONE Yi uses this independent fixed table.
    const entry = code === MaYeuTo.O_PHE ? DINH_NGHIA_O_PHE : DINH_NGHIA_O_PHE_DOI;
    const origHan = code === MaYeuTo.O_PHE ? '鳴吠' : '鳴吠對';
    const expectedSize = code === MaYeuTo.O_PHE ? 13 : 11;
    if (
      entry.ma !== code ||
      entry.canChiNgay.length !== expectedSize ||
      entry.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === origHan) ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 470,
      ) ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('Q5 起例/立成'),
      ) ||
      entry.canChiNgay.some((pair, i) =>
        entry.canChiNgay.some(
          (other, j) => i !== j && pair.can === other.can && pair.chi === other.chi,
        ),
      )
    )
      throw new Error('Q11 §72/73 鳴吠/鳴吠對 thiếu bảng 13/11 CanChi Q5 song bản');
    const expected = entry.canChiNgay.some(
      (pair) => pair.can === canChiNgay.can && pair.chi === canChiNgay.chi,
    );
    if (Boolean(found.length) !== expected)
      throw new Error('Q11 §72/73 鳴吠/鳴吠對 trái bảng 13/11 CanChi Q5 nguyên bản');
    return expected;
  }
  if (code === MaYeuTo.TRONG_NHAT) {
    // Q5 重日, exact fixed 巳亥 day branches. Not the month-based
    // 復日 (Phục nhật), even though both are original funerary Ji.
    const entry = layDinhNghiaChiNgayQ5DaKhoaQ11(code);
    if (
      !entry ||
      entry.ma !== code ||
      entry.chiNgay.length !== 2 ||
      !entry.chiNgay.includes(DiaChi.TI) ||
      !entry.chiNgay.includes(DiaChi.HOI) ||
      entry.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '重日') ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 458,
      ) ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('重日者巳亥二日'),
      )
    )
      throw new Error('Q11 §73 重日 chưa có nguồn Q5 cố định 巳亥');
    const expected = entry.chiNgay.includes(canChiNgay.chi);
    if (Boolean(found.length) !== expected)
      throw new Error('Q11 §73 重日 trái phép Q5 Chi ngày cố định');
    return expected;
  }

  if (code === MaYeuTo.DIA_HOA) {
    // Q4 地火 shares 月厭's monthly day-branch POSITION, but is
    // an independent named original factor in Q11 §68 source. Q4
    // Vietnamese p347 and Hán position table are separately verified.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    const entries = spec?.danhMuc.filter((x) => x.ma === code);
    const entry = entries?.[0];
    if (
      !spec ||
      spec.quyen !== 4 ||
      spec.tenHan !== '地火' ||
      entries?.length !== 1 ||
      entry?.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '地火') ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 347,
      ) ||
      !entry.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §68 地火 thiếu bảng riêng Q4 Việt 347/Hán');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §68 地火 không khớp bảng Q4');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.DICH_MA) {
    // Original Q6 驛馬 (Việt I p481, source-month table) is distinct
    // from 天馬: first spring month 驛馬=申 vs 天馬=午. One Q6 oracle
    // from factor-definitions and separate 12x12 source scan.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const doc = layDacTaYeuToThangDaKhoaQ11(code);
    const entry = doc?.danhMuc.filter((x) => x.ma === code)?.[0];
    if (
      !doc ||
      doc.quyen !== 6 ||
      doc.tenHan !== '驛馬' ||
      doc.danhMuc.filter((x) => x.ma === code).length !== 1 ||
      !entry ||
      entry.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.quyen === 6 && ref.daXacMinh && ref.tenGoc === '驛馬') ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 481,
      ) ||
      !entry.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §29 驛馬 thiếu bảng Q6 song bản Việt 481');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(doc, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §29 驛馬 sai bảng tháng–chi Q6 nguyên bản');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THIEN_MA) {
    // Original Q6 天馬 正月起午順行六陽辰 (Việt I p532).
    // Twelve monthly-branch positions have an independent 12x12
    // original oracle in moving-factors.spec.ts. NOT 驛馬,
    // whose first spring month is 申, not 天馬's 午.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = DINH_NGHIA_THIEN_MA;
    if (
      source.ma !== code ||
      source.nguon.length !== 2 ||
      !source.nguon.every((ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === '天馬') ||
      !source.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 532,
      ) ||
      !source.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §29 天馬 không có bảng Q6 song bản trang 532');
    const expected = source.chiNgayTheoChiThang[chiThangTheoTiet];
    if (!expected || expected.length !== 1) throw new Error('Q11 §29 天馬 không đủ bảng 12 tháng');
    const correct = expected.includes(canChiNgay.chi);
    if (Boolean(found.length) !== correct)
      throw new Error('Q11 §29 天馬 trái bảng Q6 tháng–chi nguyên bản');
    return correct;
  }

  if (code === MaYeuTo.BAT_TUONG) {
    // Q4 陰陽不將 / 不將: original full 12-month × CanChi sets,
    // Việt I p356–358 / Hán Q4. Q10 wedding prioritization is
    // a different source issue and not covered by this Yi leaf.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaTapCanChiTheoChiThangQ11(code);
    if (!source || source.quyen !== 4 || source.tenHan !== '陰陽不將')
      throw new Error('Q11 §27 不將 thiếu bảng CanChi Q4 song bản');
    const proof = kiemTraTapCanChiTheoChiThangQ11(source, yeuTo, chiThangTheoTiet, canChiNgay);
    if (!proof.daKhoaNguon) throw new Error('Q11 §27 不將 Q4 không khớp bảng gốc');
    // SAME printed Q4 book first lists June 戊午 among 不將, then
    // explicitly prohibits it as 逐陣 (WYG_004-54a, VN p358-359).
    // Q4 WYG_004-53b also has 13 August pairs vs 15 in Việt p358:
    // 癸己/Quý Tị plus two VN-only 庚辰/庚午. A raw matching
    // factor is therefore not enough to certify source Yi in these
    // 4 special cells: leave the individual predicate UNKNOWN.
    // Do NOT delete source table rows or invent a Q10 exception verdict.
    if (nguonBatTuongQ4ChuaDuPhepNoiNen(chiThangTheoTiet, canChiNgay.can, canChiNgay.chi)) {
      if (!proof.coYeuTo) throw new Error('Q4 Bất Tương không còn khớp bản gốc ngoại lệ');
      return undefined;
    }
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.YEM_DOI) {
    // Q4 厭對 (Việt I p353) is the opposite monthly-position
    // table to 月厭. Two original Ji names are NOT one Ji.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    const defs = source?.danhMuc.filter((x) => x.ma === code);
    const def = defs?.[0];
    if (
      !source ||
      source.quyen !== 4 ||
      source.tenHan !== '厭對' ||
      defs?.length !== 1 ||
      !def ||
      def.nguon.length !== 2 ||
      !def.nguon.every((ref) => ref.quyen === 4 && ref.tenGoc === '厭對' && ref.daXacMinh) ||
      !def.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 353,
      ) ||
      !def.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §27 厭對 thiếu bảng Q4 song bản p353');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §27 厭對 trái bảng Q4');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THIEN_VU) {
    // Q4 天巫 is exactly the 滿-day officer shared position (Việt
    // I p308), independently proven in the Q4 source table. NOT an
    // extra Q6 monthly spirit or an absence-as-negative test.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToTrucDaKhoaQ11(code);
    const entries = spec?.danhMuc.filter((x) => x.ma === code);
    const entry = entries?.[0];
    if (
      !spec ||
      spec.quyen !== 4 ||
      spec.tenHan !== '天巫' ||
      entries?.length !== 1 ||
      entry?.viTri.length !== 1 ||
      entry.viTri[0]?.truc !== ThapNhiTruc.MAN ||
      entry.viTri[0]?.chiThangApDung ||
      entry.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '天巫') ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 308,
      ) ||
      !entry.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §1 天巫 chưa có bảng nguồn Trực Mãn Q4 p308');
    const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §1 天巫 trái bảng Q4 Trực Mãn');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.THIEN_CAU) {
    // Q4 天狗 only 申-month 戌-day; eleven OTHER months have NO
    // Tian Gou position. This is the original Q4 oracle, not a generic
    // every-month 滿日 Ji; both true and false have independent proof.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    const entries = spec?.danhMuc.filter((x) => x.ma === code);
    const entry = entries?.[0];
    if (
      !spec ||
      spec.quyen !== 4 ||
      spec.tenHan !== '天狗' ||
      entries?.length !== 1 ||
      entry?.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '天狗') ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 311,
      ) ||
      !entry.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) ||
      entry.chiNgayTheoChiThang[DiaChi.THAN]?.length !== 1 ||
      entry.chiNgayTheoChiThang[DiaChi.THAN][0] !== DiaChi.TUAT ||
      DIA_CHI_THEO_THU_TU.some(
        (m) => m !== DiaChi.THAN && entry.chiNgayTheoChiThang[m].length !== 0,
      )
    )
      throw new Error('Q11 §1 天狗 thiếu bảng Q4 申月戌日, 11 tháng khác trống');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §1 天狗 trái nguồn tháng–Chi Q4');
    return proof.coYeuTo;
  }
  if (
    code === MaYeuTo.PHO_HO ||
    code === MaYeuTo.PHUC_SINH ||
    code === MaYeuTo.THANH_TAM ||
    code === MaYeuTo.ICH_HAU ||
    code === MaYeuTo.TUC_THE
  ) {
    // Five SEPARATE Q6 ritual source oracles, not one fabricated star
    // and not the Vietnamese omission of 福生 in Q11 p844.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected: Readonly<
      Record<
        MaYeuTo.PHO_HO | MaYeuTo.PHUC_SINH | MaYeuTo.THANH_TAM | MaYeuTo.ICH_HAU | MaYeuTo.TUC_THE,
        { han: string; page: number; anchor: string }
      >
    > = {
      [MaYeuTo.PHO_HO]: { han: '普䕶', page: 516, anchor: 'WYG_006-39b..40a' },
      [MaYeuTo.PHUC_SINH]: { han: '福生', page: 517, anchor: 'WYG_006-40b..41a' },
      [MaYeuTo.THANH_TAM]: { han: '聖心', page: 518, anchor: 'WYG_006-41b..42a' },
      [MaYeuTo.ICH_HAU]: { han: '益後', page: 520, anchor: 'WYG_006-43b..44a' },
      [MaYeuTo.TUC_THE]: { han: '續世', page: 522, anchor: 'WYG_006-44b..45a' },
    };
    const target = expected[code];
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    const entries = spec?.danhMuc.filter((x) => x.ma === code);
    const entry = entries?.[0];
    if (
      !spec ||
      spec.quyen !== 6 ||
      spec.tenHan !== target.han ||
      entries?.length !== 1 ||
      entry?.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === target.han) ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === target.page,
      ) ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes(target.anchor),
      )
    )
      throw new Error('Q11 §1 Q6 ritual ' + target.han + ' thiếu chứng bản Việt–Hán riêng');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §1 Q6 ritual ' + target.han + ' trái bảng gốc');
    return proof.coYeuTo;
  }

  if (
    code === MaYeuTo.TAM_HOP ||
    code === MaYeuTo.LUC_HOP ||
    code === MaYeuTo.NGU_PHU ||
    code === MaYeuTo.NGUYET_HAI
  ) {
    // Q6 monthly positions: 三合 (2 branches), 六合, 五富 and 月害.
    // These are four distinct original names and month→day oracles,
    // not interchangeable with officers or legacy activity decisions.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected: Readonly<
      Record<
        MaYeuTo.TAM_HOP | MaYeuTo.LUC_HOP | MaYeuTo.NGU_PHU | MaYeuTo.NGUYET_HAI,
        { han: string; page: number }
      >
    > = {
      [MaYeuTo.TAM_HOP]: { han: '三合', page: 476 },
      [MaYeuTo.LUC_HOP]: { han: '六合', page: 502 },
      [MaYeuTo.NGU_PHU]: { han: '五富', page: 506 },
      [MaYeuTo.NGUYET_HAI]: { han: '月害', page: 494 },
    };
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    const definitions = spec?.danhMuc.filter((x) => x.ma === code);
    const original = definitions?.[0];
    const source = expected[code];
    if (
      !spec ||
      spec.ma !== code ||
      spec.quyen !== 6 ||
      spec.tenHan !== source.han ||
      definitions?.length !== 1 ||
      !original ||
      original.nguon.length !== 2 ||
      !original.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === source.han,
      ) ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === source.page,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §49/50 thiếu chứng bản nguồn Q6 ' + code);
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §49/50 tháng/ngày sai oracle Q6 ' + code);
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THIEN_LAI) {
    // Q6 天吏 天吏/Trí Tử: original Vietnamese T1 p500, WYG Q6.
    // This is NOT Q5 Tianen nor a permanent stem/branch condition.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    const defs = source?.danhMuc.filter((x) => x.ma === code);
    const original = defs?.[0];
    if (
      !source ||
      source.ma !== code ||
      source.quyen !== 6 ||
      source.tenHan !== '天吏' ||
      defs?.length !== 1 ||
      !original?.tenKhac.includes('Trí Tử') ||
      original.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.quyen === 6 && ref.daXacMinh && ref.tenGoc === '天吏') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 500,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §31 Thiên Lại thiếu bảng nguồn Q6 Việt–Hán');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §31 Thiên Lại trái bảng nguồn Q6');
    }
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.TU_KY || code === MaYeuTo.TU_CUNG || code === MaYeuTo.BAT_CHUYEN) {
    // Q5 四忌 / 四窮 are CanChi day by SEASON; 八專 is a fixed
    // set of 5 complete CanChi days, readable even at a solar Jie.
    if (code !== MaYeuTo.BAT_CHUYEN && context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected: Readonly<
      Record<
        MaYeuTo.TU_KY | MaYeuTo.TU_CUNG | MaYeuTo.BAT_CHUYEN,
        { han: string; page: number; method: string }
      >
    > = {
      [MaYeuTo.TU_KY]: { han: '四忌', page: 440, method: 'CAN_CHI_THEO_MUA' },
      [MaYeuTo.TU_CUNG]: { han: '四窮', page: 440, method: 'CAN_CHI_THEO_MUA' },
      [MaYeuTo.BAT_CHUYEN]: { han: '八專', page: 453, method: 'CAN_CHI_CO_DINH' },
    };
    const spec = layDacTaCanChiQ5DaKhoaQ11(code);
    const source = expected[code];
    if (
      !spec ||
      spec.ma !== code ||
      spec.tenHan !== source.han ||
      spec.loai !== source.method ||
      spec.dinhNghia.nguon.length !== 2 ||
      !spec.dinhNghia.nguon.every(
        (ref) => ref.quyen === 5 && ref.tenGoc === source.han && ref.daXacMinh,
      ) ||
      !spec.dinhNghia.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === source.page,
      ) ||
      !spec.dinhNghia.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §25/26 thiếu nguồn Q5 四忌/四窮/八專');
    const proof = kiemTraYeuToTheoCanChiQ5DaKhoa(spec, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon) throw new Error('Q11 §25/26 trái bảng Q5');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.NGU_MO) {
    // Q5 五墓: Vietnamese Tập I p435 explicitly gives month Dần/Mão
    // Ất Mùi, months Thìn/Mùi/Tuất/Sửu Mậu Thìn, etc.
    // This is month→FULL CanChi, not merely one branch.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaCanChiQ5DaKhoaQ11(code);
    if (
      !source ||
      source.ma !== code ||
      source.tenHan !== '五墓' ||
      source.loai !== 'CAN_CHI_THEO_CHI_THANG' ||
      source.dinhNghia.nguon.length !== 2 ||
      !source.dinhNghia.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '五墓',
      ) ||
      !source.dinhNghia.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 435,
      ) ||
      !source.dinhNghia.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §31 Ngũ Mộ thiếu bảng tháng/CanChi Q5 nguyên bản');
    }
    const proof = kiemTraYeuToTheoCanChiQ5DaKhoa(source, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §31 Ngũ Mộ không khớp CanChi Q5');
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THIEN_AN) {
    // §13 天恩 is fifteen fixed sexagenary dates, NOT a monthly Yi.
    // Việt Tập I printed p404 / PDF p411, the source circle,
    // Hán Q5 WYG_005-18b..19a lists 甲子..戊辰, 己卯..癸未,
    // 己酉..癸丑. Its truth value survives a solar-month Jie.
    const original = layDacTaNguonQ5MoRong(code);
    if (
      !original ||
      original.ma !== code ||
      original.tenHan !== '天恩' ||
      original.phuongPhap !== 'CAN_CHI_CO_DINH' ||
      original.canChiThangRequired ||
      original.dinhNghia.canChiNgay.length !== 15 ||
      original.dinhNghia.nguon.length !== 2 ||
      !original.dinhNghia.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '天恩',
      ) ||
      !original.dinhNghia.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 404,
      ) ||
      !original.dinhNghia.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §13 mất nguồn Q5 Thiên Ân 15 ngày Can Chi song bản');
    }
    const proof = kiemTraNguonQ5MoRong(original, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon || !proof.coPhepDocNgay) {
      throw new Error('Q11 §13 Thiên Ân không khớp nguyên bản Q5');
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.LUC_NGHI) {
    // Q4 六儀 is a distinct named benefit but shares source POSITION
    // with 厭對/招搖. It belongs to §24 only, not §23.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    const defs = source?.danhMuc.filter((x) => x.ma === code);
    const original = defs?.[0];
    if (
      !source ||
      source.quyen !== 4 ||
      source.tenHan !== '六儀' ||
      defs?.length !== 1 ||
      !original ||
      original.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.quyen === 4 && ref.daXacMinh && ref.tenGoc === '六儀') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 353,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §24 Lục Nghi không đủ Q4 hai chứng bản');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §24 六儀 trái bảng Q4');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.TIEU_HAO || code === MaYeuTo.DAI_HAO) {
    // Q4 小耗 is 執 (Việt p319); Q4 大耗 is 破 (p321).
    // Do NOT treat 小耗 as 四耗, a distinct seasonal CanChi Q5.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected =
      code === MaYeuTo.TIEU_HAO
        ? { han: '小耗', page: 319, officer: ThapNhiTruc.CHAP }
        : { han: '大耗', page: 321, officer: ThapNhiTruc.PHA };
    const source = layDacTaYeuToTrucDaKhoaQ11(code);
    const definitions = source?.danhMuc.filter((x) => x.ma === code);
    const original = definitions?.[0];
    if (
      !source ||
      source.quyen !== 4 ||
      source.tenHan !== expected.han ||
      definitions?.length !== 1 ||
      !original ||
      original.viTri.length !== 1 ||
      original.viTri[0]?.truc !== expected.officer ||
      original.viTri[0]?.chiThangApDung ||
      original.nguon.length !== 2 ||
      !original.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === expected.han,
      ) ||
      !original.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === expected.page,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §§51/52 小耗/大耗 thiếu nguồn vị trí Q4 hai chứng bản');
    const proof = kiemTraYeuToTheoTrucDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §§51/52 小耗/大耗 trái Q4');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.TU_HAO) {
    // Q5 四耗 (Việt p436–437) full CanChi per season;
    // a *different* source identity from Q4 小耗 or 大耗.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaNguonQ5MoRong(code);
    const original = source?.dinhNghia;
    if (
      !source ||
      source.ma !== code ||
      source.tenHan !== '四耗' ||
      source.phuongPhap !== 'CAN_CHI_THEO_MUA' ||
      !source.canChiThangRequired ||
      !original ||
      original.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '四耗') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 436,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §§51/52 四耗 thiếu Q5 CanChi theo mùa');
    const proof = kiemTraNguonQ5MoRong(source, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon || !proof.coPhepDocNgay)
      throw new Error('Q11 §§51/52 四耗 trái nguồn Q5');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.PHUC_DUC) {
    // Q4 福德 Việt p308 at the 滿 officer position. Distinct name
    // from §4 source Yi; must NOT silently turn all 滿日 into a Yi
    // for other activities.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToTrucDaKhoaQ11(code);
    const defs = spec?.danhMuc.filter((x) => x.ma === code);
    const original = defs?.[0];
    if (
      !spec ||
      spec.quyen !== 4 ||
      spec.tenHan !== '福德' ||
      defs?.length !== 1 ||
      !original ||
      original.viTri.length !== 1 ||
      original.viTri[0]?.truc !== ThapNhiTruc.MAN ||
      original.viTri[0]?.chiThangApDung ||
      original.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '福德') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 308,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §§4/5 福徳 chưa có bảng Trực Q4 song bản');
    const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §§4/5 福徳 trái Q4');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.GIAI_THAN) {
    // Q5 解神 Việt p462 / Hán WYG_005-59b..60a:
    // two adjacent months per Chi branch, not an alias of 月空.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    const defs = source?.danhMuc.filter((x) => x.ma === code);
    const original = defs?.[0];
    if (
      !source ||
      source.quyen !== 5 ||
      source.tenHan !== '解神' ||
      defs?.length !== 1 ||
      !original ||
      original.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '解神') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 462,
      ) ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('WYG_005-59b'),
      )
    )
      throw new Error('Q11 §5 解神 chưa khóa nguồn Q5 nguyên thư');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §5 解神 trái bảng Q5');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.TU_THAN) {
    // Q4 死神 p312 shares the 平日 officer position but is its
    // own original named Ji, not a replacement for §28 平日.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToTrucDaKhoaQ11(code);
    const original = spec?.danhMuc.filter((x) => x.ma === code);
    const entry = original?.[0];
    if (
      !spec ||
      spec.quyen !== 4 ||
      spec.tenHan !== '死神' ||
      original?.length !== 1 ||
      !entry ||
      entry.viTri.length !== 1 ||
      entry.viTri[0]?.truc !== ThapNhiTruc.BINH ||
      entry.viTri[0]?.chiThangApDung ||
      entry.nguon.length !== 2 ||
      !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '死神') ||
      !entry.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 312,
      ) ||
      !entry.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §28 死神 thiếu bảng Trực Q4 p312');
    const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §28 死神 trái bảng Q4');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.THIEN_THUONG || code === MaYeuTo.CUU_KHONG) {
    // 天倉 Q6 monthly day branch, 九空 Q5 monthly day branch.
    // Each retains distinct original provenance and Yi/Ji polarity.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected =
      code === MaYeuTo.THIEN_THUONG
        ? { book: 6, han: '天倉', page: 508 }
        : { book: 5, han: '九空', page: 432 };
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    const defs = source?.danhMuc.filter((x) => x.ma === code);
    const original = defs?.[0];
    if (
      !source ||
      source.quyen !== expected.book ||
      source.tenHan !== expected.han ||
      defs?.length !== 1 ||
      !original ||
      original.nguon.length !== 2 ||
      !original.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === expected.book && ref.tenGoc === expected.han,
      ) ||
      !original.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === expected.page,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §28 天倉/九空 thiếu nguồn gốc tháng Hán/Việt');
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §28 天倉/九空 trái nguồn tháng');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.CAT_KY || code === MaYeuTo.THIEN_HY) {
    // Q4 吉期 p306 is the 除日 shared-position factor;
    // Q4 天喜 p323 is the 成日 shared-position factor.
    // Both are independently oracle-tested for 12×12 day officers.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected =
      code === MaYeuTo.CAT_KY
        ? { han: '吉期', page: 306, officer: ThapNhiTruc.TRU }
        : { han: '天喜', page: 323, officer: ThapNhiTruc.THANH };
    const source = layDacTaYeuToTrucDaKhoaQ11(code);
    const defs = source?.danhMuc.filter((x) => x.ma === code);
    const original = defs?.[0];
    if (
      !source ||
      source.quyen !== 4 ||
      source.tenHan !== expected.han ||
      defs?.length !== 1 ||
      !original ||
      original.viTri.length !== 1 ||
      original.viTri[0]?.truc !== expected.officer ||
      original.viTri[0]?.chiThangApDung ||
      original.nguon.length !== 2 ||
      !original.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === expected.han,
      ) ||
      !original.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === expected.page,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 §10 thiếu bảng Trực Q4 吉期/天喜');
    const proof = kiemTraYeuToTheoTrucDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §10 Cát Kỳ/Thiên Hỷ trái bảng Q4');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.HUYET_CHI) {
    // Q4 Bế = 血支; Vietnamese T1 p329–330 and Han Q10 閉日(血支).
    // Do not take a midday false on a changing Jie as full-day innocence.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const original = layDacTaYeuToTrucDaKhoaQ11(code);
    const definitions = original?.danhMuc.filter((entry) => entry.ma === code);
    const source = definitions?.[0];
    if (
      !original ||
      original.quyen !== 4 ||
      original.tenHan !== '血支' ||
      definitions?.length !== 1 ||
      source?.viTri.length !== 1 ||
      source.viTri[0]?.truc !== ThapNhiTruc.BE ||
      source.viTri[0]?.chiThangApDung ||
      source.nguon.length !== 2 ||
      !source.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '血支') ||
      !source.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 329,
      ) ||
      !source.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §38 không khóa được Q4 血支/閉日 từ hai chứng bản');
    }
    const known = tinhThapNhiTruc(chiThangTheoTiet, canChiNgay.chi) === ThapNhiTruc.BE;
    if (
      (found.length === 1) !== known ||
      (found[0] && JSON.stringify(found[0].nguon) !== JSON.stringify(source.nguon))
    ) {
      throw new Error('Q11 §38 血支 không khớp dữ kiện Q4 của cùng ngày');
    }
    return known;
  }

  if (code === MaYeuTo.NGUYET_PHA) {
    // §47 月破 is monthly Q20 opposition, NEVER the Q4 fixed officer
    // registry or automatic Q10 exception. Việt T2 p311 (PDF p312)
    // explicitly lists month Dần 日申; Hán Q20 WYG_019-2a.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaNguyetPhaLienQuyenQ11(code);
    if (
      !source ||
      source.tenHan !== '月破' ||
      source.phuongPhap !== 'CHONG_CHI_THANG_THEO_NGUYET_BIEU'
    ) {
      throw new Error('Q11 §47 mất bảng 月破 Q20 độc lập với phép cân Q10');
    }
    const proof = kiemTraNguyetPhaTheoNguyetBieuQ20(
      source,
      yeuTo,
      chiThangTheoTiet,
      canChiNgay.chi,
    );
    if (!proof.daKhoaNguon) throw new Error('Q11 §47 Nguyệt Phá không đủ Q10/Q20 song bản');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.TU_PHE) {
    // §47 四廢: Q5 Việt I p439 / WYG_005-42a, two exact
    // CanChi per season. Not a simple month branch or negative via
    // missing factor. Unknown on any changing month/season Jie.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaCanChiQ5DaKhoaQ11(code);
    if (
      !source ||
      source.tenHan !== '四廢' ||
      source.loai !== 'TAP_CAN_CHI_THEO_MUA' ||
      source.dinhNghia.nguon.length !== 2 ||
      !source.dinhNghia.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 439,
      ) ||
      !source.dinhNghia.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §47 Tứ Phế thiếu bảng 4 mùa Q5 Việt–Hán');
    }
    const proof = kiemTraYeuToTheoCanChiQ5DaKhoa(source, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon) throw new Error('Q11 §47 Tứ Phế không khớp CanChi Q5');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.KIEP_SAT || code === MaYeuTo.NGUYET_SAT || code === MaYeuTo.NGUYET_HINH) {
    // §47 刼/劫煞 災煞 月煞 月刑: existing Q6 12-month
    // registry. Each source monthly factor has different day branches.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected: Readonly<
      Record<MaYeuTo.KIEP_SAT | MaYeuTo.NGUYET_SAT | MaYeuTo.NGUYET_HINH, string>
    > = {
      [MaYeuTo.KIEP_SAT]: '刼煞',
      [MaYeuTo.NGUYET_SAT]: '月煞',
      [MaYeuTo.NGUYET_HINH]: '月刑',
    };
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    const definition = source?.danhMuc.filter((x) => x.ma === code);
    if (
      !source ||
      source.quyen !== 6 ||
      source.tenHan !== expected[code] ||
      definition?.length !== 1 ||
      !definition[0]?.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === expected[code],
      ) ||
      !definition[0]?.nguon.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1) ||
      !definition[0]?.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §47 thiếu bảng Q6 Kiếp/Nguyệt Sát/Nguyệt Hình');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §47 Kị Q6 không khớp cùng ngày');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.TAI_SAT) {
    // Exact Q11 §48 苫蓋 '忌天火午日'. Q10 WYG_010-40b
    // says 災煞(天火/) and 又為天火忌苫葢; Vietnamese I p800
    // Tai Sát–Thiên Hỏa, 'Lại là Thiên hoả, kị lợp dọi nóc'.
    // Q6 Vietnamese I p486 / WYG_006-12b..16a has same
    // month→day factor: do NOT substitute annual spatial Q3 災煞.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    const definitions = spec?.danhMuc.filter((item) => item.ma === code);
    const original = definitions?.[0];
    if (
      !spec ||
      spec.quyen !== 6 ||
      spec.tenHan !== '災煞' ||
      definitions?.length !== 1 ||
      !original?.tenKhac.includes('Thiên Hỏa') ||
      original.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === '災煞') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 486,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §48 天火 không có bảng 災煞 Q6/alias Q10 đã khóa');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §48 Thiên Hỏa sai bảng Tai Sát Q6 song bản');
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.NGUYET_YEM || code === MaYeuTo.QUY_KY) {
    // Q4 WYG_004-47b: 月厭 正月戌逆行; Q6 WYG_006-63b/64a:
    // 歸忌 四孟丑四仲寅四季子. Both pinned Vietnamese circle
    // tables: Tập I p347 and p547, respectively, NOT interchangeable.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const original = layDacTaYeuToThangDaKhoaQ11(code);
    const expectedHan = code === MaYeuTo.NGUYET_YEM ? '月厭' : '歸忌';
    const expectedVolume = code === MaYeuTo.NGUYET_YEM ? 4 : 6;
    const expectedPage = code === MaYeuTo.NGUYET_YEM ? 347 : 547;
    const matches = original?.danhMuc.filter((item) => item.ma === code);
    if (
      !original ||
      original.tenHan !== expectedHan ||
      original.quyen !== expectedVolume ||
      matches?.length !== 1 ||
      matches[0]?.nguon.length !== 2 ||
      !matches[0]?.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === expectedVolume && ref.tenGoc === expectedHan,
      ) ||
      !matches[0]?.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === expectedPage,
      ) ||
      !matches[0]?.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §30 không khóa được hai bảng 月厭/歸忌 Q4/Q6 nguyên thư');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(original, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §30 nguồn yếu tố Q4/Q6 không khớp công thức song bản');
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.CHIEU_DIEU || code === MaYeuTo.DAI_THOI || code === MaYeuTo.CUU_KHAM) {
    // Source §67: Q4 招搖 Việt I p353, Q6 咸池 alias 大時 p496,
    // Q5 九坎 p442. All MONTHLY, so changing Jie is UNKNOWN.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const original = layDacTaYeuToThangDaKhoaQ11(code);
    const expected =
      code === MaYeuTo.CHIEU_DIEU
        ? { book: 4, han: '招搖', page: 353 }
        : code === MaYeuTo.DAI_THOI
          ? { book: 6, han: '大時', page: 496 }
          : { book: 5, han: '九坎', page: 442 };
    const definitions = original?.danhMuc.filter((x) => x.ma === code);
    const definition = definitions?.[0];
    if (
      !original ||
      original.tenHan !== expected.han ||
      original.quyen !== expected.book ||
      definitions?.length !== 1 ||
      !definition ||
      definition.nguon.length !== 2 ||
      !definition.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === expected.book && ref.tenGoc === expected.han,
      ) ||
      !definition.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === expected.page,
      ) ||
      !definition.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §67 mất bảng tháng Hán/Việt của 招搖/咸池/九坎');
    }
    if (code === MaYeuTo.DAI_THOI && !definition.tenKhac.includes('Hàm Trì')) {
      throw new Error('Q11 §67 咸池 không còn đồng nhất 大時 theo Quyển 6');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(original, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §67 bảng ngày gốc Q4/Q5/Q6 không khớp factor');
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.BAT_PHONG || code === MaYeuTo.XUC_THUY_LONG) {
    // Q5 八風: seasonal CanChi pairs, Việt I p446.
    // Q5 觸水龍: fixed 丙子,癸未,癸丑, Việt I p447.
    if (code === MaYeuTo.BAT_PHONG && context.tietKhiDoiChiThangTrongNgay.length) {
      return undefined;
    }
    const original = layDacTaNguonQ5MoRong(code);
    const expected =
      code === MaYeuTo.BAT_PHONG
        ? { han: '八風', page: 446, method: 'TAP_CAN_CHI_THEO_MUA' }
        : { han: '觸水龍', page: 447, method: 'CAN_CHI_CO_DINH' };
    if (
      !original ||
      original.ma !== code ||
      original.tenHan !== expected.han ||
      original.phuongPhap !== expected.method ||
      original.dinhNghia.nguon.length !== 2 ||
      !original.dinhNghia.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === expected.han,
      ) ||
      !original.dinhNghia.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === expected.page,
      ) ||
      !original.dinhNghia.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §67 thiếu bảng Q5 八風/觸水龍 đã khóa');
    }
    const proof = kiemTraNguonQ5MoRong(original, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon || !proof.coPhepDocNgay) {
      throw new Error('Q11 §67 nguồn Q5 Bát Phong/Xúc Thủy Long không đúng ngày');
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.NGU_HOP) {
    // Q5 五合 is precisely 寅卯 days, fixed branch independent of
    // a solar-month Jie. Original source Viet p459 / Hán 57a..57b.
    const original = layDinhNghiaChiNgayQ5DaKhoaQ11(code);
    if (
      !original ||
      original.chiNgay.length !== 2 ||
      !original.chiNgay.includes(DiaChi.DAN) ||
      !original.chiNgay.includes(DiaChi.MAO) ||
      original.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '五合') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 459,
      ) ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('WYG_005-57a'),
      )
    )
      throw new Error('Q11 §25 五合 thiếu nguồn Q5 寅卯');
    const present = yeuTo.filter((fact) => fact.ma === code);
    const match = original.chiNgay.includes(canChiNgay.chi);
    if (
      present.length > 1 ||
      Boolean(present.length) !== match ||
      (present[0] && JSON.stringify(present[0].nguon) !== JSON.stringify(original.nguon))
    )
      throw new Error('Q11 §25 五合 sai nguồn cố định');
    return match;
  }

  if (code === MaYeuTo.NGU_LY) {
    // Q5 五離 alias 除神: precisely the two 申酉 days, independent
    // of the solar-term month, Vietnamese I p460 / Hán WYG_005-58a.
    const original = layDinhNghiaChiNgayQ5DaKhoaQ11(code);
    if (
      !original ||
      original.chiNgay.length !== 2 ||
      !original.chiNgay.includes(DiaChi.THAN) ||
      !original.chiNgay.includes(DiaChi.DAU) ||
      original.nguon.length < 2 ||
      !original.nguon.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '五離') ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.trang === 460) ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('WYG_005-58a'),
      )
    ) {
      throw new Error('Q11 §59 không đủ nguồn Q5 五離/除神 để luận Trừ Thần');
    }
    const coNguon = original.chiNgay.includes(canChiNgay.chi);
    if (
      Boolean(found.length) !== coNguon ||
      (found[0] && JSON.stringify(found[0].nguon) !== JSON.stringify(original.nguon))
    ) {
      throw new Error('Q11 §59 Trừ Thần sai bảng Q5 đã đối chiếu');
    }
    return coNguon;
  }

  if (code === MaYeuTo.VANG_VONG) {
    // Q6 往亡 is a month→day-branch TABLE, not the distinct 氣往亡
    // after-four-Lap offset. A local day with a changing month is UNKNOWN.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    if (!source || source.quyen !== 6 || source.tenHan !== '往亡') {
      throw new Error('Q11 §64 không có bảng nguồn Q6 往亡');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §64 thiếu nguồn song bản Q6 往亡');
    return proof.coYeuTo;
  }
  if (code === MaYeuTo.DUONG_DUC || code === MaYeuTo.AM_DUC) {
    // Q6 陽徳 WYG_006-48b: 正月起戌順行六陽辰;
    // Q6 隂徳 WYG_006-49b: 正月起酉逆行六隂辰.
    // Canonical Việt Tập I monthly diagrams p527 and p529.
    // NOT a Q5 天徳/月徳 alias, nor a missing name.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected =
      code === MaYeuTo.DUONG_DUC
        ? { name: '陽徳', page: 527, anchor: 'WYG_006-48b..50a' }
        : { name: '隂徳', page: 529, anchor: 'WYG_006-49b..50a' };
    const source = layDacTaYeuToThangDaKhoaQ11(code);
    const definitions = source?.danhMuc.filter((x) => x.ma === code);
    const rule = definitions?.[0];
    if (
      !source ||
      source.quyen !== 6 ||
      source.tenHan !== expected.name ||
      definitions?.length !== 1 ||
      !rule ||
      rule.nguon.length !== 2 ||
      !rule.nguon.every(
        (ref) => ref.quyen === 6 && ref.daXacMinh && ref.tenGoc === expected.name,
      ) ||
      !rule.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === expected.page,
      ) ||
      !rule.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes(expected.anchor),
      )
    ) {
      throw new Error('Q11 §11/14 thiếu bảng riêng Q6 陽徳/隂徳 hai chứng bản');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(source, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §11/14 Dương Đức/Âm Đức trái bảng Q6');
    }
    return proof.coYeuTo;
  }

  if (
    code === MaYeuTo.THIEN_DUC ||
    code === MaYeuTo.NGUYET_DUC ||
    code === MaYeuTo.THIEN_DUC_HOP ||
    code === MaYeuTo.NGUYET_DUC_HOP ||
    code === MaYeuTo.THIEN_XA ||
    code === MaYeuTo.THIEN_NGUYEN ||
    code === MaYeuTo.NGUYET_AN ||
    code === MaYeuTo.NGUYET_KHONG ||
    code === MaYeuTo.PHUC_NHAT ||
    code === MaYeuTo.TU_TUONG ||
    code === MaYeuTo.THOI_DUC ||
    code === MaYeuTo.DAN_NHAT ||
    code === MaYeuTo.VUONG_NHAT
  ) {
    // Exactly seven Q5 Yi of Q11 §7/11/14. Their definitions already
    // have separate 12-month / seasonal bilingual source proof, including
    // negative results. Do NOT infer day predicates from an absent factor.
    // Q5 天德/天德合 have FOUR directional-trigram-only months
    // (Mão, Ngọ, Dậu, Tý), not a Can-day: coPhepDocNgay=false there.
    // On a changing-month Jie the entire local civil day stays unknown.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const expected: Readonly<
      Record<
        | MaYeuTo.THIEN_DUC
        | MaYeuTo.NGUYET_DUC
        | MaYeuTo.THIEN_DUC_HOP
        | MaYeuTo.NGUYET_DUC_HOP
        | MaYeuTo.THIEN_XA
        | MaYeuTo.THIEN_NGUYEN
        | MaYeuTo.NGUYET_AN
        | MaYeuTo.NGUYET_KHONG
        | MaYeuTo.PHUC_NHAT
        | MaYeuTo.TU_TUONG
        | MaYeuTo.THOI_DUC
        | MaYeuTo.DAN_NHAT
        | MaYeuTo.VUONG_NHAT,
        { tenHan: string; page: number; method: string }
      >
    > = {
      [MaYeuTo.THIEN_DUC]: {
        tenHan: '天德',
        page: 387,
        method: 'CAN_NGAY_VA_PHUONG_QUAI',
      },
      [MaYeuTo.NGUYET_DUC]: {
        tenHan: '月德',
        page: 395,
        method: 'CAN_NGAY_THEO_CHI_THANG',
      },
      [MaYeuTo.THIEN_DUC_HOP]: {
        tenHan: '天德合',
        page: 398,
        method: 'CAN_NGAY_THEO_CHI_THANG',
      },
      [MaYeuTo.NGUYET_DUC_HOP]: {
        tenHan: '月德合',
        page: 400,
        method: 'CAN_NGAY_THEO_CHI_THANG',
      },
      [MaYeuTo.THIEN_XA]: {
        tenHan: '天赦',
        page: 407,
        method: 'CAN_CHI_THEO_MUA',
      },
      [MaYeuTo.THIEN_NGUYEN]: {
        tenHan: '天願',
        page: 411,
        method: 'CAN_CHI_THEO_CHI_THANG',
      },
      [MaYeuTo.PHUC_NHAT]: {
        tenHan: '復日',
        page: 464,
        method: 'CAN_NGAY_THEO_CHI_THANG',
      },
      [MaYeuTo.NGUYET_KHONG]: {
        tenHan: '月空',
        page: 402,
        method: 'CAN_NGAY_THEO_CHI_THANG',
      },
      [MaYeuTo.NGUYET_AN]: {
        tenHan: '月恩',
        page: 417,
        method: 'CAN_NGAY_THEO_CHI_THANG',
      },
      [MaYeuTo.TU_TUONG]: {
        tenHan: '四相',
        page: 420,
        method: 'TAP_CAN_NGAY_THEO_MUA',
      },
      [MaYeuTo.THOI_DUC]: {
        tenHan: '時德',
        page: 422,
        method: 'CHI_NGAY_THEO_MUA',
      },
      [MaYeuTo.DAN_NHAT]: {
        tenHan: '民日',
        page: 426,
        method: 'CHI_NGAY_THEO_MUA',
      },
      [MaYeuTo.VUONG_NHAT]: {
        tenHan: '王日',
        page: 426,
        method: 'CHI_NGAY_THEO_MUA',
      },
    };
    const source = layDacTaNguonQ5MoRong(code);
    const original = source?.dinhNghia;
    const spec = expected[code];
    if (
      !source ||
      !original ||
      source.ma !== code ||
      source.tenHan !== spec.tenHan ||
      source.phuongPhap !== spec.method ||
      !source.canChiThangRequired ||
      original.nguon.length !== 2 ||
      !original.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === spec.tenHan,
      ) ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === spec.page,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §7/11/14 thiếu oracle Q5 gốc cho Nghi ' + code);
    }
    const proof = kiemTraNguonQ5MoRong(source, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon) {
      throw new Error('Q11 §7/11/14 oracle Q5 không đủ nguồn: ' + code);
    }
    if (
      (code === MaYeuTo.THIEN_DUC || code === MaYeuTo.THIEN_DUC_HOP) &&
      [DiaChi.MAO, DiaChi.NGO, DiaChi.DAU, DiaChi.TY].includes(chiThangTheoTiet) &&
      proof.coPhepDocNgay
    ) {
      throw new Error('Q11 Q5 Thiên Đức ở bốn tháng quẻ phương không phải Can ngày');
    }
    // The Q5 compass trigram is NOT a day. Explicitly preserve UNKNOWN
    // even if the factor-pass list lacks 天德 / 天德合 in these months.
    return proof.coPhepDocNgay ? proof.coYeuTo : undefined;
  }

  if (code === MaYeuTo.NGUYET_KIEN) {
    // Q4 月建 is the month-built officer position, not 月破.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToTrucDaKhoaQ11(code);
    if (!spec || spec.quyen !== 4 || spec.tenHan !== '月建') {
      throw new Error('Q11 §62 月建 thiếu nguồn Q4 theo Trực');
    }
    const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §62 月建 trái nguồn Q4');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THO_PHU) {
    // Q4 土府 is a twelve-officer-position factor; it is NOT Q6 土符.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToTrucDaKhoaQ11(code);
    if (!spec || spec.quyen !== 4 || spec.tenHan !== '土府') {
      throw new Error('Q11 §61 土府 thiếu nguồn Q4 độc lập');
    }
    const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §61 土府 trái nguồn Q4');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THO_PHU_TIN) {
    // Q6 土符 distinct from 土府, anchored by its 12-month table.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    if (!spec || spec.quyen !== 6 || spec.tenHan !== '土符') {
      throw new Error('Q11 §61 土符 thiếu bảng Q6 độc lập');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §61 土符 trái nguồn Q6');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.DIA_NANG) {
    // Q6 地囊 must use the corrected 按 (2 CanChi per month),
    // never the first transmission whose 48 glyphs contain 23 mistakes.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaDiaNangQ6DaKhoa(code);
    if (!spec || spec.tenHan !== '地囊') throw new Error('Q11 §61 地囊 thiếu bảng 按 Q6');
    const proof = kiemTraDiaNangQ6TheoBangDinhChinh(spec, yeuTo, chiThangTheoTiet, canChiNgay);
    if (!proof.daKhoaNguon) throw new Error('Q11 §61 地囊 trái bảng Q6 đính chính');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.NGU_HU) {
    // Q5 五虚, Việt I p444–445 / Hán WYG_005-47b..48a:
    // Spring 巳酉丑; Summer 申子辰; Autumn 亥卯未; Winter 寅午戌.
    // This season→three-day-Chi oracle is NOT Q10 五虚 precedence.
    // Missing factor must never be interpreted as a source negative.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaNguonQ5MoRong(code);
    const refs = spec?.dinhNghia.nguon;
    if (
      !spec ||
      spec.tenHan !== '五虚' ||
      spec.phuongPhap !== 'TAP_CHI_NGAY_THEO_MUA' ||
      !spec.canChiThangRequired ||
      refs?.length !== 2 ||
      !refs.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === '五虚') ||
      !refs.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 444,
      ) ||
      !refs.some(
        (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('WYG_005-47b..48a'),
      )
    ) {
      throw new Error('Q11 §54 五虚 thiếu bảng Q5 mùa–Chi nguyên gốc');
    }
    const proof = kiemTraNguonQ5MoRong(spec, yeuTo, canChiNgay, chiThangTheoTiet);
    if (!proof.daKhoaNguon || !proof.coPhepDocNgay) {
      throw new Error('Q11 §54 五虚 trái nguồn Q5 hay không đủ phép đọc ngày');
    }
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THIEN_TAC) {
    // Q6 天賊 (Việt I p510): a standalone 12-month day-branch table.
    // Q10 WYG_010-56b additionally says 開倉庫出貨財 remains Ji even
    // with virtue. That is Q10 precedence, NOT an extra Q11 rule.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToThangDaKhoaQ11(code);
    const matches = spec?.danhMuc.filter((item) => item.ma === code);
    const original = matches?.[0];
    if (
      !spec ||
      spec.quyen !== 6 ||
      spec.tenHan !== '天賊' ||
      matches?.length !== 1 ||
      original?.nguon.length !== 2 ||
      !original.nguon.every((ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === '天賊') ||
      !original.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 510,
      ) ||
      !original.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §54 天賊 thiếu phép đọc Q6 riêng, Việt I p510');
    }
    const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §54 天賊 trái bảng Q6');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.THIEN_Y) {
    // Q11 §36 天醫: original Q4 天醫 is precisely Q4 建除 成日,
    // NOT an unsourced medical star. Verified Q4 Việt I p323 and Hán
    // monthly/officer oracle, and only readable off the Jie boundary.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToTrucDaKhoaQ11(code);
    const matches = spec?.danhMuc.filter((entry) => entry.ma === code);
    const source = matches?.[0];
    if (
      !spec ||
      spec.quyen !== 4 ||
      spec.tenHan !== '天醫' ||
      matches?.length !== 1 ||
      source?.viTri.length !== 1 ||
      source.viTri[0]?.truc !== ThapNhiTruc.THANH ||
      source.viTri[0]?.chiThangApDung ||
      source.nguon.length !== 2 ||
      !source.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '天醫') ||
      !source.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 323,
      ) ||
      !source.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §36 天醫 thiếu bảng Q4 Trực Thành và song chứng nguồn');
    }
    const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §36 天醫 trái bảng Trực Q4');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.SOC_HUYEN_VONG) {
    // Q11 §36 literally has 朔弦望; Q10 Việt p829 and Hán WYG_010-71a
    // define 朔弦朢 as lunar phase geometry. The legacy factor's
    // boolean phase flag alone is NOT yet a source-verified civil-day
    // astronomical oracle. Keep all three phases UNKNOWN, separately
    // from the exact 15th lunar day which has its own lunar-day witness.
    return undefined;
  }

  if (code === MaYeuTo.SINH_KHI) {
    // Q11 §§63/65/66 print 生氣 as original Ji. Original Q4
    // Việt p326 / Hán WYG_004-1b,19b: 開日 = 生氣.
    // Prove using the SINGLE Q4 Trực Khai factor pass, not a new
    // fishing/hunting/woodcut calendar. UNKNOWN at a day-spanning Jie.
    const proof = doiChieuSinhKhiQ4TheoTruc(
      chiThangTheoTiet,
      canChiNgay.chi,
      yeuTo,
      context.tietKhiDoiChiThangTrongNgay.length !== 0,
    );
    if (proof.tinhTrang === 'CHUA_DU_CHUNG_CU') return undefined;
    return proof.tinhTrang === 'KHOP_DIEU_KIEN';
  }

  if (code === MaYeuTo.TU_KHI) {
    // §55 死氣 Tử Khí = Trực ĐỊNH (Q4 Vietnamese p316), distinct
    // from 死神 Tử Thần = Trực BÌNH (Q4 p312). Both require exact
    // bilingual source + independent officer oracle, not star absence.
    if (context.tietKhiDoiChiThangTrongNgay.length) return undefined;
    const spec = layDacTaYeuToTrucDaKhoaQ11(code);
    const definition = spec?.danhMuc.filter((entry) => entry.ma === code);
    const source = definition?.[0];
    if (
      !spec ||
      spec.quyen !== 4 ||
      spec.tenHan !== '死氣' ||
      definition?.length !== 1 ||
      source?.viTri.length !== 1 ||
      source.viTri[0]?.truc !== ThapNhiTruc.DINH ||
      source.viTri[0]?.chiThangApDung ||
      source.nguon.length !== 2 ||
      !source.nguon.every((ref) => ref.daXacMinh && ref.quyen === 4 && ref.tenGoc === '死氣') ||
      !source.nguon.some(
        (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 316,
      ) ||
      !source.nguon.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    ) {
      throw new Error('Q11 §55 死氣 không có phép đọc độc lập Q4 Trực Định');
    }
    const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, canChiNgay.chi);
    if (!proof.daKhoaNguon) throw new Error('Q11 §55 死氣 trái bảng Trực Q4');
    return proof.coYeuTo;
  }

  if (code === MaYeuTo.PHUC_XA) {
    // Q10/Q11/Q12 伏社: Q12 二分前後近戊 and the legacy fifth 戊
    // after Lập have an unresolved choice/tie-break. This is an EXACT
    // original §33 Ji text, but not an authenticated civil-day predicate.
    // Neither a missing factor nor the legacy during-Thổ-vượng flag
    // can yield true/false without an independently proved day oracle.
    return undefined;
  }

  if (code === MaYeuTo.MAU_THUONG) {
    // Q11 §53 母倉: Việt p857–858/Hán WYG_011-20b text is proven,
    // but Q5's '土王後' vs legacy 'đang Thổ Vượng' day boundary is not.
    // NEVER convert this source-attested Yi into true or false yet.
    return undefined;
  }

  // All named factors in the original source-locked Q11 headings
  // must be admitted above with their own bilingual day proof.
  // Do not fall back to a similarly named god or to absence-as-negative.
  throw new Error('Q11 chưa có phép đọc yếu tố gốc trong chứng nhận trọn mục: ' + code);
}

function chungNhanDieuKien(
  item: MenhDeGocQ11,
  context: BoiCanhChungNhanGocQ11 | undefined,
  trucNgay: ThapNhiTruc | undefined,
): MenhDeDaDoiChieuGocQ11 {
  if (item.loai === 'TRUC') {
    return {
      ...item,
      ketQuaDieuKien: docBieuThucDieuKienNguon(
        { loai: 'TRUC', truc: item.truc },
        { canChiNgay: context?.canChiNgay, trucNgay },
      ),
    };
  }
  if (item.loai === 'NGAY_AM') {
    // Q11 每月十二日、十五日 etc use the SAME local civil day
    // containing sóc as lunar 1, not a second lunar ephemeris.
    const lunar = context?.ngayAm;
    if (!lunar) return { ...item, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' };
    if (
      !Number.isInteger(lunar.ngayTrongThang) ||
      lunar.ngayTrongThang < 1 ||
      lunar.ngayTrongThang > 30 ||
      !lunar.ngayDanSu ||
      !lunar.ngaySoc ||
      !lunar.ngaySocKeTiep ||
      !lunar.muiGio ||
      soSanhNgayDanSu(lunar.ngayDanSu, lunar.ngaySoc) + 1 !== lunar.ngayTrongThang ||
      soSanhNgayDanSu(lunar.ngayDanSu, lunar.ngaySocKeTiep) >= 0
    )
      throw new Error('Q11 số ngày âm không khớp nguồn Sóc bản lịch chung');
    return {
      ...item,
      ketQuaDieuKien:
        lunar.ngayTrongThang === item.ngay ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    };
  }
  if (item.loai === 'CAN_NGAY') {
    // Day stem stays constant across a monthly Jie. It is NOT a Q6
    // month-based factor and must never be made UNKNOWN at the boundary.
    return {
      ...item,
      ketQuaDieuKien: docBieuThucDieuKienNguon(
        { loai: 'CAN_NGAY', can: item.can },
        { canChiNgay: context?.canChiNgay },
      ),
    };
  }
  if (item.loai === 'CHI_NGAY') {
    // Day branch is a universal calendar fact; no monthly Jie dependence.
    return {
      ...item,
      ketQuaDieuKien: docBieuThucDieuKienNguon(
        { loai: 'CHI_NGAY', chi: item.chi },
        { canChiNgay: context?.canChiNgay },
      ),
    };
  }
  if (item.loai === 'THO_VUONG') {
    // Q11 土王用事後 denotes AFTER the Q1 18 days DURING Thổ Vượng.
    // It is not licensed by the Q1 interval or a mere flag from legacy.
    return {
      ...item,
      ketQuaDieuKien: docBieuThucDieuKienNguon(
        { loai: 'CHUA_KHOA', maDieuKienNguon: item.maDieuKienNguon },
        {},
      ),
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    (item.chuHan === '專日' || item.chuHan === '伐日') &&
    item.maDieuKienNguon === `Q11:MILITARY:${item.chuHan}`
  ) {
    // Q5 exact sexagenary CanChi day; independent of solar month changes.
    // Original Q5 author limits Chuyên Ji to military, Q10 preserves Ji
    // with 德合/赦/願. Not same as the separate 八專 factor.
    return {
      ...item,
      ketQuaDieuKien: doiChieuChuyenPhatNguonQ5Q10(item.chuHan, context?.canChiNgay).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '大煞' &&
    item.maDieuKienNguon === 'Q11:MILITARY:大煞'
  ) {
    // Original Q6 12-month Dai Sat Ji; Q10 expressly keeps Ji with 德合
    // and disallows 赦願 coexistence. Older nonmilitary Ji was DELETED.
    return {
      ...item,
      ketQuaDieuKien: doiChieuDaiSatNguonQ6Q10(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '兵禁' &&
    item.maDieuKienNguon === 'Q11:MILITARY:兵禁'
  ) {
    // Q6 正月寅, backwards six 陽辰; Q10 explicitly forbids waiving
    // this Ji even with 德合赦願. Still NOT a final Q10 day verdict.
    return {
      ...item,
      ketQuaDieuKien: doiChieuBinhCamNguonQ6Q10(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '兵吉' &&
    item.maDieuKienNguon === 'Q11:MILITARY:兵吉'
  ) {
    // Source Q6 original 12 months × 4 positions per month, NOT
    // Q4 兵福/兵寶 officer aliases and NEVER an approved troop/date Yi.
    return {
      ...item,
      ketQuaDieuKien: doiChieuBinhCatNguonQ6(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '臨日' &&
    item.maDieuKienNguon === 'Q11:SOURCE:臨日'
  ) {
    // Q6 WYG_006-6b..7a / Việt Tập I p479–480: 正月午...十二月酉.
    // Corrects the rejected older '忌臨民訴訟' to a positive source
    // identity, but does not authorize any final Q10/selected-day Yi.
    return {
      ...item,
      ketQuaDieuKien: doiChieuLamNhatNguonQ6(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '相日' &&
    item.maDieuKienNguon === 'Q11:SOURCE:相日'
  ) {
    // Q5 四序相氣: 春巳夏申秋亥冬寅; distinguishes 相 from
    // the rhetorical 民日 午酉子卯 in the original, Vietnamese I p427–429
    // and Hán WYG_005-34b..37a. One Q11 source Yi clause ONLY.
    return {
      ...item,
      ketQuaDieuKien: doiChieuTuongNhatNguonQ5(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '官日' &&
    item.maDieuKienNguon === 'Q11:SOURCE:官日'
  ) {
    // Exact Q5 官日: 春卯夏午秋酉冬子, distinct from 王日.
    // Q5 rejects the LATER swapped nomenclature, Việt I p426–429 and
    // Hán WYG_005-34b..36a; applies only to this original Q11 Yi leaf.
    return {
      ...item,
      ketQuaDieuKien: doiChieuQuanNhatKhongDaoQ5(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '守日' &&
    (item.maDieuKienNguon === 'Q11:MILITARY:守日' || item.maDieuKienNguon === 'Q11:SOURCE:守日')
  ) {
    // Q5 original EXPLICITLY revises the older 春酉夏子秋卯冬午
    // table to 春辰夏未秋戌冬丑, Việt I p427–429, Hán WYG_005-36a..37b.
    // Decides only this Q11 Yi membership, NEVER any Q10 final annotation.
    return {
      ...item,
      ketQuaDieuKien: doiChieuThuNhatHieuDinhQ5(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '四擊' &&
    item.maDieuKienNguon === 'Q11:MILITARY:四擊'
  ) {
    // Q5 四擊: exact Xuân Tuất / Hạ Sửu / Thu Thìn / Đông Mùi,
    // Việt Tập I 430–431 & Hán WYG_005-38b..39a; JI source leaf ONLY.
    // A result here never grants a Q10 annotation or date-selection verdict.
    return {
      ...item,
      ketQuaDieuKien: doiChieuTuKichNguonQ5(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? false : undefined,
      ).ketQuaDieuKien,
    };
  }
  if (item.loai === 'CHUA_KHOA' && item.maDieuKienNguon === 'Q11:SECTION_08:SCOPED_YI') {
    // Q11 WYG_011-8a / Việt Tập I in846 (PDF853):
    // 官日守日相日止宜襲爵受封. The Yi belongs ONLY to the
    // subactivity 襲爵受封; not a general source Yi for 施恩封拜.
    // All three Q5 dates being demonstrably ABSENT disproves only
    // this one scoped Yi, without opening any positive entitlement.
    const sourceId = 'Q11:SECTION_08';
    const original = layNguyenVanHanMucQ11(sourceId);
    const scopes = layCauNguonCoPhamViQ11(sourceId);
    if (
      item.chuHan !== '官日守日相日止宜襲爵受封' ||
      original?.nenHan !==
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日官日守日相日止宜襲爵受封' ||
      scopes.length !== 1 ||
      scopes[0]?.chuHanNguon !== '止宜襲爵受封' ||
      scopes[0]?.tenViecConHan !== '襲爵受封' ||
      scopes[0]?.phiaVanBanHan !== 'YI'
    ) {
      throw new Error('Q11 §8 câu Nghi riêng việc tập tước/thụ phong bị đổi nguồn');
    }
    const month = context?.chiThangTheoTiet;
    const day = context?.canChiNgay?.chi;
    const stable = context?.tietKhiDoiChiThangTrongNgay?.length === 0 ? true : undefined;
    const threeOriginalQ5 = [
      doiChieuQuanNhatKhongDaoQ5(month, day, stable).ketQuaDieuKien,
      doiChieuThuNhatHieuDinhQ5(month, day, stable).ketQuaDieuKien,
      doiChieuTuongNhatNguonQ5(month, day, stable).ketQuaDieuKien,
    ];
    return {
      ...item,
      ketQuaDieuKien: threeOriginalQ5.every((result) => result === 'KHONG_KHOP_DIEU_KIEN')
        ? 'KHONG_KHOP_DIEU_KIEN'
        : 'CHUA_DU_CHUNG_CU',
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    (item.maDieuKienNguon === 'Q11:SECTION_09:JOINED_YI' ||
      item.maDieuKienNguon === 'Q11:SECTION_46:CONJUNCTIVE_YI')
  ) {
    // Q11 WYG_011-8a/19a, VN I p846/856: 又 A 與 B 併者.
    // BOTH named A and B groups are mandatory joined operands.
    // The original does not specify AND versus OR WITHIN either group;
    // if EVERY factor in EITHER entire group is independently absent,
    // the joined Yi is impossible. Never infer a positive Yi.
    const is09 = item.maDieuKienNguon === 'Q11:SECTION_09:JOINED_YI';
    const maMucNguon = is09 ? 'Q11:SECTION_09' : 'Q11:SECTION_46';
    const expectedSource = is09
      ? '又月恩四相時徳吉期天喜與驛馬天馬併者'
      : '又收日母倉六合五富天倉與月徳四相時徳開日併者';
    const before = is09
      ? ['月恩', '四相', '時徳', '吉期', '天喜']
      : ['收日', '母倉', '六合', '五富', '天倉'];
    const after = is09 ? ['驛馬', '天馬'] : ['月徳', '四相', '時徳', '開日'];
    const group = layCauGhepNguonQ11(maMucNguon);
    const original = layNguyenVanHanMucQ11(maMucNguon);
    if (
      group.length !== 1 ||
      group[0]?.chuHanNguon !== expectedSource ||
      group[0]?.nhomTruoc.chuHan !== before.join('') ||
      group[0]?.nhomSau.chuHan !== after.join('') ||
      JSON.stringify(group[0]?.nhomTruoc.cacThanhPhanHan) !== JSON.stringify(before) ||
      JSON.stringify(group[0]?.nhomSau.cacThanhPhanHan) !== JSON.stringify(after) ||
      item.chuHan !== expectedSource ||
      !original?.nenHan?.includes(expectedSource)
    ) {
      throw new Error('Q11 nhóm Nghi ghép §9/§46 bị đổi nguồn hoặc cách phân nhóm');
    }
    const necessary: readonly (boolean | undefined)[] = is09
      ? [
          chungNhanDungYeuToNguon(MaYeuTo.DICH_MA, context),
          chungNhanDungYeuToNguon(MaYeuTo.THIEN_MA, context),
        ]
      : [
          chungNhanDungYeuToNguon(MaYeuTo.NGUYET_DUC, context),
          chungNhanDungYeuToNguon(MaYeuTo.TU_TUONG, context),
          chungNhanDungYeuToNguon(MaYeuTo.THOI_DUC, context),
          trucNgay === undefined ? undefined : trucNgay === ThapNhiTruc.KHAI,
        ];
    const truoc09: readonly (boolean | undefined)[] = is09
      ? [
          chungNhanDungYeuToNguon(MaYeuTo.NGUYET_AN, context),
          chungNhanDungYeuToNguon(MaYeuTo.TU_TUONG, context),
          chungNhanDungYeuToNguon(MaYeuTo.THOI_DUC, context),
          chungNhanDungYeuToNguon(MaYeuTo.CAT_KY, context),
          chungNhanDungYeuToNguon(MaYeuTo.THIEN_HY, context),
        ]
      : [];
    return {
      ...item,
      ketQuaDieuKien:
        necessary.every((x) => x === false) || (is09 && truoc09.every((x) => x === false))
          ? 'KHONG_KHOP_DIEU_KIEN'
          : 'CHUA_DU_CHUNG_CU',
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    (item.maDieuKienNguon === 'Q11:SECTION_06:JOINED_YI' ||
      item.maDieuKienNguon === 'Q11:SECTION_12:JOINED_YI')
  ) {
    // Q11 WYG_011-7b/9a, Việt I p845/847: 又天恩與驛馬天馬建日併者
    // is a JOINED Yi, not four independent good-day predicates.
    // "天恩" is the ONE member of its first mandatory group.
    // If Q5's 15 fixed CanChi prove 天恩 absent, the joined Yi is false.
    // The entire SECOND mandatory group is also necessarily absent if
    // BOTH separately proven Q6 馬 positions and Q4 建日 are absent.
    // Neither group admits a positive Yi: the intra-group OR/AND binding
    // and Q10 weighing remain unproved.
    const sourceId =
      item.maDieuKienNguon === 'Q11:SECTION_06:JOINED_YI' ? 'Q11:SECTION_06' : 'Q11:SECTION_12';
    const group = layCauGhepNguonQ11(sourceId);
    const original = layNguyenVanHanMucQ11(sourceId);
    if (
      group.length !== 1 ||
      group[0]?.chuHanNguon !== '又天恩與驛馬天馬建日併者' ||
      group[0]?.nhomTruoc.chuHan !== '天恩' ||
      JSON.stringify(group[0]?.nhomTruoc.cacThanhPhanHan) !== JSON.stringify(['天恩']) ||
      JSON.stringify(group[0]?.nhomSau.cacThanhPhanHan) !==
        JSON.stringify(['驛馬', '天馬', '建日']) ||
      item.chuHan !== group[0]?.chuHanNguon ||
      !original?.nenHan?.includes(item.chuHan)
    ) {
      throw new Error('Q11 nhóm Nghi ghép Thiên Ân bị tráo chữ hoặc phạm vi');
    }
    const coThienAnQ5 = chungNhanDungYeuToNguon(MaYeuTo.THIEN_AN, context);
    const nhomSauNguon = [
      chungNhanDungYeuToNguon(MaYeuTo.DICH_MA, context),
      chungNhanDungYeuToNguon(MaYeuTo.THIEN_MA, context),
      trucNgay === undefined ? undefined : trucNgay === ThapNhiTruc.KIEN,
    ];
    return {
      ...item,
      ketQuaDieuKien:
        coThienAnQ5 === false || nhomSauNguon.every((operand) => operand === false)
          ? 'KHONG_KHOP_DIEU_KIEN'
          : 'CHUA_DU_CHUNG_CU',
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    [
      'Q11:SECTION_63:WINDOW_AND_OFFICER_BRANCHES',
      'Q11:SECTION_65:WINDOW_AND_OFFICERS',
      'Q11:SECTION_66:WINDOW_AND_OFFICERS',
    ].includes(item.maDieuKienNguon)
  ) {
    // The exact seasonal conjunctive SOURCE has a separately verified
    // necessary-condition proof: a FALSE season or FALSE officer/branch
    // refutes only this original Yi. A matching operand NEVER admits Yi.
    // Direct source calls lacking the shared calendar stay UNKNOWN.
    const ids = ['Q11:SECTION_63', 'Q11:SECTION_65', 'Q11:SECTION_66'] as const;
    const sourceId = item.maDieuKienNguon.slice(0, 'Q11:SECTION_63'.length);
    const index = ids.findIndex((id) => id === sourceId);
    const proof = context?.phuDinhNghiMuaVuQ11?.[index];
    const original = layNguyenVanHanMucQ11(sourceId);
    if (
      index < 0 ||
      (context?.phuDinhNghiMuaVuQ11 &&
        (context.phuDinhNghiMuaVuQ11.length !== 3 ||
          !proof ||
          proof.maMucNguon !== sourceId ||
          proof.chuHanNghiNguon !== original?.nenHan ||
          item.chuHan !== original?.nenHan?.slice(1) ||
          proof.phamVi !== 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU' ||
          proof.duocKetLuanNgay !== false ||
          !['KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(proof.ketQuaToanMenhDe)))
    ) {
      throw new Error('Q11 mệnh đề Nghi mùa vụ thiếu chứng cứ phủ định nguyên chữ');
    }
    return {
      ...item,
      ketQuaDieuKien: proof?.ketQuaToanMenhDe ?? 'CHUA_DU_CHUNG_CU',
    };
  }
  if (
    item.loai === 'CHUA_KHOA' &&
    item.chuHan === '血忌' &&
    item.maDieuKienNguon === 'Q11:SECTION_38:血忌'
  ) {
    // Q6 WYG_006-2b writes 續世(血忌/), Q6 44b supplies all 12
    // branches, and Việt Q9 printed p747/PDF754 explicitly puts
    // "Tục thế - Huyết kị" in ONE original month/day-position row.
    // Different ACTIVITY effects stay separate: Q10 63a says
    // 血忌 忌針刺, including 德合赦願 co-occurrence. No global
    // synonym registration, raw new Ji factor, Q10 balance, or date verdict.
    return {
      ...item,
      ketQuaDieuKien: doiChieuViTriHuyetKiQ6Q9ChoMuc38(
        context?.chiThangTheoTiet,
        context?.canChiNgay?.chi,
        context?.tietKhiDoiChiThangTrongNgay?.length === 0,
        context?.yeuTo,
      ),
    };
  }
  if (item.loai === 'CHUA_KHOA') {
    // Same generic source-clause compiler for ALL 73 Q11 original sections.
    // These two military identities have an independently pinned Q4
    // POSITION, not an authorized final military YI/JI or date choice.
    const viTriNguonQ4 =
      item.maDieuKienNguon === 'Q11:MILITARY:兵福' || item.maDieuKienNguon === 'Q11:MILITARY:兵寶'
        ? chungNhanViTriGocQ4ChoQuanSuQ11(item.maDieuKienNguon, context)
        : undefined;
    return {
      ...item,
      ...(viTriNguonQ4 ? { viTriNguonQ4 } : {}),
      // Q4 confirms 兵福 at 建, 兵寶 at 除. A certified FALSE
      // POSITION refutes only the corresponding original Q11 Yi.
      // A TRUE position does NOT grant a military Yi: enemy and
      // direction constraints plus Q10 full-day balance are unverified.
      // viTriNguonQ4.ketQuaNenQuanSuQ11 stays UNKNOWN forever here.
      ketQuaDieuKien:
        viTriNguonQ4?.ketQuaViTriQ4 === 'KHONG_KHOP_DIEU_KIEN'
          ? 'KHONG_KHOP_DIEU_KIEN'
          : docBieuThucDieuKienNguon(
              { loai: 'CHUA_KHOA', maDieuKienNguon: item.maDieuKienNguon },
              {},
            ),
    };
  }
  if (item.loai === 'YEU_TO' && item.maYeuTo === MaYeuTo.PHUC_XA) {
    // Q11 §33 浴: 忌伏社日; source Q12 has two possible She dates
    // on ties and an unresolved fifth-Wu legacy algorithm. Outside a
    // broad possible-Fu period, She independently REQUIRES an original
    // book Mậu day across BOTH competing Hán/Vietnamese variants.
    // A non-Mậu day cannot be She even inside an uncertain equinox/Lập
    // window. Fu periods remain UNKNOWN. Never grant a Ji-positive
    // or an annotation/date verdict from this source-negative condition.
    const proof = context?.phuDinhPhucXaQ12;
    const original = layNguyenVanHanMucQ11('Q11:SECTION_33');
    if (
      item.chuHan !== '伏社' ||
      original?.kyHan !== '忌伏社日' ||
      (proof &&
        (proof.maMucNguon !== 'Q11:SECTION_33' ||
          proof.chuHanKiNguon !== '忌伏社日' ||
          proof.phamVi !== 'CHI_PHU_DINH_NGOAI_MOI_KHOANG_Q12_KHONG_XAC_NHAN_NGAY_PHUC_XA' ||
          proof.duocKetLuanNgay !== false ||
          !['KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(proof.ketQuaDieuKien)))
    ) {
      throw new Error('Q11 §33 Phục/Xã thiếu chứng cứ nguyên thư Q12');
    }
    return { ...item, ketQuaDieuKien: proof?.ketQuaDieuKien ?? 'CHUA_DU_CHUNG_CU' };
  }
  if (item.loai === 'YEU_TO' && item.maYeuTo === MaYeuTo.SOC_HUYEN_VONG) {
    // Q11 §36 has an INDEPENDENT original Ji 朔弦望日, NOT its
    // separate lunar 十五日. Q10 WYG_010-71a/Việt p829 confirms
    // new / quarter / full phase GEOMETRY but not a complete native
    // date-assignment convention. Outside an overinclusive ±3 civil
    // date envelope around all four precise ephemeris instants, only
    // this one Ji is false. Near those phases it stays UNKNOWN.
    const proof = context?.phuDinhKyPhaQ10;
    const original = layNguyenVanHanMucQ11('Q11:SECTION_36');
    if (
      item.chuHan !== '朔弦望' ||
      !original?.kyHan.endsWith('十五日朔弦望日') ||
      (proof &&
        (proof.maMucNguon !== 'Q11:SECTION_36' ||
          proof.kieuMenhDe !== '忌朔弦望日' ||
          proof.phamVi !== 'CHI_PHU_DINH_NGOAI_PHA_3_NGAY_KHONG_XAC_NHAN_KY_DUONG_TINH' ||
          proof.duocKetLuanNgay !== false ||
          !['KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(proof.ketQuaDieuKien)))
    )
      throw new Error('Q11 §36 朔弦望 sai chữ Kị hoặc không có đối chiếu gốc Q10');
    return { ...item, ketQuaDieuKien: proof?.ketQuaDieuKien ?? 'CHUA_DU_CHUNG_CU' };
  }
  const chiMuaNguonMauThuongQ5 =
    item.maYeuTo === MaYeuTo.MAU_THUONG && item.chuHan === '母倉'
      ? doiChieuChiMuaMauThuongQ5(context)
      : undefined;
  const known = chungNhanDungYeuToNguon(item.maYeuTo, context);
  return {
    ...item,
    ...(chiMuaNguonMauThuongQ5 ? { chiMuaNguonMauThuongQ5 } : {}),
    // The source Q5 day-branch union is a NECESSARY operand. If the
    // current branch is outside BOTH seasonal and 巳午 alternative sets,
    // this one Q11 original Yi cannot match. Unknown 土王後 boundary
    // forbids positive Yi, even if a branch is in either source set.
    ketQuaDieuKien: chiMuaNguonMauThuongQ5
      ? chiMuaNguonMauThuongQ5.ketQuaMenhDeNenQ11
      : docBieuThucDieuKienNguon(
          { loai: 'YEU_TO', ma: item.maYeuTo },
          {
            canChiNgay: context?.canChiNgay,
            daKhoaYeuTo: known === undefined ? undefined : { [item.maYeuTo]: known },
          },
        ),
  };
}

/**
 * Null means the ORIGINAL section is not certified. Do not infer completion
 * from the legacy code count. A certified source section with an UNKNOWN
 * seasonal or factor leaf remains incomplete FOR THE WHOLE CIVIL DAY.
 */
/**
 * The ONE explicit Q11 lexical alias approved by original Q10: Q11 §54
 * separately prints 月煞 and 月虚, but Q10 WYG_010-41b has 月煞(月虛/)
 * and 又為月虛忌修倉庫開倉庫出貨財. One Q6 month→branch oracle and one
 * existing NGUYET_SAT rule cover BOTH original Ji names; never silently
 * delete the second source clause or double its production contribution.
 * This exception is locked to the exact whole Hán text and clause indices.
 */
function laCapNguyetSatNguyetHuGoc54(contract: MucNguonDaKhoaBienDichQ11): boolean {
  return (
    contract.maMucNguon === 'Q11:SECTION_54' &&
    contract.tieuDeHan === '開倉庫出貨財' &&
    contract.nenHan === '宜月恩四相時徳滿日五富' &&
    contract.kyHan ===
      '忌月建月破大耗平日收日閉日劫煞災煞月煞月虚月刑月害月厭大時天吏小耗天賊四耗四廢四窮五虚九空甲日' &&
    contract.dieuKienNen.length === 5 &&
    contract.dieuKienKy.length === 23 &&
    contract.dieuKienKy[8]?.loai === 'YEU_TO' &&
    contract.dieuKienKy[8].chuHan === '月煞' &&
    contract.dieuKienKy[8].maYeuTo === MaYeuTo.NGUYET_SAT &&
    contract.dieuKienKy[9]?.loai === 'YEU_TO' &&
    contract.dieuKienKy[9].chuHan === '月虚' &&
    contract.dieuKienKy[9].maYeuTo === MaYeuTo.NGUYET_SAT
  );
}

/**
 * ONLY Q11 §54 emits two original positive Ji lexemes 月煞 + 月虚 for
 * one canonical Q6 day predicate. Q10 WYG_010-41b declares the alias
 * 月煞(月虛/), including warehouse-specific source semantics.
 *
 * Both source clauses survive in `cacMenhDeKy` with original wording.
 * At the independent rule-trace boundary they denote ONE underlying
 * positive factor, so require exactly 0 or 2 alias names on the
 * certificate side, but exactly 0 or 1 raw contribution on the rule side.
 * All other headings preserve original multiplicity and fail closed.
 */
/** The only five Q10/preceding-note carryover rules for each Q11 §2/§3.
 * Not independent original Yi/Ji statements; their Q10 operation remains
 * outside the text certificate and cannot grant a whole-day verdict. */
export function laMaRulePhoChuQ10CauPhucCauTu(maMucNguon: string, maRule: string): boolean {
  const prefix =
    maMucNguon === 'Q11:SECTION_02'
      ? 'CAU_PHUC'
      : maMucNguon === 'Q11:SECTION_03'
        ? 'CAU_TU'
        : null;
  return (
    prefix !== null &&
    ['VO_LOC', 'THUONG_SOC', 'TU_LY', 'TU_TUYET', 'HOI_NHAT'].some(
      (suffix) => maRule === prefix + '_KY_' + suffix,
    )
  );
}

export function gopDiDanhDuongTinhNguonQ11(
  maMucNguon: string,
  identities: readonly string[],
): string[] {
  if (maMucNguon !== 'Q11:SECTION_54') return [...identities].sort();
  const alias = 'YEU_TO:' + MaYeuTo.NGUYET_SAT;
  const soCauNguonCungViTri = identities.filter((key) => key === alias).length;
  if (soCauNguonCungViTri !== 0 && soCauNguonCungViTri !== 2) {
    throw new Error('Q11 §54 không chứng minh đúng hai tên gốc 月煞/月虚 cùng vị trí');
  }
  const matches = identities.filter((key) => key !== alias);
  if (soCauNguonCungViTri === 2) matches.push(alias);
  return matches.sort();
}

export function chungNhanTronMenhDeNguonQ11(
  muc: Readonly<MucNguonDungSuQ11>,
  rules: readonly QuyTacDungSu[],
  context?: BoiCanhChungNhanGocQ11,
): ChungNhanTronMenhDeNguonQ11 | null {
  const contract = MUC_DA_DOI_CHIEU_VAN_BAN.find((x) => x.maMucNguon === muc.maMucNguon);
  if (!contract) return null;
  const soTenBiGopViDiDanh = laCapNguyetSatNguyetHuGoc54(contract) ? 1 : 0;
  const cauPhucTuCoQuyTacPhoChuQ10 = ['Q11:SECTION_02', 'Q11:SECTION_03'].includes(
    contract.maMucNguon,
  );
  const soRulePhoChuQ10Rieng = cauPhucTuCoQuyTacPhoChuQ10 ? 5 : 0;
  const soMenhDePhuChuKhongLaRule = contract.maMucNguon === 'Q11:SECTION_02' ? 1 : 0;

  const han = layNguyenVanHanMucQ11(muc.maMucNguon);
  if (
    !han ||
    muc.tieuDeHan !== contract.tieuDeHan ||
    muc.tenHan !== (contract.tenHanMucHienThi ?? contract.tieuDeHan) ||
    muc.trangHanMoDau !== contract.trangHanMoDau ||
    han.tieuDeHan !== contract.tieuDeHan ||
    han.trangHanMoDau !== contract.trangHanMoDau ||
    han.nenHan !== contract.nenHan ||
    han.kyHan !== contract.kyHan ||
    canhBaoNguPhapNguonQ11(muc.maMucNguon).some(
      (x) =>
        x !==
          (contract.nenHan === null
            ? 'KHONG_CO_DONG_NEN_RIENG'
            : contract.kyHan === '忌無'
              ? 'KHONG_CO_DONG_KI_RIENG'
              : '') &&
        !(
          // Exact Q11 §65 source span is one seasonal-conjunctive
          // UNKNOWN proposition; §66 follows the same strict grammar below.
          // Other KHOANG_TIET_KHI headings still fail this contract guard.
          // §61 records exact AFTER-Thổ-Vượng Ji but has no date
          // oracle equating it to Q1's DURING-the-period calendar fact.
          // §57 has exact source Ji AFTER Thổ Vượng, not DURING.
          // §58 止忌補垣 restricts a subactivity. The Q11 source text
          // may be certified ONLY as un-applied evidence; no blanket Ji.
          // Exact source-only §40/42/43 earthwork AFTER marker;
          // every original clause string and count is pinned per heading.
          (
            [
              [
                'Q11:SECTION_40',
                '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
                18,
              ],
              [
                'Q11:SECTION_42',
                '忌月建土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
                17,
              ],
              [
                'Q11:SECTION_43',
                '忌土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢土符地囊土王用事後',
                15,
              ],
            ] as const
          ).some(
            ([id, hanJi, count]) =>
              contract.maMucNguon === id &&
              x === 'SAU_THO_VUONG' &&
              contract.phepBienDich === 'VAN_BAN_KHONG_VERTICAL' &&
              contract.kyHan === hanJi &&
              contract.dieuKienKy.length === count &&
              contract.dieuKienKy[count - 1]?.loai === 'THO_VUONG' &&
              contract.dieuKienKy[count - 1]?.chuHan === '土王用事後' &&
              layDauHieuNguPhapHanMucQ11(id)?.dauHieu.some(
                (marker) =>
                  marker.loai === 'SAU_THO_VUONG' &&
                  marker.phia === 'JI' &&
                  marker.chuHanNguon === '土王用事後',
              ),
          ) ||
          (contract.maMucNguon === 'Q11:SECTION_02' &&
            x === 'GHI_CHU_CHIEU_Q10' &&
            contract.kyHan.endsWith(PHU_CHU_Q10_CAU_PHUC_HAN) &&
            contract.dieuKienNen.length === 16 &&
            contract.dieuKienKy.length === 15 &&
            contract.dieuKienKy[14]?.loai === 'CHUA_KHOA' &&
            contract.dieuKienKy[14].chuHan === PHU_CHU_Q10_CAU_PHUC_HAN &&
            layDauHieuNguPhapHanMucQ11(contract.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'GHI_CHU_CHIEU_Q10' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === PHU_CHU_Q10_CAU_PHUC_HAN,
            )) ||
          // Two already-existing production verticals with exact
          // source Hán 18 Ji (including final AFTER, never Q1 DURING).
          (
            [
              ['Q11:SECTION_41', '修宮室', '17b'],
              ['Q11:SECTION_44', '興造動土(修造同/)', '18a'],
            ] as const
          ).some(
            ([id, hanTitle, hanPage]) =>
              contract.maMucNguon === id &&
              contract.tieuDeHan === hanTitle &&
              contract.trangHanMoDau === hanPage &&
              contract.phepBienDich === 'RULE_GOC' &&
              x === 'SAU_THO_VUONG' &&
              contract.kyHan ===
                '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後' &&
              contract.dieuKienKy.length === 18 &&
              contract.dieuKienKy[17]?.loai === 'THO_VUONG' &&
              contract.dieuKienKy[17]?.chuHan === '土王用事後' &&
              layDauHieuNguPhapHanMucQ11(id)?.dauHieu.some(
                (marker) =>
                  marker.loai === 'SAU_THO_VUONG' &&
                  marker.phia === 'JI' &&
                  marker.chuHanNguon === '土王用事後',
              ),
          ) ||
          // §6/9/12: exact original 又...與...併者 groups, already
          // independently evidenced by q11-compound-source-proposition.
          (['Q11:SECTION_06', 'Q11:SECTION_09', 'Q11:SECTION_12'].includes(contract.maMucNguon) &&
            x === 'TO_HOP_DIEU_KIEN_VOI_NHAU' &&
            contract.phepBienDich === 'VAN_BAN_KHONG_VERTICAL' &&
            layCauGhepNguonQ11(contract.maMucNguon).length === 1 &&
            contract.dieuKienNen.at(-1)?.loai === 'CHUA_KHOA' &&
            contract.dieuKienNen.at(-1)?.chuHan ===
              layCauGhepNguonQ11(contract.maMucNguon)[0]?.chuHanNguon &&
            layDauHieuNguPhapHanMucQ11(contract.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'TO_HOP_DIEU_KIEN_VOI_NHAU' &&
                marker.phia === 'YI' &&
                marker.chuHanNguon === layCauGhepNguonQ11(contract.maMucNguon)[0]?.chuHanNguon,
            )) ||
          // §8: 官日守日相日 are Yi ONLY for subactivity 襲爵受封,
          // NOT general source Yi for the whole 施恩封拜 heading.
          (contract.maMucNguon === 'Q11:SECTION_08' &&
            x === 'GIOI_HAN_CHI_RIENG_VIEC' &&
            contract.phepBienDich === 'VAN_BAN_KHONG_VERTICAL' &&
            contract.tieuDeHan === '施恩封拜(襲爵受封同/)' &&
            contract.nenHan ===
              '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日官日守日相日止宜襲爵受封' &&
            contract.dieuKienNen.length === 15 &&
            contract.dieuKienNen[14]?.loai === 'CHUA_KHOA' &&
            contract.dieuKienNen[14]?.chuHan === '官日守日相日止宜襲爵受封' &&
            layCauNguonCoPhamViQ11(contract.maMucNguon).length === 1 &&
            layCauNguonCoPhamViQ11(contract.maMucNguon)[0]?.chuHanNguon === '止宜襲爵受封' &&
            layDauHieuNguPhapHanMucQ11(contract.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'GIOI_HAN_CHI_RIENG_VIEC' &&
                marker.phia === 'YI' &&
                marker.chuHanNguon === '止宜襲爵受封',
            )) ||
          // §46 repairs warehouses: one additional ORIGINAL Yi group
          // 又 A 與 B 併者 must stay a SINGLE UNKNOWN conjunction.
          (contract.maMucNguon === 'Q11:SECTION_46' &&
            x === 'TO_HOP_DIEU_KIEN_VOI_NHAU' &&
            contract.nenHan ===
              '宜天徳月徳天徳合月徳合天赦天願三合滿日又收日母倉六合五富天倉與月徳四相時徳開日併者' &&
            contract.dieuKienNen.length === 9 &&
            contract.dieuKienNen[8]?.loai === 'CHUA_KHOA' &&
            contract.dieuKienNen[8]?.chuHan === '又收日母倉六合五富天倉與月徳四相時徳開日併者' &&
            layDauHieuNguPhapHanMucQ11(contract.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'TO_HOP_DIEU_KIEN_VOI_NHAU' &&
                marker.phia === 'YI' &&
                marker.chuHanNguon === '又收日母倉六合五富天倉與月徳四相時徳開日併者',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_46' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan ===
              '忌月建土府月破大耗平日劫煞災煞月煞月虚月刑月害月厭大時天吏小耗天賊四耗四廢四窮五虚九空土符地囊土王用事後' &&
            contract.dieuKienKy.length === 24 &&
            contract.dieuKienKy[23]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[23]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(contract.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          // §56 separates two named subactivity Ji after its 14 common Ji.
          // Scoped 壬-day and 卯-day markers are NOT blanket Ji number 15/16.
          (contract.maMucNguon === 'Q11:SECTION_56' &&
            x === 'GIOI_HAN_CHI_RIENG_VIEC' &&
            contract.kyHan ===
              '忌土府月破平日收日閉日劫煞災煞月煞月刑月厭四廢土符地囊土王用事後壬日止忌開渠卯日止忌穿井' &&
            contract.dieuKienKy.length === 14 &&
            layDauHieuNguPhapHanMucQ11(contract.maMucNguon)
              ?.dauHieu.filter(
                (marker) => marker.loai === 'GIOI_HAN_CHI_RIENG_VIEC' && marker.phia === 'JI',
              )
              .map((marker) => marker.chuHanNguon)
              .join('|') === '壬日止忌開渠|卯日止忌穿井') ||
          (contract.maMucNguon === 'Q11:SECTION_56' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan ===
              '忌土府月破平日收日閉日劫煞災煞月煞月刑月厭四廢土符地囊土王用事後壬日止忌開渠卯日止忌穿井' &&
            contract.dieuKienKy.length === 14 &&
            contract.dieuKienKy[13]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[13]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(contract.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_55' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan ===
              '忌月建土府月破平日死神收日閉日劫煞災煞月煞月刑月害月厭大時天吏死氣四廢五墓土符地囊土王用事後' &&
            contract.dieuKienKy.length === 21 &&
            contract.dieuKienKy[20]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[20]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_58' &&
            x === 'GIOI_HAN_CHI_RIENG_VIEC' &&
            contract.kyHan === '忌月破劫煞災煞月煞月刑月厭四廢九坎土府土符地囊土王用事後止忌補垣' &&
            contract.phepBienDich === 'VAN_BAN_KHONG_VERTICAL' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'GIOI_HAN_CHI_RIENG_VIEC' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '止忌補垣',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_58' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan === '忌月破劫煞災煞月煞月刑月厭四廢九坎土府土符地囊土王用事後止忌補垣' &&
            contract.dieuKienKy.length === 12 &&
            contract.dieuKienKy[11]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[11]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_57' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan === '忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後' &&
            contract.dieuKienKy.length === 11 &&
            contract.dieuKienKy[10]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[10]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_68' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan ===
              '忌月建土府月破平日死神劫煞災煞月煞月刑月厭地火大時天吏死氣四廢五墓九焦土符地囊乙日土王用事後' &&
            contract.dieuKienKy.length === 21 &&
            contract.dieuKienKy[20]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[20]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (m) =>
                m.loai === 'SAU_THO_VUONG' && m.phia === 'JI' && m.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_71' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan ===
              '忌月建土府月破平日收日劫煞災煞月煞月刑月害月厭四廢五墓土符地囊復日重日土王用事後' &&
            contract.dieuKienKy.length === 18 &&
            contract.dieuKienKy[17]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[17]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_62' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan === '忌月建土府劫煞災煞月煞月刑月厭土符地囊土王用事後' &&
            contract.dieuKienKy.length === 10 &&
            contract.dieuKienKy[9]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[9]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_60' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan === '忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後' &&
            contract.dieuKienKy.length === 11 &&
            contract.dieuKienKy[10]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[10]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_61' &&
            x === 'SAU_THO_VUONG' &&
            contract.kyHan === '忌土府月厭土符地囊土王用事後' &&
            contract.dieuKienKy.length === 5 &&
            contract.dieuKienKy[4]?.loai === 'THO_VUONG' &&
            contract.dieuKienKy[4]?.chuHan === '土王用事後' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'SAU_THO_VUONG' &&
                marker.phia === 'JI' &&
                marker.chuHanNguon === '土王用事後',
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_63' &&
            x === 'KHOANG_TIET_KHI' &&
            contract.nenHan === '宜立冬後立春前危日午日申日' &&
            contract.dieuKienNen.length === 1 &&
            contract.dieuKienNen[0]?.loai === 'CHUA_KHOA' &&
            contract.dieuKienNen[0]?.chuHan === '立冬後立春前危日午日申日' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'KHOANG_TIET_KHI' &&
                marker.phia === 'YI' &&
                marker.chuHanNguon === '立冬後立春前' &&
                marker.viTri === 1,
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_65' &&
            x === 'KHOANG_TIET_KHI' &&
            contract.nenHan === '宜霜降後立春前執日危日收日' &&
            contract.dieuKienNen.length === 1 &&
            contract.dieuKienNen[0]?.loai === 'CHUA_KHOA' &&
            contract.dieuKienNen[0]?.chuHan === '霜降後立春前執日危日收日' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'KHOANG_TIET_KHI' &&
                marker.phia === 'YI' &&
                marker.chuHanNguon === '霜降後立春前' &&
                marker.viTri === 1,
            )) ||
          (contract.maMucNguon === 'Q11:SECTION_66' &&
            x === 'KHOANG_TIET_KHI' &&
            contract.nenHan === '宜雨水後立夏前執日危日收日' &&
            contract.dieuKienNen.length === 1 &&
            contract.dieuKienNen[0]?.loai === 'CHUA_KHOA' &&
            contract.dieuKienNen[0]?.chuHan === '雨水後立夏前執日危日收日' &&
            layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.some(
              (marker) =>
                marker.loai === 'KHOANG_TIET_KHI' &&
                marker.phia === 'YI' &&
                marker.chuHanNguon === '雨水後立夏前' &&
                marker.viTri === 1,
            ))
        ),
    ) ||
    (contract.nenHan === null &&
      (contract.dieuKienNen.length !== 0 ||
        layDauHieuNguPhapHanMucQ11(muc.maMucNguon)?.dauHieu.find(
          (x) => x.loai === 'KHONG_CO_DONG_NEN_RIENG',
        )?.chuHanNguon !==
          (['Q11:SECTION_30', 'Q11:SECTION_67'].includes(contract.maMucNguon)
            ? '遠迴乘船渡水無宜日'
            : ['Q11:SECTION_47', 'Q11:SECTION_48'].includes(contract.maMucNguon)
              ? '鼓鑄苫蓋無宜日'
              : '療目針刺無宜日'))) ||
    (contract.phepBienDich === 'RULE_GOC'
      ? !muc.coVerticalHienTai ||
        !muc.maVerticalHienTai ||
        rules.length !==
          contract.dieuKienNen.length +
            contract.dieuKienKy.length -
            soTenBiGopViDiDanh -
            soMenhDePhuChuKhongLaRule +
            soRulePhoChuQ10Rieng
      : muc.coVerticalHienTai !== false ||
        muc.maVerticalHienTai !== undefined ||
        rules.length !== 0 ||
        ![
          'Q11:SECTION_04',
          'Q11:SECTION_05',
          'Q11:SECTION_06', // linked Yi 又/與/併者 source-only
          'Q11:SECTION_07',
          'Q11:SECTION_08', // 官日守日相日 止宜襲爵受封 scoped subactivity
          'Q11:SECTION_09', // linked Yi

          'Q11:SECTION_10',
          'Q11:SECTION_11',
          'Q11:SECTION_12', // same joined Yi pattern with own p847 provenance
          'Q11:SECTION_13',
          'Q11:SECTION_14',
          'Q11:SECTION_20', // no military vertical, 13 Yi/25 Ji
          'Q11:SECTION_21', // same 25 Ji, 11 Yi
          'Q11:SECTION_22', // unique 閉日 Ji, 7 Yi/26 Ji
          'Q11:SECTION_23',
          'Q11:SECTION_24',
          'Q11:SECTION_25',
          'Q11:SECTION_26',
          'Q11:SECTION_28',
          'Q11:SECTION_30',
          'Q11:SECTION_38',
          'Q11:SECTION_40', // Hán/Viet p854, source-only AFTER UNKNOWN
          'Q11:SECTION_42', // fortifications p855, source-only
          'Q11:SECTION_43', // dikes p855, source-only
          'Q11:SECTION_45',
          'Q11:SECTION_46', // 8 atomic Yi + 1 conjunctive UNKNOWN, 24 Ji
          'Q11:SECTION_47',
          'Q11:SECTION_48',
          'Q11:SECTION_49',
          'Q11:SECTION_50',
          'Q11:SECTION_56', // scoped 壬/卯 subactivity + AFTER unknown, no vertical
          'Q11:SECTION_58', // 止忌補垣 scoped Ji and AFTER source-only, no vertical
          'Q11:SECTION_63', // winter interval AND 危/午/申 remains source-only UNKNOWN
          'Q11:SECTION_65', // seasonal conjunction stays UNKNOWN; no vertical
          'Q11:SECTION_66', // seasonal conjunction stays UNKNOWN; no vertical
        ].includes(contract.maMucNguon))
  ) {
    throw new Error('Mục Q11 đã khóa không còn đúng toàn văn Hán–Việt và bộ rule gốc');
  }

  const seen = new Set<string>();
  const seenOriginalClauses = new Set<string>();
  const clauses = [
    ...contract.dieuKienNen.map((c) => ({ ...c, tacDong: TacDongDungSu.NEN })),
    ...contract.dieuKienKy.map((c) => ({ ...c, tacDong: TacDongDungSu.KY })),
  ];
  const boSungKhongPhaiMenhDeGoc: Readonly<Record<string, MaYeuTo>> = {
    VO_LOC: MaYeuTo.VO_LOC,
    THUONG_SOC: MaYeuTo.THUONG_SOC,
    TU_LY: MaYeuTo.TU_LY,
    TU_TUYET: MaYeuTo.TU_TUYET,
    HOI_NHAT: MaYeuTo.HOI_NHAT,
  };
  let soRulePhoChuQ10DaKiem = 0;
  for (const rule of rules) {
    if (seen.has(rule.ma) || rule.congViec !== muc.maVerticalHienTai) {
      throw new Error('Mục Q11 có rule trùng hoặc sai vertical của nguyên thư');
    }
    seen.add(rule.ma);
    // §2/§3 have exactly five legacy Q10 supplements alongside original
    // Q11 text. Check the WHOLE five-item set and exact source identities,
    // but NEVER count an inherited/Q10 rule as original Q11 Yi/Ji.
    if (cauPhucTuCoQuyTacPhoChuQ10) {
      const prefix = contract.maMucNguon === 'Q11:SECTION_02' ? 'CAU_PHUC' : 'CAU_TU';
      const suffix = rule.ma.startsWith(prefix + '_KY_')
        ? rule.ma.slice((prefix + '_KY_').length)
        : '';
      const supplemental = boSungKhongPhaiMenhDeGoc[suffix];
      if (supplemental) {
        const q11Refs = rule.nguon.filter((r) => r.quyen === 11);
        const q10Refs = rule.nguon.filter((r) => r.quyen === 10);
        const isQ10Calendar = ['TU_LY', 'TU_TUYET', 'HOI_NHAT'].includes(suffix);
        const ok =
          rule.tacDong === TacDongDungSu.KY &&
          rule.dieuKien.loai === 'YEU_TO' &&
          rule.dieuKien.ma === supplemental &&
          q11Refs.length === 2 &&
          q11Refs.every((r) => r.daXacMinh && r.tenGoc === contract.tieuDeHan) &&
          q11Refs.some(
            (r) => r.loaiNguon === LoaiNguon.BAN_VIET && r.tap === 1 && r.trang === 844,
          ) &&
          q11Refs.some(
            (r) =>
              r.loaiNguon === LoaiNguon.HAN_BAN &&
              r.ghiChu?.includes('WYG_011-' + contract.trangHanMoDau),
          ) &&
          (isQ10Calendar
            ? q10Refs.length === 2 &&
              q10Refs.some(
                (r) =>
                  r.loaiNguon === LoaiNguon.BAN_VIET &&
                  r.tap === 1 &&
                  r.trang === 828 &&
                  r.daXacMinh,
              ) &&
              q10Refs.some(
                (r) =>
                  r.loaiNguon === LoaiNguon.HAN_BAN &&
                  r.daXacMinh &&
                  r.ghiChu?.includes('WYG_010-69a'),
              )
            : q10Refs.length === 0) &&
          layDauHieuNguPhapHanMucQ11('Q11:SECTION_02')?.dauHieu.some(
            (marker) =>
              marker.loai === 'GHI_CHU_CHIEU_Q10' &&
              marker.chuHanNguon === PHU_CHU_Q10_CAU_PHUC_HAN,
          );
        if (!ok) throw new Error('Q11 §2/§3 có phụ chú Q10 giả hoặc thiếu chứng cứ độc lập');
        soRulePhoChuQ10DaKiem += 1;
        continue;
      }
    }
    const expected = clauses.find(
      (c) =>
        c.tacDong === rule.tacDong &&
        rule.dieuKien.loai === c.loai &&
        (c.loai === 'TRUC'
          ? rule.dieuKien.loai === 'TRUC' && rule.dieuKien.truc === c.truc
          : c.loai === 'YEU_TO'
            ? rule.dieuKien.loai === 'YEU_TO' && rule.dieuKien.ma === c.maYeuTo
            : c.loai === 'CHI_NGAY'
              ? rule.dieuKien.loai === 'CHI_NGAY' && rule.dieuKien.chi === c.chi
              : c.loai === 'CAN_NGAY'
                ? rule.dieuKien.loai === 'CAN_NGAY' && rule.dieuKien.can === c.can
                : c.loai === 'NGAY_AM'
                  ? rule.dieuKien.loai === 'NGAY_AM' && rule.dieuKien.ngay === c.ngay
                  : c.loai === 'THO_VUONG'
                    ? rule.dieuKien.loai === 'THO_VUONG'
                    : false),
    );
    if (expected) {
      const identity =
        expected.tacDong +
        ':' +
        expected.loai +
        ':' +
        (expected.loai === 'TRUC'
          ? expected.truc
          : expected.loai === 'YEU_TO'
            ? expected.maYeuTo
            : expected.loai === 'CHI_NGAY'
              ? expected.chi
              : expected.loai === 'CAN_NGAY'
                ? expected.can
                : expected.loai === 'NGAY_AM'
                  ? expected.ngay
                  : expected.maDieuKienNguon);
      if (seenOriginalClauses.has(identity)) {
        throw new Error('Q11 trùng mệnh đề nguyên thư và bỏ sót mệnh đề khác');
      }
      seenOriginalClauses.add(identity);
    }
    const matched = timChuHanChoRuleNguonQ11(muc.maMucNguon, rule);
    // Original Q11 testimony must be EXACTLY one Việt + one Hán.
    // §18 丑日 alone also has an INDEPENDENT Q10 百忌日 source reference,
    // which must not be erased just to satisfy this Q11 source contract.
    const q11Refs = rule.nguon.filter((ref) => ref.quyen === 11);
    const otherRefs = rule.nguon.filter((ref) => ref.quyen !== 11);
    const extraQ10Suu =
      contract.maMucNguon === 'Q11:SECTION_18' &&
      expected?.chuHan === '丑日' &&
      otherRefs.length === 1 &&
      otherRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
      otherRefs[0]?.quyen === 10 &&
      otherRefs[0]?.muc === '百忌日' &&
      otherRefs[0]?.tenGoc === '丑日忌冠帶' &&
      otherRefs[0]?.daXacMinh === true;
    // ONLY §1 福生 Yi is omitted in Việt I p844 but present in
    // Hán Q11 WYG_011-6a AND independently defined by Hán Q6 40b.
    // Require exactly the TWO real Hán references. Never forge a
    // Vietnamese p844 Phúc Sinh ref or waive this in other sections.
    const phucSinh01HaiHan =
      contract.maMucNguon === 'Q11:SECTION_01' &&
      contract.tieuDeHan === '祭祀' &&
      contract.nenHan ===
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳天巫開日普護福生聖心益後續世' &&
      expected?.chuHan === '福生' &&
      expected.tacDong === TacDongDungSu.NEN &&
      q11Refs.length === 1 &&
      q11Refs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
      q11Refs[0]?.tenGoc === '祭祀' &&
      q11Refs[0]?.daXacMinh === true &&
      q11Refs[0]?.ghiChu?.includes('WYG_011-6a') === true &&
      otherRefs.length === 1 &&
      otherRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
      otherRefs[0]?.quyen === 6 &&
      otherRefs[0]?.muc === '福生' &&
      otherRefs[0]?.tenGoc === '福生' &&
      otherRefs[0]?.daXacMinh === true &&
      otherRefs[0]?.ghiChu?.includes('WYG_006-40b..41a') === true;
    // ONLY §19 Hán Q11 has 月厭 but Việt Q11 p849 omits it.
    // Require a real original Hán Q11 Ji PLUS independent two
    // Q10 references. No forged Vietnamese Q11 p849 reference.
    const nguyetYem19HanQ11Q10 =
      contract.maMucNguon === 'Q11:SECTION_19' &&
      contract.tieuDeHan === '行幸遣使(出行同/)' &&
      contract.kyHan === '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日' &&
      expected?.chuHan === '月厭' &&
      expected.tacDong === TacDongDungSu.KY &&
      rule.ma === 'XUAT_HANH_Q10_KY_NGUYET_YEM' &&
      q11Refs.length === 1 &&
      q11Refs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
      q11Refs[0]?.tenGoc === '行幸遣使' &&
      q11Refs[0]?.muc === '行幸遣使〈出行同〉' &&
      q11Refs[0]?.daXacMinh === true &&
      q11Refs[0]?.ghiChu?.includes('WYG_011-11a') === true &&
      otherRefs.length === 2 &&
      otherRefs.every((ref) => ref.daXacMinh && ref.quyen === 10 && ref.tenGoc === '月厭') &&
      otherRefs.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET &&
          ref.tap === 1 &&
          ref.trang === 806 &&
          ref.muc === 'Nguyệt Yếm - Địa Hỏa',
      ) &&
      otherRefs.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.muc === '月厭');
    const binhNhatChiCoHaiHan =
      contract.maMucNguon === 'Q11:SECTION_60' &&
      contract.tieuDeHan === '修飾垣墻' &&
      expected?.chuHan === '平日' &&
      expected.tacDong === TacDongDungSu.NEN &&
      contract.nenHan === '宜平日' &&
      q11Refs.length === 1 &&
      q11Refs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
      q11Refs[0]?.daXacMinh === true &&
      q11Refs[0]?.tenGoc === '修飾垣墻' &&
      q11Refs[0]?.ghiChu?.includes('WYG_011-22b') === true &&
      otherRefs.length === 1 &&
      otherRefs[0]?.loaiNguon === LoaiNguon.HAN_BAN &&
      otherRefs[0]?.quyen === 10 &&
      otherRefs[0]?.muc === '平日' &&
      otherRefs[0]?.tenGoc === '平日' &&
      otherRefs[0]?.daXacMinh === true &&
      otherRefs[0]?.ghiChu?.includes('WYG_010-19a') === true;
    const binhThuongSongBan =
      q11Refs.length === 2 &&
      (otherRefs.length === 0 || extraQ10Suu) &&
      q11Refs.every(
        (ref) => ref.daXacMinh && ref.tenGoc === (contract.tenHanMucHienThi ?? contract.tieuDeHan),
      ) &&
      q11Refs.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === contract.trangViet,
      ) &&
      q11Refs.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.HAN_BAN &&
          ref.ghiChu?.includes('WYG_011-' + contract.trangHanMoDau) &&
          (!['Q11:SECTION_16', 'Q11:SECTION_39', 'Q11:SECTION_44'].includes(contract.maMucNguon) ||
            ref.muc === contract.tieuDeHan),
      );
    if (
      !expected ||
      !matched ||
      matched.chuNguonHan !== expected.chuHan ||
      !(binhThuongSongBan || binhNhatChiCoHaiHan || phucSinh01HaiHan || nguyetYem19HanQ11Q10)
    ) {
      throw new Error('Q11 toàn mục không chứng minh mệnh đề gốc với song bản Việt–Hán');
    }
  }
  if (
    contract.phepBienDich === 'RULE_GOC' &&
    (seenOriginalClauses.size !== clauses.length - soTenBiGopViDiDanh - soMenhDePhuChuKhongLaRule ||
      soRulePhoChuQ10DaKiem !== soRulePhoChuQ10Rieng)
  ) {
    throw new Error('Q11 thiếu một mệnh đề nguồn gốc dù đủ số rule');
  }
  const stable = Boolean(context && context.tietKhiDoiChiThangTrongNgay.length === 0);
  const trucNgay = stable
    ? tinhThapNhiTruc(context!.chiThangTheoTiet, context!.canChiNgay.chi)
    : undefined;
  const cacMenhDeNen = contract.dieuKienNen.map((c) => chungNhanDieuKien(c, context, trucNgay));
  const cacMenhDeKy = contract.dieuKienKy.map((c) => chungNhanDieuKien(c, context, trucNgay));
  const daKhoaToanBoMucQ11TrongNgay = [...cacMenhDeNen, ...cacMenhDeKy].every(
    (c) => c.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
  );

  return {
    maMucNguon: muc.maMucNguon,
    tenHan: contract.tenHanMucHienThi ?? contract.tieuDeHan,
    trangHanMoDau: contract.trangHanMoDau,
    trangViet: contract.trangViet,
    chuHanNen: contract.nenHan,
    chuHanKy: contract.kyHan,
    cacMenhDeNen,
    cacMenhDeKy,
    soMenhDeKyGoc: contract.dieuKienKy.length - soMenhDePhuChuKhongLaRule,
    daKhoaVanBanHaiChungBan: true,
    trangThai: daKhoaToanBoMucQ11TrongNgay
      ? 'DA_KHOA_MENH_DE_TRONG_NGAY'
      : stable
        ? 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO'
        : 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    daKhoaToanBoMucQ11TrongNgay,
    duocKetLuanNgay: false,
  };
}
