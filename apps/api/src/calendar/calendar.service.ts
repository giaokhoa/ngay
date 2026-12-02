import { Injectable } from '@nestjs/common';

import { DiaChi } from './domain/earthly-branch';
import { ThienCan } from './domain/heavenly-stem';
import { GiaiDoanSinhVuong, tinhSinhVuongCanTaiChi } from './q1-five-elements-life-cycle';
import { NgayDanSu } from './civil-date';
import { CacNgayPhucXa, laNgayPhucXa, tinhCacNgayPhucXa } from './fu-she-day';
import { KhoangThoVuong, TinhThoVuongService } from './earth-reign.service';
import { CanChi } from './domain/sexagenary-cycle';
import { TietKhi } from './domain/solar-term';
import { ThapNhiTruc } from './domain/twelve-officer';
import { laNgaySocHuyenVong, tinhThongTinNgayAm, ThongTinNgayAm } from './lunar-day';
import { tinhCanChiNgay } from './sexagenary-day';
import { tinhCanChiNamTheoLapXuan, tinhCanChiThang } from './sexagenary-year-month';
import { TinhTietKhiService } from './solar-term.service';
import { tinhThapNhiTruc } from './twelve-officer';

@Injectable()
export class TinhLichService {
  constructor(
    private readonly tinhTietKhiService: TinhTietKhiService,
    private readonly tinhThoVuongService: TinhThoVuongService,
  ) {}

  /** Fundamental Q1 五行生旺, never a lucky/unlucky-day label. */
  tinhSinhVuongCanTaiChi(can: ThienCan, chi: DiaChi): GiaiDoanSinhVuong {
    return tinhSinhVuongCanTaiChi(can, chi);
  }

  tinhCanChiNgay(ngayDanSu: NgayDanSu): CanChi {
    return tinhCanChiNgay(ngayDanSu);
  }

  tinhCanChiNamTaiThoiDiem(thoiDiem: Date): CanChi {
    return tinhCanChiNamTheoLapXuan(thoiDiem, this.tinhTietKhiService);
  }

  tinhCanChiThangTaiThoiDiem(thoiDiem: Date): CanChi {
    const canChiNam = this.tinhCanChiNamTaiThoiDiem(thoiDiem);
    const chiThang = this.tinhChiThangTaiThoiDiem(thoiDiem);
    return tinhCanChiThang(canChiNam.can, chiThang);
  }

  tinhThoiDiemTietKhi(nam: number, tietKhi: TietKhi): Date {
    return this.tinhTietKhiService.tinhThoiDiemTietKhi(nam, tietKhi);
  }

  tinhTietKhiTrongNgay(ngayDanSu: NgayDanSu, muiGio: string): readonly TietKhi[] {
    return this.tinhTietKhiService.tinhTietKhiTrongNgay(ngayDanSu, muiGio);
  }

  tinhChiThangTaiThoiDiem(thoiDiem: Date): DiaChi {
    return this.tinhTietKhiService.tinhChiThangTaiThoiDiem(thoiDiem);
  }

  tinhTrungKhiHienHanh(thoiDiem: Date): TietKhi {
    return this.tinhTietKhiService.tinhTrungKhiHienHanh(thoiDiem);
  }

  laNgayTuLy(ngayDanSu: NgayDanSu, muiGio: string): boolean {
    return this.tinhTietKhiService.laNgayTuLy(ngayDanSu, muiGio);
  }

  laNgayTuTuyet(ngayDanSu: NgayDanSu, muiGio: string): boolean {
    return this.tinhTietKhiService.laNgayTuTuyet(ngayDanSu, muiGio);
  }

  tinhThongTinNgayAm(ngayDanSu: NgayDanSu, muiGio: string): ThongTinNgayAm {
    return tinhThongTinNgayAm(ngayDanSu, muiGio);
  }

  laNgaySocHuyenVong(ngayDanSu: NgayDanSu, muiGio: string): boolean {
    return laNgaySocHuyenVong(ngayDanSu, muiGio);
  }

  tinhTruc(chiThang: DiaChi, chiNgay: DiaChi): ThapNhiTruc {
    return tinhThapNhiTruc(chiThang, chiNgay);
  }

  tinhCacKhoangThoVuong(nam: number, muiGio: string): readonly KhoangThoVuong[] {
    return this.tinhThoVuongService.tinhCacKhoangThoVuong(nam, muiGio);
  }

  dangThoVuong(ngayDanSu: NgayDanSu, muiGio: string): boolean {
    return this.tinhThoVuongService.dangThoVuong(ngayDanSu, muiGio);
  }

  tinhCacNgayPhucXa(nam: number, muiGio: string): CacNgayPhucXa {
    return tinhCacNgayPhucXa(nam, muiGio, this.tinhTietKhiService);
  }

  laNgayPhucXa(ngayDanSu: NgayDanSu, muiGio: string): boolean {
    return laNgayPhucXa(ngayDanSu, muiGio, this.tinhTietKhiService);
  }
}
