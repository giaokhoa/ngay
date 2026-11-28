import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { LoaiCongViec, QuyTacDungSu, TacDongDungSu } from './activity-rule';

const NGUON_Q11: readonly ThamChieuNguon[] = [
  {
    loaiNguon: LoaiNguon.BAN_VIET,
    tap: 1,
    quyen: 11,
    trang: 854,
    muc: 'Chữa mắt',
    tenGoc: '療目',
    daXacMinh: true,
    ghiChu: 'Exact Việt p.854: không có Nên, chỉ Kị ngày Bế.',
  },
  {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 11,
    muc: '療目',
    tenGoc: '療目',
    daXacMinh: true,
    ghiChu: 'WYG_011-16b: 療目 忌閉日; không in 宜.',
  },
];

export const QUY_TAC_CHUA_MAT: readonly QuyTacDungSu[] = [
  {
    ma: 'CHUA_MAT_KY_BE_NHAT',
    congViec: LoaiCongViec.CHUA_MAT,
    dieuKien: { loai: 'TRUC', truc: ThapNhiTruc.BE },
    tacDong: TacDongDungSu.KY,
    nguon: NGUON_Q11,
  },
];
