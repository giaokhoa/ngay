import { describe, expect, it } from 'vitest';

import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import { MUC_DUNG_SU_LIEN_KET_Q10_Q11 } from './hiep-ky-q10-q11-canonical';
import {
  DANH_MUC_73_DUNG_SU_Q11,
  kiemTraDanhMuc73Q11,
  layMucNguonQ11,
} from './hiep-ky-q11-73-sections';

describe('Q11 用事 — 73 headings trực tiếp từ WYG_011 SHA pin', () => {
  it('khóa 73 textual sections riêng với 67/37/60 catalog tiền dẫn', () => {
    expect(HAN_CORPUS_MANIFEST.find((v) => v.quyen === 11)?.sha256).toBe(
      'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
    );
    expect(kiemTraDanhMuc73Q11()).toEqual([]);
    expect(DANH_MUC_73_DUNG_SU_Q11).toHaveLength(73);
    expect(DANH_MUC_73_DUNG_SU_Q11.map((e) => e.so)).toEqual(
      Array.from({ length: 73 }, (_, idx) => idx + 1),
    );
    expect(DANH_MUC_73_DUNG_SU_Q11.map((e) => e.maMucNguon)).toEqual(
      Array.from({ length: 73 }, (_, idx) => `Q11:SECTION_${String(idx + 1).padStart(2, '0')}`),
    );
  });

  it('chỉ 38 mục có vertical hiện tại, 35 mục chưa có — không phát minh oracle cho phần còn lại', () => {
    const coVertical = DANH_MUC_73_DUNG_SU_Q11.filter((e) => e.coVerticalHienTai);
    expect(coVertical).toHaveLength(38);
    expect(new Set(coVertical.map((e) => e.maVerticalHienTai)).size).toBe(38);
    expect(DANH_MUC_73_DUNG_SU_Q11.filter((e) => !e.coVerticalHienTai)).toHaveLength(35);
    expect(layMucNguonQ11(56)).toMatchObject({
      tenHan: '開渠穿井',
      coVerticalHienTai: false,
    });
    expect(layMucNguonQ11(58)).toMatchObject({
      tenHan: '補垣塞穴',
      coVerticalHienTai: false,
    });
    expect(layMucNguonQ11(63)).toMatchObject({
      tenHan: '伐木',
      coVerticalHienTai: false,
    });
  });

  it('kiểm các mốc đầu mục từ Hán nguyên văn: sửa 11 vị trí từng chép lệch', () => {
    // Independent expected opening pages transcribed from KR3g0051_011,
    // not from the generated source registry being tested.
    const pages: readonly [number, string, string][] = [
      [27, '嫁娶', '14a'],
      [29, '般移', '14b'],
      [32, '解除', '15a'],
      [34, '整容剃頭', '15b'],
      [36, '求醫療病', '16a'],
      [41, '修宮室', '17b'],
      [44, '興造動土', '18a'],
      [51, '開市', '20a'],
      [53, '納財', '20b'],
      [68, '栽種', '24a'],
      [71, '破土', '25a'],
    ];
    for (const [so, ten, page] of pages) {
      expect(layMucNguonQ11(so)).toMatchObject({
        so,
        tenHan: ten,
        trangHanMoDau: page,
      });
    }
    expect(layMucNguonQ11(52)?.trangHanMoDau).toBe('20b');
    expect(layMucNguonQ11(73)?.trangHanMoDau).toBe('26a');
  });

  it('giữ nguyên ghi chú alias của Hán bản, không chia thành hai nghiệp vụ độc lập', () => {
    expect(layMucNguonQ11(4)?.tieuDeHan).toBe('上冊進表章(上冊受封同/)');
    expect(layMucNguonQ11(16)?.tieuDeHan).toBe('宴會(㑹親友同/)');
    expect(layMucNguonQ11(19)?.tieuDeHan).toBe('行幸遣使(出行同/)');
    expect(layMucNguonQ11(29)?.tieuDeHan).toBe('般移(移徙同/)');
    expect(layMucNguonQ11(39)?.tieuDeHan).toBe('裁製(裁衣同/)');
    expect(layMucNguonQ11(44)?.tieuDeHan).toBe('興造動土(修造同/)');
  });

  it('9 canonical IDs Q10↔Q11 phải trỏ đúng section, vertical và mốc Hán', () => {
    expect(MUC_DUNG_SU_LIEN_KET_Q10_Q11).toHaveLength(11);
    for (const muc of MUC_DUNG_SU_LIEN_KET_Q10_Q11) {
      const sections = DANH_MUC_73_DUNG_SU_Q11.filter(
        (item) => item.maVerticalHienTai === muc.maVerticalHienTai,
      );
      expect(sections).toHaveLength(1);
      expect(sections[0]?.tenHan).toBe(muc.tenHan);
      expect(sections[0]?.trangHanMoDau).toBe(muc.trangHan.split('..')[0]);
    }
  });

  it('không trả dữ liệu giả cho section ngoài 1..73 hoặc không nguyên', () => {
    expect(layMucNguonQ11(0)).toBeUndefined();
    expect(layMucNguonQ11(74)).toBeUndefined();
    expect(layMucNguonQ11(2.5)).toBeUndefined();
  });

  it('các tên Hán cho 4 nhóm liên thông Q10 tách biệt, không san phẳng', () => {
    const at = (n: number) => layMucNguonQ11(n)?.tenHan;
    expect([at(29), at(31)]).toEqual(['般移', '安牀']);
    expect([at(51), at(52), at(53)]).toEqual(['開市', '立劵交易', '納財']);
    expect([at(69), at(70)]).toEqual(['牧養', '納畜']);
    expect([at(72), at(73)]).toEqual(['安葬', '啓攢']);
  });
});
