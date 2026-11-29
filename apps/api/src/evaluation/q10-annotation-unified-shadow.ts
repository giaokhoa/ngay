import {
  LIEN_KET_PHO_CHU_CANONICAL,
  MUC_DUNG_SU_LIEN_KET_Q10_Q11,
} from '../sources/hiep-ky-q10-q11-canonical';
import { DANH_MUC_73_DUNG_SU_Q11, kiemTraDanhMuc73Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  DauVetPhoChuLienThong,
  TrangThaiTruocLienThongQ10,
  thuPhoChuLienThongQ10,
} from './q10-annotation-relation-proof';
import {
  DuKienPhoChuQ10,
  NguCanKhoaQ10,
  VetPhoChuCoNguonQ10,
  thuPhoChuNenKyQ10,
} from './q10-annotation-priority-proof';

/**
 * A SINGLE SHADOW orchestration pass:
 * (1) source-locked per-item Q10 annotation clauses 02–11 with limits;
 * (2) canonical Q10 PC12/19/22/24/25 relationships;
 * (3) Q11 source-section relations PC17/20 on balanced days (no fabricated verticals);
 * (4) PC15 display-label projection on independently proven 往亡;
 * (5) PC16 月厭 suppresses related 宜 and projects 宣→布 when externally proved;
 * (6) PC27 開日 suppresses 宜 for three Q11 sections; 忌 exception unproved;
 * (7) PC28 only suppresses 宜 §71/73 when the ENTIRE compound factor is independently verified.
 *
 * This is NOT an implementation of 31 Q10 clauses, a factor/date oracle
 * or a real selectable-day endpoint. In particular:
 * - input evidence is external; daKhoaNguon must not be set by guessing;
 * - PC08/09/11, PC18/21/23/26–31 and the broader OR/AND semantics of PC14 remain incomplete;
 * - PC16/27 are guarded semantic transformations, NOT date-condition calculators;
 * - PC27/28 never clear 忌 without their separate source-specific taboo oracles;
 * - PC15 supplies only a guarded label projection, not a new day-eligibility rule;
 * - no calculation of suitability from the absence of an annotated Kị.
 */
/**
 * Q10 PC15: 凡宜宣政事之日遇往亡則改宣為布
 * This is ONLY a label substitution in the calendar annotation layer.
 * It does not create a new source 宜 for 布政事 or modify source facts.
 */
export interface NguCanDoiNhanQ10 {
  maKhoan: 'Q10:PHO_CHU_15';
  /** Independent date/factor oracle for 往亡, never inferred here. */
  daKhoaVangVong: boolean;
}

export type TrangThaiDoiNhanQ10 =
  | 'DOI_NHAN_NEN_DA_KHOA'
  | 'CHUA_KHOA_VANG_VONG_HOAC_NGUON'
  | 'CHUA_XAC_MINH_NGUYET_YEM_HOAC_NGUON'
  | 'DA_XAC_MINH_KHONG_PHAM_NGUYET_YEM'
  | 'KHONG_CO_NEN_DE_DOI';

export interface VetDoiNhanNenQ10 {
  maKhoan: 'Q10:PHO_CHU_15' | 'Q10:PHO_CHU_16';
  /** The original 宜 remains attached to Q11:SECTION_12. */
  maMucNguon: 'Q11:SECTION_12';
  /** A display label for this annotation, NOT an added source-positive rule. */
  maNhanDuocGhi: 'Q11:SECTION_13' | null;
  trangThai: TrangThaiDoiNhanQ10;
}

/**
 * Q10 PC17 and PC20 are unidirectional, source-section relations.
 * Unlike the 11-activity canonical crosswalk, these may touch Q11 sections
 * without existing legacy verticals, so they MUST use Q11:SECTION_XX IDs.
 */
export const LIEN_THONG_MUC_NGUON_Q10 = [
  {
    maKhoan: 'Q10:PHO_CHU_17',
    maMucNguon: 'Q11:SECTION_25', // 結婚姻
    maMucDich: ['Q11:SECTION_18', 'Q11:SECTION_26', 'Q11:SECTION_27', 'Q11:SECTION_28'], // 冠帶 納采問名 嫁娶 進人口
    ngoaiLe: 'GAP_DUC_VAN_KY_VAN_CHU_KY',
  },
  {
    maKhoan: 'Q10:PHO_CHU_20',
    maMucNguon: 'Q11:SECTION_32', // 解除
    maMucDich: ['Q11:SECTION_34', 'Q11:SECTION_35'], // 整容剃頭 整手足甲
    ngoaiLe: 'GAP_DUC_VAN_KY_VAN_CHU_KY',
  },
] as const;

export type KetLuanLienThongMucNguonQ10 =
  | 'LUOC_CHU_KY'
  | 'GIU_KY_CHUYEN_BIET'
  | 'DIEU_KIEN_NGUON_KHONG_KHOP'
  | 'KHONG_CO_GHI_KY'
  | 'THIEU_TRANG_THAI_DA_KHOA';

export interface VetLienThongMucNguonQ10 {
  maKhoan: string;
  maMucNguon: string;
  maMucDich: string;
  ketQua: KetLuanLienThongMucNguonQ10;
}

/**
 * PC16 source: 月厭忌行幸上官. This discriminated state MUST be established
 * by an independent factor + date oracle before using this shadow proof.
 * Absence and unknown are intentionally NOT the same thing.
 */
export type TinhTrangNguyetYemPC16 =
  'CHUA_XAC_MINH' | 'DA_XAC_MINH_KHONG_PHAM' | 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN';

export interface CanCuNguyetYemPC16 {
  maKhoan: 'Q10:PHO_CHU_16';
  tinhTrang: TinhTrangNguyetYemPC16;
}

export const MUC_Q11_KHONG_CHU_NEN_PC16 = [
  'Q11:SECTION_06', // 頒詔
  'Q11:SECTION_08', // 施恩封拜
  'Q11:SECTION_09', // 詔命公卿招賢
  'Q11:SECTION_10', // 舉正直
] as const;

export type XuLyNguCanPC16 =
  | 'LUOC_CHU_NEN'
  | 'CHUA_XAC_MINH_NGU_CAN'
  | 'DA_XAC_MINH_KHONG_PHAM'
  | 'THIEU_TRANG_THAI_NGUON'
  | 'KHONG_CO_CHU_NEN';

export interface VetNguCanPC16 {
  maKhoan: 'Q10:PHO_CHU_16';
  maMucNguon: string;
  ketQua: XuLyNguCanPC16;
}

/**
 * Q10 PC27: 凡開日不註宜破土安葬啟攢亦不註忌遇忌則註
 * Only the unconditional NO 宜 part is encoded: the exception-sensitive
 * 忌 half is retained unchanged pending independent taboo-factor evidence.
 */
export type TinhTrangKhaiNhatPC27 =
  'CHUA_XAC_MINH' | 'DA_XAC_MINH_KHONG_KHAI' | 'DA_XAC_MINH_NGAY_KHAI';

export interface CanCuKhaiNhatPC27 {
  maKhoan: 'Q10:PHO_CHU_27';
  tinhTrang: TinhTrangKhaiNhatPC27;
}

export const MUC_Q11_KHONG_CHU_NEN_PC27 = [
  'Q11:SECTION_71', // 破土
  'Q11:SECTION_72', // 安葬
  'Q11:SECTION_73', // 啓攢
] as const;

export type KetQuaKhaiNhatPC27 =
  | 'KHONG_CHU_NEN'
  | 'CHUA_XAC_MINH_NGAY_KHAI'
  | 'DA_XAC_MINH_KHONG_PHAI_KHAI'
  | 'CHUA_KHOA_MUC_NGUON'
  | 'KHONG_CO_CHU_NEN';

export interface VetKhaiNhatPC27 {
  maKhoan: 'Q10:PHO_CHU_27';
  maMucNguon: string;
  ketQua: KetQuaKhaiNhatPC27;
  /** No decision about Kị is justified without source-specific 遇忌 evidence. */
  chuKy: 'GIU_NGUYEN_CHUA_KHOA_NGOAI_LE_KY';
}

/**
 * Q10 PC28: 凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢.
 *
 * Only the last, no-宜 clause (for 破土 and 啟攢) is admitted, when an
 * EXTERNAL oracle has verified the FULL compound source condition.
 * We do not guess the AND/OR of 四忌/四窮 or 鳴吠/鳴吠對.
 * In particular, do not use this to remove any original/annotated 忌.
 */
export type TinhTrangPC28 =
  'CHUA_XAC_MINH' | 'DA_XAC_MINH_KHONG_DU_DIEU_KIEN' | 'DA_XAC_MINH_TO_HOP_PC28';

export interface CanCuPC28 {
  maKhoan: 'Q10:PHO_CHU_28';
  tinhTrang: TinhTrangPC28;
}

export const MUC_Q11_KHONG_CHU_NEN_PC28 = [
  'Q11:SECTION_71', // 破土
  'Q11:SECTION_73', // 啓攢
] as const;

export type KetQuaPC28 =
  | 'LUOC_CHU_NEN'
  | 'CHUA_XAC_MINH_TO_HOP'
  | 'DA_XAC_MINH_KHONG_DU_DIEU_KIEN'
  | 'CHUA_KHOA_MUC_NGUON'
  | 'KHONG_CO_CHU_NEN';

export interface VetPC28 {
  maKhoan: 'Q10:PHO_CHU_28';
  maMucNguon: string;
  ketQua: KetQuaPC28;
  /** The first '止忌安葬' half needs a separate taboo oracle. */
  chuKy: 'GIU_NGUYEN_CHUA_KHOA_PHEP_GIOI_HAN_KY';
}

export interface KetQuaThuKernelPhoChuQ10 {
  trangThai: readonly DuKienPhoChuQ10[];
  vetNenKy: readonly VetPhoChuCoNguonQ10[];
  vetLienThong: readonly DauVetPhoChuLienThong[];
  vetLienThongMucNguon: readonly VetLienThongMucNguonQ10[];
  vetNguCanPC16: readonly VetNguCanPC16[];
  vetKhaiNhatPC27: readonly VetKhaiNhatPC27[];
  vetPC28: readonly VetPC28[];
  vetDoiNhanNen: readonly VetDoiNhanNenQ10[];
  phamVi: 'SHADOW_Q10_PC02_14_16_17_19_20_22_24_25_27_28_CO_GIOI_HAN';
}

function timMucNguonTuQ11Vertical(maVertical: string): string {
  const match = DANH_MUC_73_DUNG_SU_Q11.filter((item) => item.maVerticalHienTai === maVertical);
  if (match.length !== 1) throw new Error(`Không có crosswalk unique Q11 section: ${maVertical}`);
  return match[0]!.maMucNguon;
}

function canBangChoLienThong(row: DuKienPhoChuQ10): TrangThaiTruocLienThongQ10['tinhTrangCanBang'] {
  if (row.phepCan === 'CAT_HUNG_CAN_BANG_CO_NEN') return 'CAT_HUNG_CAN_BANG_CO_NEN';
  if (row.phepCan === 'CAT_HUNG_CAN_BANG_KHONG_CHU') return 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY';
  return 'KHONG_CAN_BANG';
}

/**
 * Source-bounded Q10 context. One options object instead of one extra positional
 * argument per special clause. Missing proof means no clause activation.
 * Caller must supply independently verified facts; these are NOT date oracles.
 */
export interface NguCanPhoChuQ10 {
  nguCan?: readonly NguCanKhoaQ10[];
  doiNhan?: readonly NguCanDoiNhanQ10[];
  nguyetYemPC16?: Readonly<CanCuNguyetYemPC16>;
  ngayKhaiPC27?: Readonly<CanCuKhaiNhatPC27>;
  tuKyTuCungPC28?: Readonly<CanCuPC28>;
}

export function thuKernelPhoChuQ10Shadow(
  inputs: readonly DuKienPhoChuQ10[],
  context: Readonly<NguCanPhoChuQ10> = {},
): KetQuaThuKernelPhoChuQ10 {
  const { nguCan = [], doiNhan = [], nguyetYemPC16, ngayKhaiPC27, tuKyTuCungPC28 } = context;
  const loi = kiemTraDanhMuc73Q11();
  if (loi.length) throw new Error(`Không thể biên dịch Q10: ${loi.join('; ')}`);

  const khoanDau = thuPhoChuNenKyQ10(inputs, nguCan);
  const bySourceId = new Map(khoanDau.trangThai.map((row) => [row.maMucNguon, row]));
  const byCanonicalId = new Map<string, string>();

  const inputLienThong: TrangThaiTruocLienThongQ10[] = [];
  for (const muc of MUC_DUNG_SU_LIEN_KET_Q10_Q11) {
    const maSection = timMucNguonTuQ11Vertical(muc.maVerticalHienTai);
    const row = bySourceId.get(maSection);
    if (!row) continue;

    byCanonicalId.set(muc.ma, maSection);
    inputLienThong.push({
      maDungSu: muc.ma,
      daKhoaNguon: row.daKhoaNguon && row.phepCan !== 'CHUA_KHOA_PHEP_CAN',
      coKyGoc: row.coKyGoc,
      chuKy: row.chuKy,
      chuNen: row.chuNen,
      tinhTrangCanBang: canBangChoLienThong(row),
      // Only a Q10-special prohibition, not ordinary hung-wins Kị,
      // can block omission by a cross-use clause.
      giuKyChuyenBiet: row.ducVanKy,
    });
  }

  const lienThong = thuPhoChuLienThongQ10(inputLienThong, LIEN_KET_PHO_CHU_CANONICAL);
  const finalBySection = new Map(khoanDau.trangThai.map((row) => [row.maMucNguon, { ...row }]));

  for (const row of lienThong.trangThai) {
    const maSection = byCanonicalId.get(row.maDungSu);
    if (!maSection) throw new Error(`Mất crosswalk canonical Q11: ${row.maDungSu}`);
    const original = finalBySection.get(maSection);
    if (!original) throw new Error(`Mất section trong phép Q10: ${maSection}`);
    // Only transfer the annotation decision. Never transfer status as
    // a good-day verdict or delete raw Nên/Kị source facts.
    original.chuKy = row.chuKy;
  }

  // Q10 PC17/20: evaluate ALL SOURCE predicates from the original stage,
  // before any linked target can be suppressed. No circular propagation,
  // no inference that an omitted Kị is proof a real date is auspicious.
  const vetLienThongMucNguon: VetLienThongMucNguonQ10[] = [];
  for (const link of LIEN_THONG_MUC_NGUON_Q10) {
    const source = bySourceId.get(link.maMucNguon);
    if (!source) continue;
    for (const maMucDich of link.maMucDich) {
      const target = finalBySection.get(maMucDich);
      let ketQua: KetLuanLienThongMucNguonQ10;
      if (
        !source.daKhoaNguon ||
        !target?.daKhoaNguon ||
        source.phepCan === 'CHUA_KHOA_PHEP_CAN' ||
        target.phepCan === 'CHUA_KHOA_PHEP_CAN'
      ) {
        ketQua = 'THIEU_TRANG_THAI_DA_KHOA';
      } else if (
        source.phepCan !== 'CAT_HUNG_CAN_BANG_KHONG_CHU' ||
        !source.coKyGoc ||
        source.chuKy
      ) {
        ketQua = 'DIEU_KIEN_NGUON_KHONG_KHOP';
      } else if (target.ducVanKy) {
        ketQua = 'GIU_KY_CHUYEN_BIET';
      } else if (!target.chuKy) {
        ketQua = 'KHONG_CO_GHI_KY';
      } else {
        target.chuKy = false;
        ketQua = 'LUOC_CHU_KY';
      }
      vetLienThongMucNguon.push({
        maKhoan: link.maKhoan,
        maMucNguon: link.maMucNguon,
        maMucDich,
        ketQua,
      });
    }
  }

  // PC15 changes the *printed label* 宣政事 → 布政事 on an independently
  // proven 往亡 day. Its destination may have no native Q11 宜 fact:
  // NEVER write coNenGoc/chuNen into Q11:SECTION_13 from this projection.
  if (doiNhan.length > 1) throw new Error('Trùng hoặc chưa hỗ trợ quy tắc đổi nhãn Q10');
  const vetDoiNhanNen: VetDoiNhanNenQ10[] = [];
  for (const nguCanDoi of doiNhan) {
    if (nguCanDoi.maKhoan !== 'Q10:PHO_CHU_15') {
      throw new Error('Chưa biên dịch điều kiện đổi nhãn Q10 ngoài khoản 15');
    }
    const nguon = finalBySection.get('Q11:SECTION_12');
    if (
      !nguCanDoi.daKhoaVangVong ||
      !nguon?.daKhoaNguon ||
      nguon.phepCan === 'CHUA_KHOA_PHEP_CAN'
    ) {
      vetDoiNhanNen.push({
        maKhoan: 'Q10:PHO_CHU_15',
        maMucNguon: 'Q11:SECTION_12',
        maNhanDuocGhi: null,
        trangThai: 'CHUA_KHOA_VANG_VONG_HOAC_NGUON',
      });
    } else if (!nguon.chuNen) {
      vetDoiNhanNen.push({
        maKhoan: 'Q10:PHO_CHU_15',
        maMucNguon: 'Q11:SECTION_12',
        maNhanDuocGhi: null,
        trangThai: 'KHONG_CO_NEN_DE_DOI',
      });
    } else {
      vetDoiNhanNen.push({
        maKhoan: 'Q10:PHO_CHU_15',
        maMucNguon: 'Q11:SECTION_12',
        maNhanDuocGhi: 'Q11:SECTION_13',
        trangThai: 'DOI_NHAN_NEN_DA_KHOA',
      });
    }
  }

  // PC16 has ONE independently established compound date condition for
  // both the four suppressed 宜 labels and the 宣政事→布政事 display rename.
  // Never derive YueYan or the two specific royal/civil taboos here.
  const vetNguCanPC16: VetNguCanPC16[] = [];
  if (nguyetYemPC16) {
    const valid: readonly TinhTrangNguyetYemPC16[] = [
      'CHUA_XAC_MINH',
      'DA_XAC_MINH_KHONG_PHAM',
      'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN',
    ];
    if (nguyetYemPC16.maKhoan !== 'Q10:PHO_CHU_16' || !valid.includes(nguyetYemPC16.tinhTrang)) {
      throw new Error('Nguồn/điều kiện Q10 PC16 không hợp lệ');
    }

    const daPham = nguyetYemPC16.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN';
    for (const maMucNguon of MUC_Q11_KHONG_CHU_NEN_PC16) {
      const row = finalBySection.get(maMucNguon);
      let ketQua: XuLyNguCanPC16;
      if (nguyetYemPC16.tinhTrang === 'CHUA_XAC_MINH') {
        ketQua = 'CHUA_XAC_MINH_NGU_CAN';
      } else if (!daPham) {
        ketQua = 'DA_XAC_MINH_KHONG_PHAM';
      } else if (!row?.daKhoaNguon || row.phepCan === 'CHUA_KHOA_PHEP_CAN') {
        ketQua = 'THIEU_TRANG_THAI_NGUON';
      } else if (!row.chuNen) {
        ketQua = 'KHONG_CO_CHU_NEN';
      } else {
        row.chuNen = false;
        ketQua = 'LUOC_CHU_NEN';
      }
      vetNguCanPC16.push({ maKhoan: 'Q10:PHO_CHU_16', maMucNguon, ketQua });
    }

    // The rename is a display projection: NO new source 宜 for SECTION_13.
    const tuyen = finalBySection.get('Q11:SECTION_12');
    const trangThai: TrangThaiDoiNhanQ10 =
      nguyetYemPC16.tinhTrang === 'CHUA_XAC_MINH'
        ? 'CHUA_XAC_MINH_NGUYET_YEM_HOAC_NGUON'
        : !daPham
          ? 'DA_XAC_MINH_KHONG_PHAM_NGUYET_YEM'
          : !tuyen?.daKhoaNguon || tuyen.phepCan === 'CHUA_KHOA_PHEP_CAN'
            ? 'CHUA_XAC_MINH_NGUYET_YEM_HOAC_NGUON'
            : !tuyen.chuNen
              ? 'KHONG_CO_NEN_DE_DOI'
              : 'DOI_NHAN_NEN_DA_KHOA';
    vetDoiNhanNen.push({
      maKhoan: 'Q10:PHO_CHU_16',
      maMucNguon: 'Q11:SECTION_12',
      maNhanDuocGhi: trangThai === 'DOI_NHAN_NEN_DA_KHOA' ? 'Q11:SECTION_13' : null,
      trangThai,
    });
  }

  // PC27: proven 開日 removes only printed 宜 from three source sections.
  // The clause explicitly says 遇忌則註: do not infer/remove/restore
  // annotated 忌 here until its separate factor oracle is source-locked.
  const vetKhaiNhatPC27: VetKhaiNhatPC27[] = [];
  if (ngayKhaiPC27) {
    const valid: readonly TinhTrangKhaiNhatPC27[] = [
      'CHUA_XAC_MINH',
      'DA_XAC_MINH_KHONG_KHAI',
      'DA_XAC_MINH_NGAY_KHAI',
    ];
    if (ngayKhaiPC27.maKhoan !== 'Q10:PHO_CHU_27' || !valid.includes(ngayKhaiPC27.tinhTrang)) {
      throw new Error('Nguồn/điều kiện Q10 PC27 không hợp lệ');
    }
    for (const maMucNguon of MUC_Q11_KHONG_CHU_NEN_PC27) {
      const row = finalBySection.get(maMucNguon);
      let ketQua: KetQuaKhaiNhatPC27;
      if (ngayKhaiPC27.tinhTrang === 'CHUA_XAC_MINH') {
        ketQua = 'CHUA_XAC_MINH_NGAY_KHAI';
      } else if (ngayKhaiPC27.tinhTrang === 'DA_XAC_MINH_KHONG_KHAI') {
        ketQua = 'DA_XAC_MINH_KHONG_PHAI_KHAI';
      } else if (!row?.daKhoaNguon || row.phepCan === 'CHUA_KHOA_PHEP_CAN') {
        ketQua = 'CHUA_KHOA_MUC_NGUON';
      } else if (!row.chuNen) {
        ketQua = 'KHONG_CO_CHU_NEN';
      } else {
        row.chuNen = false;
        ketQua = 'KHONG_CHU_NEN';
      }
      vetKhaiNhatPC27.push({
        maKhoan: 'Q10:PHO_CHU_27',
        maMucNguon,
        ketQua,
        chuKy: 'GIU_NGUYEN_CHUA_KHOA_NGOAI_LE_KY',
      });
    }
  }

  // PC28 follows PC27: both remove only a book-listed 宜 annotation.
  // No Kị is cleared or restored: 四忌/四窮 "止忌安葬" and the PC27
  // "遇忌則註" exception still require independent source/date proof.
  const vetPC28: VetPC28[] = [];
  if (tuKyTuCungPC28) {
    const valid: readonly TinhTrangPC28[] = [
      'CHUA_XAC_MINH',
      'DA_XAC_MINH_KHONG_DU_DIEU_KIEN',
      'DA_XAC_MINH_TO_HOP_PC28',
    ];
    if (tuKyTuCungPC28.maKhoan !== 'Q10:PHO_CHU_28' || !valid.includes(tuKyTuCungPC28.tinhTrang)) {
      throw new Error('Nguồn/điều kiện Q10 PC28 không hợp lệ');
    }
    for (const maMucNguon of MUC_Q11_KHONG_CHU_NEN_PC28) {
      const row = finalBySection.get(maMucNguon);
      let ketQua: KetQuaPC28;
      if (tuKyTuCungPC28.tinhTrang === 'CHUA_XAC_MINH') {
        ketQua = 'CHUA_XAC_MINH_TO_HOP';
      } else if (tuKyTuCungPC28.tinhTrang === 'DA_XAC_MINH_KHONG_DU_DIEU_KIEN') {
        ketQua = 'DA_XAC_MINH_KHONG_DU_DIEU_KIEN';
      } else if (!row?.daKhoaNguon || row.phepCan === 'CHUA_KHOA_PHEP_CAN') {
        ketQua = 'CHUA_KHOA_MUC_NGUON';
      } else if (!row.chuNen) {
        ketQua = 'KHONG_CO_CHU_NEN';
      } else {
        row.chuNen = false;
        ketQua = 'LUOC_CHU_NEN';
      }
      vetPC28.push({
        maKhoan: 'Q10:PHO_CHU_28',
        maMucNguon,
        ketQua,
        chuKy: 'GIU_NGUYEN_CHUA_KHOA_PHEP_GIOI_HAN_KY',
      });
    }
  }

  return {
    trangThai: [...finalBySection.values()],
    vetNenKy: khoanDau.vet,
    vetLienThong: lienThong.dauVet,
    vetLienThongMucNguon,
    vetNguCanPC16,
    vetKhaiNhatPC27,
    vetPC28,
    vetDoiNhanNen,
    phamVi: 'SHADOW_Q10_PC02_14_16_17_19_20_22_24_25_27_28_CO_GIOI_HAN',
  };
}
