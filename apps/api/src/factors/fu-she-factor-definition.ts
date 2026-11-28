import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { LoaiYeuTo } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuTo } from './factor-definition';

const NGUON_PHUC_XA: readonly ThamChieuNguon[] = [
  {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 10,
    muc: '伏社',
    tenGoc: '伏社',
    daXacMinh: true,
    ghiChu:
      'WYG_010-70b..71a: 伏社忌沐浴; giải thích 伏為金伏, 社為土旺. Runtime dùng ba ngày Tam Phục và hai ngày Xuân/Thu Xã.',
  },
  {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 34,
    muc: '洗頭日',
    tenGoc: '伏社',
    daXacMinh: true,
    ghiChu: 'WYG_034-18a: 不宜伏社建破平收日; xác nhận 伏社 là nhóm ngày lịch độc lập.',
  },
];

export const DINH_NGHIA_PHUC_XA: DinhNghiaYeuTo = {
  ma: MaYeuTo.PHUC_XA,
  loai: LoaiYeuTo.THAN_SAT,
  tenKhac: ['Phục nhật / Xã nhật', 'Tam Phục / Xuân Thu Xã'],
  nguon: NGUON_PHUC_XA,
};
