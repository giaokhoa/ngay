import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Q5 相日: 春巳夏申秋亥冬寅, DISTINCT from 民日 春午夏酉秋子冬卯.
 * Hán WYG_005-34b..37a explicitly poses the tempting alternative
 * 午酉子卯 but REJECTS using it as 相: 巳申亥寅 are Yang 相 days,
 * while 午酉子卯 are Yin 民 days. Vietnamese I pp427–429 / PDF434–436.
 * Only individual Q11 §§23–24 Yi source clauses are admitted; Q10 CLOSED.
 */
export const NGUON_TUONG_NHAT_Q5 = {
  tenHan: '相日',
  loaiNguonHan: 'Q5:WYG_005-34b..37a',
  tenKhongDuocGop: '民日',
  chuHanBangGoc: '相日者春巳夏申秋亥冬寅',
  chuHanDanKhac: '民日者春午夏酉秋子冬卯',
  chuHanHoiVan: '相宜以午酉子卯而以午酉子卯為民日而不曰相者何也',
  chuHanPhanBiet: '巳陽火陽土也申陽金也亥陽水也寅陽木也故為相也',
  chuHanDanNgay: '午隂火隂土也酉隂金也子隂水也卯隂木也故為民也',
  trangViet: [427, 428, 429],
  trangPdf: [434, 435, 436],
  hanFile: 'KR3g0051_005.txt',
  hanSha256: '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
  revision: KANRIPO_KR3G0051_REVISION,
  sections: ['Q11:SECTION_23', 'Q11:SECTION_24'],
  duocKetLuanNgay: false,
} as const;

const TUONG_NHAT: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: DiaChi.TI,
  [Mua.HA]: DiaChi.THAN,
  [Mua.THU]: DiaChi.HOI,
  [Mua.DONG]: DiaChi.DAN,
};
const DAN_NHAT_KHONG_LAM_TUONG: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: DiaChi.NGO,
  [Mua.HA]: DiaChi.DAU,
  [Mua.THU]: DiaChi.TY,
  [Mua.DONG]: DiaChi.MAO,
};

export interface ChungCuTuongNhatQ5 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiTuongNhat: DiaChi | null;
  nguon: readonly ThamChieuNguon[];
  duocKetLuanNgay: false;
}

export function kiemTraNguonTuongNhatKhongGopDanQ5(
  src: typeof NGUON_TUONG_NHAT_Q5 = NGUON_TUONG_NHAT_Q5,
): void {
  const corpus = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 5);
  if (
    !corpus ||
    corpus.tep !== src.hanFile ||
    corpus.sha256 !== src.hanSha256 ||
    corpus.revision !== src.revision ||
    src.tenHan !== '相日' ||
    src.loaiNguonHan !== 'Q5:WYG_005-34b..37a' ||
    src.tenKhongDuocGop !== '民日' ||
    src.chuHanBangGoc !== '相日者春巳夏申秋亥冬寅' ||
    src.chuHanDanKhac !== '民日者春午夏酉秋子冬卯' ||
    src.chuHanHoiVan !== '相宜以午酉子卯而以午酉子卯為民日而不曰相者何也' ||
    src.chuHanPhanBiet !== '巳陽火陽土也申陽金也亥陽水也寅陽木也故為相也' ||
    src.chuHanDanNgay !== '午隂火隂土也酉隂金也子隂水也卯隂木也故為民也' ||
    src.trangViet.join(',') !== '427,428,429' ||
    src.trangPdf.join(',') !== '434,435,436' ||
    src.sections.join(',') !== 'Q11:SECTION_23,Q11:SECTION_24' ||
    src.duocKetLuanNgay !== false ||
    TUONG_NHAT[Mua.XUAN] !== DiaChi.TI ||
    TUONG_NHAT[Mua.HA] !== DiaChi.THAN ||
    TUONG_NHAT[Mua.THU] !== DiaChi.HOI ||
    TUONG_NHAT[Mua.DONG] !== DiaChi.DAN ||
    DAN_NHAT_KHONG_LAM_TUONG[Mua.XUAN] !== DiaChi.NGO ||
    DAN_NHAT_KHONG_LAM_TUONG[Mua.HA] !== DiaChi.DAU ||
    DAN_NHAT_KHONG_LAM_TUONG[Mua.THU] !== DiaChi.TY ||
    DAN_NHAT_KHONG_LAM_TUONG[Mua.DONG] !== DiaChi.MAO
  )
    throw new Error('Q5 相日: nhầm Tướng Nhật với Dân Nhật hoặc sai chữ nguyên thư');
}

export function doiChieuTuongNhatNguonQ5(
  chiThang: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  dayScopeStable: boolean | undefined,
): Readonly<ChungCuTuongNhatQ5> {
  kiemTraNguonTuongNhatKhongGopDanQ5();
  const nguon: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 5,
      trang: 429,
      muc: 'Tướng nhật',
      tenGoc: '相日',
      daXacMinh: true,
      ghiChu:
        'Tập I in427–429/PDF434–436: Tướng Xuân Tỵ/Hạ Thân/Thu Hợi/Đông Dần; Dân Xuân Ngọ/Hạ Dậu/Thu Tý/Đông Mão phải tách riêng',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 5,
      muc: '相日',
      tenGoc: '相日',
      daXacMinh: true,
      ghiChu:
        'WYG_005-34b..37a, 相日春巳夏申秋亥冬寅 / 民日春午夏酉秋子冬卯; 巳陽...故為相也, 午隂...故為民也',
    },
  ];
  if (!chiThang || !chiNgay || dayScopeStable !== true) {
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      chiTuongNhat: null,
      nguon,
      duocKetLuanNgay: false,
    };
  }
  const season = tinhMuaTheoChiThang(chiThang),
    chiTuongNhat = TUONG_NHAT[season];
  if (chiTuongNhat === DAN_NHAT_KHONG_LAM_TUONG[season])
    throw new Error('Q5 相日: sai phép tách Tướng nhật/Dân nhật');
  return {
    ketQuaDieuKien: chiNgay === chiTuongNhat ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiTuongNhat,
    nguon,
    duocKetLuanNgay: false,
  };
}
