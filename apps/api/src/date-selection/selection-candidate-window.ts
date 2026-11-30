import { congNgayDanSu, tinhJulianDayNumber } from '../calendar/civil-date';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { KetQuaLuanHiepKy, kiemTraKetQuaLuanHiepKyTruocCongBo } from './selection-outcome';

/**
 * D5 pagination for book evidence, NOT ranking or selection.
 * There is no Q10 full-day decision oracle yet, so every row must carry
 * an explicitly undecided, fail-closed book outcome.
 *
 * Source Q11 73 textual sections are catalog IDs, not 73 evaluators.
 * Q10 31/31 paragraph inventory is not a full annotation oracle.
 */
export interface TruyVanTrangNguonUngVien {
  maMucNguonQ11: string;
  tuNgay: string;
  denNgay: string;
  /** First civil date of this page (inclusive); the returned nextCursor is exclusive to this page. */
  conTro?: string;
  /** Number of civil days of source evidence, 1..31. Default: 31. */
  gioiHan?: number;
}

export interface DongNguonUngVien {
  ngayIso: string;
  phamVi: 'CHUNG_CU_NGUON_CHUA_DU_PHO_CHU';
  ketQua: KetQuaLuanHiepKy;
}

export interface TrangNguonUngVien {
  maMucNguonQ11: string;
  tuNgay: string;
  denNgay: string;
  soDong: number;
  dong: readonly DongNguonUngVien[];
  /** The first date of the next page. null means the requested range is exhausted. */
  conTroTiepTheo: string | null;
  ketLuanToanKhoang: 'CHUA_DU_ORACLE_Q10_Q11';
  duocPhepXepHangNgay: false;
}

function jdnStrict(value: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new RangeError('Ngày phải có định dạng ISO YYYY-MM-DD');
  }
  try {
    return tinhJulianDayNumber(value);
  } catch {
    throw new RangeError('Ngày dân sự không tồn tại');
  }
}

/**
 * The supplied evaluator runs once per civil day, sequentially. The executor
 * can share one calendar/factor computation per day; this paginator never
 * asks for extra passes, changes time zones, sorts or filters by Yi/Ji.
 *
 * A failed source proof aborts the whole page. It never discards a blocked
 * day and pretends a shorter list is a set of "better" dates.
 */
export async function layTrangNguonUngVien(
  query: TruyVanTrangNguonUngVien,
  layKetQuaNgay: (ngayIso: string) => KetQuaLuanHiepKy | Promise<KetQuaLuanHiepKy>,
): Promise<TrangNguonUngVien> {
  if (!DANH_MUC_73_DUNG_SU_Q11.some((x) => x.maMucNguon === query.maMucNguonQ11)) {
    throw new RangeError('Mã Dụng sự không thuộc 73 mục Q11 nguồn gốc');
  }
  const dau = jdnStrict(query.tuNgay);
  const cuoi = jdnStrict(query.denNgay);
  if (cuoi < dau) throw new RangeError('Khoảng tra cứu ngày bị đảo');
  if (cuoi - dau + 1 > 366) {
    throw new RangeError('Một truy vấn chứng cứ chỉ cho tối đa 366 ngày dân sự');
  }
  const gioiHan = query.gioiHan ?? 31;
  if (!Number.isInteger(gioiHan) || gioiHan < 1 || gioiHan > 31) {
    throw new RangeError('Mỗi trang chứng cứ giới hạn từ 1 đến 31 ngày');
  }
  const batDau = query.conTro === undefined ? dau : jdnStrict(query.conTro);
  if (batDau < dau || batDau > cuoi) {
    throw new RangeError('Con trỏ trang phải nằm trong khoảng nguồn yêu cầu');
  }

  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10)?.sha256;
  const q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11)?.sha256;
  if (!q10 || !q11) throw new Error('Manifest nguồn Hán Q10/Q11 không đầy đủ');
  const expectedRevision = 'Q10:' + q10 + ';Q11:' + q11;

  const ketThuc = Math.min(cuoi, batDau + gioiHan - 1);
  const dong: DongNguonUngVien[] = [];
  const ngayDauTrang = query.conTro ?? query.tuNgay;
  for (let offset = 0; batDau + offset <= ketThuc; offset++) {
    const ngayIso = congNgayDanSu(ngayDauTrang, offset);
    const ketQua = await layKetQuaNgay(ngayIso);
    if (
      !ketQua ||
      ketQua.maDungSu !== query.maMucNguonQ11 ||
      ketQua.ngayIso !== ngayIso ||
      ketQua.ruleRevision !== expectedRevision ||
      ketQua.phoChu?.loai !== 'CHUA_KET_LUAN' ||
      ketQua.khaNangTuyenChon !== 'CHUA_THE_KET_LUAN' ||
      ketQua.trangThaiChungMinh === 'DA_KHOA_TRONG_PHAM_VI'
    ) {
      throw new Error('Ngày nguồn không có hợp đồng ba trục CHƯA_KẾT_LUẬN xác thực');
    }
    const loi = kiemTraKetQuaLuanHiepKyTruocCongBo(ketQua);
    if (loi.length > 0) {
      throw new Error('Ngày nguồn bị chặn phát hành: ' + loi.join('; '));
    }
    dong.push({
      ngayIso,
      phamVi: 'CHUNG_CU_NGUON_CHUA_DU_PHO_CHU',
      ketQua,
    });
  }
  return {
    maMucNguonQ11: query.maMucNguonQ11,
    tuNgay: query.tuNgay,
    denNgay: query.denNgay,
    soDong: dong.length,
    dong,
    conTroTiepTheo: ketThuc < cuoi ? congNgayDanSu(ngayDauTrang, ketThuc - batDau + 1) : null,
    ketLuanToanKhoang: 'CHUA_DU_ORACLE_Q10_Q11',
    duocPhepXepHangNgay: false,
  };
}
