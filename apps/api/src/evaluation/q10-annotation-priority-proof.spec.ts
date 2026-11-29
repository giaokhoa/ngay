import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layMucNguonQ11 } from '../sources/hiep-ky-q11-73-sections';
import {
  DuKienPhoChuQ10,
  MUC_Q11_KHOAN_06,
  KHOAN_CAN_TACH_TAC_VU_Q10,
  QUAN_HE_CHAN_NEN_Q10,
  UU_TIEN_CHU_NEN_Q10,
  thuPhoChuNenKyQ10,
} from './q10-annotation-priority-proof';

const mk = (n: number, over: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
  maMucNguon: `Q11:SECTION_${String(n).padStart(2, '0')}`,
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: true,
  phepCan: 'CAT_THANG_HUNG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: false,
  ...over,
});

const tim = (output: ReturnType<typeof thuPhoChuNenKyQ10>, n: number) =>
  output.trangThai.find((row) => row.maMucNguon === mk(n).maMucNguon);

describe('D4 shadow — Q10 鋪註條例 khoản 02–06 theo đúng nguồn', () => {
  it('oracle đoạn chữ: 02/03 ưu tiên tên ghi, 04/05 giữ Kị, 06 có tập 8 việc + hai ngoại lệ', () => {
    const p = (n: number) => DIEU_LE_PHO_CHU_Q10.find((item) => item.so === n)?.nguyenVanHan;
    expect(p(2)).toContain('宜宣政事布政事之日止註宜宣政事');
    expect(p(3)).toContain('宜營建宫室修宫室之日止註宜營建宫室');
    expect(p(4)).toContain('吉足勝凶從宜不從忌者如遇徳猶忌之事則仍註忌');
    expect(p(5)).toContain('吉凶相抵不註宜亦不註忌者如遇徳猶忌之事則仍註忌');
    expect(p(6)).toContain('進人口安牀經絡醖釀開市立劵交易納財開倉庫出貨財');
    expect(p(6)).toContain('徳猶忌及從忌不從宜之日則仍註忌');
  });

  it('PC04: khi cát thắng hung thì không chú Kị, nhưng không xóa chứng cứ Kị gốc', () => {
    const input = mk(51);
    const result = thuPhoChuNenKyQ10([input]);
    expect(tim(result, 51)).toMatchObject({
      coNenGoc: true,
      coKyGoc: true,
      chuNen: true,
      chuKy: false,
    });
    expect(result.vet).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_04',
      maMucNguon: 'Q11:SECTION_51',
      lyDo: 'CAT_THANG_KHONG_CHU_KY',
    });
    expect(input.chuKy).toBe(true);
    expect(result.phamVi).toBe('SHADOW_Q10_KHOAN_02_14_CO_GIOI_HAN');
  });

  it('PC04: gặp Đức vẫn Kị thì giữ Kị kể cả cát thắng', () => {
    const res = thuPhoChuNenKyQ10([mk(51, { ducVanKy: true })]);
    expect(tim(res, 51)).toMatchObject({ chuNen: true, chuKy: true, coKyGoc: true });
    expect(res.vet.at(-1)?.lyDo).toBe('DUC_VAN_KY_GIU_KY');
  });

  it('PC05: cát hung cân bằng không ghi Nên lẫn Kị, nhưng vẫn giữ raw Q11', () => {
    const res = thuPhoChuNenKyQ10([mk(29, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' })]);
    expect(tim(res, 29)).toMatchObject({
      coNenGoc: true,
      coKyGoc: true,
      chuNen: false,
      chuKy: false,
    });
    expect(res.vet[0]).toMatchObject({ maKhoan: 'Q10:PHO_CHU_05', lyDo: 'CAT_HUNG_CAN_KHONG_CHU' });
  });

  it('PC05: cân bằng nhưng Đức vẫn Kị thì vẫn chú Kị, không được đổi thành "trung bình"', () => {
    const res = thuPhoChuNenKyQ10([
      mk(29, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU', ducVanKy: true }),
    ]);
    expect(tim(res, 29)).toMatchObject({ chuNen: false, chuKy: true });
    expect(res.vet.at(-1)).toMatchObject({ lyDo: 'DUC_VAN_KY_GIU_KY' });
  });

  it('PC25: cân bằng mà CÓ Nên an táng là trạng thái riêng, PC05 không được xóa Nên', () => {
    const clause = DIEU_LE_PHO_CHU_Q10.find((item) => item.so === 25)?.nguyenVanHan;
    expect(clause).toContain('吉凶相抵有宜安葬不註忌啟攢');
    const result = thuPhoChuNenKyQ10([
      mk(72, { phepCan: 'CAT_HUNG_CAN_BANG_CO_NEN' }),
      mk(73, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }),
    ]);
    expect(tim(result, 72)).toMatchObject({ chuNen: true, coNenGoc: true });
    expect(tim(result, 73)).toMatchObject({ chuNen: false });
    expect(result.vet).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_25',
      maMucNguon: 'Q11:SECTION_72',
      lyDo: 'CAT_HUNG_CAN_CO_NEN_RIENG',
    });
    expect(() => thuPhoChuNenKyQ10([mk(51, { phepCan: 'CAT_HUNG_CAN_BANG_CO_NEN' })])).toThrow(
      /chỉ khóa theo Q10 khoản 25/,
    );
  });

  it('PC06: đúng tám section Hán từ 進人口 tới 開倉庫出貨財, không thêm mục khác', () => {
    expect(MUC_Q11_KHOAN_06).toHaveLength(8);
    expect(MUC_Q11_KHOAN_06.map((id) => layMucNguonQ11(Number(id.slice(-2)))?.tenHan)).toEqual([
      '進人口',
      '安牀',
      '經絡',
      '醞釀',
      '開市',
      '立劵交易',
      '納財',
      '開倉庫出貨財',
    ]);
    const result = thuPhoChuNenKyQ10(
      [28, 31, 49, 50, 51, 52, 53, 54, 55].map((n) =>
        mk(n, { coCatThanKhoan06: true, phepCan: 'CAT_THANG_HUNG_THEO_NEN' }),
      ),
    );
    for (const n of [28, 31, 49, 50, 51, 52, 53, 54]) {
      expect(tim(result, n)?.chuKy).toBe(false);
      expect(
        result.vet.some((e) => e.maKhoan === 'Q10:PHO_CHU_06' && e.maMucNguon === mk(n).maMucNguon),
      ).toBe(true);
    }
    expect(
      result.vet.some((e) => e.maKhoan === 'Q10:PHO_CHU_06' && e.maMucNguon === mk(55).maMucNguon),
    ).toBe(false);
  });

  it('PC06: 從忌不從宜 giữ Kị của 8 việc dù có cát thần PC06', () => {
    const res = thuPhoChuNenKyQ10([mk(51, { coCatThanKhoan06: true, theoKyKhongTheoNghi: true })]);
    expect(tim(res, 51)?.chuKy).toBe(true);
    expect(res.vet.at(-1)?.lyDo).toBe('THEO_KY_GIU_KY');
  });

  it('PC02: cả 宣政事 và 布政事 đều Nên thì chỉ ghi 宣政事, không xóa raw', () => {
    const res = thuPhoChuNenKyQ10([mk(12), mk(13)]);
    expect(tim(res, 12)).toMatchObject({ chuNen: true, coNenGoc: true });
    expect(tim(res, 13)).toMatchObject({ chuNen: false, coNenGoc: true });
    expect(res.vet).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_02',
      maMucNguon: 'Q11:SECTION_13',
      lyDo: 'LUOC_CHU_NEN_TRUNG',
    });
  });

  it('PC03: cả 營建宮室 và 修宮室 đều Nên thì chỉ ghi 營建宮室', () => {
    const res = thuPhoChuNenKyQ10([mk(40), mk(41)]);
    expect(tim(res, 40)?.chuNen).toBe(true);
    expect(tim(res, 41)?.chuNen).toBe(false);
    expect(UU_TIEN_CHU_NEN_Q10).toHaveLength(2);
  });

  it('không bỏ Nên phụ nếu Nên ưu tiên chưa có hoặc đã bị Q10 cân bằng bỏ', () => {
    const res = thuPhoChuNenKyQ10([mk(12, { chuNen: false }), mk(13)]);
    expect(tim(res, 13)?.chuNen).toBe(true);
    expect(res.vet.some((e) => e.lyDo === 'LUOC_CHU_NEN_TRUNG')).toBe(false);
    const canBang = thuPhoChuNenKyQ10([mk(40, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU' }), mk(41)]);
    expect(tim(canBang, 40)?.chuNen).toBe(false);
    expect(tim(canBang, 41)?.chuNen).toBe(true);
  });

  it('chưa đủ chứng cứ nguồn hoặc chưa có phép cân thì tuyệt đối giữ nguyên trạng thái', () => {
    const res = thuPhoChuNenKyQ10([
      mk(51, { daKhoaNguon: false, ducVanKy: true, coCatThanKhoan06: true }),
      mk(29, { phepCan: 'CHUA_KHOA_PHEP_CAN' }),
    ]);
    expect(tim(res, 51)).toMatchObject({ chuNen: true, chuKy: true });
    expect(tim(res, 29)).toMatchObject({ chuNen: true, chuKy: true });
    expect(res.vet.every((e) => e.lyDo === 'CHUA_KHOA')).toBe(true);
  });

  it('không được khẳng định Nên hoặc Kị khi đầu vào thiếu chứng cứ gốc', () => {
    expect(() => thuPhoChuNenKyQ10([mk(12, { coNenGoc: false })])).toThrow(/Thiếu|thiếu/);
    expect(() => thuPhoChuNenKyQ10([mk(51, { coKyGoc: false })])).toThrow(/thiếu chứng cứ/i);
    expect(() =>
      thuPhoChuNenKyQ10([mk(51, { coKyGoc: false, chuKy: false, ducVanKy: true })]),
    ).toThrow(/ngoại lệ/i);
  });

  it('không nhận mục Q11 ảo hoặc ID trùng; thứ tự input không thay kết luận', () => {
    expect(() => thuPhoChuNenKyQ10([mk(74)])).toThrow('Không có section Q11');
    expect(() => thuPhoChuNenKyQ10([mk(29), mk(29)])).toThrow('Trùng section Q11');
    const one = thuPhoChuNenKyQ10([mk(13), mk(12)]).trangThai;
    const two = thuPhoChuNenKyQ10([mk(12), mk(13)]).trangThai;
    const keyed = (rows: readonly DuKienPhoChuQ10[]) =>
      [...rows].sort((a, b) => a.maMucNguon.localeCompare(b.maMucNguon));
    expect(keyed(one)).toEqual(keyed(two));
  });
});

describe('D4 Q10 PC07–11: chỉ dùng điều kiện đã khóa, chặn nhóm việc chưa được tách', () => {
  it('giữ nguyên lời sách PC07–11 theo Hán bản, không lấy chuỗi gộp làm một việc', () => {
    const source = (n: number) => DIEU_LE_PHO_CHU_Q10.find((cl) => cl.so === n)?.nguyenVanHan;
    expect(source(7)).toContain('天狗寅日忌祭祀不註宜求福祈嗣');
    expect(source(8)).toContain('夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井');
    expect(source(9)).toContain('巳日忌出行不註宜出師遣使');
    expect(source(10)).toContain('酉日忌宴㑹亦不註宜慶賜賞賀');
    expect(source(11)).toContain('丁日忌剃頭亦不註宜整容');
  });

  it('PC07: đã xác minh điều kiện 天狗寅日 và Kị tế tự -> không chú Nên cầu phúc/cầu tự', () => {
    const res = thuPhoChuNenKyQ10(
      [mk(1, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true }), mk(2), mk(3)],
      [{ maKhoan: 'Q10:PHO_CHU_07', daKhoaNguCan: true }],
    );
    expect(tim(res, 1)).toMatchObject({ chuKy: true, coKyGoc: true });
    expect(tim(res, 2)).toMatchObject({ chuNen: false, coNenGoc: true });
    expect(tim(res, 3)).toMatchObject({ chuNen: false, coNenGoc: true });
    expect(
      res.vet.filter(
        (e) => e.maKhoan === 'Q10:PHO_CHU_07' && e.lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON',
      ),
    ).toHaveLength(2);
  });

  it('PC10: ngày Dậu có Kị yến hội -> chỉ lược Nên khánh thưởng, không xóa Kị yến hội', () => {
    const res = thuPhoChuNenKyQ10(
      [mk(16, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true }), mk(15)],
      [{ maKhoan: 'Q10:PHO_CHU_10', daKhoaNguCan: true }],
    );
    expect(tim(res, 16)?.chuKy).toBe(true);
    expect(tim(res, 15)?.chuNen).toBe(false);
    expect(tim(res, 15)?.coNenGoc).toBe(true);
    expect(res.vet).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_10',
      maMucNguon: 'Q11:SECTION_15',
      lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON',
    });
  });

  it('PC07/10 không tự chạy vì thiếu một condition input mặc định', () => {
    const input = [
      mk(1, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true }),
      mk(2),
      mk(3),
    ];
    const res = thuPhoChuNenKyQ10(input);
    expect(tim(res, 2)?.chuNen).toBe(true);
    expect(tim(res, 3)?.chuNen).toBe(true);
    expect(res.vet.some((x) => x.maKhoan === 'Q10:PHO_CHU_07')).toBe(false);
  });

  it('trigger chưa khóa hoặc nguồn không còn ghi Kị thì giữ nguyên Nên', () => {
    const input = [
      mk(1, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true }),
      mk(2),
      mk(3),
    ];
    const uncertain = thuPhoChuNenKyQ10(input, [
      { maKhoan: 'Q10:PHO_CHU_07', daKhoaNguCan: false },
    ]);
    expect(tim(uncertain, 2)?.chuNen).toBe(true);
    expect(uncertain.vet.some((v) => v.lyDo === 'CHUA_KHOA_NGU_CAN')).toBe(true);

    const sourceSuppressed = thuPhoChuNenKyQ10(
      [mk(1), mk(2), mk(3)],
      [{ maKhoan: 'Q10:PHO_CHU_07', daKhoaNguCan: true }],
    );
    expect(tim(sourceSuppressed, 1)?.chuKy).toBe(false);
    expect(tim(sourceSuppressed, 2)?.chuNen).toBe(true);
  });

  it('không tạo target Q11 nếu không có trạng thái verified của việc đó', () => {
    const res = thuPhoChuNenKyQ10(
      [mk(16, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true })],
      [{ maKhoan: 'Q10:PHO_CHU_10', daKhoaNguCan: true }],
    );
    expect(res.trangThai).toHaveLength(1);
    expect(res.vet).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_10',
      maMucNguon: 'Q11:SECTION_15',
      lyDo: 'CHUA_KHOA_NGU_CAN',
    });
  });

  it('PC08/09/11 phải tách hành vi con trước khi chạy, không map tùy tiện vào section gộp', () => {
    expect(KHOAN_CAN_TACH_TAC_VU_Q10.map((item) => item.maKhoan)).toEqual([
      'Q10:PHO_CHU_08',
      'Q10:PHO_CHU_09',
      'Q10:PHO_CHU_11',
    ]);
    expect(KHOAN_CAN_TACH_TAC_VU_Q10.every((item) => item.chanRuntime)).toBe(true);
    expect(KHOAN_CAN_TACH_TAC_VU_Q10[0]?.nhomHan).toEqual(['開渠', '穿井']);
    expect(KHOAN_CAN_TACH_TAC_VU_Q10[2]?.nhomHan).toEqual(['剃頭', '整容']);
    expect(QUAN_HE_CHAN_NEN_Q10).toHaveLength(3);
    expect(QUAN_HE_CHAN_NEN_Q10[0]?.maNenBiChan).toEqual(['Q11:SECTION_02', 'Q11:SECTION_03']);
  });

  it('triggers Q10 không được cấp hai lần cho một quy tắc', () => {
    expect(() =>
      thuPhoChuNenKyQ10(
        [mk(15)],
        [
          { maKhoan: 'Q10:PHO_CHU_10', daKhoaNguCan: false },
          { maKhoan: 'Q10:PHO_CHU_10', daKhoaNguCan: true },
        ],
      ),
    ).toThrow('Trùng trigger Q10');
  });
});
