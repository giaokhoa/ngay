import { DieuKienDungSu, QuyTacDungSu, TacDongDungSu } from '../activities/activity-rule';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
import { layDacTaTapCanChiTheoChiThangQ11 } from '../factors/q4-monthly-can-chi-set-source-proof';
import { layDacTaDiaNangQ6DaKhoa } from '../factors/q6-dianang-corrected-source-proof';
import { layDacTaNguyetPhaLienQuyenQ11 } from '../factors/q20-cross-volume-monthly-break-proof';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';

/**
 * Third independent provenance check in addition to:
 * (1) source Q11 section ref and (2) separately verified factor method.
 *
 * A Q11 rule is allowed to assert a positive witness only if the EXACT
 * original section's EXACT 宜/忌 paragraph mentions the corresponding
 * Han lexeme or a specifically sourced synonym.
 *
 * This is LEXICAL evidence, NOT an oracle for conjunctions (又/與/併),
 * scopes (止), after-boundaries (後), or Q10 precedence/exceptions.
 */
export interface DoanChungCuVanBanHanQ11 {
  maMucNguon: string;
  tacDong: TacDongDungSu;
  chuNguonHan: string;
  viTriTrongDoan: number;
  hinhThuc: 'TEN_GOC' | 'DI_THE_CHU' | 'TEN_KHAC_NGUON_GOC' | 'CU_PHAP_NGAY_TRUC';
  phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN';
}

const NGAY_CHI_HAN: Readonly<Record<DiaChi, string>> = Object.fromEntries(
  DIA_CHI_THEO_THU_TU.map((chi, i) => [
    chi,
    ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'][i]!,
  ]),
) as Record<DiaChi, string>;
const NGAY_CAN_HAN: Readonly<Record<ThienCan, string>> = Object.fromEntries(
  THIEN_CAN_THEO_THU_TU.map((can, i) => [
    can,
    ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'][i]!,
  ]),
) as Record<ThienCan, string>;

const TEN_TRUC_HAN: Readonly<Record<ThapNhiTruc, string>> = {
  [ThapNhiTruc.KIEN]: '建日',
  [ThapNhiTruc.TRU]: '除日',
  [ThapNhiTruc.MAN]: '滿日',
  [ThapNhiTruc.BINH]: '平日',
  [ThapNhiTruc.DINH]: '定日',
  [ThapNhiTruc.CHAP]: '執日',
  [ThapNhiTruc.PHA]: '破日',
  [ThapNhiTruc.NGUY]: '危日',
  [ThapNhiTruc.THANH]: '成日',
  [ThapNhiTruc.THU]: '收日',
  [ThapNhiTruc.KHAI]: '開日',
  [ThapNhiTruc.BE]: '閉日',
};

// Names are grounded in Q4/Q5/Q6/Q10 headings and source explanations.
// 天后: Q6 WYG_006-8b explicitly says 天后與驛馬同位.
// 除神: Q5 alias of 五離; 咸池: Q6 alias of 大時; 九焦: Q5 alias of 九坎.
// No global synonym replacement (it could make unrelated source clauses match).
const TEN_KHAC_CUA_YEU_TO_HAN: Readonly<Partial<Record<MaYeuTo, readonly string[]>>> = {
  [MaYeuTo.DICH_MA]: ['天后'],
  [MaYeuTo.NGU_LY]: ['除神'],
  [MaYeuTo.DAI_THOI]: ['咸池'],
  [MaYeuTo.CUU_KHAM]: ['九焦'],
  [MaYeuTo.BAT_TUONG]: ['不將'],
  [MaYeuTo.SOC_HUYEN_VONG]: ['朔弦望'], // §36 prints 望, older factor's source title has 朢
};
const TEN_GOC_CUA_YEU_TO_CHUA_DU_PHEP_DOC: Readonly<Partial<Record<MaYeuTo, string>>> = {
  [MaYeuTo.MAU_THUONG]: '母倉',
  [MaYeuTo.VO_LOC]: '禄空',
  [MaYeuTo.THUONG_SOC]: '上朔',
  [MaYeuTo.PHUC_XA]: '伏社',
  [MaYeuTo.SOC_HUYEN_VONG]: '朔弦朢',
};
const TEN_HAN_CO_DINH: Readonly<Partial<Record<MaYeuTo, string>>> = {
  [MaYeuTo.O_PHE]: '鳴吠',
  [MaYeuTo.O_PHE_DOI]: '鳴吠對',
  [MaYeuTo.TRONG_NHAT]: '重日',
  [MaYeuTo.NGU_HOP]: '五合',
  [MaYeuTo.NGU_LY]: '五離',
};
const CHU_HAN_BIEN_THE: Readonly<Record<string, string>> = {
  德: '徳',
  刼: '劫',
  䕶: '護',
};
function chuanChuHan(raw: string): string {
  return Array.from(raw, (c) => CHU_HAN_BIEN_THE[c] ?? c).join('');
}
function tenNguonYeuTo(ma: MaYeuTo): string | null {
  return (
    layDacTaYeuToThangDaKhoaQ11(ma)?.tenHan ??
    layDacTaYeuToTrucDaKhoaQ11(ma)?.tenHan ??
    layDacTaCanChiQ5DaKhoaQ11(ma)?.tenHan ??
    layDacTaNguonQ5MoRong(ma)?.tenHan ??
    layDacTaTapCanChiTheoChiThangQ11(ma)?.tenHan ??
    layDacTaDiaNangQ6DaKhoa(ma)?.tenHan ??
    layDacTaNguyetPhaLienQuyenQ11(ma)?.tenHan ??
    TEN_HAN_CO_DINH[ma] ??
    TEN_GOC_CUA_YEU_TO_CHUA_DU_PHEP_DOC[ma] ??
    null
  );
}
interface UngVienDoiChieu {
  term: string;
  hinhThuc: DoanChungCuVanBanHanQ11['hinhThuc'];
}
function ungVienTheoDieuKien(dieuKien: DieuKienDungSu): readonly UngVienDoiChieu[] {
  if (dieuKien.loai === 'YEU_TO') {
    const ten = tenNguonYeuTo(dieuKien.ma);
    return [
      ...(ten ? [{ term: ten, hinhThuc: 'TEN_GOC' as const }] : []),
      ...(TEN_KHAC_CUA_YEU_TO_HAN[dieuKien.ma] ?? []).map((term) => ({
        term,
        hinhThuc: 'TEN_KHAC_NGUON_GOC' as const,
      })),
    ];
  }
  if (dieuKien.loai === 'TRUC') {
    return [
      { term: TEN_TRUC_HAN[dieuKien.truc], hinhThuc: 'CU_PHAP_NGAY_TRUC' },
      ...(dieuKien.truc === ThapNhiTruc.KIEN
        ? [{ term: '月建', hinhThuc: 'TEN_KHAC_NGUON_GOC' as const }]
        : []),
      ...(dieuKien.truc === ThapNhiTruc.PHA
        ? [{ term: '月破', hinhThuc: 'TEN_KHAC_NGUON_GOC' as const }]
        : []),
    ] as UngVienDoiChieu[];
  }
  if (dieuKien.loai === 'CHI_NGAY') {
    return [
      { term: NGAY_CHI_HAN[dieuKien.chi] + '日', hinhThuc: 'CU_PHAP_NGAY_TRUC' },
      ...(dieuKien.chi === DiaChi.HOI || dieuKien.chi === DiaChi.TY
        ? [{ term: '亥子日', hinhThuc: 'CU_PHAP_NGAY_TRUC' as const }]
        : []),
    ];
  }
  if (dieuKien.loai === 'CAN_NGAY') {
    return [{ term: NGAY_CAN_HAN[dieuKien.can] + '日', hinhThuc: 'CU_PHAP_NGAY_TRUC' }];
  }
  if (dieuKien.loai === 'NGAY_AM') {
    const numbers: Readonly<Record<number, string>> = {
      1: '一',
      6: '六',
      12: '十二',
      15: '十五',
      19: '十九',
      21: '二十一',
      23: '二十三',
    };
    return numbers[dieuKien.ngay]
      ? [{ term: numbers[dieuKien.ngay] + '日', hinhThuc: 'CU_PHAP_NGAY_TRUC' }]
      : [];
  }
  if (dieuKien.loai === 'THO_VUONG') {
    // 見 土王用事後: a source token; semantics of 後 still require Q1/Q10 oracle.
    return [{ term: '土王用事後', hinhThuc: 'TEN_GOC' }];
  }
  return [];
}
/**
 * Character-level comparison, exact original Yi/Ji SIDE and exact Hán
 * character slice. Do not interpret words inside a matched string.
 */
export function timChuHanChoRuleNguonQ11(
  maMucNguon: string,
  rule: Pick<QuyTacDungSu, 'dieuKien' | 'tacDong'>,
): DoanChungCuVanBanHanQ11 | null {
  const section = layNguyenVanHanMucQ11(maMucNguon);
  if (!section) return null;
  const raw = rule.tacDong === TacDongDungSu.NEN ? section.nenHan : section.kyHan;
  if (!raw) return null;
  const normalized = chuanChuHan(raw);
  for (const { term, hinhThuc } of ungVienTheoDieuKien(rule.dieuKien)) {
    const target = chuanChuHan(term);
    let position = normalized.indexOf(target);
    while (position >= 0) {
      // 天徳 (Thiên Đức) by itself != 天徳合 (Thiên Đức Hợp).
      // Likewise 月徳 vs 月徳合. Fail closed if no standalone occurrence.
      const khongPhaiHop =
        (target === '天徳' || target === '月徳') && normalized[position + target.length] === '合';
      // 一日 cannot be read out of 二十一日, or 十一日 out of 二十一日.
      const ngayAmDeBiCatGhep =
        rule.dieuKien.loai === 'NGAY_AM' &&
        position > 0 &&
        '一二三四五六七八九十廿卅'.includes(normalized[position - 1]!);
      if (!khongPhaiHop && !ngayAmDeBiCatGhep) {
        return {
          maMucNguon,
          tacDong: rule.tacDong,
          chuNguonHan: raw.slice(position, position + target.length),
          viTriTrongDoan: position,
          hinhThuc: chuanChuHan(term) === term ? hinhThuc : 'DI_THE_CHU',
          phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN',
        };
      }
      position = normalized.indexOf(target, position + 1);
    }
  }
  return null;
}
