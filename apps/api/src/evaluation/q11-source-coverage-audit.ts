import { DungSuService } from '../activities/activities.service';
import { QuyTacDungSu } from '../activities/activity-rule';
import { MaYeuTo } from '../factors/domain/factor-code';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { layDacTaTapCanChiTheoChiThangQ11 } from '../factors/q4-monthly-can-chi-set-source-proof';
import { layDacTaDiaNangQ6DaKhoa } from '../factors/q6-dianang-corrected-source-proof';
import { layDacTaNguyetPhaLienQuyenQ11 } from '../factors/q20-cross-volume-monthly-break-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import {
  layDacTaYeuToThangDaKhoaQ11,
  layDinhNghiaChiNgayQ5DaKhoaQ11,
} from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';
import { layKhoanChanNguonPhepDocQ11, MaChanNguonRuleQ11 } from './q11-unread-source-blockers';

/**
 * Audit IMPLEMENTED rule coverage, never completeness of the original
 * book: code can contain fewer rules than Q11 even when every existing
 * rule is checked. No section is admitted as fully resolved here.
 */
export type TrangThaiMaNguonQ11 = 'CHUA_CO_CROSSWALK' | 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE';

export interface MucKiemKeQ11 {
  maMucNguon: string;
  tenHan: string;
  maVerticalHienTai: string | null;
  trangThai: TrangThaiMaNguonQ11;
  soRuleTrongCode: number;
  soRuleCoNguonQ11DaKhoa: number;
  soRuleCoPhepDocTungDieuKien: number;
  maRuleKhongThuocNguonQ11: readonly string[];
  maRuleChuaCoPhepDoc: readonly string[];
  /** Source-specific reason codes; no rule bodies exposed to public APIs. */
  maChanNguonPhepDoc: readonly MaChanNguonRuleQ11[];
}

export interface BaoCaoKiemKeQ11 {
  theoMuc: readonly MucKiemKeQ11[];
  soMucGoc: 73;
  soMucCoCrosswalk: number;
  soMucChuaCrosswalk: number;
  soRuleTongTrongCode: number;
  soRuleDaKhoaNguonQ11TrongCode: number;
  soRuleDaCoPhepDocDieuKien: number;
  soRuleChuaCoPhepDocDieuKien: number;
  soRuleKhongThuocNguonQ11: number;
  phamVi: 'KIEM_KE_RULE_DA_CO_KHONG_PHAI_DO_PHU_HAN_Q11_HAY_ORACLE_NGAY';
}

/** Only conditions already handled by the source-witness interpreter. */
export function coPhepDocTungDieuKienNguonQ11(rule: QuyTacDungSu): boolean {
  switch (rule.dieuKien.loai) {
    case 'TRUC':
    case 'CHI_NGAY':
    case 'CAN_NGAY':
    case 'NGAY_AM':
    case 'THO_VUONG':
      return true;
    case 'YEU_TO':
      return (
        rule.dieuKien.ma === MaYeuTo.O_PHE ||
        rule.dieuKien.ma === MaYeuTo.O_PHE_DOI ||
        layDacTaYeuToThangDaKhoaQ11(rule.dieuKien.ma) !== null ||
        layDacTaYeuToTrucDaKhoaQ11(rule.dieuKien.ma) !== null ||
        layDinhNghiaChiNgayQ5DaKhoaQ11(rule.dieuKien.ma) !== null ||
        layDacTaCanChiQ5DaKhoaQ11(rule.dieuKien.ma) !== null ||
        layDacTaNguonQ5MoRong(rule.dieuKien.ma) !== null ||
        layDacTaTapCanChiTheoChiThangQ11(rule.dieuKien.ma) !== null ||
        layDacTaDiaNangQ6DaKhoa(rule.dieuKien.ma) !== null ||
        layDacTaNguyetPhaLienQuyenQ11(rule.dieuKien.ma) !== null
      );
    default:
      return false;
  }
}

/**
 * Book-ordered inventory, not a rule generator or a date selection engine.
 * Use it to prioritize missing Q11 source evidence; the 35 missing
 * crosswalks are not "forbidden" activities or proof of absent Yi/Ji.
 */
export function kiemKeRuleNguonQ11(nguonQuyTac: Pick<DungSuService, 'layQuyTac'>): BaoCaoKiemKeQ11 {
  const theoMuc = DANH_MUC_73_DUNG_SU_Q11.map((muc): MucKiemKeQ11 => {
    const maVertical = muc.maVerticalHienTai;
    if (!maVertical) {
      return {
        maMucNguon: muc.maMucNguon,
        tenHan: muc.tenHan,
        maVerticalHienTai: null,
        trangThai: 'CHUA_CO_CROSSWALK',
        soRuleTrongCode: 0,
        soRuleCoNguonQ11DaKhoa: 0,
        soRuleCoPhepDocTungDieuKien: 0,
        maRuleKhongThuocNguonQ11: [],
        maRuleChuaCoPhepDoc: [],
        maChanNguonPhepDoc: [],
      };
    }
    const rules = nguonQuyTac.layQuyTac(maVertical);
    const known = new Set<string>();
    const khongNguon: string[] = [];
    const chuaPhep: string[] = [];
    const chanNguon = new Set<MaChanNguonRuleQ11>();
    let coNguon = 0;
    let coPhep = 0;
    for (const rule of rules) {
      if (rule.congViec !== maVertical || known.has(rule.ma)) {
        throw new Error('Chứng cứ rule trùng/sai vertical Q11: ' + rule.ma);
      }
      known.add(rule.ma);
      if (!sourceRuleQ11DaKhoa(rule.nguon, muc.tenHan)) {
        khongNguon.push(rule.ma);
        continue;
      }
      coNguon += 1;
      if (!coPhepDocTungDieuKienNguonQ11(rule)) {
        chuaPhep.push(rule.ma);
        if (rule.dieuKien.loai === 'YEU_TO') {
          const chan = layKhoanChanNguonPhepDocQ11(rule.dieuKien.ma);
          if (chan) chanNguon.add(chan.maChan);
        }
        continue;
      }
      coPhep += 1;
    }
    return {
      maMucNguon: muc.maMucNguon,
      tenHan: muc.tenHan,
      maVerticalHienTai: maVertical,
      trangThai: 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE',
      soRuleTrongCode: rules.length,
      soRuleCoNguonQ11DaKhoa: coNguon,
      soRuleCoPhepDocTungDieuKien: coPhep,
      maRuleKhongThuocNguonQ11: khongNguon,
      maRuleChuaCoPhepDoc: chuaPhep,
      maChanNguonPhepDoc: [...chanNguon],
    };
  });

  return {
    theoMuc,
    soMucGoc: 73,
    soMucCoCrosswalk: theoMuc.filter((m) => m.maVerticalHienTai !== null).length,
    soMucChuaCrosswalk: theoMuc.filter((m) => m.maVerticalHienTai === null).length,
    soRuleTongTrongCode: theoMuc.reduce((acc, m) => acc + m.soRuleTrongCode, 0),
    soRuleDaKhoaNguonQ11TrongCode: theoMuc.reduce((acc, m) => acc + m.soRuleCoNguonQ11DaKhoa, 0),
    soRuleDaCoPhepDocDieuKien: theoMuc.reduce((acc, m) => acc + m.soRuleCoPhepDocTungDieuKien, 0),
    soRuleChuaCoPhepDocDieuKien: theoMuc.reduce((acc, m) => acc + m.maRuleChuaCoPhepDoc.length, 0),
    soRuleKhongThuocNguonQ11: theoMuc.reduce(
      (acc, m) => acc + m.maRuleKhongThuocNguonQ11.length,
      0,
    ),
    phamVi: 'KIEM_KE_RULE_DA_CO_KHONG_PHAI_DO_PHU_HAN_Q11_HAY_ORACLE_NGAY',
  };
}
