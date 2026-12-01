import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Q5 官日 original (before later calendars mistakenly swapped the names
 * 王日 and 官日). Authors explicitly argue 舊說 is superior, preserving
 * 王日 春寅夏巳秋申冬亥 versus 官日 春卯夏午秋酉冬子.
 * Hán WYG_005-34b..36a; Vietnamese I p426–429/PDF433–436.
 * A source-level Q11 官日 Yi predicate, NEVER Q10 final permission.
 */
export const NGUON_QUAN_NHAT_Q5 = {
  tenHan: '官日',
  tenHanKhongDuocDongNhat: '王日',
  chuHanBangCu: '官日者春卯夏午秋酉冬子',
  chuHanBangDao: '今易為王日',
  chuHanTacGia: '至王日向為寅巳申亥官日向為卯午酉子後人兩易其位',
  chuHanBinh: '然細繹其理不如舊說為高',
  trangViet: [426, 427, 429],
  trangPdf: [433, 434, 436],
  hanFile: 'KR3g0051_005.txt',
  hanSha256: '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
  revision: KANRIPO_KR3G0051_REVISION,
  sections: ['Q11:SECTION_23', 'Q11:SECTION_24'],
  duocKetLuanNgay: false,
} as const;

const CHI_QUAN_NHAT_Q5: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: DiaChi.MAO,
  [Mua.HA]: DiaChi.NGO,
  [Mua.THU]: DiaChi.DAU,
  [Mua.DONG]: DiaChi.TY,
};
const CHI_VUONG_NHAT_KHONG_DUOC_LAY_THE: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: DiaChi.DAN,
  [Mua.HA]: DiaChi.TI,
  [Mua.THU]: DiaChi.THAN,
  [Mua.DONG]: DiaChi.HOI,
};

export interface ChungCuQuanNhatQ5 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiQuanNhat: DiaChi | null;
  nguon: readonly ThamChieuNguon[];
  duocKetLuanNgay: false;
}

export function kiemTraNguonQuanNhatKhongDaoQ5(
  src: typeof NGUON_QUAN_NHAT_Q5 = NGUON_QUAN_NHAT_Q5,
): void {
  const corpus = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 5);
  if (
    !corpus ||
    corpus.tep !== src.hanFile ||
    corpus.sha256 !== src.hanSha256 ||
    corpus.revision !== src.revision ||
    src.tenHan !== '官日' ||
    src.tenHanKhongDuocDongNhat !== '王日' ||
    src.chuHanBangCu !== '官日者春卯夏午秋酉冬子' ||
    src.chuHanBangDao !== '今易為王日' ||
    src.chuHanTacGia !== '至王日向為寅巳申亥官日向為卯午酉子後人兩易其位' ||
    src.chuHanBinh !== '然細繹其理不如舊說為高' ||
    src.trangViet.join(',') !== '426,427,429' ||
    src.trangPdf.join(',') !== '433,434,436' ||
    src.sections.join(',') !== 'Q11:SECTION_23,Q11:SECTION_24' ||
    src.duocKetLuanNgay !== false ||
    CHI_QUAN_NHAT_Q5[Mua.XUAN] !== DiaChi.MAO ||
    CHI_QUAN_NHAT_Q5[Mua.HA] !== DiaChi.NGO ||
    CHI_QUAN_NHAT_Q5[Mua.THU] !== DiaChi.DAU ||
    CHI_QUAN_NHAT_Q5[Mua.DONG] !== DiaChi.TY ||
    CHI_VUONG_NHAT_KHONG_DUOC_LAY_THE[Mua.XUAN] !== DiaChi.DAN ||
    CHI_VUONG_NHAT_KHONG_DUOC_LAY_THE[Mua.HA] !== DiaChi.TI ||
    CHI_VUONG_NHAT_KHONG_DUOC_LAY_THE[Mua.THU] !== DiaChi.THAN ||
    CHI_VUONG_NHAT_KHONG_DUOC_LAY_THE[Mua.DONG] !== DiaChi.HOI
  )
    throw new Error('Q5 官日: đảo lẫn Quan nhật/Vương nhật hoặc đổi nguồn nguyên thư');
}

export function doiChieuQuanNhatKhongDaoQ5(
  chiThang: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  daKhoaCaNgayKhongGiaoTiet: boolean | undefined,
): Readonly<ChungCuQuanNhatQ5> {
  kiemTraNguonQuanNhatKhongDaoQ5();
  const nguon: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 5,
      trang: 429,
      tenGoc: '官日',
      muc: 'Quan nhật',
      daXacMinh: true,
      ghiChu:
        'Tập I p426–429/PDF433–436: Xuân Mão Hạ Ngọ Thu Dậu Đông Tý, đời sau từng đảo thành Vương nhật nhưng sách giải thích cách cũ hợp lý hơn',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 5,
      tenGoc: '官日',
      muc: '官日',
      daXacMinh: true,
      ghiChu: 'WYG_005-34b..36a: 官日者春卯夏午秋酉冬子 (今易為/王日), 然細繹其理不如舊說為高',
    },
  ];
  if (!chiThang || !chiNgay || daKhoaCaNgayKhongGiaoTiet !== true) {
    return { ketQuaDieuKien: 'CHUA_DU_CHUNG_CU', chiQuanNhat: null, nguon, duocKetLuanNgay: false };
  }
  const season = tinhMuaTheoChiThang(chiThang);
  const chiQuanNhat = CHI_QUAN_NHAT_Q5[season];
  if (chiQuanNhat === CHI_VUONG_NHAT_KHONG_DUOC_LAY_THE[season])
    throw new Error('Q5 官日: sai phép tách Quan nhật khỏi Vương nhật');
  return {
    ketQuaDieuKien: chiNgay === chiQuanNhat ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiQuanNhat,
    nguon,
    duocKetLuanNgay: false,
  };
}
