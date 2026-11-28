import { laySaiKhacNguonHan } from './han-source-discrepancies';
import { kiemTraMucNguonHiepKy, MucNguonHiepKy } from './hiep-ky-section';
import { LoaiNguon } from './source-reference';

/**
 * Quyển 36 辨訛 là nguồn PHẢN BIỆN / phủ định một số thuyết.
 * Danh mục heading KHÔNG phải danh sách factor hoặc rule được phép tính.
 * Chỉ claim đã source-lock mới được làm negative guard.
 *
 * Hán: KR3g0051_035.txt (卷三十六), WYG_035-1a–3a (TOC);
 * Việt: Tập II, Quyển 36 có 26 mục đánh số: mục 17 gộp 章光 + 五合五離.
 */
export interface DeMucBienNguy {
  soHan: number;
  ma: string;
  tenHan: string;
  soMucViet: number;
  trangHanToc: '1b' | '2a' | '2b' | '3a';
  /**
   * Đã tìm được anchor trong thân bài Hán (nếu có). Không có ở đây
   * không có nghĩa sách không viết về thuyết này.
   */
  trangHanThanBai?: string;
  /** Ghi rõ status ở cấp mục, không copy ORACLE_MOT_PHAN từ các quyển khác. */
  trangThai: 'DA_DINH_VI' | 'DA_KHOA_NGU_NGHIA';
}

const TEN_HAN_27: readonly string[] = [
  '男女合婚大利月',
  '諸家鑾駕星曜',
  '巡山二十四神煞',
  '驛馬臨官',
  '刀砧火血',
  '逆血刃九良星暗刀煞',
  '支退流財',
  '神煞同位異名',
  '斗首五行',
  '尊星帝星',
  '神在',
  '上吉七聖',
  '伏斷日宻日裁衣日',
  '上元下元',
  '四不祥',
  '紅沙',
  '章光',
  '五合五離',
  '的呼日',
  '殃煞出去方',
  '滿徳吉慶',
  '冰消瓦解滅門大禍',
  '楊公忌',
  '天狗',
  '六道',
  '五符擇時',
  '九僊時',
];

/** Chỉ ghi các heading đã kiểm có tên độc lập trong thân bài Hán; không suy bản Việt. */
const TRANG_THAN_BAI_HAN: Readonly<Partial<Record<number, string>>> = {
  1: '4a',
  2: '12b',
  3: '20a',
  4: '22b',
  6: '23b',
  7: '27b',
  8: '28b',
  10: '34b',
  11: '36a',
  12: '37a',
  13: '38b',
  16: '44a',
  17: '44b',
  18: '45b',
  20: '47a',
  21: '48a',
  22: '49a',
  23: '50b',
  24: '52a',
  25: '54a',
  26: '55b',
};

function layTrangToc(soHan: number): DeMucBienNguy['trangHanToc'] {
  if (soHan <= 7) return '1b';
  if (soHan <= 15) return '2a';
  if (soHan <= 23) return '2b';
  return '3a';
}

export const DE_MUC_BIEN_NGUY_Q36: readonly DeMucBienNguy[] = TEN_HAN_27.map((tenHan, index) => {
  const soHan = index + 1;
  return {
    soHan,
    ma: `Q36:BIEN_NGUY_${String(soHan).padStart(2, '0')}`,
    tenHan,
    soMucViet: soHan <= 17 ? soHan : soHan === 18 ? 17 : soHan - 1,
    trangHanToc: layTrangToc(soHan),
    trangHanThanBai: TRANG_THAN_BAI_HAN[soHan],
    trangThai: soHan === 1 ? 'DA_KHOA_NGU_NGHIA' : 'DA_DINH_VI',
  };
});

/**
 * Không blacklist một TÊN thần sát vì tên xuất hiện trong Q36.
 * Chỉ từ chối một MỆNH ĐỀ mà chính nội dung Q36 đã bác.
 */
export interface MenhDeBiBacBoQ36 {
  maMenhDe: string;
  maMucNguon: string;
  moTaNgan: string;
  /**
   * Không suy tác dụng của các tên gần giống từ mục lục.
   * Quyết định này giới hạn ở phép coi tháng “đại lợi” cho nam nữ kết hôn
   * là tiêu chuẩn cấm/chọn, vốn bị chính Q36 phê phán.
   */
  khongChoDungLamRule: true;
}

export const MENH_DE_BI_BAC_BO_Q36: readonly MenhDeBiBacBoQ36[] = [
  {
    maMenhDe: 'THANG_DAI_LOI_HOP_HON',
    maMucNguon: 'Q36:BIEN_NGUY_01',
    moTaNgan:
      'Q36 phê phán phép “nam nữ hợp hôn đại lợi nguyệt” do thuật sĩ đặt ra; không dùng thành điều kiện độc lập để cấm/chọn tháng cưới.',
    khongChoDungLamRule: true,
  },
];

/** Ngữ nghĩa khóa cho mục đầu; các mục còn lại CHƯA được gán claim bị bác. */
export const MUC_NGUON_BIEN_NGUY_01: MucNguonHiepKy = {
  ma: 'Q36:BIEN_NGUY_01',
  quyen: 36,
  tenHan: '男女合婚大利月',
  tenViet: 'Tháng đại lợi cho nam nữ kết hôn',
  vaiTro: 'BIEN_NGUY',
  trangThai: 'DA_KHOA_NGU_NGHIA',
  thamChieu: [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 2,
      quyen: 36,
      trang: 895,
      muc: 'Tháng đại lợi cho nam nữ kết hôn',
      daXacMinh: true,
      ghiChu: 'PDF gốc Tập II trang 898, sau lời mở Quyển 36 trang in 894.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 36,
      muc: '男女合婚大利月',
      tenGoc: '男女合婚大利月',
      daXacMinh: true,
      ghiChu: 'WYG_035-4a..; phần mở bác phép 大利月 như thuyết không có căn cứ.',
    },
  ],
};

/**
 * Guard dành cho GIAI ĐOẠN NẠP RULE. Trạng thái không có trong blacklist
 * KHÔNG chứng minh rule đúng sách hoặc đủ nguồn.
 */
export type KetQuaThamTraQ36 =
  | { trangThai: 'BI_BAC_BO'; nguon: string; lyDo: string }
  | { trangThai: 'CHUA_CO_PHAN_BAC_DUOC_KHOA' };

export function thamTraMenhDeTheoQ36(maMenhDe: string): KetQuaThamTraQ36 {
  const biBacBo = MENH_DE_BI_BAC_BO_Q36.find((item) => item.maMenhDe === maMenhDe);
  if (!biBacBo) return { trangThai: 'CHUA_CO_PHAN_BAC_DUOC_KHOA' };
  return {
    trangThai: 'BI_BAC_BO',
    nguon: biBacBo.maMucNguon,
    lyDo: biBacBo.moTaNgan,
  };
}

export function kiemTraDanhMucBienNguyQ36(): readonly string[] {
  const loi: string[] = [...kiemTraMucNguonHiepKy(MUC_NGUON_BIEN_NGUY_01)];
  if (DE_MUC_BIEN_NGUY_Q36.length !== 27) loi.push('Hán phải có 27 heading Q36');
  if (new Set(DE_MUC_BIEN_NGUY_Q36.map((item) => item.soMucViet)).size !== 26) {
    loi.push('Bản Việt có 26 mục; mục 17 gộp 章光 và 五合五離');
  }

  const maDaCo = new Set<string>();
  for (const [index, item] of DE_MUC_BIEN_NGUY_Q36.entries()) {
    if (item.soHan !== index + 1) loi.push(`Sai thứ tự heading ${item.ma}`);
    if (maDaCo.has(item.ma)) loi.push(`Trùng heading ${item.ma}`);
    maDaCo.add(item.ma);
    if (!item.tenHan.trim()) loi.push(`Heading ${item.ma} rỗng`);
  }

  for (const item of MENH_DE_BI_BAC_BO_Q36) {
    if (!maDaCo.has(item.maMucNguon)) loi.push(`Mệnh đề không có nguồn Q36 ${item.maMenhDe}`);
    if (item.khongChoDungLamRule !== true) loi.push(`Không khóa rule bị bác: ${item.maMenhDe}`);
  }
  if (!laySaiKhacNguonHan('Q36_LUC_DAO_TOC_THIEN_DAO')) {
    loi.push('Thiếu ghi nhận sai khác mục Lục đạo/六道');
  }

  return loi;
}
