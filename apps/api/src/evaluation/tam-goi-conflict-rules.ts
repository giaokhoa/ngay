import { QUY_TAC_Q10_NHAP_HOC } from './nhap-hoc-conflict-rules';
import { QuyTacXungDotDataDriven } from './q10-rule-resolver';

/**
 * 沐浴 Q11 chỉ Kị 伏社. Q10 lại nêu rõ 沐浴 thường không Kị 月破/平日/收日/四廢,
 * nên không clone các Kị activity-specific. Chỉ tái dùng subset 諸事皆忌 toàn cục.
 */
export const QUY_TAC_Q10_TAM_GOI: readonly QuyTacXungDotDataDriven[] = QUY_TAC_Q10_NHAP_HOC.map(
  (rule) => ({
    ...rule,
    ma: rule.ma.replace(/^NHAP_HOC_Q10_/, 'TAM_GOI_Q10_'),
  }),
);
