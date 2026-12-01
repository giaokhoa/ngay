import { DungSuService } from './activities.service';
import { LoaiCongViec, QuyTacDungSu, TacDongDungSu } from './activity-rule';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { traNguonHiepKy } from '../sources/hiep-ky-registry';

/**
 * D1.7/ D6: STRUCTURAL AUDIT of all 38 existing production/legacy verticals.
 * This must NOT be confused with a source verified date evaluator:
 * no Q10 31-clause precedence, exceptions, or independent whole-day
 * oracles are supplied by the legacy rule arrays.
 *
 * All fields are re-validated at runtime, independently of TypeScript:
 * a typo in an imported static rule must not reach a live date route.
 */
export interface BaoCaoQuyTacLegacyTruocKhoiDong {
  soVerticalHienTai: number;
  soVerticalDaKiemCauTruc: number;
  soQuyTacDaKiemCauTruc: number;
  phamVi: 'DI_SAN_CHI_KIEM_CAU_TRUC_KHONG_PHAI_ORACLE_Q10_Q11';
  soQuyTacDuocCapOracleQ10: 0;
  loi: readonly string[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isEnumMember(value: unknown, list: readonly string[]): value is string {
  return typeof value === 'string' && list.includes(value);
}

const VI_TRI = Object.values(LoaiCongViec);
const CAN = Object.values(ThienCan);
const CHI = Object.values(DiaChi);
const TRUC = Object.values(ThapNhiTruc);
const YEU_TO = Object.values(MaYeuTo);

function kiemTraDieuKienQuyTacNguon(rule: QuyTacDungSu): readonly string[] {
  const raw: unknown = rule.dieuKien;
  if (!isRecord(raw)) return ['Thiếu đối tượng điều kiện'];
  const keys = Object.keys(raw);
  if (keys.length !== 2 && keys.length !== 1) {
    return ['Điều kiện phải có đúng trường loai + tham số'];
  }
  switch (raw.loai) {
    case 'YEU_TO':
      return keys.length === 2 && keys.includes('ma') && isEnumMember(raw.ma, YEU_TO)
        ? []
        : ['Yếu tố không có trong registry thần sát'];
    case 'TRUC':
      return keys.length === 2 && keys.includes('truc') && isEnumMember(raw.truc, TRUC)
        ? []
        : ['Trực không thuộc thập nhị trực Q4'];
    case 'CHI_NGAY':
      return keys.length === 2 && keys.includes('chi') && isEnumMember(raw.chi, CHI)
        ? []
        : ['Chi ngày không thuộc mười hai địa chi'];
    case 'CAN_NGAY':
      return keys.length === 2 && keys.includes('can') && isEnumMember(raw.can, CAN)
        ? []
        : ['Can ngày không thuộc mười thiên can'];
    case 'NGAY_AM':
      return keys.length === 2 &&
        keys.includes('ngay') &&
        Number.isInteger(raw.ngay) &&
        (raw.ngay as number) >= 1 &&
        (raw.ngay as number) <= 30
        ? []
        : ['Ngày âm phải là số nguyên 1..30'];
    case 'THO_VUONG':
      return keys.length === 1 ? [] : ['Thổ Vượng không được nhận tham số giả'];
    default:
      return ['Điều kiện không thuộc 6 kiểu chứng cứ chung'];
  }
}

/**
 * Allows a dedicated fake service in tests. In production uses the SAME
 * DungSuService as all 38 legacy API endpoints. Any malformed rule stops
 * startup; an otherwise well-formed legacy rule is NOT approved by D4.
 */
export function kiemTraQuyTacDiSanTruocKhoiDong(
  service: Pick<DungSuService, 'layQuyTac'> = new DungSuService(),
): BaoCaoQuyTacLegacyTruocKhoiDong {
  const errors: string[] = [];
  const sourceIds = DANH_MUC_73_DUNG_SU_Q11.map((row) => row.maVerticalHienTai).filter(
    (row): row is LoaiCongViec => row !== undefined,
  );
  const activeSources = new Set(sourceIds);
  if (activeSources.size !== 38 || sourceIds.length !== 38) {
    errors.push('Số mục Q11 có vertical hiện tại phải là 38 ID không trùng');
  }
  if (
    VI_TRI.length !== 38 ||
    new Set(VI_TRI).size !== 38 ||
    VI_TRI.some((id) => !activeSources.has(id)) ||
    sourceIds.some((id) => !VI_TRI.includes(id))
  ) {
    errors.push('38 loại việc legacy không khớp crosswalk canonical Q11');
  }
  let total = 0;
  for (const vertical of VI_TRI) {
    let rules: readonly QuyTacDungSu[];
    try {
      rules = service.layQuyTac(vertical);
    } catch {
      errors.push('Không đọc được registry rule di sản ' + vertical);
      continue;
    }
    if (!Array.isArray(rules) || rules.length === 0) {
      errors.push('Không có bộ rule cấu trúc của ' + vertical);
      continue;
    }
    const ids = new Set<string>();
    for (const rule of rules) {
      total++;
      if (!rule || typeof rule !== 'object') {
        errors.push('Quy tắc di sản sai kiểu ở ' + vertical);
        continue;
      }
      if (
        typeof rule.ma !== 'string' ||
        !/^[A-Z][A-Z0-9_]*$/.test(rule.ma) ||
        ids.has(rule.ma) ||
        rule.congViec !== vertical
      ) {
        errors.push('Rule ID trùng, sai tên hoặc sai vertical ' + vertical);
      } else ids.add(rule.ma);
      if (!isEnumMember(rule.tacDong, Object.values(TacDongDungSu))) {
        errors.push('Nguồn chỉ có Nên hoặc Kị ở ' + vertical + ':' + rule.ma);
      }
      for (const err of kiemTraDieuKienQuyTacNguon(rule)) {
        errors.push(vertical + ':' + rule.ma + ': ' + err);
      }
      if (!Array.isArray(rule.nguon) || rule.nguon.length === 0) {
        errors.push('Rule di sản thiếu source ref ' + vertical + ':' + rule.ma);
        continue;
      }
      for (const ref of rule.nguon) {
        if (!isRecord(ref)) {
          errors.push('Source ref rule di sản không phải đối tượng: ' + rule.ma);
          continue;
        }
        // The real canonical source check enforces volume, translation
        // versus original edition and source page; no second validator.
        const check = traNguonHiepKy(ref as unknown as Parameters<typeof traNguonHiepKy>[0]);
        if (!check.hopLe) {
          errors.push('Source ref di sản sai ' + rule.ma + ': ' + check.loi.join(', '));
        }
      }
    }
  }
  return {
    soVerticalHienTai: VI_TRI.length,
    soVerticalDaKiemCauTruc: VI_TRI.length,
    soQuyTacDaKiemCauTruc: total,
    phamVi: 'DI_SAN_CHI_KIEM_CAU_TRUC_KHONG_PHAI_ORACLE_Q10_Q11',
    soQuyTacDuocCapOracleQ10: 0,
    loi: errors,
  };
}
