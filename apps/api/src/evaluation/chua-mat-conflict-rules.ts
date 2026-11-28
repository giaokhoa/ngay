import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { QUY_TAC_Q10_KHAI_TRUONG } from './khai-truong-conflict-rules';
import { QUY_TAC_Q10_NHAP_HOC } from './nhap-hoc-conflict-rules';
import { QuyTacXungDotDataDriven } from './q10-rule-resolver';

/**
 * 療目 Q11 chỉ 忌閉日. Q10 WYG_010-37b..38a cho ba nhánh tháng:
 * - 寅申巳亥: 閉日從月煞論. 療目 không có Kị 月煞 riêng, do đó bỏ Kị Bế;
 *   các tổ hợp nói 諸事皆忌 vẫn do global-hard resolver độc lập quyết định.
 * - 子午卯酉/辰戌丑未 gặp 德合赦願: không ghi Kị, cũng không tạo Nên.
 * - trường hợp còn lại giữ Kị Bế.
 */
const BE_RULES = QUY_TAC_Q10_KHAI_TRUONG.filter(
  (rule) => rule.mucTieu?.loai === 'TRUC' && rule.mucTieu.truc === ThapNhiTruc.BE,
).map((rule): QuyTacXungDotDataDriven => ({
  ...rule,
  ma: rule.ma.replace(/^KHAI_TRUONG_Q10_/, 'CHUA_MAT_Q10_'),
  phepXuLy:
    rule.phepXuLy.loai === 'DELEGATE' &&
    rule.phepXuLy.den.loai === 'YEU_TO' &&
    rule.phepXuLy.den.ma === MaYeuTo.NGUYET_SAT
      ? { loai: 'BO_KY' }
      : rule.phepXuLy,
  boNen: undefined,
  moTa: rule.moTa
    .replaceAll('khai trương', 'chữa mắt')
    .replaceAll('kết quả theo rule NGUYET_SAT', 'theo Nguyệt Sát'),
}));

const GLOBAL_HARD: readonly QuyTacXungDotDataDriven[] = QUY_TAC_Q10_NHAP_HOC.map((rule) => ({
  ...rule,
  ma: rule.ma.replace(/^NHAP_HOC_Q10_/, 'CHUA_MAT_Q10_'),
}));

export const QUY_TAC_Q10_CHUA_MAT: readonly QuyTacXungDotDataDriven[] = [
  ...GLOBAL_HARD,
  ...BE_RULES,
];
