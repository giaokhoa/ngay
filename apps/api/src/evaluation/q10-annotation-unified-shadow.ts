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
 * (2) canonical Q10 PC19/22/24/25 relationships.
 *
 * This is NOT an implementation of 31 Q10 clauses, a factor/date oracle
 * or a real selectable-day endpoint. In particular:
 * - input evidence is external; daKhoaNguon must not be set by guessing;
 * - Q10 PC08/09/11 and PC12–18/20–21/23/26–31 remain incomplete;
 * - no calculation of suitability from the absence of an annotated Kị.
 */
export interface KetQuaThuKernelPhoChuQ10 {
  trangThai: readonly DuKienPhoChuQ10[];
  vetNenKy: readonly VetPhoChuCoNguonQ10[];
  vetLienThong: readonly DauVetPhoChuLienThong[];
  phamVi: 'SHADOW_Q10_PC02_11_VA_19_22_24_25';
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

  return {
    trangThai: [...finalBySection.values()],
    vetNenKy: khoanDau.vet,
    vetLienThong: lienThong.dauVet,
    phamVi: 'SHADOW_Q10_PC02_11_VA_19_22_24_25',
  };
}
