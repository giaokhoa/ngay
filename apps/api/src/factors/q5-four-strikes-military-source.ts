import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Q5 四擊 — original Hán WYG_005-38b..39a, Việt tập I p430–431/PDF437–438.
 * 四擊 is an actual day-branch taboo for 3 military Q11 activities, not
 * a generic day category or an automatic Q10 annotation/selection verdict.
 * Source facts and evaluator intentionally separated for independent oracles.
 */
export const NGUON_TU_KICH_Q5 = {
  tenHan: '四擊',
  tapViet: 1,
  quyen: 5,
  trangIn: [430, 431],
  trangPdf: [437, 438],
  hanFolio: ['38b', '39a'],
  hanFile: 'KR3g0051_005.txt',
  hanRevision: KANRIPO_KR3G0051_REVISION,
  hanSha256: '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
  chuNguon: '通書曰四擊者春戌夏丑秋辰冬未其日忌軍事',
  mucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
  duocKetLuanNgay: false,
} as const;

const CHI_TU_KICH_THEO_MUA: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: DiaChi.TUAT,
  [Mua.HA]: DiaChi.SUU,
  [Mua.THU]: DiaChi.THIN,
  [Mua.DONG]: DiaChi.MUI,
};

export interface ChungCuTuKichNguonQ5 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiTuKich: DiaChi | null;
  thamChieu: readonly ThamChieuNguon[];
  duocKetLuanNgay: false;
}

export function kiemTraBangGocTuKichQ5(src: typeof NGUON_TU_KICH_Q5 = NGUON_TU_KICH_Q5): void {
  const corpus = HAN_CORPUS_MANIFEST.find((row) => row.quyen === 5);
  if (
    !corpus ||
    corpus.tep !== src.hanFile ||
    corpus.revision !== src.hanRevision ||
    corpus.sha256 !== src.hanSha256 ||
    src.chuNguon !== '通書曰四擊者春戌夏丑秋辰冬未其日忌軍事' ||
    src.tenHan !== '四擊' ||
    src.trangIn.join(',') !== '430,431' ||
    src.trangPdf.join(',') !== '437,438' ||
    src.mucQ11.join(',') !== 'Q11:SECTION_20,Q11:SECTION_21,Q11:SECTION_22' ||
    src.duocKetLuanNgay !== false ||
    src.hanFolio.join(',') !== '38b,39a' ||
    CHI_TU_KICH_THEO_MUA[Mua.XUAN] !== DiaChi.TUAT ||
    CHI_TU_KICH_THEO_MUA[Mua.HA] !== DiaChi.SUU ||
    CHI_TU_KICH_THEO_MUA[Mua.THU] !== DiaChi.THIN ||
    CHI_TU_KICH_THEO_MUA[Mua.DONG] !== DiaChi.MUI
  )
    throw new Error('Q5 四擊: mất nguyên bảng Xuân Tuất, Hạ Sửu, Thu Thìn, Đông Mùi');
}

/** An absent month/day witness means UNKNOWN, not a falsely clean military day.
 * A local civil date with a month-changing Jie can have two seasonal/month
 * source contexts. Never substitute the mid-day month for the whole day.
 */
export function doiChieuTuKichNguonQ5(
  chiThangTheoTiet: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  coGiaoTietDoiThang: boolean | undefined,
): Readonly<ChungCuTuKichNguonQ5> {
  kiemTraBangGocTuKichQ5();
  const thamChieu: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 5,
      trang: 430,
      tenGoc: '四擊',
      muc: 'Tứ Kích',
      daXacMinh: true,
      ghiChu: 'Tập I in430–431/PDF437–438: Xuân Tuất, Hạ Sửu, Thu Thìn, Đông Mùi; kị việc quân',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 5,
      tenGoc: '四擊',
      muc: '四擊',
      daXacMinh: true,
      ghiChu: 'WYG_005-38b..39a; 春戌夏丑秋辰冬未; 忌軍事',
    },
  ];
  if (!chiThangTheoTiet || !chiNgay || coGiaoTietDoiThang !== false) {
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      chiTuKich: null,
      thamChieu,
      duocKetLuanNgay: false,
    };
  }
  const chiTuKich = CHI_TU_KICH_THEO_MUA[tinhMuaTheoChiThang(chiThangTheoTiet)];
  return {
    ketQuaDieuKien: chiNgay === chiTuKich ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiTuKich,
    thamChieu,
    duocKetLuanNgay: false,
  };
}
