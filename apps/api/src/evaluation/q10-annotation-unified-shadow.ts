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
 * (4) PC15 display-label projection for 宣政事 → 布政事 on independently proven 往亡.
 *
 * This is NOT an implementation of 31 Q10 clauses, a factor/date oracle
 * or a real selectable-day endpoint. In particular:
 * - input evidence is external; daKhoaNguon must not be set by guessing;
 * - PC08/09/11, PC14/16/18/21/23/26–31 remain incomplete;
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
  'DOI_NHAN_NEN_DA_KHOA' | 'CHUA_KHOA_VANG_VONG_HOAC_NGUON' | 'KHONG_CO_NEN_DE_DOI';

export interface VetDoiNhanNenQ10 {
  maKhoan: 'Q10:PHO_CHU_15';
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

export interface KetQuaThuKernelPhoChuQ10 {
  trangThai: readonly DuKienPhoChuQ10[];
  vetNenKy: readonly VetPhoChuCoNguonQ10[];
  vetLienThong: readonly DauVetPhoChuLienThong[];
  vetLienThongMucNguon: readonly VetLienThongMucNguonQ10[];
  vetDoiNhanNen: readonly VetDoiNhanNenQ10[];
  phamVi: 'SHADOW_Q10_PC02_13_15_17_19_20_22_24_25_CO_GIOI_HAN';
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

export function thuKernelPhoChuQ10Shadow(
  inputs: readonly DuKienPhoChuQ10[],
  nguCan: readonly NguCanKhoaQ10[] = [],
  doiNhan: readonly NguCanDoiNhanQ10[] = [],
): KetQuaThuKernelPhoChuQ10 {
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

  return {
    trangThai: [...finalBySection.values()],
    vetNenKy: khoanDau.vet,
    vetLienThong: lienThong.dauVet,
    vetLienThongMucNguon,
    vetDoiNhanNen,
    phamVi: 'SHADOW_Q10_PC02_13_15_17_19_20_22_24_25_CO_GIOI_HAN',
  };
}
