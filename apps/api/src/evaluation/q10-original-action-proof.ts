import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import type { LyDoPhoChuQ10, VetPhoChuCoNguonQ10 } from './q10-annotation-priority-proof';

/**
 * Source-operation integrity, NOT an oracle for weighing auspicious/inauspicious
 * factors or permission to print an annotation in a real calendar.
 *
 * A source trace is admitted only if the EXACT original Hán Q10 paragraph
 * contains the stated annotation OPERATION. A synthetic decision label
 * cannot invent an operation or borrow an exception from another clause.
 */
export interface ChungCuChuThaoTacPhoChuQ10 {
  maKhoan: string;
  maMucNguon: string;
  lyDo: LyDoPhoChuQ10;
  chuThaoTacHan: string;
  viTriTrongKhoan: number;
  trangHanNguon: readonly string[];
  phamVi: 'CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG';
  duocPhepPhoChu: false;
}

const TOAN_BO_CHU_NGUON = new Map(DIEU_LE_PHO_CHU_Q10.map((entry) => [entry.ma, entry]));

/**
 * Each mapping has a local reason, a SINGLE original Q10 paragraph, and a
 * lexical witness of the operation. Unknown and incomplete cases return
 * null (no silently fabricated source-authority).
 */
function chuThaoTacCuaVet(vet: VetPhoChuCoNguonQ10): string | null {
  const { maKhoan, maMucNguon, lyDo } = vet;
  switch (maKhoan) {
    case 'Q10:PHO_CHU_02':
      return ['GIU_CHU_NEN_UU_TIEN', 'LUOC_CHU_NEN_TRUNG'].includes(lyDo) ? '止註宜宣政事' : null;
    case 'Q10:PHO_CHU_03':
      return ['GIU_CHU_NEN_UU_TIEN', 'LUOC_CHU_NEN_TRUNG'].includes(lyDo) ? '止註宜營建宫室' : null;
    case 'Q10:PHO_CHU_04':
      if (lyDo === 'CAT_THANG_KHONG_CHU_KY') return '從宜不從忌';
      if (lyDo === 'DUC_VAN_KY_GIU_KY') return '如遇徳猶忌之事則仍註忌';
      return null;
    case 'Q10:PHO_CHU_05':
      if (lyDo === 'CAT_HUNG_CAN_KHONG_CHU') return '不註宜亦不註忌';
      if (lyDo === 'DUC_VAN_KY_GIU_KY') return '如遇徳猶忌之事則仍註忌';
      return null;
    case 'Q10:PHO_CHU_06':
      if (lyDo === 'CAT_THAN_KHOAN_06_KHONG_CHU_KY') return '不註忌進人口';
      if (lyDo === 'THEO_KY_GIU_KY') return '從忌不從宜之日則仍註忌';
      return null;
    case 'Q10:PHO_CHU_07':
      return lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON' ? '不註宜求福祈嗣' : null;
    case 'Q10:PHO_CHU_10':
      return lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON' ? '不註宜慶賜賞賀' : null;
    case 'Q10:PHO_CHU_13':
      return lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON' ? '不註宜施恩封拜舉正直襲爵受封' : null;
    case 'Q10:PHO_CHU_14':
      return lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON' ? '亦不註宜詔命公卿招賢' : null;
    case 'Q10:PHO_CHU_25':
      if (lyDo !== 'CAT_HUNG_CAN_CO_NEN_RIENG') return null;
      if (maMucNguon === 'Q11:SECTION_72') return '有宜安葬';
      if (maMucNguon === 'Q11:SECTION_73') return '有宜啟攢';
      return null;
    default:
      return null;
  }
}

/** Guarded lexical evidence for ONE operation on ONE section. */
export function timChuThaoTacNguonQ10(vet: VetPhoChuCoNguonQ10): ChungCuChuThaoTacPhoChuQ10 | null {
  const token = chuThaoTacCuaVet(vet);
  if (!token) return null;
  const original = TOAN_BO_CHU_NGUON.get(vet.maKhoan);
  if (!original) throw new Error('Thiếu khoản gốc Q10 cho phép phô chú');
  const viTriTrongKhoan = original.nguyenVanHan.indexOf(token);
  if (viTriTrongKhoan < 0) {
    throw new Error('Dấu vết Q10 không có thao tác gốc Hán đúng khoản: ' + vet.maKhoan);
  }
  return {
    ...vet,
    chuThaoTacHan: original.nguyenVanHan.slice(viTriTrongKhoan, viTriTrongKhoan + token.length),
    viTriTrongKhoan,
    trangHanNguon: original.trangHan,
    phamVi: 'CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG',
    duocPhepPhoChu: false,
  };
}

/**
 * Operations that *change* a calendar annotation need an original Hán verb
 * in the correct clause. Unknown-source trace labels are not admitted here.
 * Inserting a made-up PC25 "De still Ji" trace must fail at the source gate.
 */
const THAO_TAC_PHAI_CO_NGUON = new Set<LyDoPhoChuQ10>([
  'CAT_THANG_KHONG_CHU_KY',
  'CAT_HUNG_CAN_KHONG_CHU',
  'CAT_HUNG_CAN_CO_NEN_RIENG',
  'DUC_VAN_KY_GIU_KY',
  'THEO_KY_GIU_KY',
  'CAT_THAN_KHOAN_06_KHONG_CHU_KY',
  'GIU_CHU_NEN_UU_TIEN',
  'LUOC_CHU_NEN_TRUNG',
  'LUOC_CHU_NEN_KHI_KY_NGUON',
]);

export function kiemTraVetThaoTacGocQ10(vet: VetPhoChuCoNguonQ10): void {
  if (THAO_TAC_PHAI_CO_NGUON.has(vet.lyDo) && !timChuThaoTacNguonQ10(vet)) {
    throw new Error('Thao tác Phô chú Q10 không có chữ nguồn đúng khoản: ' + vet.maKhoan);
  }
}

/** The result is a non-executable SOURCE study list, never final Yi/Ji. */
export function kiemTraChuNguonCuaCacThaoTacQ10(
  vet: readonly VetPhoChuCoNguonQ10[],
): readonly ChungCuChuThaoTacPhoChuQ10[] {
  return vet.flatMap((row) => {
    const proof = timChuThaoTacNguonQ10(row);
    return proof ? [proof] : [];
  });
}
