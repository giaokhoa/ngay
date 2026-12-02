import { CanChi, DiaChi, ThienCan } from './can-chi';
import {
  anThanThangQ4,
  tinhViTriNhomThanThang,
  ThanThangQ4,
  ViTriNhomThanThang,
} from './nguyet-than';
import { tinhCanChiGio, tinhCanChiThang } from './ngu-ho-ngu-thu';
import { GiaiDoanSinhVuong, tinhSinhVuongCanTaiChi } from './sinh-vuong';
import { ThapNhiTruc, tinhTruc } from './thap-nhi-truc';

/**
 * Input đã chuẩn hóa bởi một bộ lịch pháp KHÁC (giáp tiết khí,
 * giao ngày và giờ Tý cần được xử lý trước). Engine không nhận
 * ngày dương rồi đoán chi tháng, không phụ thuộc backend/NestJS.
 */
export interface DauVaoNenTracCat {
  canNam: ThienCan;
  chiThang: DiaChi;
  canNgay: ThienCan;
  chiNgay: DiaChi;
  chiGio: DiaChi;
}

export interface KetQuaNenTracCat {
  canChiThang: CanChi;
  canChiGio: CanChi;
  truc: ThapNhiTruc;
  sinhVuongCanNgayTaiChiNgay: GiaiDoanSinhVuong;
  viTriThanThang: ViTriNhomThanThang;
  thanThangXuatHienTrongNgay: readonly ThanThangQ4[];
  /** Q10/Q11 và các Nghĩa lệ khác chưa được tính: PHẢI fail-closed. */
  duocKetLuanNenKi: false;
  phamVi: 'PHAN_NEN_Q1_Q4_CHUA_DU_TRACH_CAT';
}

export function tinhNenTracCat(input: DauVaoNenTracCat): KetQuaNenTracCat {
  return {
    canChiThang: tinhCanChiThang(input.canNam, input.chiThang),
    canChiGio: tinhCanChiGio(input.canNgay, input.chiGio),
    truc: tinhTruc(input.chiThang, input.chiNgay),
    sinhVuongCanNgayTaiChiNgay: tinhSinhVuongCanTaiChi(input.canNgay, input.chiNgay),
    viTriThanThang: tinhViTriNhomThanThang(input.chiThang),
    thanThangXuatHienTrongNgay: anThanThangQ4(input.chiThang, input.chiNgay),
    duocKetLuanNenKi: false,
    phamVi: 'PHAN_NEN_Q1_Q4_CHUA_DU_TRACH_CAT',
  };
}
