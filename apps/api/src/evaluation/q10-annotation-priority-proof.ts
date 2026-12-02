import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  ChungCuChuThaoTacPhoChuQ10,
  kiemTraChuNguonCuaCacThaoTacQ10,
  kiemTraVetThaoTacGocQ10,
} from './q10-original-action-proof';

/**
 * D4 SHADOW evaluator for Q10 鋪註條例 clauses 02–06.
 *
 * Q10-01 establishes the sequence: Q11 宜/忌 -> weigh auspicious/inauspicious
 * -> decide what to WRITE in a calendar (not whether an event is safe).
 * Q10-02/03 collapse redundant 宜 annotations; 04/05 restore specific 忌
 * even when good wins or balances; 06 omits 忌 for eight named usages on
 * a qualified auspicious day except 遇德猶忌 and 從忌不從宜.
 *
 * This operates on supplied verified facts only. The day/factor oracle,
 * balance calculation, special Kị and precedence beyond 06 are NOT implemented.
 * DO NOT CONNECT to production date-selection or daily calendar.
 */
export type PhepCanCatHungQ10 =
  | 'CAT_THANG_HUNG_THEO_NEN'
  | 'CAT_HUNG_CAN_BANG_KHONG_CHU'
  | 'CAT_HUNG_CAN_BANG_CO_NEN'
  | 'THEO_KY_KHONG_THEO_NEN'
  | 'CHUA_KHOA_PHEP_CAN';

export interface DuKienPhoChuQ10 {
  maMucNguon: string; // Q11:SECTION_XX, not a route or activity label
  daKhoaNguon: boolean;
  coNenGoc: boolean;
  coKyGoc: boolean;
  chuNen: boolean;
  chuKy: boolean;
  phepCan: PhepCanCatHungQ10;
  /** Qualified by actual source-matched Q10-06 factors, not guessed from a Trực. */
  coCatThanKhoan06: boolean;
  /** 遇德猶忌 is per activity/factor, not a blanket ban on a whole day. */
  ducVanKy: boolean;
  /** 從忌不從宜 is a decision class, not merely absence of an auspicious rule. */
  theoKyKhongTheoNghi: boolean;
}

export type LyDoPhoChuQ10 =
  | 'CHUA_KHOA'
  | 'CAT_THANG_KHONG_CHU_KY'
  | 'CAT_HUNG_CAN_KHONG_CHU'
  | 'CAT_HUNG_CAN_CO_NEN_RIENG'
  | 'THEO_KY_CHU_KY'
  | 'LUOC_CHU_NEN_KHI_KY_NGUON'
  | 'CHUA_KHOA_NGU_CAN'
  | 'CAT_THAN_KHOAN_06_KHONG_CHU_KY'
  | 'DUC_VAN_KY_GIU_KY'
  | 'THEO_KY_GIU_KY'
  | 'GIU_CHU_NEN_UU_TIEN'
  | 'LUOC_CHU_NEN_TRUNG'
  | 'KHONG_DU_DIEU_KIEN';

export type ViecConKhongChuNenQ10 = '開渠' | '穿井' | '出師' | '遣使' | '整容';

export interface VetPhoChuCoNguonQ10 {
  maKhoan: string;
  maMucNguon: string;
  lyDo: LyDoPhoChuQ10;
  /** PC08/09/11: mandatory original subactivity; a Q11 heading alone
   * cannot distinguish paired 不註宜 operations in one source heading.
   * Source operation presence is NOT permission to suppress any original Yi.
   */
  viecConDichHan?: ViecConKhongChuNenQ10;
}

export interface KetQuaPhoChuNenKyQ10 {
  /** All original factual evidence is preserved. Only chuNen/chuKy can change. */
  trangThai: readonly DuKienPhoChuQ10[];
  vet: readonly VetPhoChuCoNguonQ10[];
  /** Exact original Hán token of a source operation, NOT authorization to annotate. */
  vetChuNguonThaoTac: readonly ChungCuChuThaoTacPhoChuQ10[];
  /** This is never a production rule activation or a day-selection decision. */
  phamVi: 'SHADOW_Q10_KHOAN_02_14_CO_GIOI_HAN';
}

/** Q10 PC06 lists exactly these 8 original-book usages. */
export const MUC_Q11_KHOAN_06 = [
  'Q11:SECTION_28', // 進人口
  'Q11:SECTION_31', // 安牀
  'Q11:SECTION_49', // 經絡
  'Q11:SECTION_50', // 醞釀 (Q10 writes 醖釀)
  'Q11:SECTION_51', // 開市
  'Q11:SECTION_52', // 立劵交易
  'Q11:SECTION_53', // 納財
  'Q11:SECTION_54', // 開倉庫出貨財
] as const;

/** Q10 PC02/03: preserve the first annotation when BOTH 宜 are present. */
export const UU_TIEN_CHU_NEN_Q10 = [
  {
    maKhoan: 'Q10:PHO_CHU_02',
    maDuocGiu: 'Q11:SECTION_12', // 宣政事
    maBiLuoc: 'Q11:SECTION_13', // 布政事
  },
  {
    maKhoan: 'Q10:PHO_CHU_03',
    maDuocGiu: 'Q11:SECTION_40', // 營建宮室
    maBiLuoc: 'Q11:SECTION_41', // 修宮室
  },
] as const;

/**
 * PC07/PC10 suppress an 宜 note under verified day-specific taboos;
 * PC13 suppresses two 宜 notes when Q11 §9 itself has a verified annotated 忌.
 * These booleans MUST be supplied by a separately source-locked condition
 * engine; the raw clause does NOT license guessing Tian Gou / Yin or You dates.
 */
export type KhoanChanNenQ10 = 'Q10:PHO_CHU_07' | 'Q10:PHO_CHU_10';
export interface NguCanKhoaQ10 {
  maKhoan: KhoanChanNenQ10;
  daKhoaNguCan: boolean;
}

export const QUAN_HE_CHAN_NEN_Q10 = [
  {
    maKhoan: 'Q10:PHO_CHU_07',
    canNguCanNgayRieng: true,
    maKyNguon: 'Q11:SECTION_01', // 祭祀
    maNenBiChan: ['Q11:SECTION_02', 'Q11:SECTION_03'], // Q10 求福/祈嗣, Q11 祈福/求嗣
    dieuKienNguonHan: '天狗寅日忌祭祀',
  },
  {
    maKhoan: 'Q10:PHO_CHU_10',
    canNguCanNgayRieng: true,
    maKyNguon: 'Q11:SECTION_16', // 宴會
    maNenBiChan: ['Q11:SECTION_15'], // 慶賜賞賀
    dieuKienNguonHan: '酉日忌宴㑹',
  },
  {
    maKhoan: 'Q10:PHO_CHU_13',
    canNguCanNgayRieng: false,
    maKyNguon: 'Q11:SECTION_09', // 詔命公卿招賢
    maNenBiChan: ['Q11:SECTION_08', 'Q11:SECTION_10'], // 施恩封拜(襲爵受封同), 舉正直
    dieuKienNguonHan: '忌詔命公卿招賢',
  },
] as const;

/**
 * PC08/09/11 refer to sub-actions within combined Q11 sections.
 * They remain source inventory ONLY until split IDs + AND/OR conditions
 * have been checked against the Vietnamese and Han originals.
 */
export const KHOAN_CAN_TACH_TAC_VU_Q10 = [
  {
    maKhoan: 'Q10:PHO_CHU_08',
    nhomHan: ['開渠', '穿井'],
    maMucNguonLienQuan: ['Q11:SECTION_56'],
    chanRuntime: true,
  },
  {
    maKhoan: 'Q10:PHO_CHU_09',
    nhomHan: ['出行', '出師', '遣使'],
    maMucNguonLienQuan: ['Q11:SECTION_19', 'Q11:SECTION_22'],
    chanRuntime: true,
  },
  {
    maKhoan: 'Q10:PHO_CHU_11',
    nhomHan: ['剃頭', '整容'],
    maMucNguonLienQuan: ['Q11:SECTION_34'],
    chanRuntime: true,
  },
] as const;

/**
 * Q10 PC14, deliberately conservative: the Han clause lists several 忌
 * usages without fixing the conjunction/disjunction semantics for software.
 * Only the INTERSECTION (both book sections with proven annotated 忌)
 * is admitted to the SHADOW proof. One taboo alone must NOT activate it.
 * 襲爵受封 is an alias in Q11 §8, not a third source-section ID.
 */
export const TO_HOP_KY_THAN_TRONG_PC14 = {
  maKhoan: 'Q10:PHO_CHU_14',
  maDungSuKy: ['Q11:SECTION_08', 'Q11:SECTION_10'],
  maNenBiChan: 'Q11:SECTION_09',
  scope: 'GIAO_HAI_KY_DA_KHOA_KHONG_SUY_HOAC',
} as const;

const CAT_THAN_06 = new Set<string>(MUC_Q11_KHOAN_06);
const MUC_Q11 = new Set<string>(DANH_MUC_73_DUNG_SU_Q11.map((m) => m.maMucNguon));

function kiemTraDauVao(inputs: readonly DuKienPhoChuQ10[]): void {
  const seen = new Set<string>();
  for (const row of inputs) {
    if (!MUC_Q11.has(row.maMucNguon)) {
      throw new Error(`Không có section Q11 canonical: ${row.maMucNguon}`);
    }
    if (seen.has(row.maMucNguon)) throw new Error(`Trùng section Q11: ${row.maMucNguon}`);
    seen.add(row.maMucNguon);
    if (
      row.daKhoaNguon &&
      row.phepCan === 'CAT_HUNG_CAN_BANG_CO_NEN' &&
      (!['Q11:SECTION_72', 'Q11:SECTION_73'].includes(row.maMucNguon) ||
        !row.coNenGoc ||
        !row.chuNen)
    ) {
      throw new Error(`Phép cân có Nên hiện chỉ khóa theo Q10 khoản 25: ${row.maMucNguon}`);
    }
    if (
      row.daKhoaNguon &&
      row.phepCan === 'THEO_KY_KHONG_THEO_NEN' &&
      (!row.theoKyKhongTheoNghi || !row.coKyGoc)
    ) {
      throw new Error(`Theo Kị không theo Nên phải có chứng cứ Kị: ${row.maMucNguon}`);
    }
    if (row.daKhoaNguon && row.chuNen && !row.coNenGoc) {
      throw new Error(`Không được ghi Nên thiếu chứng cứ nguồn: ${row.maMucNguon}`);
    }
    if (row.daKhoaNguon && row.chuKy && !row.coKyGoc) {
      throw new Error(`Không được ghi Kị thiếu chứng cứ nguồn: ${row.maMucNguon}`);
    }
    if (row.daKhoaNguon && row.ducVanKy && !row.coKyGoc) {
      throw new Error(`Thiếu chứng cứ Kị gốc cho ngoại lệ 遇德猶忌: ${row.maMucNguon}`);
    }
    if (row.daKhoaNguon && row.theoKyKhongTheoNghi && !row.coKyGoc) {
      throw new Error(`Thiếu chứng cứ Kị gốc cho 從忌不從宜: ${row.maMucNguon}`);
    }
  }
}

export function thuPhoChuNenKyQ10(
  inputs: readonly DuKienPhoChuQ10[],
  nguCan: readonly NguCanKhoaQ10[] = [],
): KetQuaPhoChuNenKyQ10 {
  kiemTraDauVao(inputs);
  const unique = new Set(nguCan.map((item) => item.maKhoan));
  if (unique.size !== nguCan.length) throw new Error('Trùng trigger Q10');
  if (nguCan.some((item) => !QUAN_HE_CHAN_NEN_Q10.some((rule) => rule.maKhoan === item.maKhoan))) {
    throw new Error('Trigger Q10 chưa có phép biên dịch nguồn');
  }
  const map = new Map(inputs.map((row) => [row.maMucNguon, { ...row }]));
  const vet: VetPhoChuCoNguonQ10[] = [];

  const log = (maKhoan: string, maMucNguon: string, lyDo: LyDoPhoChuQ10) => {
    const trace = { maKhoan, maMucNguon, lyDo };
    kiemTraVetThaoTacGocQ10(trace);
    vet.push(trace);
  };

  for (const original of inputs) {
    const row = map.get(original.maMucNguon)!;
    if (!row.daKhoaNguon || row.phepCan === 'CHUA_KHOA_PHEP_CAN') {
      log('Q10:PHO_CHU_01', row.maMucNguon, 'CHUA_KHOA');
      continue;
    }
    // PC25 explicitly covers the special balanced-Yi relation only.
    // It DOES NOT contain 遇徳猶忌/仍註忌: never borrow that exception
    // from PC04/PC05 or mislabel an unproved Ji as "proven by PC25".
    if (row.phepCan === 'CAT_HUNG_CAN_BANG_CO_NEN' && row.ducVanKy) {
      row.phepCan = 'CHUA_KHOA_PHEP_CAN';
      log('Q10:PHO_CHU_25', row.maMucNguon, 'CHUA_KHOA_NGU_CAN');
      continue;
    }
    if (row.phepCan === 'CAT_THANG_HUNG_THEO_NEN') {
      row.chuKy = false;
      log('Q10:PHO_CHU_04', row.maMucNguon, 'CAT_THANG_KHONG_CHU_KY');
    } else if (row.phepCan === 'CAT_HUNG_CAN_BANG_KHONG_CHU') {
      row.chuNen = false;
      row.chuKy = false;
      log('Q10:PHO_CHU_05', row.maMucNguon, 'CAT_HUNG_CAN_KHONG_CHU');
    } else if (row.phepCan === 'THEO_KY_KHONG_THEO_NEN') {
      row.chuNen = false;
      row.chuKy = row.coKyGoc;
      log('Q10:PHO_CHU_01', row.maMucNguon, 'THEO_KY_CHU_KY');
    } else {
      // Q10-25 explicitly allows balanced days with 宜安葬/宜啟攢.
      // No generic PC05 suppression here; the target relation decides what 忌 to omit.
      log('Q10:PHO_CHU_25', row.maMucNguon, 'CAT_HUNG_CAN_CO_NEN_RIENG');
    }

    if (row.coCatThanKhoan06 && CAT_THAN_06.has(row.maMucNguon)) {
      row.chuKy = false;
      log('Q10:PHO_CHU_06', row.maMucNguon, 'CAT_THAN_KHOAN_06_KHONG_CHU_KY');
    }

    // Source-specific exceptions AFTER normal suppression: Kị overrides.
    // In THEO_KY_KHONG_THEO_NEN the original Ji was already retained;
    // do not falsely attribute that decision to the PC04 exception,
    // which only applies after 吉足勝凶/從宜不從忌.
    if (row.ducVanKy && row.phepCan !== 'THEO_KY_KHONG_THEO_NEN') {
      row.chuKy = true;
      log(
        row.phepCan === 'CAT_HUNG_CAN_BANG_KHONG_CHU' ? 'Q10:PHO_CHU_05' : 'Q10:PHO_CHU_04',
        row.maMucNguon,
        'DUC_VAN_KY_GIU_KY',
      );
    } else if (row.coCatThanKhoan06 && row.theoKyKhongTheoNghi && CAT_THAN_06.has(row.maMucNguon)) {
      // PC06's exception requires its very own qualified auspicious-day
      // trigger. "Theo Kị" alone cannot manufacture a PC06 operation.
      row.chuKy = true;
      log('Q10:PHO_CHU_06', row.maMucNguon, 'THEO_KY_GIU_KY');
    }
  }

  for (const rule of UU_TIEN_CHU_NEN_Q10) {
    const first = map.get(rule.maDuocGiu);
    const second = map.get(rule.maBiLuoc);
    if (
      first?.daKhoaNguon &&
      second?.daKhoaNguon &&
      first.phepCan !== 'CHUA_KHOA_PHEP_CAN' &&
      second.phepCan !== 'CHUA_KHOA_PHEP_CAN' &&
      first.chuNen &&
      second.chuNen
    ) {
      second.chuNen = false;
      log(rule.maKhoan, first.maMucNguon, 'GIU_CHU_NEN_UU_TIEN');
      log(rule.maKhoan, second.maMucNguon, 'LUOC_CHU_NEN_TRUNG');
    }
  }

  // PC07/10 (verified day triggers) and PC13 (verified Q11 taboo) suppress only
  // the stated 宜 annotation(s) of related targets. Does NOT erase raw 宜/忌.
  for (const rule of QUAN_HE_CHAN_NEN_Q10) {
    const nguCanDaGui = nguCan.find((item) => item.maKhoan === rule.maKhoan);
    if (rule.canNguCanNgayRieng && !nguCanDaGui) continue;

    const nguon = map.get(rule.maKyNguon);
    // PC13 is a direct taboo-to-annotation relation, not a date-triggered rule.
    // An absent source is not an asserted Kị and must not create phantom traces.
    if (!rule.canNguCanNgayRieng && !nguon) continue;
    for (const maDich of rule.maNenBiChan) {
      const dich = map.get(maDich);
      if (
        (rule.canNguCanNgayRieng && !nguCanDaGui?.daKhoaNguCan) ||
        !nguon?.daKhoaNguon ||
        !dich?.daKhoaNguon ||
        nguon.phepCan === 'CHUA_KHOA_PHEP_CAN' ||
        dich.phepCan === 'CHUA_KHOA_PHEP_CAN'
      ) {
        log(rule.maKhoan, maDich, 'CHUA_KHOA_NGU_CAN');
      } else if (!nguon.coKyGoc || !nguon.chuKy || !dich.chuNen) {
        log(rule.maKhoan, maDich, 'KHONG_DU_DIEU_KIEN');
      } else {
        dich.chuNen = false;
        log(rule.maKhoan, maDich, 'LUOC_CHU_NEN_KHI_KY_NGUON');
      }
    }
  }

  // PC14: admit only the proven intersection of BOTH source Kị facts.
  // Do NOT interpret the list in the Han clause as OR, add a new section
  // for 襲爵受封, or let merely raw/omitted Kị trigger this suppression.
  const boNguonPC14 = TO_HOP_KY_THAN_TRONG_PC14.maDungSuKy.map((id) => map.get(id));
  if (boNguonPC14.some(Boolean)) {
    const dichPC14 = map.get(TO_HOP_KY_THAN_TRONG_PC14.maNenBiChan);
    if (
      !dichPC14?.daKhoaNguon ||
      dichPC14.phepCan === 'CHUA_KHOA_PHEP_CAN' ||
      boNguonPC14.some((row) => !row?.daKhoaNguon || row.phepCan === 'CHUA_KHOA_PHEP_CAN')
    ) {
      log(
        TO_HOP_KY_THAN_TRONG_PC14.maKhoan,
        TO_HOP_KY_THAN_TRONG_PC14.maNenBiChan,
        'CHUA_KHOA_NGU_CAN',
      );
    } else if (boNguonPC14.some((row) => !row?.coKyGoc || !row.chuKy) || !dichPC14.chuNen) {
      log(
        TO_HOP_KY_THAN_TRONG_PC14.maKhoan,
        TO_HOP_KY_THAN_TRONG_PC14.maNenBiChan,
        'KHONG_DU_DIEU_KIEN',
      );
    } else {
      dichPC14.chuNen = false;
      log(
        TO_HOP_KY_THAN_TRONG_PC14.maKhoan,
        TO_HOP_KY_THAN_TRONG_PC14.maNenBiChan,
        'LUOC_CHU_NEN_KHI_KY_NGUON',
      );
    }
  }

  return {
    trangThai: [...map.values()],
    vet,
    vetChuNguonThaoTac: kiemTraChuNguonCuaCacThaoTacQ10(vet),
    phamVi: 'SHADOW_Q10_KHOAN_02_14_CO_GIOI_HAN',
  };
}
