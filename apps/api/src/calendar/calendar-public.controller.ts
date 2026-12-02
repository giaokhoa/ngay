import { BadRequestException, Controller, Get, Param, Query } from '@nestjs/common';

import { taoThoiDiemGiuaNgayTaiMuiGio } from './civil-date-timezone';
import { NgayDanSu, phanTichNgayDanSu } from './civil-date';
import { TinhLichService } from './calendar.service';
import { GiaiDoanSinhVuong } from './q1-five-elements-life-cycle';
import { CanChi } from './domain/sexagenary-cycle';
import { ThapNhiTruc } from './domain/twelve-officer';
import { TietKhi } from './domain/solar-term';

const MUI_GIO_MAC_DINH = 'Asia/Ho_Chi_Minh';

/**
 * Dữ kiện lịch pháp thuần túy, không có kết luận “ngày tốt/xấu”.
 * Can Chi năm và tháng lấy ở GIỮA ngày địa phương; tiết khí chuyển
 * trong cùng ngày được đưa ra riêng. Không cần DOB hoặc Dụng sự.
 */
export interface DuKienNgayLichCongKhai {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  gioThamChieu: '12:00';
  canChiNgay: CanChi;
  /** Q1 Bản nguyên: phase of today's stem at today's branch, 12-stage loop.
   * A calendar datum only; cannot be used as a Q10/Q11 Yi/Ji verdict.
   */
  sinhVuongCanNgayTaiChiNgay: GiaiDoanSinhVuong;
  canChiNamTaiGiuaNgay: CanChi;
  canChiThangTaiGiuaNgay: CanChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  tietKhiTrongNgay: readonly TietKhi[];
  /** Ngày âm trong tháng, KHÔNG phải tháng/năm âm đầy đủ. */
  ngayAmTrongThang: number;
  ngaySoc: NgayDanSu;
  ngayCuoiThangAm: NgayDanSu;
  /** Thuật toán đang có, không tuyên bố phô chú Q10/Q11 đã hoàn tất. */
  phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU';
}

/** Một yêu cầu trả cả tháng: không phát sinh 30–31 HTTP requests từ UI. */
export interface DuKienThangLichCongKhai {
  nam: number;
  thang: number;
  muiGio: string;
  ngay: readonly DuKienNgayLichCongKhai[];
  phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU';
}

@Controller('calendar')
export class LichCongKhaiController {
  constructor(private readonly lich: TinhLichService) {}

  @Get('months/:year/:month')
  xemThang(
    @Param('year') namText: string,
    @Param('month') thangText: string,
    @Query('muiGio') muiGioQuery?: string,
  ): DuKienThangLichCongKhai {
    if (!/^\d{4}$/.test(namText) || !/^\d{1,2}$/.test(thangText)) {
      throw new BadRequestException('Năm/tháng phải là số nguyên ở dạng YYYY/M');
    }

    const nam = Number(namText);
    const thang = Number(thangText);
    const muiGio = muiGioQuery ?? MUI_GIO_MAC_DINH;

    if (nam < 1 || nam > 9999 || thang < 1 || thang > 12) {
      throw new BadRequestException('Năm/tháng ngoài phạm vi lịch');
    }

    const thangDaDinhDang = String(thang).padStart(2, '0');
    const ngay: DuKienNgayLichCongKhai[] = [];
    for (let n = 1; n <= 31; n++) {
      const ngayDanSu = `${namText}-${thangDaDinhDang}-${String(n).padStart(2, '0')}`;
      try {
        phanTichNgayDanSu(ngayDanSu);
      } catch (error) {
        if (error instanceof RangeError) break;
        throw error;
      }
      ngay.push(this.xemNgay(ngayDanSu, muiGio));
    }

    return {
      nam,
      thang,
      muiGio,
      ngay,
      phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU',
    };
  }

  @Get('days/:date')
  xemNgay(
    @Param('date') ngayDanSu: string,
    @Query('muiGio') muiGioQuery?: string,
  ): DuKienNgayLichCongKhai {
    const muiGio = muiGioQuery ?? MUI_GIO_MAC_DINH;

    let thoiDiem: Date;
    try {
      phanTichNgayDanSu(ngayDanSu);
      // Lịch tại giữa ngày, không giả Can Chi tháng/năm không đổi
      // vào các ngày chuyển tiết/Lập Xuân.
      thoiDiem = taoThoiDiemGiuaNgayTaiMuiGio(ngayDanSu, muiGio);
    } catch (error) {
      if (error instanceof RangeError || error instanceof TypeError) {
        throw new BadRequestException('Ngày dân sự hoặc múi giờ IANA không hợp lệ');
      }
      throw error;
    }

    const canChiNgay = this.lich.tinhCanChiNgay(ngayDanSu);
    const canChiNamTaiGiuaNgay = this.lich.tinhCanChiNamTaiThoiDiem(thoiDiem);
    const canChiThangTaiGiuaNgay = this.lich.tinhCanChiThangTaiThoiDiem(thoiDiem);
    const chiThang = this.lich.tinhChiThangTaiThoiDiem(thoiDiem);
    const trucTaiGiuaNgay = this.lich.tinhTruc(chiThang, canChiNgay.chi);
    const tietKhiTrongNgay = this.lich.tinhTietKhiTrongNgay(ngayDanSu, muiGio);
    const ngayAm = this.lich.tinhThongTinNgayAm(ngayDanSu, muiGio);

    return {
      ngayDanSu,
      muiGio,
      gioThamChieu: '12:00',
      canChiNgay,
      sinhVuongCanNgayTaiChiNgay: this.lich.tinhSinhVuongCanTaiChi(canChiNgay.can, canChiNgay.chi),
      canChiNamTaiGiuaNgay,
      canChiThangTaiGiuaNgay,
      trucTaiGiuaNgay,
      tietKhiTrongNgay,
      ngayAmTrongThang: ngayAm.ngayTrongThang,
      ngaySoc: ngayAm.ngaySoc,
      ngayCuoiThangAm: ngayAm.ngayCuoiThang,
      phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU',
    };
  }
}
