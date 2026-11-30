import { LoaiCongViec } from '../activities/activity-rule';
import { kiemTraDanhMucNguonHiepKy, MucNguonHiepKy } from './hiep-ky-section';
import { LIEN_THONG_DUNG_SU_Q10 } from './hiep-ky-q10-pho-chu';
import { LoaiNguon, ThamChieuNguon } from './source-reference';

/**
 * Một tập liên kết Q10/Q11 đã xác minh chữ nguồn, KHÔNG phải toàn bộ
 * 73 mục Q11 hoặc một engine Q11 mới.
 *
 * Q10 鋪註條例 PC12 ở WYG_010-74b, PC19/22/24/25 tại WYG_010-75b..76b.
 * Q11 用事 nguồn canonical của mỗi việc được giữ riêng.
 * Quan hệ có scope và ngoại lệ, không bật vào runtime hiện tại.
 */
export interface MucDungSuLienKet {
  ma: string; // Q11:<...>
  tenHan: string;
  tenViet: string;
  aliasHan: readonly string[];
  quyen: 11;
  trangViet: number;
  trangHan: string;
  maVerticalHienTai: LoaiCongViec;
}

export const MUC_DUNG_SU_LIEN_KET_Q10_Q11: readonly MucDungSuLienKet[] = [
  {
    ma: 'Q11:CAU_PHUC',
    tenHan: '祈福',
    tenViet: 'Cầu phúc',
    aliasHan: ['祈福'],
    quyen: 11,
    trangViet: 844,
    trangHan: '6a',
    maVerticalHienTai: LoaiCongViec.CAU_PHUC,
  },
  {
    ma: 'Q11:CAU_TU',
    tenHan: '求嗣',
    tenViet: 'Cầu tự',
    aliasHan: ['求嗣'],
    quyen: 11,
    trangViet: 844,
    trangHan: '6b',
    maVerticalHienTai: LoaiCongViec.CAU_TU,
  },
  {
    ma: 'Q11:KHAI_THI',
    tenHan: '開市',
    tenViet: 'Khai trương',
    aliasHan: ['開市'],
    quyen: 11,
    trangViet: 857,
    trangHan: '20a',
    maVerticalHienTai: LoaiCongViec.KHAI_TRUONG,
  },
  {
    ma: 'Q11:LAP_KHE_UOC_GIAO_DICH',
    tenHan: '立劵交易',
    tenViet: 'Lập khế ước, giao dịch',
    aliasHan: ['立劵交易', '立券交易'],
    quyen: 11,
    trangViet: 857,
    trangHan: '20b..21a',
    maVerticalHienTai: LoaiCongViec.LAP_KHE_UOC_GIAO_DICH,
  },
  {
    ma: 'Q11:NAP_TAI',
    tenHan: '納財',
    tenViet: 'Nạp tài',
    aliasHan: ['納財'],
    quyen: 11,
    trangViet: 857,
    trangHan: '20b',
    maVerticalHienTai: LoaiCongViec.NAP_TAI,
  },
  {
    ma: 'Q11:BAN_DI',
    tenHan: '般移',
    tenViet: 'Di chuyển, dời nhà',
    aliasHan: ['般移', '移徙'],
    quyen: 11,
    trangViet: 852,
    trangHan: '14b',
    maVerticalHienTai: LoaiCongViec.DI_CHUYEN,
  },
  {
    ma: 'Q11:AN_GIUONG',
    tenHan: '安牀',
    tenViet: 'An giường',
    aliasHan: ['安牀', '安床'],
    quyen: 11,
    trangViet: 852,
    trangHan: '15a',
    maVerticalHienTai: LoaiCongViec.AN_GIUONG,
  },
  {
    ma: 'Q11:MUC_DUONG',
    tenHan: '牧養',
    tenViet: 'Mục dưỡng',
    aliasHan: ['牧養'],
    quyen: 11,
    trangViet: 861,
    trangHan: '24b..25a',
    maVerticalHienTai: LoaiCongViec.CHAN_THA_GIA_SUC_GIA_CAM,
  },
  {
    ma: 'Q11:NAP_SUC',
    tenHan: '納畜',
    tenViet: 'Nạp súc',
    aliasHan: ['納畜'],
    quyen: 11,
    trangViet: 861,
    trangHan: '25a',
    maVerticalHienTai: LoaiCongViec.NHAN_NAP_GIA_SUC,
  },
  {
    ma: 'Q11:AN_TANG',
    tenHan: '安葬',
    tenViet: 'An táng',
    aliasHan: ['安葬'],
    quyen: 11,
    trangViet: 862,
    trangHan: '25b..26a',
    maVerticalHienTai: LoaiCongViec.AN_TANG,
  },
  {
    ma: 'Q11:KHAI_TOAN',
    tenHan: '啓攢',
    tenViet: 'Khải toản (cải táng)',
    aliasHan: ['啓攢', '啟攢'],
    quyen: 11,
    trangViet: 862,
    trangHan: '26a',
    maVerticalHienTai: LoaiCongViec.CAI_TANG_KHAI_TOAN,
  },
];

function layThamChieu(muc: MucDungSuLienKet): readonly ThamChieuNguon[] {
  return [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 11,
      trang: muc.trangViet,
      muc: muc.tenViet,
      tenGoc: muc.tenHan,
      daXacMinh: true,
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 11,
      muc: muc.tenHan,
      tenGoc: muc.tenHan,
      ghiChu: `KR3g0051_WYG_011-${muc.trangHan}`,
      daXacMinh: true,
    },
  ];
}

export const HO_SO_MUC_DUNG_SU_LIEN_KET: readonly MucNguonHiepKy[] =
  MUC_DUNG_SU_LIEN_KET_Q10_Q11.map((muc) => ({
    ma: muc.ma,
    quyen: 11,
    tenHan: muc.tenHan,
    tenViet: muc.tenViet,
    vaiTro: 'DUNG_SU',
    trangThai: 'DA_DOI_CHIEU_VIET_HAN',
    thamChieu: layThamChieu(muc),
  }));

export function timMucDungSuQ11TheoHan(tenHan: string): MucDungSuLienKet | undefined {
  return MUC_DUNG_SU_LIEN_KET_Q10_Q11.find((muc) => muc.aliasHan.includes(tenHan));
}

export type DieuKienChuyenKhiPhoChu = 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY' | 'CAT_HUNG_CAN_BANG_CO_NEN';

export type NgoaiLeChuyenKhiPhoChu = 'GAP_DUC_VAN_KY_THI_GIU_KY';

export interface LienKetPhoChuCoDieuKien {
  maKhoanQ10: string;
  maDungSuNguon: string;
  maDungSuDich: string;
  dieuKien: DieuKienChuyenKhiPhoChu;
  phep: 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN';
  ngoaiLe?: NgoaiLeChuyenKhiPhoChu;
  /** Nguyên văn có quan hệ, nhưng runtime cần phép điều kiện/ưu tiên/oracle. */
  choPhepRuntime: false;
}

const KHOAN_DA_XET = new Set([
  'Q10:PHO_CHU_12',
  'Q10:PHO_CHU_19',
  'Q10:PHO_CHU_22',
  'Q10:PHO_CHU_24',
  'Q10:PHO_CHU_25',
]);

/** 13 hướng Q10 PC12/19/22/24/25 → cùng canonical ID Q11. */
export const LIEN_KET_PHO_CHU_CANONICAL: readonly LienKetPhoChuCoDieuKien[] =
  LIEN_THONG_DUNG_SU_Q10.filter((link) => KHOAN_DA_XET.has(link.maDieuLe)).flatMap((link) => {
    const nguon = timMucDungSuQ11TheoHan(link.nguonDungSuHan);
    if (!nguon) throw new Error(`Không biết Q11 canonical source ${link.nguonDungSuHan}`);

    return link.dichDungSuHan.map((tenHan) => {
      const dich = timMucDungSuQ11TheoHan(tenHan);
      if (!dich) throw new Error(`Không biết Q11 canonical target ${tenHan}`);

      return {
        maKhoanQ10: link.maDieuLe,
        maDungSuNguon: nguon.ma,
        maDungSuDich: dich.ma,
        dieuKien:
          link.dieuKien === 'CO_NEN_KHI_CAN_BANG'
            ? 'CAT_HUNG_CAN_BANG_CO_NEN'
            : 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
        phep: 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN',
        ...(link.maDieuLe === 'Q10:PHO_CHU_19'
          ? { ngoaiLe: 'GAP_DUC_VAN_KY_THI_GIU_KY' as const }
          : {}),
        choPhepRuntime: false as const,
      };
    });
  });

export function kiemTraLienKetPhoChuCanonical(): readonly string[] {
  const loi = [...kiemTraDanhMucNguonHiepKy(HO_SO_MUC_DUNG_SU_LIEN_KET)];
  const maDaCo = new Set<string>();
  const aliasDaCo = new Set<string>();

  for (const item of MUC_DUNG_SU_LIEN_KET_Q10_Q11) {
    if (maDaCo.has(item.ma)) loi.push(`Trùng ID Dụng sự ${item.ma}`);
    maDaCo.add(item.ma);
    for (const alias of item.aliasHan) {
      if (aliasDaCo.has(alias)) loi.push(`Alias Hán trùng ${alias}`);
      aliasDaCo.add(alias);
    }
  }
  if (LIEN_KET_PHO_CHU_CANONICAL.length !== 13) {
    // PC12 1, PC19 2, PC22 3×2, PC24 2, PC25 2 = 13 directed edges;
    // each Q10 triangle edge has a separate canonical target.
    loi.push(`Số hướng liên kết canonical: ${LIEN_KET_PHO_CHU_CANONICAL.length}`);
  }
  const daCoLink = new Set<string>();
  for (const link of LIEN_KET_PHO_CHU_CANONICAL) {
    if (!maDaCo.has(link.maDungSuNguon) || !maDaCo.has(link.maDungSuDich)) {
      loi.push(`Link chưa có ID Q11: ${link.maKhoanQ10}`);
    }
    if (link.maDungSuNguon === link.maDungSuDich) loi.push('Không có self-link khi phô chú');
    const key = `${link.maKhoanQ10}/${link.maDungSuNguon}/${link.maDungSuDich}`;
    if (daCoLink.has(key)) loi.push(`Trùng link ${key}`);
    daCoLink.add(key);
    if (link.choPhepRuntime !== false) loi.push(`Link chưa được bật: ${key}`);
  }
  return loi;
}
