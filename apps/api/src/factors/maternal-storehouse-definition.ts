import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { LoaiNguon } from '../sources/source-reference';
import { LoaiYeuTo } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuTo } from './factor-definition';

export interface DinhNghiaMauThuong extends DinhNghiaYeuTo {
  chiNgayTheoMua: Readonly<Record<Mua, readonly DiaChi[]>>;
  chiNgayKhiThoVuong: readonly DiaChi[];
}

export const DINH_NGHIA_MAU_THUONG: DinhNghiaMauThuong = {
  ma: MaYeuTo.MAU_THUONG,
  loai: LoaiYeuTo.THAN_SAT,
  tenKhac: [],
  chiNgayTheoMua: {
    [Mua.XUAN]: [DiaChi.HOI, DiaChi.TY],
    [Mua.HA]: [DiaChi.DAN, DiaChi.MAO],
    [Mua.THU]: [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI],
    [Mua.DONG]: [DiaChi.THAN, DiaChi.DAU],
  },
  chiNgayKhiThoVuong: [DiaChi.TI, DiaChi.NGO],
  nguon: [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 5,
      trang: 415,
      muc: 'Mẫu Thương',
      tenGoc: '母倉',
      ghiChu:
        'Nguyên thư viết “Sau Thổ vượng”; phép thay set legacy theo dangThoVuong chưa là oracle ngày Q11.',
      daXacMinh: true,
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 5,
      muc: '母倉',
      tenGoc: '母倉',
      ghiChu: '土王後 dùng Tỵ/Ngọ; chưa khóa ranh “sau” với flag đang Thổ Vượng để phát hành Q11.',
      daXacMinh: true,
    },
  ],
};
