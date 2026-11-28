import { BadRequestException, Controller, Get, Param, Query } from '@nestjs/common';

import { taoThoiDiemGiuaNgayTaiMuiGio } from './civil-date-timezone';
import { NgayDanSu, phanTichNgayDanSu } from './civil-date';
import { TinhLichService } from './calendar.service';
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

@Controller('calendar')
export class LichCongKhaiController {
  constructor(private readonly lich: TinhLichService) {}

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
