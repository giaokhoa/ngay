import { TinhLichService } from '../calendar/calendar.service';
import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { taoThoiDiemGiuaNgayTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { DINH_NGHIA_TIET_KHI_THEO_NAM, TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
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
 * The same per-date Q10 context can now carry a verified Q6 往亡 factor
 * for PC15 plus the already proven Q4 開日 fact for PC27.
 * NOT a new selector: it supplies evidence to the existing shadow kernel.
 */
export type TrangThaiVangVongPC15 =
  | 'CHUA_XAC_MINH_GIAO_TIET'
  | 'CHUA_KHOA_NGUON_YEU_TO'
  | 'DA_XAC_MINH_VANG_VONG'
  | 'DA_XAC_MINH_KHONG_VANG_VONG';

export interface ChungCuPhoChuQ10TuNgay {
  ngay: ChungCuNgayKhaiPC27;
  vangVong: {
    tinhTrang: TrangThaiVangVongPC15;
    maYeuTo: MaYeuTo.VANG_VONG;
    nguonYeuTo: readonly ThamChieuNguon[];
  };
  nguCan: Readonly<NguCanPhoChuQ10>;
  phamVi: 'CHUNG_CU_LICH_Q10_PC15_PC27_CHUA_PHO_CHU_Q11';
}

export function lapChungCuPhoChuQ10TuNgay(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: LichKiemChungPC27,
  yeuToNgay: Pick<TinhYeuToNgayService, 'tinh'>,
): ChungCuPhoChuQ10TuNgay {
  const ngay = lapChungCuNgayKhaiPC27(ngayDanSu, muiGio, lich);
  // All Q6 往亡 positions are monthly branch/day branch facts. We reuse
  // the existing factor service; optional flags for unrelated factors are
  // irrelevant here and never leave this function.
  const factorItems = yeuToNgay.tinh({
    chiThang: ngay.chiThangTaiGiuaNgay,
    chiNgay: ngay.chiNgay,
    canNgay: lich.tinhCanChiNgay(ngayDanSu).can,
    dangThoVuong: false,
  });
  const definitions = DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6.filter(
    (row) => row.ma === MaYeuTo.VANG_VONG,
  );
  if (definitions.length !== 1) throw new Error('Nguồn Vãng Vong Q6 không duy nhất');
  const definition = definitions[0]!;
  const found = factorItems.filter((row) => row.ma === MaYeuTo.VANG_VONG);
  if (found.length > 1) throw new Error('Nguồn Vãng Vong bị khai báo trùng');

  // Independent Hán Q6 oracle already covers all 12×12 Chi tháng/ngày.
  // Reject a mismatch between the registered table and the factor service.
  const bangCoVangVong = definition.chiNgayTheoChiThang[ngay.chiThangTaiGiuaNgay].includes(
    ngay.chiNgay,
  );
  if ((found.length === 1) !== bangCoVangVong) {
    throw new Error('Nguồn Vãng Vong không khớp bảng Q6 đã đối chiếu');
  }

  const nguonYeuTo = definition.nguon;
  const daKhoaNguon =
    nguonYeuTo.length >= 2 &&
    nguonYeuTo.every((ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === '往亡') &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET) &&
    (found.length === 0 || JSON.stringify(found[0]!.nguon) === JSON.stringify(nguonYeuTo));

  const tinhTrang: TrangThaiVangVongPC15 =
    ngay.tietKhiDoiChiThangTrongNgay.length > 0
      ? 'CHUA_XAC_MINH_GIAO_TIET'
      : !daKhoaNguon
        ? 'CHUA_KHOA_NGUON_YEU_TO'
        : bangCoVangVong
          ? 'DA_XAC_MINH_VANG_VONG'
          : 'DA_XAC_MINH_KHONG_VANG_VONG';

  return {
    ngay,
    vangVong: {
      tinhTrang,
      maYeuTo: MaYeuTo.VANG_VONG,
      nguonYeuTo,
    },
    nguCan: {
      ngayKhaiPC27: ngay.nguCan.ngayKhaiPC27,
      ...(tinhTrang === 'DA_XAC_MINH_VANG_VONG'
        ? { doiNhan: [{ maKhoan: 'Q10:PHO_CHU_15', daKhoaVangVong: true }] }
        : {}),
    },
    phamVi: 'CHUNG_CU_LICH_Q10_PC15_PC27_CHUA_PHO_CHU_Q11',
  };
}
