import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { DieuKienDungSu, LoaiCongViec, QuyTacDungSu, TacDongDungSu } from './activity-rule';

const NGUON_Q11: readonly ThamChieuNguon[] = [
  {
    loaiNguon: LoaiNguon.BAN_VIET,
    tap: 1,
    quyen: 11,
    trang: 853,
    muc: 'Tắm gội',
    tenGoc: '沐浴',
    daXacMinh: true,
    ghiChu:
      'Exact Việt p.853: Nghi ngày Trừ, Giải Thần, Trừ Thần, ngày Hợi, ngày Tý; Kị ngày Phục Xã.',
  },
  {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 11,
    muc: '沐浴',
    tenGoc: '沐浴',
    daXacMinh: true,
    ghiChu: 'WYG_011-15b: 宜除日解神除神亥子日; 忌伏社日.',
  },
];

const Y = (ma: MaYeuTo): DieuKienDungSu => ({ loai: 'YEU_TO', ma });
const T = (truc: ThapNhiTruc): DieuKienDungSu => ({ loai: 'TRUC', truc });
const C = (chi: DiaChi): DieuKienDungSu => ({ loai: 'CHI_NGAY', chi });

export const QUY_TAC_TAM_GOI: readonly QuyTacDungSu[] = [
  rule('TAM_GOI_NEN_TRU_NHAT', T(ThapNhiTruc.TRU), TacDongDungSu.NEN),
  rule('TAM_GOI_NEN_GIAI_THAN', Y(MaYeuTo.GIAI_THAN), TacDongDungSu.NEN),
  rule('TAM_GOI_NEN_TRU_THAN', Y(MaYeuTo.NGU_LY), TacDongDungSu.NEN),
  rule('TAM_GOI_NEN_HOI_NHAT', C(DiaChi.HOI), TacDongDungSu.NEN),
  rule('TAM_GOI_NEN_TY_NHAT', C(DiaChi.TY), TacDongDungSu.NEN),
  rule('TAM_GOI_KY_PHUC_XA', Y(MaYeuTo.PHUC_XA), TacDongDungSu.KY),
];

function rule(ma: string, dieuKien: DieuKienDungSu, tacDong: TacDongDungSu): QuyTacDungSu {
  return { ma, congViec: LoaiCongViec.TAM_GOI, dieuKien, tacDong, nguon: NGUON_Q11 };
}
