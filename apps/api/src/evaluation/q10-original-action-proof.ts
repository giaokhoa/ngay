import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type {
  LyDoPhoChuQ10,
  VetPhoChuCoNguonQ10,
  ViecConKhongChuNenQ10,
} from './q10-annotation-priority-proof';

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
  /** When PC08/09/11 share an original Q11 heading, one specific subactivity. */
  viecConDichHan?: ViecConKhongChuNenQ10;
  chuThaoTacHan: string;
  viTriTrongKhoan: number;
  trangHanNguon: readonly string[];
  phamVi: 'CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG';
  duocPhepPhoChu: false;
}

const TOAN_BO_CHU_NGUON = new Map(DIEU_LE_PHO_CHU_Q10.map((entry) => [entry.ma, entry]));

/**
 * Exact original Hán PC08/09/11 operations and their REQUIRED Q11 subactions.
 * Hán Q10 p74a writes 夘, while Q11 §56 p21b writes 卯; do NOT silently
 * canonicalize that discrepant glyph. PC09's §19 出行 is the Ji source,
 * while §22 出師 and §19 遣使 are distinct intended Yi destinations.
 *
 * These rows verify lexical scope ONLY. The current Q10/Q11 one-day kernel
 * separately proves source day predicates and does NOT authorize a Ji waiver
 * or suppression of post-Q10 annotated Yi.
 */
const VIEC_CON_CHU_THU_Q10 = [
  {
    pc: 'Q10:PHO_CHU_08',
    targetId: 'Q11:SECTION_56',
    target: '開渠',
    originalQ10: '夘日忌穿井不註宜開渠',
    originalQ11Title: '開渠穿井',
    originalQ11Ji: '卯日止忌穿井',
  },
  {
    pc: 'Q10:PHO_CHU_08',
    targetId: 'Q11:SECTION_56',
    target: '穿井',
    originalQ10: '壬日忌開渠不註宜穿井',
    originalQ11Title: '開渠穿井',
    originalQ11Ji: '壬日止忌開渠',
  },
  {
    pc: 'Q10:PHO_CHU_09',
    targetId: 'Q11:SECTION_22',
    target: '出師',
    originalQ10: '巳日忌出行不註宜出師遣使',
    originalQ11Title: '出師',
    originalQ11Ji: null,
  },
  {
    pc: 'Q10:PHO_CHU_09',
    targetId: 'Q11:SECTION_19',
    target: '遣使',
    originalQ10: '巳日忌出行不註宜出師遣使',
    originalQ11Title: '行幸遣使(出行同/)',
    originalQ11Ji: '巳日',
  },
  {
    pc: 'Q10:PHO_CHU_11',
    targetId: 'Q11:SECTION_34',
    target: '整容',
    originalQ10: '丁日忌剃頭亦不註宜整容',
    originalQ11Title: '整容剃頭',
    originalQ11Ji: '丁日每月十二日十五日',
  },
] as const satisfies readonly {
  pc: string;
  targetId: string;
  target: ViecConKhongChuNenQ10;
  originalQ10: string;
  originalQ11Title: string;
  originalQ11Ji: string | null;
}[];

function chuKhongChuNenTheoViecConQ10(vet: VetPhoChuCoNguonQ10): string | null {
  if (vet.lyDo !== 'LUOC_CHU_NEN_KHI_KY_NGUON' || !vet.viecConDichHan) return null;
  const row = VIEC_CON_CHU_THU_Q10.find(
    (item) =>
      item.pc === vet.maKhoan &&
      item.targetId === vet.maMucNguon &&
      item.target === vet.viecConDichHan,
  );
  if (!row) return null;
  const target = layNguyenVanHanMucQ11(row.targetId);
  const q10 = TOAN_BO_CHU_NGUON.get(row.pc);
  if (
    !q10 ||
    !target ||
    target.tieuDeHan !== row.originalQ11Title ||
    q10.nguyenVanHan.indexOf(row.originalQ10) < 1 ||
    (row.originalQ11Ji !== null && !target.kyHan.includes(row.originalQ11Ji)) ||
    (row.pc === 'Q10:PHO_CHU_09' &&
      (!layNguyenVanHanMucQ11('Q11:SECTION_19')?.kyHan.endsWith('巳日') ||
        !target.nenHan?.startsWith('宜') ||
        !layNguyenVanHanMucQ11('Q11:SECTION_22')?.tieuDeHan.includes('出師'))) ||
    (!row.originalQ10.includes('不註宜' + row.target) &&
      !row.originalQ10.includes('不註宜出師遣使'))
  )
    throw new Error('Sai chứng thư Hán Q10/Q11 cho việc con của PC08/09/11');
  return row.originalQ10;
}

/**
 * Each mapping has a local reason, a SINGLE original Q10 paragraph, and a
 * lexical witness of the operation. Unknown and incomplete cases return
 * null (no silently fabricated source-authority).
 */
function chuThaoTacCuaVet(vet: VetPhoChuCoNguonQ10): string | null {
  const { maKhoan, maMucNguon, lyDo } = vet;
  // A lexical operation without an exact ORIGINAL Q11 target is not
  // provenance for that target. Never borrow PC07/10/13/14 from a
  // different heading or accept a forged subactivity on older clauses.
  if (
    vet.viecConDichHan !== undefined &&
    !['Q10:PHO_CHU_08', 'Q10:PHO_CHU_09', 'Q10:PHO_CHU_11'].includes(maKhoan)
  )
    return null;
  switch (maKhoan) {
    case 'Q10:PHO_CHU_08':
    case 'Q10:PHO_CHU_09':
    case 'Q10:PHO_CHU_11':
      return chuKhongChuNenTheoViecConQ10(vet);
    case 'Q10:PHO_CHU_02':
      return ['Q11:SECTION_12', 'Q11:SECTION_13'].includes(maMucNguon) &&
        ['GIU_CHU_NEN_UU_TIEN', 'LUOC_CHU_NEN_TRUNG'].includes(lyDo)
        ? '止註宜宣政事'
        : null;
    case 'Q10:PHO_CHU_03':
      return ['Q11:SECTION_40', 'Q11:SECTION_41'].includes(maMucNguon) &&
        ['GIU_CHU_NEN_UU_TIEN', 'LUOC_CHU_NEN_TRUNG'].includes(lyDo)
        ? '止註宜營建宫室'
        : null;
    case 'Q10:PHO_CHU_04':
      if (lyDo === 'CAT_THANG_KHONG_CHU_KY') return '從宜不從忌';
      if (lyDo === 'DUC_VAN_KY_GIU_KY') return '如遇徳猶忌之事則仍註忌';
      return null;
    case 'Q10:PHO_CHU_05':
      if (lyDo === 'CAT_HUNG_CAN_KHONG_CHU') return '不註宜亦不註忌';
      if (lyDo === 'DUC_VAN_KY_GIU_KY') return '如遇徳猶忌之事則仍註忌';
      return null;
    case 'Q10:PHO_CHU_06':
      if (
        ![
          'Q11:SECTION_28',
          'Q11:SECTION_31',
          'Q11:SECTION_49',
          'Q11:SECTION_50',
          'Q11:SECTION_51',
          'Q11:SECTION_52',
          'Q11:SECTION_53',
          'Q11:SECTION_54',
        ].includes(maMucNguon)
      )
        return null;
      if (lyDo === 'CAT_THAN_KHOAN_06_KHONG_CHU_KY') return '不註忌進人口';
      if (lyDo === 'THEO_KY_GIU_KY') return '從忌不從宜之日則仍註忌';
      return null;
    case 'Q10:PHO_CHU_07':
      return ['Q11:SECTION_02', 'Q11:SECTION_03'].includes(maMucNguon) &&
        lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON'
        ? '不註宜求福祈嗣'
        : null;
    case 'Q10:PHO_CHU_10':
      return maMucNguon === 'Q11:SECTION_15' && lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON'
        ? '不註宜慶賜賞賀'
        : null;
    case 'Q10:PHO_CHU_13':
      return ['Q11:SECTION_08', 'Q11:SECTION_10'].includes(maMucNguon) &&
        lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON'
        ? '不註宜施恩封拜舉正直襲爵受封'
        : null;
    case 'Q10:PHO_CHU_14':
      return maMucNguon === 'Q11:SECTION_09' && lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON'
        ? '亦不註宜詔命公卿招賢'
        : null;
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
