import { MaYeuTo } from './domain/factor-code';
import { DINH_NGHIA_GIAI_THAN } from './q5-giai-than-definition';
import { DINH_NGHIA_CUU_KHONG } from './khai-truong-factor-definitions';
import { DINH_NGHIA_CUU_KHAM } from './q5-water-travel-factor-definitions';
import { DINH_NGHIA_TRONG_NHAT } from './an-tang-factor-definitions';
import { DINH_NGHIA_NGU_HOP } from './q5-fixed-branch-factor-definitions';
import { DINH_NGHIA_NGU_LY } from './q5-fixed-branch-factor-definitions';
import { DINH_NGHIA_YEU_TO_THEO_CHI_THANG } from './factor-definitions';
import { DinhNghiaYeuToTheoChiThang, DinhNghiaYeuToChiNgayCoDinh } from './factor-definition';
import { DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4 } from './q4-shared-position-definitions';
import { DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6 } from './q6-wedding-blocker-definitions';
import { DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 } from './q6-ritual-factor-definitions';
import { DINH_NGHIA_DU_HOA } from './q6-du-hoa-definition';
import { DINH_NGHIA_QUY_KY, DINH_NGHIA_THIEN_MA } from './moving-factor-definitions';
import { DINH_NGHIA_AM_DUONG_DUC_Q6 } from './q6-yin-yang-virtue-definitions';
import { DINH_NGHIA_THO_PHU_TIN } from './earthwork-factor-definitions';

/**
 * A SINGLE-BOOK allowlist for Q11 witnesses that can be verified against
 * already independent Hán oracle month-branch × day-branch tables.
 *
 * The 11 Q6 entries have complete 12×12 Hán oracle assertions in
 * sources/han-q6-oracle.spec.ts; Q4 月厭 and Q6 往亡 have their own oracles.
 * This is an evidence-method registry, NOT a second factor calculator.
 *
 * The Hán spellings are intentionally static: do not derive an expected
 * name from the very source refs under verification.
 */
const Q6_11_HAN_IDENTITIES: Readonly<Partial<Record<MaYeuTo, string>>> = {
  [MaYeuTo.TAM_HOP]: '三合',
  [MaYeuTo.DICH_MA]: '驛馬',
  [MaYeuTo.KIEP_SAT]: '刼煞',
  [MaYeuTo.TAI_SAT]: '災煞',
  [MaYeuTo.NGUYET_SAT]: '月煞',
  [MaYeuTo.NGUYET_HINH]: '月刑',
  [MaYeuTo.NGUYET_HAI]: '月害',
  [MaYeuTo.LUC_HOP]: '六合',
  [MaYeuTo.NGU_PHU]: '五富',
  [MaYeuTo.THIEN_THUONG]: '天倉',
  [MaYeuTo.THIEN_TAC]: '天賊',
};

/**
 * Original Q6 moon-table identities independently tested in han-q6-oracle.spec.ts.
 * Do not equate Tục Thế 續世 to 血忌 or Thổ Phù 土符 to Thổ Phủ 土府.
 * Every registry item is a source method, not another Dụng sự evaluator.
 */
const CAC_NGUON_Q6_THEO_CHI_THANG_BO_SUNG: Readonly<
  Partial<
    Record<
      MaYeuTo,
      {
        han: string;
        danhMuc: readonly DinhNghiaYeuToTheoChiThang[];
      }
    >
  >
> = {
  [MaYeuTo.PHO_HO]: { han: '普䕶', danhMuc: DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 },
  [MaYeuTo.PHUC_SINH]: { han: '福生', danhMuc: DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 },
  [MaYeuTo.THANH_TAM]: { han: '聖心', danhMuc: DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 },
  [MaYeuTo.ICH_HAU]: { han: '益後', danhMuc: DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 },
  [MaYeuTo.TUC_THE]: { han: '續世', danhMuc: DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 },
  [MaYeuTo.DU_HOA]: { han: '遊禍', danhMuc: [DINH_NGHIA_DU_HOA] },
  [MaYeuTo.THO_PHU_TIN]: { han: '土符', danhMuc: [DINH_NGHIA_THO_PHU_TIN] },
};

export const MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE: readonly MaYeuTo[] = Object.freeze(
  Object.keys(CAC_NGUON_Q6_THEO_CHI_THANG_BO_SUNG) as MaYeuTo[],
);

export interface DacTaNguonYeuToTheoChiThangQ11 {
  ma: MaYeuTo;
  ten: string;
  quyen: 4 | 5 | 6;
  tenHan: string;
  danhMuc: readonly DinhNghiaYeuToTheoChiThang[];
}

/**
 * Source and rule-admission share this one allowlist. Never infer that all
 * other Q4/5/6 factors have a usable independent oracle just because the
 * factor service currently reports them.
 */
export function layDacTaYeuToThangDaKhoaQ11(ma: MaYeuTo): DacTaNguonYeuToTheoChiThangQ11 | null {
  // Q4 origin: 天狗 is ONLY 申建's 戌 day (not every 滿 day).
  // 地火 is the same POSITION as 月厭; 厭對/招搖 the opposing position,
  // but each retains distinct original Q11 function and Q4 Han identity.
  const q4HanNames: Readonly<Partial<Record<MaYeuTo, string>>> = {
    [MaYeuTo.THIEN_CAU]: '天狗',
    [MaYeuTo.DIA_HOA]: '地火',
    [MaYeuTo.YEM_DOI]: '厭對',
    [MaYeuTo.LUC_NGHI]: '六儀',
    [MaYeuTo.CHIEU_DIEU]: '招搖',
  };
  const q4Name = q4HanNames[ma];
  if (q4Name) {
    return {
      ma,
      ten: ma,
      quyen: 4,
      tenHan: q4Name,
      danhMuc: DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4,
    };
  }
  // Q6 陽徳/隂徳 WYG_006-48b..50a, Việt Tập I p527/p529.
  // Each has its own month→day-branch orbit, not a Q5 virtue alias.
  if (ma === MaYeuTo.DUONG_DUC || ma === MaYeuTo.AM_DUC) {
    return {
      ma,
      ten: ma === MaYeuTo.DUONG_DUC ? 'Dương Đức' : 'Âm Đức',
      quyen: 6,
      tenHan: ma === MaYeuTo.DUONG_DUC ? '陽徳' : '隂徳',
      danhMuc: DINH_NGHIA_AM_DUONG_DUC_Q6,
    };
  }
  // Q6 天馬 正月起午順行六陽辰; original Việt I p532 and
  // independent 12-month moving-factors.spec.ts oracle.
  if (ma === MaYeuTo.THIEN_MA) {
    return { ma, ten: 'Thiên Mã', quyen: 6, tenHan: '天馬', danhMuc: [DINH_NGHIA_THIEN_MA] };
  }
  // Q6 歸忌 WYG_006-63b/64a: 孟月丑、仲月寅、季月子.
  // Printed Việt I p547 circle confirms exactly the same 12 month branches.
  // A direct Q6 day oracle, not the distinct 月厭 in Q4.
  if (ma === MaYeuTo.QUY_KY) {
    return {
      ma,
      ten: 'Quy Kị',
      quyen: 6,
      tenHan: '歸忌',
      danhMuc: [DINH_NGHIA_QUY_KY],
    };
  }
  if (ma === MaYeuTo.NGUYET_YEM) {
    return {
      ma,
      ten: 'Nguyệt Yếm',
      quyen: 4,
      tenHan: '月厭',
      danhMuc: DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4,
    };
  }
  if (ma === MaYeuTo.GIAI_THAN) {
    return {
      ma,
      ten: 'Giải Thần',
      quyen: 5,
      tenHan: '解神',
      danhMuc: [DINH_NGHIA_GIAI_THAN],
    };
  }
  if (ma === MaYeuTo.CUU_KHAM) {
    return {
      ma,
      ten: 'Cửu Khảm (Cửu Tiêu)',
      quyen: 5,
      tenHan: '九坎',
      danhMuc: [DINH_NGHIA_CUU_KHAM],
    };
  }
  if (ma === MaYeuTo.CUU_KHONG) {
    return {
      ma,
      ten: 'Cửu Không',
      quyen: 5,
      tenHan: '九空',
      danhMuc: [DINH_NGHIA_CUU_KHONG],
    };
  }
  if (ma === MaYeuTo.VANG_VONG) {
    return {
      ma,
      ten: 'Vãng Vong',
      quyen: 6,
      tenHan: '往亡',
      danhMuc: DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6,
    };
  }
  // Q6 WYG_006-20b/24b: two independent four-仲 month cycles,
  // not aliases of generic Q6 11-table catalogue.
  if (ma === MaYeuTo.DAI_THOI || ma === MaYeuTo.THIEN_LAI) {
    return {
      ma,
      ten: ma === MaYeuTo.DAI_THOI ? 'Đại Thời (Hàm Trì)' : 'Thiên Lại',
      quyen: 6,
      tenHan: ma === MaYeuTo.DAI_THOI ? '大時' : '天吏',
      danhMuc: DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6,
    };
  }
  const themNguonQ6 = CAC_NGUON_Q6_THEO_CHI_THANG_BO_SUNG[ma];
  if (themNguonQ6) {
    return {
      ma,
      ten: ma,
      quyen: 6,
      tenHan: themNguonQ6.han,
      danhMuc: themNguonQ6.danhMuc,
    };
  }
  const tenHan = Q6_11_HAN_IDENTITIES[ma];
  if (!tenHan) return null;
  return {
    ma,
    ten: ma,
    quyen: 6,
    tenHan,
    danhMuc: DINH_NGHIA_YEU_TO_THEO_CHI_THANG,
  };
}

export const MA_Q4_VA_Q5_THANG_MO_RONG_DA_CO_ORACLE: readonly MaYeuTo[] = Object.freeze([
  MaYeuTo.THIEN_CAU,
  MaYeuTo.DIA_HOA,
  MaYeuTo.YEM_DOI,
  MaYeuTo.CHIEU_DIEU,
  MaYeuTo.CUU_KHAM,
]);

/** For inventory and regression tests; always original-book identities. */
export const MA_11_YEU_TO_THANG_QUYEN_6_DA_CO_ORACLE: readonly MaYeuTo[] = Object.freeze(
  Object.keys(Q6_11_HAN_IDENTITIES) as MaYeuTo[],
);

/** Q5 五離, alias 除神, is fixed to 申酉 day branches (not month based). */
export function layDinhNghiaChiNgayQ5DaKhoaQ11(ma: MaYeuTo): DinhNghiaYeuToChiNgayCoDinh | null {
  switch (ma) {
    case MaYeuTo.NGU_LY:
      return DINH_NGHIA_NGU_LY;
    case MaYeuTo.TRONG_NHAT:
      return DINH_NGHIA_TRONG_NHAT;
    case MaYeuTo.NGU_HOP:
      return DINH_NGHIA_NGU_HOP;
    default:
      return null;
  }
}

/** Q6 source identity separate from the 11 original month-table categories. */
export const MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE: readonly (
  MaYeuTo.DAI_THOI | MaYeuTo.THIEN_LAI
)[] = Object.freeze([MaYeuTo.DAI_THOI, MaYeuTo.THIEN_LAI]);
