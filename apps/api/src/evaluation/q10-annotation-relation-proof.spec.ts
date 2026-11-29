import { describe, expect, it } from 'vitest';

import { TrangThaiTruocLienThongQ10, thuPhoChuLienThongQ10 } from './q10-annotation-relation-proof';
import { LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11 } from './q10-q11-source-link-graph';

const macDinh = (
  maDungSu: string,
  override: Partial<TrangThaiTruocLienThongQ10> = {},
): TrangThaiTruocLienThongQ10 => ({
  maDungSu,
  daKhoaNguon: true,
  coKyGoc: true,
  chuKy: true,
  chuNen: false,
  tinhTrangCanBang: 'KHONG_CAN_BANG',
  giuKyChuyenBiet: false,
  ...override,
});

function tim(res: ReturnType<typeof thuPhoChuLienThongQ10>, ma: string) {
  return res.trangThai.find((item) => item.maDungSu === ma);
}

describe('D4 shadow proof: Phô chú Q10 liên thông Q11 không tự thêm verdict', () => {
  it('PC22: Khai thị cân bằng không chú Kị → giao dịch/nạp tài không chú Kị', () => {
    const ketQua = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_51', {
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
      macDinh('Q11:SECTION_52'),
      macDinh('Q11:SECTION_53'),
    ]);

    expect(tim(ketQua, 'Q11:SECTION_52')?.chuKy).toBe(false);
    expect(tim(ketQua, 'Q11:SECTION_53')?.chuKy).toBe(false);
    expect(tim(ketQua, 'Q11:SECTION_53')?.coKyGoc).toBe(true);
    const pc22 = ketQua.dauVet.filter((v) => v.maKhoanQ10 === 'Q10:PHO_CHU_22');
    expect(pc22.filter((v) => v.ketQua === 'LUOC_CHU_KY')).toHaveLength(2);
  });

  it('PC22 không suy lan dây chuyền từ target vừa được bỏ chú Kị', () => {
    const ketQua = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_51', {
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
      macDinh('Q11:SECTION_52'),
      macDinh('Q11:SECTION_53'),
    ]);
    const giaoDichToNapTai = ketQua.dauVet.find(
      (v) =>
        v.maKhoanQ10 === 'Q10:PHO_CHU_22' &&
        v.maDungSuNguon === 'Q11:SECTION_52' &&
        v.maDungSuDich === 'Q11:SECTION_53',
    );
    expect(giaoDichToNapTai?.ketQua).toBe('DIEU_KIEN_NGUON_KHONG_KHOP');
  });

  it('PC19 giữ Kị an giường khi có ngoại lệ 遇德猶忌', () => {
    const ketQua = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_29', {
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
      macDinh('Q11:SECTION_31', { giuKyChuyenBiet: true }),
    ]);

    expect(tim(ketQua, 'Q11:SECTION_31')?.chuKy).toBe(true);
    expect(
      ketQua.dauVet.find(
        (v) => v.maKhoanQ10 === 'Q10:PHO_CHU_19' && v.maDungSuDich === 'Q11:SECTION_31',
      )?.ketQua,
    ).toBe('GIU_KY_CHUYEN_BIET');
  });

  it('PC24: Mục dưỡng ↔ Nạp súc áp dụng chỉ với cân bằng được xác minh', () => {
    const ketQua = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_69', {
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
      macDinh('Q11:SECTION_70'),
    ]);
    expect(tim(ketQua, 'Q11:SECTION_70')?.chuKy).toBe(false);
    expect(tim(ketQua, 'Q11:SECTION_70')?.coKyGoc).toBe(true);
  });

  it('PC25: An táng/khải toản cần Có Nên trong cân bằng, không chỉ không Kị', () => {
    const khongDu = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_72', {
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
      macDinh('Q11:SECTION_73'),
    ]);
    expect(tim(khongDu, 'Q11:SECTION_73')?.chuKy).toBe(true);

    const du = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_72', {
        chuNen: true,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_CO_NEN',
      }),
      macDinh('Q11:SECTION_73'),
    ]);
    expect(tim(du, 'Q11:SECTION_73')?.chuKy).toBe(false);
    expect(tim(du, 'Q11:SECTION_73')?.coKyGoc).toBe(true);
  });

  it('chưa source-lock không được giả kết quả "không chú"', () => {
    const ketQua = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_51', {
        daKhoaNguon: false,
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
      macDinh('Q11:SECTION_52'),
      macDinh('Q11:SECTION_53'),
    ]);
    expect(tim(ketQua, 'Q11:SECTION_53')?.chuKy).toBe(true);
    expect(
      ketQua.dauVet.filter((v) => v.ketQua === 'THIEU_TRANG_THAI_DA_KHOA').length,
    ).toBeGreaterThan(0);
  });

  it('không có trạng thái target không được tự bịa cả target mới', () => {
    const ketQua = thuPhoChuLienThongQ10([
      macDinh('Q11:SECTION_51', {
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
    ]);
    expect(ketQua.trangThai).toHaveLength(1);
    expect(ketQua.trangThai[0]?.maDungSu).toBe('Q11:SECTION_51');
    expect(ketQua.dauVet.some((v) => v.ketQua === 'THIEU_TRANG_THAI_DA_KHOA')).toBe(true);
  });

  it('refuses legacy, unknown and tampered Q11 identities in source-only kernel', () => {
    expect(() => thuPhoChuLienThongQ10([macDinh('Q11:KHAI_THI')])).toThrow(
      'Không phải mã SECTION nguồn Q11',
    );
    expect(() => thuPhoChuLienThongQ10([macDinh('Q11:SECTION_74')])).toThrow(
      'Không phải mã SECTION nguồn Q11',
    );
    const legitimate = LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11[0]!;
    expect(() =>
      thuPhoChuLienThongQ10(
        [macDinh('Q11:SECTION_02'), macDinh('Q11:SECTION_03')],
        [{ ...legitimate, maDungSuDich: 'Q11:CAU_TU' }],
      ),
    ).toThrow('Quan hệ Q10 không dùng mã SECTION nguồn Q11');
  });

  it('giữ nguyên input và không cho cùng một Dụng sự xuất hiện hai lần', () => {
    const input = [
      macDinh('Q11:SECTION_69', {
        chuKy: false,
        tinhTrangCanBang: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      }),
      macDinh('Q11:SECTION_70'),
    ];
    const original = JSON.stringify(input);
    thuPhoChuLienThongQ10(input);
    expect(JSON.stringify(input)).toBe(original);
    expect(() => thuPhoChuLienThongQ10([input[0]!, input[0]!])).toThrow('Trùng ID Dụng sự');
  });
});
