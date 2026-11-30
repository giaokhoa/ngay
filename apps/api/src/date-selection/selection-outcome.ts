import { ThamChieuNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { HO_SO_MUC_DUNG_SU_LIEN_KET } from '../sources/hiep-ky-q10-q11-canonical';
import { MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { thamDinhRuleHiepKy } from '../sources/hiep-ky-rule-admission';

/** 3 trục độc lập: đã đủ chứng cứ? đã phô chú gì? có được chọn không? */
export type TrangThaiChungMinh =
  'DA_KHOA_TRONG_PHAM_VI' | 'THIEU_NGU_CANH' | 'CHUA_KHOA_NGUON' | 'NGOAI_PHAM_VI';

export type KetLuanPhoChu =
  | { loai: 'NEN' | 'KY' | 'CA_HAI'; quyTacQ10: readonly string[] }
  | {
      loai: 'KHONG_CHU';
      /**
       * Không được chọn NO_RULE cho trường hợp chưa có rule.
       * Đã kiểm toàn phạm vi đang xét mới được xem là "KHONG_CHU".
       */
      lyDo: 'CAT_HUNG_CAN_BANG' | 'DIEU_LE_KHONG_CHU' | 'DA_KIEM_CHUNG_KHONG_GHI_CHU';
      quyTacQ10: readonly string[];
    }
  | { loai: 'CHUA_KET_LUAN' };

export type KhaNangTuyenChon =
  | 'DU_DIEU_KIEN_TRONG_PHAM_VI'
  | 'BI_LOAI_TRONG_PHAM_VI'
  | 'CAN_XET_CHUYEN_SAU'
  | 'CHUA_THE_KET_LUAN';

export interface BangChungKetQuaHiepKy {
  /** Source refs có chứng cứ, không tự khẳng định "full 36 quyển". */
  nguon: readonly ThamChieuNguon[];
  yeuTo: readonly string[];
  quyTacQ11: readonly string[];
  quyTacQ10: readonly string[];
  quyTacBiBoQua: readonly string[];
  thieuDauVao: readonly string[];
  gioiHanPhamVi: string;
}

export interface KetQuaLuanHiepKy {
  maDungSu: string;
  ngayIso: string;
  ruleRevision: string;
  trangThaiChungMinh: TrangThaiChungMinh;
  phoChu: KetLuanPhoChu;
  khaNangTuyenChon: KhaNangTuyenChon;
  bangChung: BangChungKetQuaHiepKy;
}

/**
 * Outcome validator độc lập với evaluator di sản: không tự diễn giải
 * thiếu rule thành "TRUNG_BINH", không tự suy ngày tốt.
 */
export function kiemTraKetQuaLuanHiepKy(ketQua: KetQuaLuanHiepKy): readonly string[] {
  const loi: string[] = [];
  if (!ketQua.maDungSu.trim()) loi.push('Thiếu ID Dụng sự canonical');
  if (!ketQua.ruleRevision.trim()) loi.push('Thiếu phiên bản bộ rule');
  const ngayUtc = new Date(`${ketQua.ngayIso}T00:00:00.000Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(ketQua.ngayIso) ||
    Number.isNaN(ngayUtc.getTime()) ||
    ngayUtc.toISOString().slice(0, 10) !== ketQua.ngayIso
  ) {
    loi.push('Ngày cần theo YYYY-MM-DD và phải tồn tại');
  }
  if (!ketQua.bangChung.gioiHanPhamVi.trim()) loi.push('Thiếu phạm vi đã kiểm chứng');

  const coChungMinh = ketQua.trangThaiChungMinh === 'DA_KHOA_TRONG_PHAM_VI';
  const daChu = ketQua.phoChu.loai !== 'CHUA_KET_LUAN';
  const daChon =
    ketQua.khaNangTuyenChon === 'DU_DIEU_KIEN_TRONG_PHAM_VI' ||
    ketQua.khaNangTuyenChon === 'BI_LOAI_TRONG_PHAM_VI';

  if (!coChungMinh && daChu) {
    loi.push('Chưa khóa chứng cứ: không được trả Nên/Kị hoặc không chú');
  }
  if (!coChungMinh && daChon) {
    loi.push('Chưa khóa chứng cứ: không được khẳng định chọn hoặc loại ngày');
  }
  if (coChungMinh && ketQua.bangChung.nguon.length === 0) {
    loi.push('Kết luận đã khóa phải có provenance');
  }
  if (coChungMinh && ketQua.bangChung.nguon.some((nguon) => !nguon.daXacMinh)) {
    loi.push('Kết luận đã khóa không được dựa trên nguồn chưa xác minh');
  }
  if (coChungMinh && !daChu) {
    loi.push('Đã khóa chứng cứ nhưng chưa có kết luận phô chú trong phạm vi');
  }
  if (ketQua.trangThaiChungMinh === 'THIEU_NGU_CANH' && ketQua.bangChung.thieuDauVao.length === 0) {
    loi.push('Thiếu ngữ cảnh nhưng không nói rõ thông tin còn thiếu');
  }
  if (daChu && ketQua.phoChu.loai !== 'CHUA_KET_LUAN') {
    if (
      ketQua.phoChu.quyTacQ10.length !== 0 &&
      !ketQua.phoChu.quyTacQ10.every((ma) => ketQua.bangChung.quyTacQ10.includes(ma))
    ) {
      loi.push('Phô chú viện dẫn Q10 không có trong trace');
    }
  }

  return loi;
}

export function ketQuaChuaDuCanCu(
  maDungSu: string,
  ngayIso: string,
  ruleRevision: string,
  lyDo: 'THIEU_NGU_CANH' | 'CHUA_KHOA_NGUON' | 'NGOAI_PHAM_VI',
  thieuDauVao: readonly string[],
  gioiHanPhamVi: string,
): KetQuaLuanHiepKy {
  return {
    maDungSu,
    ngayIso,
    ruleRevision,
    trangThaiChungMinh: lyDo,
    phoChu: { loai: 'CHUA_KET_LUAN' },
    khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
    bangChung: {
      nguon: [],
      yeuTo: [],
      quyTacQ11: [],
      quyTacQ10: [],
      quyTacBiBoQua: [],
      thieuDauVao,
      gioiHanPhamVi,
    },
  };
}

/**
 * Publication gate, separate from the three-axis SHAPE validator above.
 * A test fixture may be internally consistent while having no actual
 * book oracle; treating shape-valid as book-certified is unsafe.
 *
 * Source-only/unknown results are publishable as explicitly undecided.
 * A final Yi/Ji, KHONG_CHU, selected or rejected day needs a real
 * Q10 admission AND a same-day Q11/Q10 full-rule kernel certificate.
 * The latter does not yet exist; this gate deliberately fails closed.
 */
export function kiemTraKetQuaLuanHiepKyTruocCongBo(ketQua: KetQuaLuanHiepKy): readonly string[] {
  const loi = [...kiemTraKetQuaLuanHiepKy(ketQua)];
  const coDanhMucQ11 =
    DANH_MUC_73_DUNG_SU_Q11.some((muc) => muc.maMucNguon === ketQua.maDungSu) ||
    HO_SO_MUC_DUNG_SU_LIEN_KET.some((muc) => muc.ma === ketQua.maDungSu);
  if (!coDanhMucQ11) loi.push('Mã Dụng sự chưa khớp Q11 canonical hay 73 mục nguồn gốc');

  const coPhanQuyetSach =
    ketQua.trangThaiChungMinh === 'DA_KHOA_TRONG_PHAM_VI' ||
    ketQua.phoChu.loai !== 'CHUA_KET_LUAN' ||
    ketQua.khaNangTuyenChon === 'DU_DIEU_KIEN_TRONG_PHAM_VI' ||
    ketQua.khaNangTuyenChon === 'BI_LOAI_TRONG_PHAM_VI';
  if (!coPhanQuyetSach) return loi;

  const maQ10 = [
    ...new Set([
      ...ketQua.bangChung.quyTacQ10,
      ...(ketQua.phoChu.loai === 'CHUA_KET_LUAN' ? [] : ketQua.phoChu.quyTacQ10),
    ]),
  ];
  if (!maQ10.length) loi.push('Phô chú/chọn ngày thiếu mệnh đề Q10 đã thẩm định');
  for (const ma of maQ10) {
    const xetNguon = thamDinhRuleHiepKy({
      ma: 'CONG_BO_KET_LUAN_HIEP_KY',
      maMucNguon: ma,
      mucDich: 'KICH_HOAT',
    });
    if (!xetNguon.duocKichHoat) {
      loi.push(`Q10 ${ma} chưa được nạp làm oracle: ${xetNguon.lyDoChan.join('; ')}`);
    }
  }
  const chuaCoOracle = MUC_NGUON_PHO_CHU_Q10.filter(
    (item) => item.trangThai !== 'DA_TEST_ORACLE' || !item.maOracleTests?.length,
  );
  if (chuaCoOracle.length > 0) {
    loi.push(`Chưa khóa phép cân và ngoại lệ Q10: ${chuaCoOracle.length}/31 khoản chưa có oracle`);
  }
  // No caller-supplied "verified" flag can replace the real D4 per-day
  // Q11+Q10 kernel. Remove this guard only WITH its independent oracle gate.
  loi.push('Chưa có chứng nhận Q11/Q10 sau cân theo đúng ngày và Dụng sự để công bố');
  return loi;
}
