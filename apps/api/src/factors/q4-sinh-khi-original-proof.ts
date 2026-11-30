import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { YeuToNgay } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { kiemTraYeuToTheoTrucDaKhoa } from './officer-source-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from './q11-officer-verified-registry';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { LoaiNguon } from '../sources/source-reference';

/**
 * D4 original Q4 生氣 / Sinh Khí: Trực Khai (開), directly read from
 * Vietnamese Tập I printed p326 / PDF333 and independently pinned Hán
 * WYG_004-1b, WYG_004-19b. Source-day predicate ONLY.
 *
 * No second calculator: delegate exact factor consistency to the existing
 * one-pass Q4 officer proof, with Jie-boundary UNKNOWN.
 */
export function kiemTraNguonSinhKhiQ4(): readonly string[] {
  const errors: string[] = [];
  const corpus = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 4);
  if (
    !corpus ||
    corpus.tep !== 'KR3g0051_004.txt' ||
    corpus.sha256 !== 'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae'
  ) {
    errors.push('Không ghim đúng SHA nguyên thư Hán Q4 生氣');
  }
  const spec = layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.SINH_KHI);
  const definitions = spec?.danhMuc.filter((x) => x.ma === MaYeuTo.SINH_KHI);
  const row = definitions?.[0];
  if (
    !spec ||
    spec.quyen !== 4 ||
    spec.tenHan !== '生氣' ||
    definitions?.length !== 1 ||
    !row ||
    row.viTri.length !== 1 ||
    row.viTri[0]?.truc !== ThapNhiTruc.KHAI ||
    row.viTri[0]?.chiThangApDung ||
    row.nguon.length !== 2 ||
    !row.nguon.some(
      (x) =>
        x.loaiNguon === LoaiNguon.BAN_VIET &&
        x.tap === 1 &&
        x.quyen === 4 &&
        x.trang === 326 &&
        x.tenGoc === '生氣' &&
        x.daXacMinh,
    ) ||
    !row.nguon.some(
      (x) =>
        x.loaiNguon === LoaiNguon.HAN_BAN && x.quyen === 4 && x.tenGoc === '生氣' && x.daXacMinh,
    )
  ) {
    errors.push('Q4 Sinh Khí không có đúng hai chứng bản Trực Khai Việt p326/Hán');
  }
  return errors;
}

export type DauVetSinhKhiQ4 = {
  ma: 'SINH_KHI';
  quyenNguon: 4;
  trucNguon: 'KHAI';
  tinhTrang: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** An individual Q11 Ji predicate, not Q10 whole-day final Ji. */
  duocKetLuanNgay: false;
};

export function doiChieuSinhKhiQ4TheoTruc(
  chiThangTheoTiet: DiaChi,
  chiNgay: DiaChi,
  yeuTo: readonly YeuToNgay[],
  coGiaoTietDoiChiThang: boolean,
): DauVetSinhKhiQ4 {
  const errors = kiemTraNguonSinhKhiQ4();
  if (errors.length) throw new Error(errors.join('; '));
  if (coGiaoTietDoiChiThang) {
    return {
      ma: 'SINH_KHI',
      quyenNguon: 4,
      trucNguon: 'KHAI',
      tinhTrang: 'CHUA_DU_CHUNG_CU',
      duocKetLuanNgay: false,
    };
  }
  const spec = layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.SINH_KHI)!;
  const proof = kiemTraYeuToTheoTrucDaKhoa(spec, yeuTo, chiThangTheoTiet, chiNgay);
  if (!proof.daKhoaNguon) throw new Error('Q4 Sinh Khí trái bộ chứng cứ factor dùng chung');
  return {
    ma: 'SINH_KHI',
    quyenNguon: 4,
    trucNguon: 'KHAI',
    tinhTrang: proof.coYeuTo ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    duocKetLuanNgay: false,
  };
}
