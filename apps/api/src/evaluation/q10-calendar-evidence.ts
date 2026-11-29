import { TinhLichService } from '../calendar/calendar.service';
import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { taoThoiDiemGiuaNgayTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { DINH_NGHIA_TIET_KHI_THEO_NAM, TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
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
