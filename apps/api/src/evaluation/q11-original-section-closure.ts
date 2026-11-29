import { QuyTacDungSu, TacDongDungSu } from '../activities/activity-rule';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { MucNguonDungSuQ11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { canhBaoNguPhapNguonQ11 } from './q11-original-grammar-ledger';
import { docBieuThucDieuKienNguon, KetQuaDieuKienNguon } from './source-condition';

/**
 * A source certification of ALL ORIGINAL clauses of ONE Q11 heading.
 *
 * This is a generic proof over the existing activity-rule adapter, not a
 * new activity evaluator. It can be extended ONLY when another section's
 * full original Hán/Vietnamese text, grammar and independent rule oracle
 * have been separately verified.
 *
 * Source completion is narrower than a complete DATE recommendation:
 * Q10's 31 balance/exception clauses are still unproved for real dates.
 */
interface MucNguonDaKhoaBienDichQ11 {
  maMucNguon: string;
  tieuDeHan: string;
  trangHanMoDau: string;
  trangViet: number;
  nenHan: string;
  kyHan: '忌無';
  /** List of all original 宜 predicates, not just one positive rule hit. */
  dieuKienNen: readonly {
    chuHan: string;
    loai: 'TRUC';
    truc: ThapNhiTruc;
  }[];
}

/**
 * All full-section certificates must be enumerated here, NEVER inferred by
 * counting rules in the legacy code. 1/73 source sections, not 38/73.
 */
const MUC_DA_DOI_CHIEU_VAN_BAN: readonly MucNguonDaKhoaBienDichQ11[] = Object.freeze([
  {
    maMucNguon: 'Q11:SECTION_17',
    tieuDeHan: '入學',
    trangHanMoDau: '10b',
    trangViet: 848,
    nenHan: '宜成日開日',
    kyHan: '忌無',
    dieuKienNen: [
      { chuHan: '成日', loai: 'TRUC', truc: ThapNhiTruc.THANH },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI },
    ],
  },
]);

export type TrangThaiMenhDeNguonQ11 =
  'DA_KHOA_MENH_DE_TRONG_NGAY' | 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET';

export interface MenhDeDaDoiChieuGocQ11 {
  chuHan: string;
  loai: 'TRUC';
  truc: ThapNhiTruc;
  ketQuaDieuKien: KetQuaDieuKienNguon;
}

export interface ChungNhanTronMenhDeNguonQ11 {
  maMucNguon: string;
  tenHan: string;
  trangHanMoDau: string;
  trangViet: number;
  chuHanNen: string;
  chuHanKy: '忌無';
  cacMenhDeNen: readonly MenhDeDaDoiChieuGocQ11[];
  soMenhDeKyGoc: 0;
  /** Exact Vietnamese/Hán original clauses verified, never a day verdict. */
  daKhoaVanBanHaiChungBan: true;
  trangThai: TrangThaiMenhDeNguonQ11;
  daKhoaToanBoMucQ11TrongNgay: boolean;
  duocKetLuanNgay: false;
}

/**
 * Null = the original section is not certified. Do NOT turn a null into
 * all-negative Yi or the statement that Ji never applies to any date.
 * The original "忌無" means no *listed Ji clause*, not a Q10 verdict.
 *
 * Malformed or changed RULES for a certified source section THROW,
 * rather than silently withdrawing one predicate and appearing complete.
 */
export function chungNhanTronMenhDeNguonQ11(
  muc: Readonly<MucNguonDungSuQ11>,
  rules: readonly QuyTacDungSu[],
  context?: {
    chiThangTheoTiet: DiaChi;
    tietKhiDoiChiThangTrongNgay: readonly unknown[];
    canChiNgay: Readonly<CanChi>;
  },
): ChungNhanTronMenhDeNguonQ11 | null {
  const contract = MUC_DA_DOI_CHIEU_VAN_BAN.find((entry) => entry.maMucNguon === muc.maMucNguon);
  if (!contract) return null;
  const han = layNguyenVanHanMucQ11(muc.maMucNguon);
  if (
    !han ||
    muc.tieuDeHan !== contract.tieuDeHan ||
    muc.tenHan !== contract.tieuDeHan ||
    muc.trangHanMoDau !== contract.trangHanMoDau ||
    han.tieuDeHan !== contract.tieuDeHan ||
    han.trangHanMoDau !== contract.trangHanMoDau ||
    han.nenHan !== contract.nenHan ||
    han.kyHan !== contract.kyHan ||
    canhBaoNguPhapNguonQ11(muc.maMucNguon).some((code) => code !== 'KHONG_CO_DONG_KI_RIENG') ||
    rules.length !== contract.dieuKienNen.length ||
    !muc.maVerticalHienTai
  ) {
    throw new Error('Mục Q11 đã khóa không còn đúng toàn văn Hán–Việt và bộ rule gốc');
  }

  const seen = new Set<string>();
  for (const rule of rules) {
    if (
      seen.has(rule.ma) ||
      rule.congViec !== muc.maVerticalHienTai ||
      rule.tacDong !== TacDongDungSu.NEN ||
      rule.dieuKien.loai !== 'TRUC'
    ) {
      throw new Error('Quy tắc Q11 toàn mục trùng hoặc khác Nên/Trực nguyên thư');
    }
    seen.add(rule.ma);
    const expected = contract.dieuKienNen.find(
      (item) => rule.dieuKien.loai === 'TRUC' && item.truc === rule.dieuKien.truc,
    );
    const matched = timChuHanChoRuleNguonQ11(muc.maMucNguon, rule);
    if (
      !expected ||
      !matched ||
      matched.chuNguonHan !== expected.chuHan ||
      rule.nguon.length !== 2 ||
      !rule.nguon.every(
        (ref) => ref.daXacMinh && ref.quyen === 11 && ref.tenGoc === contract.tieuDeHan,
      ) ||
      !rule.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === contract.trangViet,
      ) ||
      !rule.nguon.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.HAN_BAN &&
          ref.ghiChu?.includes('WYG_011-' + contract.trangHanMoDau),
      )
    ) {
      throw new Error('Q11 toàn mục không chứng minh đúng một mệnh đề Trực với song bản gốc');
    }
  }
  const stable = Boolean(context && context.tietKhiDoiChiThangTrongNgay.length === 0);
  const todayOfficer = stable
    ? tinhThapNhiTruc(context!.chiThangTheoTiet, context!.canChiNgay.chi)
    : null;

  return {
    maMucNguon: muc.maMucNguon,
    tenHan: contract.tieuDeHan,
    trangHanMoDau: contract.trangHanMoDau,
    trangViet: contract.trangViet,
    chuHanNen: contract.nenHan,
    chuHanKy: contract.kyHan,
    cacMenhDeNen: contract.dieuKienNen.map((item) => ({
      ...item,
      ketQuaDieuKien: docBieuThucDieuKienNguon(
        { loai: 'TRUC', truc: item.truc },
        { canChiNgay: context?.canChiNgay, trucNgay: todayOfficer ?? undefined },
      ),
    })),
    soMenhDeKyGoc: 0,
    daKhoaVanBanHaiChungBan: true,
    trangThai: stable ? 'DA_KHOA_MENH_DE_TRONG_NGAY' : 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    daKhoaToanBoMucQ11TrongNgay: stable,
    duocKetLuanNgay: false,
  };
}
