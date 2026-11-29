import { LienKetPhoChuCoDieuKien } from '../sources/hiep-ky-q10-q11-canonical';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11 } from './q10-q11-source-link-graph';

/**
 * D4 SHADOW PROOF của 4 khoản Q10 PC19/22/24/25.
 * KHÔNG được gọi bởi production date-selection, bởi các khoản chưa có
 * independent date oracle và precedence full Q10.
 *
 * Chức năng ở đây chỉ xử lý lớp HIỂN THỊ "chú Kị".
 * Nó không loại một Kị khỏi dữ liệu Q11/raw factor và không kết luận
 * ngày đó hợp hay không hợp để làm việc.
 */
export type TinhTrangCanBangPhoChu =
  'KHONG_CAN_BANG' | 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY' | 'CAT_HUNG_CAN_BANG_CO_NEN';

export interface TrangThaiTruocLienThongQ10 {
  maDungSu: string;
  /** Không áp quy tắc vào trường hợp chưa khóa source+semantic cho fact. */
  daKhoaNguon: boolean;
  coKyGoc: boolean;
  chuKy: boolean;
  chuNen: boolean;
  tinhTrangCanBang: TinhTrangCanBangPhoChu;
  /**
   * Q10 giữ Kị chuyên biệt: 遇德猶忌, 專忌 và phạm vi tương ứng;
   * được tính ở resolver, KHÔNG suy ở layer quan hệ này.
   */
  giuKyChuyenBiet: boolean;
}

export type KetQuaXuLyLienThong =
  | 'LUOC_CHU_KY'
  | 'GIU_KY_CHUYEN_BIET'
  | 'KHONG_CO_GHI_KY'
  | 'THIEU_TRANG_THAI_DA_KHOA'
  | 'DIEU_KIEN_NGUON_KHONG_KHOP';

export interface DauVetPhoChuLienThong {
  maKhoanQ10: string;
  maDungSuNguon: string;
  maDungSuDich: string;
  ketQua: KetQuaXuLyLienThong;
}

export interface KetQuaThuPhoChuLienThong {
  /** Không thay coKyGoc; kết quả là annotation draft KHÔNG phải tuyển trạch. */
  trangThai: readonly TrangThaiTruocLienThongQ10[];
  dauVet: readonly DauVetPhoChuLienThong[];
}

function dungDieuKien(
  lienKet: LienKetPhoChuCoDieuKien,
  nguon: TrangThaiTruocLienThongQ10,
): boolean {
  if (lienKet.dieuKien === 'CAT_HUNG_CAN_BANG_CO_NEN') {
    return nguon.tinhTrangCanBang === 'CAT_HUNG_CAN_BANG_CO_NEN' && nguon.chuNen;
  }

  return (
    nguon.tinhTrangCanBang === 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY' &&
    !nguon.chuKy &&
    !nguon.giuKyChuyenBiet
  );
}

/**
 * Tất cả điều kiện SOURCE được đánh giá từ INPUT bất biến, không từ
 * kết quả đã chuyển: tránh suy dây chuyền vòng lặp của PC22.
 * Dùng đúng mã Q11:SECTION_XX trong danh mục 73 mục nguyên thư;\n * legacy Q11:CAU_PHUC chỉ còn là adapter một chiều, không được vào lõi.
 */
export function thuPhoChuLienThongQ10(
  dauVao: readonly TrangThaiTruocLienThongQ10[],
  lienKet: readonly LienKetPhoChuCoDieuKien[] = LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11,
): KetQuaThuPhoChuLienThong {
  const idsNguonQ11 = new Set(DANH_MUC_73_DUNG_SU_Q11.map((muc) => muc.maMucNguon));
  // Both original Yi/Ji source facts and Q10 cross-use annotations MUST use
  // exactly ONE book identity. The old Q11:KHAI_THI namespace belongs only
  // to an explicit migration adapter, never to this rule interpreter.
  for (const input of dauVao) {
    if (!idsNguonQ11.has(input.maDungSu)) {
      throw new Error('Không phải mã SECTION nguồn Q11: ' + input.maDungSu);
    }
  }
  for (const relation of lienKet) {
    if (!idsNguonQ11.has(relation.maDungSuNguon) || !idsNguonQ11.has(relation.maDungSuDich)) {
      throw new Error('Quan hệ Q10 không dùng mã SECTION nguồn Q11');
    }
  }

  const identity = new Map(dauVao.map((item) => [item.maDungSu, item]));
  if (identity.size !== dauVao.length) {
    throw new Error('Trùng ID Dụng sự trong lần đánh giá phô chú');
  }
  const ketQua = new Map(dauVao.map((item) => [item.maDungSu, { ...item }]));
  const dauVet: DauVetPhoChuLienThong[] = [];

  for (const relation of lienKet) {
    // Không bật bất cứ relation nào vào production qua hàm này.
    if (relation.choPhepRuntime !== false) {
      throw new Error(`Quan hệ ${relation.maKhoanQ10} chưa được phép chạy production`);
    }

    const nguon = identity.get(relation.maDungSuNguon);
    const dichNguon = identity.get(relation.maDungSuDich);
    const dich = ketQua.get(relation.maDungSuDich);
    let danhGia: KetQuaXuLyLienThong;

    if (!nguon || !dichNguon || !dich || !nguon.daKhoaNguon || !dichNguon.daKhoaNguon) {
      danhGia = 'THIEU_TRANG_THAI_DA_KHOA';
    } else if (!dungDieuKien(relation, nguon)) {
      danhGia = 'DIEU_KIEN_NGUON_KHONG_KHOP';
    } else if (dichNguon.giuKyChuyenBiet) {
      danhGia = 'GIU_KY_CHUYEN_BIET';
    } else if (!dich.chuKy) {
      danhGia = 'KHONG_CO_GHI_KY';
    } else {
      dich.chuKy = false;
      danhGia = 'LUOC_CHU_KY';
    }

    dauVet.push({
      maKhoanQ10: relation.maKhoanQ10,
      maDungSuNguon: relation.maDungSuNguon,
      maDungSuDich: relation.maDungSuDich,
      ketQua: danhGia,
    });
  }

  return { trangThai: [...ketQua.values()], dauVet };
}
