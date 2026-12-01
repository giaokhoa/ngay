import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Q5 守日: the book CORRECTS an older calendar's table. DO NOT use
 * the first quoted 歴例 春酉夏子秋卯冬午 as the final table.
 * Vietnamese I pp426–429 / PDF433–436 and Hán Q5 WYG_005-34b..37b
 * specifically accept 春辰夏未秋戌冬丑 (守日, not 牢日).
 */
export const NGUON_THU_NHAT_Q5 = {
  tenHan: '守日',
  trangVietTrichDanCu: 426,
  trangVietHieuDinh: [427, 428, 429],
  trangPdfHieuDinh: [434, 435, 436],
  hanFile: 'KR3g0051_005.txt',
  hanSha256: '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
  hanRevision: KANRIPO_KR3G0051_REVISION,
  hanHieuDinh: '春辰夏未秋戌冬丑者四序當王之土神也故曰守日',
  hanPhanBacCu: '歴例以春酉夏子秋卯冬午為守日',
  hanChapNhan: '今從之',
  mucQ11: ['Q11:SECTION_20', 'Q11:SECTION_23', 'Q11:SECTION_24'],
  duocKetLuanNgay: false,
} as const;

const THU_NHAT_Q5: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: DiaChi.THIN,
  [Mua.HA]: DiaChi.MUI,
  [Mua.THU]: DiaChi.TUAT,
  [Mua.DONG]: DiaChi.SUU,
};

export interface ChungCuThuNhatQ5 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiThuNhat: DiaChi | null;
  nguon: readonly ThamChieuNguon[];
  /** This is ONLY Q11 source Yi membership, NOT final Q10 Yi. */
  duocKetLuanNgay: false;
}

export function kiemTraNguonThuNhatHieuDinhQ5(
  src: typeof NGUON_THU_NHAT_Q5 = NGUON_THU_NHAT_Q5,
): void {
  const corpus = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 5);
  if (
    !corpus ||
    corpus.tep !== src.hanFile ||
    corpus.sha256 !== src.hanSha256 ||
    corpus.revision !== src.hanRevision ||
    src.tenHan !== '守日' ||
    src.trangVietTrichDanCu !== 426 ||
    src.trangVietHieuDinh.join(',') !== '427,428,429' ||
    src.trangPdfHieuDinh.join(',') !== '434,435,436' ||
    src.hanHieuDinh !== '春辰夏未秋戌冬丑者四序當王之土神也故曰守日' ||
    src.hanPhanBacCu !== '歴例以春酉夏子秋卯冬午為守日' ||
    src.hanChapNhan !== '今從之' ||
    src.mucQ11.join(',') !== 'Q11:SECTION_20,Q11:SECTION_23,Q11:SECTION_24' ||
    src.duocKetLuanNgay !== false ||
    THU_NHAT_Q5[Mua.XUAN] !== DiaChi.THIN ||
    THU_NHAT_Q5[Mua.HA] !== DiaChi.MUI ||
    THU_NHAT_Q5[Mua.THU] !== DiaChi.TUAT ||
    THU_NHAT_Q5[Mua.DONG] !== DiaChi.SUU
  )
    throw new Error('Q5 守日: nguồn hiệu đính bốn mùa Việt–Hán không khớp');
}

/** Deterministic season x day-branch algorithm from corrected original Q5.
 * A changing-month Jie is UNKNOWN for the *entire* local civil day.
 * This function cannot rank days or produce an official Q10 annotation.
 */
export function doiChieuThuNhatHieuDinhQ5(
  chiThang: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  daKhoaKhongGiaoTiet: boolean | undefined,
): Readonly<ChungCuThuNhatQ5> {
  kiemTraNguonThuNhatHieuDinhQ5();
  const nguon: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 5,
      trang: 429,
      muc: 'Thủ nhật — hiệu đính',
      tenGoc: '守日',
      daXacMinh: true,
      ghiChu:
        'Việt I in426–429/PDF433–436: bảng cũ Xuân Dậu/Hạ Tý/Thu Mão/Đông Ngọ bị hiệu chính thành Xuân Thìn/Hạ Mùi/Thu Tuất/Đông Sửu',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 5,
      muc: '守日',
      tenGoc: '守日',
      daXacMinh: true,
      ghiChu: 'WYG_005-34b..37b: 歴例 ... 今從之; giữ đúng bảng hiệu chính, không lấy nhầm 牢日',
    },
  ];
  if (!chiThang || !chiNgay || daKhoaKhongGiaoTiet !== true) {
    return { ketQuaDieuKien: 'CHUA_DU_CHUNG_CU', chiThuNhat: null, nguon, duocKetLuanNgay: false };
  }
  const chiThuNhat = THU_NHAT_Q5[tinhMuaTheoChiThang(chiThang)];
  return {
    ketQuaDieuKien: chiNgay === chiThuNhat ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiThuNhat,
    nguon,
    duocKetLuanNgay: false,
  };
}
