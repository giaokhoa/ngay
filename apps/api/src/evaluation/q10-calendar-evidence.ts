import { TinhLichService } from '../calendar/calendar.service';
import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { taoThoiDiemGiuaNgayTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { DINH_NGHIA_TIET_KHI_THEO_NAM, TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DinhNghiaYeuToTheoChiThang } from '../factors/factor-definition';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4 } from '../factors/q4-shared-position-definitions';
import { DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6 } from '../factors/q6-wedding-blocker-definitions';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { CanCuKhaiNhatPC27, NguCanPhoChuQ10 } from './q10-annotation-unified-shadow';

type LichKiemChungPC27 = Pick<
  TinhLichService,
  'tinhCanChiNgay' | 'tinhChiThangTaiThoiDiem' | 'tinhTruc' | 'tinhTietKhiTrongNgay'
>;

export interface ChungCuNgayKhaiPC27 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  gioThamChieu: '12:00';
  chiThangTaiGiuaNgay: DiaChi;
  chiNgay: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  tietKhiDoiChiThangTrongNgay: readonly TietKhi[];
  nguCan: Readonly<Pick<NguCanPhoChuQ10, 'ngayKhaiPC27'>>;
  nguon: readonly ['Q4:建除十二神', 'Q10:PHO_CHU_27'];
  phamVi: 'CHUNG_CU_LICH_PC27_KHONG_PHAI_PHAN_QUYET_NGAY';
}

/**
 * One source-led adapter: a real local civil date -> a Q10 context fact.
 *
 * Uses the EXISTING calendar's solar-term month boundary, day branch and
 * independently Q4-oracle-tested 12-officer rotation. At a local date with
 * a month-changing Jie (節), full-day 開/非開 is not asserted: the calendar's
 * midday Trực could differ before/after the transition.
 *
 * This builds ONLY PC27's guarded evidence. It does NOT provide Q11 activities,
 * resolve other Q10 conditions, or assert that a date is auspicious.
 */
export function lapChungCuNgayKhaiPC27(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: LichKiemChungPC27,
): ChungCuNgayKhaiPC27 {
  phanTichNgayDanSu(ngayDanSu);
  const giuaNgay = taoThoiDiemGiuaNgayTaiMuiGio(ngayDanSu, muiGio);
  const chiThangTaiGiuaNgay = lich.tinhChiThangTaiThoiDiem(giuaNgay);
  const chiNgay = lich.tinhCanChiNgay(ngayDanSu).chi;
  const trucTaiGiuaNgay = lich.tinhTruc(chiThangTaiGiuaNgay, chiNgay);

  // Reject a mismatch instead of promoting a calendar inconsistency to Q10 proof.
  if (trucTaiGiuaNgay !== tinhThapNhiTruc(chiThangTaiGiuaNgay, chiNgay)) {
    throw new Error('Lịch Trực không khớp quy tắc Kiến trừ Q4 đã khóa');
  }

  const tietKhi = lich.tinhTietKhiTrongNgay(ngayDanSu, muiGio);
  const tietKhiDoiChiThangTrongNgay = tietKhi.filter((tiet) =>
    DINH_NGHIA_TIET_KHI_THEO_NAM.some(
      (dinhNghia) => dinhNghia.tietKhi === tiet && dinhNghia.chiThangMoi !== undefined,
    ),
  );
  const tinhTrang: CanCuKhaiNhatPC27['tinhTrang'] =
    tietKhiDoiChiThangTrongNgay.length > 0
      ? 'CHUA_XAC_MINH'
      : trucTaiGiuaNgay === ThapNhiTruc.KHAI
        ? 'DA_XAC_MINH_NGAY_KHAI'
        : 'DA_XAC_MINH_KHONG_KHAI';

  return {
    ngayDanSu,
    muiGio,
    gioThamChieu: '12:00',
    chiThangTaiGiuaNgay,
    chiNgay,
    trucTaiGiuaNgay,
    tietKhiDoiChiThangTrongNgay,
    nguCan: { ngayKhaiPC27: { maKhoan: 'Q10:PHO_CHU_27', tinhTrang } },
    nguon: ['Q4:建除十二神', 'Q10:PHO_CHU_27'],
    phamVi: 'CHUNG_CU_LICH_PC27_KHONG_PHAI_PHAN_QUYET_NGAY',
  };
}

/**
 * One real-day Q10 context: Q4 月厭 for PC16, Q6 往亡 for PC15, and
 * Q4 建除十二神 開日 for PC27. All fact tables already have source oracles.
 * NOT a new selector: it supplies evidence to the existing shadow kernel.
 */
export type TrangThaiVangVongPC15 =
  | 'CHUA_XAC_MINH_GIAO_TIET'
  | 'CHUA_KHOA_NGUON_YEU_TO'
  | 'DA_XAC_MINH_VANG_VONG'
  | 'DA_XAC_MINH_KHONG_VANG_VONG';

export type TrangThaiNguyetYemTheoNgay =
  | 'CHUA_XAC_MINH_GIAO_TIET'
  | 'CHUA_KHOA_NGUON_YEU_TO'
  | 'DA_XAC_MINH_NGUYET_YEM'
  | 'DA_XAC_MINH_KHONG_NGUYET_YEM';

export interface ChungCuPhoChuQ10TuNgay {
  ngay: ChungCuNgayKhaiPC27;
  vangVong: {
    tinhTrang: TrangThaiVangVongPC15;
    maYeuTo: MaYeuTo.VANG_VONG;
    nguonYeuTo: readonly ThamChieuNguon[];
  };
  nguyetYem: {
    tinhTrang: TrangThaiNguyetYemTheoNgay;
    maYeuTo: MaYeuTo.NGUYET_YEM;
    nguonYeuTo: readonly ThamChieuNguon[];
  };
  nguCan: Readonly<NguCanPhoChuQ10>;
  phamVi: 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11';
}

export function lapChungCuPhoChuQ10TuNgay(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: LichKiemChungPC27,
  yeuToNgay: Pick<TinhYeuToNgayService, 'tinh'>,
): ChungCuPhoChuQ10TuNgay {
  const ngay = lapChungCuNgayKhaiPC27(ngayDanSu, muiGio, lich);
  // Q4 月厭 and Q6 往亡 depend on month branch/day branch. Reuse one
  // existing factor service pass; optional inputs for unrelated factors
  // do not affect either witness and are not used as Q10 evidence.
  const factorItems = yeuToNgay.tinh({
    chiThang: ngay.chiThangTaiGiuaNgay,
    chiNgay: ngay.chiNgay,
    canNgay: lich.tinhCanChiNgay(ngayDanSu).can,
    dangThoVuong: false,
  });
  const vangVongProof = kiemTraYeuToTheoChiThangDaKhoa(
    {
      ma: MaYeuTo.VANG_VONG,
      ten: 'Vãng Vong',
      quyen: 6,
      tenHan: '往亡',
      danhMuc: DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6,
    },
    factorItems,
    ngay.chiThangTaiGiuaNgay,
    ngay.chiNgay,
  );
  const nguyetYemProof = kiemTraYeuToTheoChiThangDaKhoa(
    {
      ma: MaYeuTo.NGUYET_YEM,
      ten: 'Nguyệt Yếm',
      quyen: 4,
      tenHan: '月厭',
      danhMuc: DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4,
    },
    factorItems,
    ngay.chiThangTaiGiuaNgay,
    ngay.chiNgay,
  );
  const { coYeuTo: bangCoVangVong, nguonYeuTo, daKhoaNguon } = vangVongProof;

  const tinhTrang: TrangThaiVangVongPC15 =
    ngay.tietKhiDoiChiThangTrongNgay.length > 0
      ? 'CHUA_XAC_MINH_GIAO_TIET'
      : !daKhoaNguon
        ? 'CHUA_KHOA_NGUON_YEU_TO'
        : bangCoVangVong
          ? 'DA_XAC_MINH_VANG_VONG'
          : 'DA_XAC_MINH_KHONG_VANG_VONG';

  const nguyetYemTrangThai: TrangThaiNguyetYemTheoNgay =
    ngay.tietKhiDoiChiThangTrongNgay.length > 0
      ? 'CHUA_XAC_MINH_GIAO_TIET'
      : !nguyetYemProof.daKhoaNguon
        ? 'CHUA_KHOA_NGUON_YEU_TO'
        : nguyetYemProof.coYeuTo
          ? 'DA_XAC_MINH_NGUYET_YEM'
          : 'DA_XAC_MINH_KHONG_NGUYET_YEM';

  return {
    ngay,
    vangVong: {
      tinhTrang,
      maYeuTo: MaYeuTo.VANG_VONG,
      nguonYeuTo,
    },
    nguyetYem: {
      tinhTrang: nguyetYemTrangThai,
      maYeuTo: MaYeuTo.NGUYET_YEM,
      nguonYeuTo: nguyetYemProof.nguonYeuTo,
    },
    nguCan: {
      nguyetYemPC16: {
        maKhoan: 'Q10:PHO_CHU_16',
        tinhTrang:
          nguyetYemTrangThai === 'DA_XAC_MINH_NGUYET_YEM'
            ? 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN'
            : nguyetYemTrangThai === 'DA_XAC_MINH_KHONG_NGUYET_YEM'
              ? 'DA_XAC_MINH_KHONG_PHAM'
              : 'CHUA_XAC_MINH',
      },
      ngayKhaiPC27: ngay.nguCan.ngayKhaiPC27,
      ...(tinhTrang === 'DA_XAC_MINH_VANG_VONG'
        ? { doiNhan: [{ maKhoan: 'Q10:PHO_CHU_15', daKhoaVangVong: true }] }
        : {}),
    },
    phamVi: 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11',
  };
}

/**
 * One Q4/Q6 source-fact verifier for all monthly-branch factor witnesses.
 * The factor registry has its own pinned Hán oracle; provider and registered
 * table MUST agree. Only matching, source-verified facts can activate Q10.
 */
function kiemTraYeuToTheoChiThangDaKhoa(
  spec: {
    ma: MaYeuTo;
    ten: string;
    quyen: number;
    tenHan: string;
    danhMuc: readonly DinhNghiaYeuToTheoChiThang[];
  },
  yeuTo: readonly YeuToNgay[],
  chiThang: DiaChi,
  chiNgay: DiaChi,
): { coYeuTo: boolean; nguonYeuTo: readonly ThamChieuNguon[]; daKhoaNguon: boolean } {
  const definitions = spec.danhMuc.filter((row) => row.ma === spec.ma);
  if (definitions.length !== 1) {
    throw new Error('Nguồn ' + spec.ten + ' Q' + spec.quyen + ' không duy nhất');
  }
  const definition = definitions[0]!;
  const found = yeuTo.filter((row) => row.ma === spec.ma);
  if (found.length > 1) throw new Error('Nguồn ' + spec.ten + ' bị khai báo trùng');

  const coYeuTo = definition.chiNgayTheoChiThang[chiThang].includes(chiNgay);
  if ((found.length === 1) !== coYeuTo) {
    throw new Error('Nguồn ' + spec.ten + ' không khớp bảng Q' + spec.quyen + ' đã đối chiếu');
  }

  const nguonYeuTo = definition.nguon;
  const daKhoaNguon =
    nguonYeuTo.length >= 2 &&
    nguonYeuTo.every(
      (ref) => ref.daXacMinh && ref.quyen === spec.quyen && ref.tenGoc === spec.tenHan,
    ) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET) &&
    (found.length === 0 || JSON.stringify(found[0]!.nguon) === JSON.stringify(nguonYeuTo));
  return { coYeuTo, nguonYeuTo, daKhoaNguon };
}
