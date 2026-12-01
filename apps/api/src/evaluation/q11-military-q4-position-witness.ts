import { DiaChi } from '../calendar/domain/earthly-branch';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import { kiemTraYeuToTheoTrucDaKhoa } from '../factors/officer-source-proof';
import { BANG_22_CHUNG_BAN_TRUC_Q4 } from '../factors/q4-22-original-han-position-ledger';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { KetQuaDieuKienNguon } from './source-condition';

/**
 * Books Q4 and Q11 require two DISTINCT levels of proof:
 * Q4 建除同位異名 fixes only the POSITION of 兵福 and 兵寶, whereas
 * Q4's military discussion makes application depend on the enemy/direction.
 * Neither a correct 兵福/兵寶 position nor an original Q11 Yi token
 * by itself approves dispatching troops or decides a calendar day.
 *
 * Vietnamese Q4 T1 printed pp302–307 / PDF309–314,
 * Hán Q4 WYG_004-1a,9b–10b,12b–13a; original Q11 §§20–22 Yi.
 */
export type MaQuanSuViTriQ4 = 'Q11:MILITARY:兵福' | 'Q11:MILITARY:兵寶';
export interface ViTriGocQuanSuQ4 {
  maDieuKienNguon: MaQuanSuViTriQ4;
  chuHan: '兵福' | '兵寶';
  maYeuToNguonQ4: MaYeuTo.BINH_PHUC | MaYeuTo.BINH_BAO;
  trucGoc: ThapNhiTruc.KIEN | ThapNhiTruc.TRU;
  trangVietQ4: 303 | 306;
  folioHanQ4: 'WYG_004-1a';
  /** A source-attested positional calculation ONLY, not Q11 original Yi. */
  ketQuaViTriQ4: KetQuaDieuKienNguon;
  ketQuaNenQuanSuQ11: 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
}

const DAI_DIEN_NGUON_Q4 = {
  'Q11:MILITARY:兵福': {
    chuHan: '兵福',
    maYeuToNguonQ4: MaYeuTo.BINH_PHUC,
    trucGoc: ThapNhiTruc.KIEN,
    trangVietQ4: 303,
    hangHan: '建(兵福/)　(小時/)　(土府/)',
  },
  'Q11:MILITARY:兵寶': {
    chuHan: '兵寶',
    maYeuToNguonQ4: MaYeuTo.BINH_BAO,
    trucGoc: ThapNhiTruc.TRU,
    trangVietQ4: 306,
    hangHan: '除(吉期/)　(兵寶/)',
  },
} as const;

export function chungNhanViTriGocQ4ChoQuanSuQ11(
  ma: MaQuanSuViTriQ4,
  context?: Readonly<{
    chiThangTheoTiet: DiaChi;
    canChiNgay: Readonly<CanChi>;
    tietKhiDoiChiThangTrongNgay: readonly unknown[];
    yeuTo?: readonly YeuToNgay[];
  }>,
): Readonly<ViTriGocQuanSuQ4> {
  const witness = DAI_DIEN_NGUON_Q4[ma];
  const rows = BANG_22_CHUNG_BAN_TRUC_Q4.filter((row) => row.ma === witness.maYeuToNguonQ4);
  const original = rows[0];
  const fromRegistry = layDacTaYeuToTrucDaKhoaQ11(witness.maYeuToNguonQ4);
  if (
    rows.length !== 1 ||
    !original ||
    original.tenHanRef !== witness.chuHan ||
    original.trangViet !== witness.trangVietQ4 ||
    original.trangHan !== 'WYG_004-1a' ||
    original.hangNguyenHan !== witness.hangHan ||
    original.viTri.length !== 1 ||
    original.viTri[0]?.truc !== witness.trucGoc ||
    original.viTri[0]?.chiThangApDung !== undefined ||
    fromRegistry?.quyen !== 4 ||
    fromRegistry.tenHan !== witness.chuHan ||
    fromRegistry.ma !== witness.maYeuToNguonQ4
  )
    throw new Error('Q11 quân sự: vị trí nguồn Q4 không còn khớp chứng bản Việt–Hán');

  let ketQuaViTriQ4: KetQuaDieuKienNguon = 'CHUA_DU_CHUNG_CU';
  if (context && context.tietKhiDoiChiThangTrongNgay.length === 0 && context.yeuTo) {
    const source = kiemTraYeuToTheoTrucDaKhoa(
      fromRegistry,
      context.yeuTo,
      context.chiThangTheoTiet,
      context.canChiNgay.chi,
    );
    if (
      !source.daKhoaNguon ||
      source.nguonYeuTo.length !== 2 ||
      !source.nguonYeuTo.some(
        (ref) =>
          ref.loaiNguon === LoaiNguon.BAN_VIET &&
          ref.tap === 1 &&
          ref.trang === witness.trangVietQ4,
      ) ||
      !source.nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN)
    )
      throw new Error('Q11 quân sự: nguồn vị trí Q4 chưa đạt oracle Hán–Việt');
    ketQuaViTriQ4 = source.coYeuTo ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN';
  }

  return {
    maDieuKienNguon: ma,
    chuHan: witness.chuHan,
    maYeuToNguonQ4: witness.maYeuToNguonQ4,
    trucGoc: witness.trucGoc,
    trangVietQ4: witness.trangVietQ4,
    folioHanQ4: 'WYG_004-1a',
    ketQuaViTriQ4,
    ketQuaNenQuanSuQ11: 'CHUA_DU_CHUNG_CU',
    duocKetLuanNgay: false,
  };
}
