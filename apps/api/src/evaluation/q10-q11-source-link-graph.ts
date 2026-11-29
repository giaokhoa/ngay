import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import {
  LIEN_KET_PHO_CHU_CANONICAL,
  MUC_DUNG_SU_LIEN_KET_Q10_Q11,
} from '../sources/hiep-ky-q10-q11-canonical';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';

/**
 * The pre-source Q10 network used Q11:CAU_PHUC/Q11:KHAI_THI etc.
 * The actual book-led kernel uses Q11:SECTION_02/Q11:SECTION_51.
 *
 * This strict PROJECTION is the only place legacy Q10 graph IDs are
 * reconciled to the 73 original-book identities, so shadow annotation
 * and Q11 day/usage witnesses cannot accidentally become two engines.
 */
export interface MucNguonQ11LienThongQ10 {
  maCuQ10: string;
  maMucNguon: string;
  tenHan: string;
  maVerticalHienTai: string;
}

export const DANH_BA_Q10_Q11_THEO_73_MUC: readonly MucNguonQ11LienThongQ10[] = Object.freeze(
  MUC_DUNG_SU_LIEN_KET_Q10_Q11.map((old) => {
    const matches = DANH_MUC_73_DUNG_SU_Q11.filter(
      (section) =>
        section.maVerticalHienTai === old.maVerticalHienTai &&
        section.tenHan === old.tenHan &&
        section.trangHanMoDau === old.trangHan.split('..')[0],
    );
    if (matches.length !== 1) {
      throw new Error('Q10/Q11 không khớp duy nhất với nguyên thư: ' + old.ma);
    }
    const original = layNguyenVanHanMucQ11(matches[0]!.maMucNguon);
    // The original-book ledger is a source TEXT identity, not another activity namespace.
    if (!original) throw new Error('Mất mệnh đề gốc Q11 cho ' + old.ma);
    if (
      !original.tieuDeHan.startsWith(old.tenHan) ||
      original.trangHanMoDau !== old.trangHan.split('..')[0]
    ) {
      throw new Error('Q10 legacy trỏ sai tiêu đề/trang gốc Q11: ' + old.ma);
    }
    return {
      maCuQ10: old.ma,
      maMucNguon: matches[0]!.maMucNguon,
      tenHan: old.tenHan,
      maVerticalHienTai: old.maVerticalHienTai,
    };
  }),
);

const legacyById = new Map(MUC_DUNG_SU_LIEN_KET_Q10_Q11.map((row) => [row.ma, row]));
const bookByLegacyId = new Map(DANH_BA_Q10_Q11_THEO_73_MUC.map((row) => [row.maCuQ10, row]));

if (
  legacyById.size !== 11 ||
  bookByLegacyId.size !== 11 ||
  new Set(DANH_BA_Q10_Q11_THEO_73_MUC.map((row) => row.maMucNguon)).size !== 11
) {
  throw new Error('Không có 11 danh tính Q10/Q11 song ánh trên 73 nguồn gốc');
}

export interface LienKetPhoChuTheoMucNguonQ11 {
  maKhoanQ10: string;
  maDungSuNguon: string; // Q11:SECTION_XX canonical book identity
  maDungSuDich: string; // Q11:SECTION_XX canonical book identity
  dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY' | 'CAT_HUNG_CAN_BANG_CO_NEN';
  phep: 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN';
  ngoaiLe?: 'GAP_DUC_VAN_KY_THI_GIU_KY';
  choPhepRuntime: false;
}

/**
 * Same 13 original directed clauses, but ONLY Q11:SECTION source IDs.
 * Clause Hán must actually contain each endpoint (including the
 * 啓↔啟, 劵↔券 variants); do not generate a combined PC23 activity.
 */
export const LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11: readonly LienKetPhoChuTheoMucNguonQ11[] =
  Object.freeze(
    LIEN_KET_PHO_CHU_CANONICAL.map((old) => {
      const source = bookByLegacyId.get(old.maDungSuNguon);
      const target = bookByLegacyId.get(old.maDungSuDich);
      const sourceLegacy = legacyById.get(old.maDungSuNguon);
      const targetLegacy = legacyById.get(old.maDungSuDich);
      const clause = DIEU_LE_PHO_CHU_Q10.find((item) => item.ma === old.maKhoanQ10);
      if (
        !source ||
        !target ||
        !sourceLegacy ||
        !targetLegacy ||
        !clause ||
        !sourceLegacy.aliasHan.some((name) => clause.nguyenVanHan.includes(name)) ||
        !targetLegacy.aliasHan.some((name) => clause.nguyenVanHan.includes(name))
      ) {
        throw new Error('Nguồn Hán Q10 không chứa đủ danh tính quan hệ Q11: ' + old.maKhoanQ10);
      }
      if (source.maMucNguon === target.maMucNguon) {
        throw new Error('Không được tạo self-link Q10 trên mục Q11: ' + old.maKhoanQ10);
      }
      return {
        maKhoanQ10: old.maKhoanQ10,
        maDungSuNguon: source.maMucNguon,
        maDungSuDich: target.maMucNguon,
        dieuKien: old.dieuKien,
        phep: old.phep,
        ...(old.ngoaiLe ? { ngoaiLe: old.ngoaiLe } : {}),
        choPhepRuntime: false as const,
      };
    }),
  );

if (
  LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.length !== 13 ||
  new Set(
    LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.map(
      (edge) => edge.maKhoanQ10 + '/' + edge.maDungSuNguon + '/' + edge.maDungSuDich,
    ),
  ).size !== 13
) {
  throw new Error('Q10/Q11 mất hoặc nhân đôi 13 quan hệ nguyên nguồn');
}
