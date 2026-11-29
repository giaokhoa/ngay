import { describe, expect, it } from 'vitest';

import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DuKienPhoChuQ10, thuPhoChuNenKyQ10 } from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';
import {
  kiemTraChuNguonCuaCacThaoTacQ10,
  kiemTraVetThaoTacGocQ10,
  timChuThaoTacNguonQ10,
} from './q10-original-action-proof';

const id = (n: number) => 'Q11:SECTION_' + String(n).padStart(2, '0');
const mk = (n: number, overrides: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
  maMucNguon: id(n),
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: true,
  phepCan: 'CAT_THANG_HUNG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: false,
  ...overrides,
});
const row = (r: ReturnType<typeof thuPhoChuNenKyQ10>, n: number) =>
  r.trangThai.find((x) => x.maMucNguon === id(n))!;

describe('D4 Q10 every admitted Hán annotation operation must come from EXACT PC clause', () => {
  it('PC04/05 allow 遇徳猶忌, PC25 does NOT, including balanced Yi', () => {
    const p = (n: number) => DIEU_LE_PHO_CHU_Q10[n - 1]!.nguyenVanHan;
    expect(p(4)).toContain('如遇徳猶忌之事則仍註忌');
    expect(p(5)).toContain('如遇徳猶忌之事則仍註忌');
    expect(p(25)).toBe('凡吉凶相抵有宜安葬不註忌啟攢有宜啟攢不註忌安葬');
    expect(p(25)).not.toContain('遇徳猶忌');
    expect(
      timChuThaoTacNguonQ10({
        maKhoan: 'Q10:PHO_CHU_25',
        maMucNguon: id(72),
        lyDo: 'DUC_VAN_KY_GIU_KY',
      }),
    ).toBeNull();
  });

  it('PC25 balanced-Yi + De-van-Ji ambiguity is explicitly UNKNOWN and leaves raw Yi/Ji unchanged', () => {
    for (const n of [72, 73]) {
      const input = mk(n, {
        phepCan: 'CAT_HUNG_CAN_BANG_CO_NEN',
        ducVanKy: true,
      });
      const original = JSON.stringify(input);
      const result = thuPhoChuNenKyQ10([input]);
      expect(JSON.stringify(input)).toBe(original);
      expect(row(result, n)).toMatchObject({
        maMucNguon: id(n),
        phepCan: 'CHUA_KHOA_PHEP_CAN',
        coNenGoc: true,
        coKyGoc: true,
        chuNen: true,
        chuKy: true,
        ducVanKy: true,
      });
      expect(result.vet).toEqual([
        {
          maKhoan: 'Q10:PHO_CHU_25',
          maMucNguon: id(n),
          lyDo: 'CHUA_KHOA_NGU_CAN',
        },
      ]);
      expect(result.vetChuNguonThaoTac).toEqual([]);
      expect(result).not.toHaveProperty('duocKetLuanNgay');
      expect(result).not.toHaveProperty('ngayTot');
    }
  });

  it('THEO_KY preserving original Ji is NOT a PC04 De-exception or a second Ji decision', () => {
    const input = mk(51, {
      phepCan: 'THEO_KY_KHONG_THEO_NEN',
      theoKyKhongTheoNghi: true,
      ducVanKy: true,
    });
    const result = thuPhoChuNenKyQ10([input]);
    expect(row(result, 51)).toMatchObject({
      chuNen: false,
      chuKy: true,
      coKyGoc: true,
      phepCan: 'THEO_KY_KHONG_THEO_NEN',
      ducVanKy: true,
    });
    expect(result.vet).toEqual([
      {
        maKhoan: 'Q10:PHO_CHU_01',
        maMucNguon: id(51),
        lyDo: 'THEO_KY_CHU_KY',
      },
    ]);
    expect(result.vetChuNguonThaoTac).toEqual([]);
    expect(
      result.vet.some((x) => x.maKhoan === 'Q10:PHO_CHU_04' || x.lyDo === 'DUC_VAN_KY_GIU_KY'),
    ).toBe(false);
  });

  it('PC25 cannot pass a linked-annotation to §73 when its source has unresolved special taboo', () => {
    const result = thuKernelPhoChuQ10Shadow([
      mk(72, { phepCan: 'CAT_HUNG_CAN_BANG_CO_NEN', ducVanKy: true }),
      mk(73, { phepCan: 'THEO_KY_KHONG_THEO_NEN', theoKyKhongTheoNghi: true }),
    ]);
    expect(result.trangThai.find((x) => x.maMucNguon === id(72))?.phepCan).toBe(
      'CHUA_KHOA_PHEP_CAN',
    );
    expect(result.trangThai.find((x) => x.maMucNguon === id(73))?.chuKy).toBe(true);
    expect(
      result.vetLienThong
        .filter((x) => x.maKhoanQ10 === 'Q10:PHO_CHU_25')
        .every((x) => x.ketQua !== 'LUOC_CHU_KY'),
    ).toBe(true);
    expect(result.vetNenKy).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_25',
      maMucNguon: id(72),
      lyDo: 'CHUA_KHOA_NGU_CAN',
    });
    expect(result.vetChuNguonThaoTac).toEqual(kiemTraChuNguonCuaCacThaoTacQ10(result.vetNenKy));
    expect(result.vetChuNguonThaoTac.some((x) => x.maKhoan === 'Q10:PHO_CHU_25')).toBe(false);
  });

  it('PC25 with no special exception is still recognized only within original §72/§73', () => {
    for (const n of [72, 73]) {
      const result = thuPhoChuNenKyQ10([mk(n, { phepCan: 'CAT_HUNG_CAN_BANG_CO_NEN' })]);
      const witness = result.vetChuNguonThaoTac.find((x) => x.maKhoan === 'Q10:PHO_CHU_25')!;
      expect(witness.chuThaoTacHan).toBe(n === 72 ? '有宜安葬' : '有宜啟攢');
      expect(witness.phamVi).toBe('CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG');
      expect(witness.duocPhepPhoChu).toBe(false);
      expect(row(result, n).chuNen).toBe(true);
      expect(row(result, n).coKyGoc).toBe(true);
    }
    expect(
      timChuThaoTacNguonQ10({
        maKhoan: 'Q10:PHO_CHU_25',
        maMucNguon: id(51),
        lyDo: 'CAT_HUNG_CAN_CO_NEN_RIENG',
      }),
    ).toBeNull();
  });

  it('positive provenance for original PC02/03/04/05/06 and PC07/10/13/14 lexical operations', () => {
    const valid = [
      ['Q10:PHO_CHU_02', 12, 'GIU_CHU_NEN_UU_TIEN', '止註宜宣政事'],
      ['Q10:PHO_CHU_02', 13, 'LUOC_CHU_NEN_TRUNG', '止註宜宣政事'],
      ['Q10:PHO_CHU_03', 40, 'GIU_CHU_NEN_UU_TIEN', '止註宜營建宫室'],
      ['Q10:PHO_CHU_03', 41, 'LUOC_CHU_NEN_TRUNG', '止註宜營建宫室'],
      ['Q10:PHO_CHU_04', 51, 'CAT_THANG_KHONG_CHU_KY', '從宜不從忌'],
      ['Q10:PHO_CHU_04', 51, 'DUC_VAN_KY_GIU_KY', '如遇徳猶忌之事則仍註忌'],
      ['Q10:PHO_CHU_05', 29, 'CAT_HUNG_CAN_KHONG_CHU', '不註宜亦不註忌'],
      ['Q10:PHO_CHU_05', 29, 'DUC_VAN_KY_GIU_KY', '如遇徳猶忌之事則仍註忌'],
      ['Q10:PHO_CHU_06', 51, 'CAT_THAN_KHOAN_06_KHONG_CHU_KY', '不註忌進人口'],
      ['Q10:PHO_CHU_06', 51, 'THEO_KY_GIU_KY', '從忌不從宜之日則仍註忌'],
      ['Q10:PHO_CHU_07', 2, 'LUOC_CHU_NEN_KHI_KY_NGUON', '不註宜求福祈嗣'],
      ['Q10:PHO_CHU_10', 15, 'LUOC_CHU_NEN_KHI_KY_NGUON', '不註宜慶賜賞賀'],
      ['Q10:PHO_CHU_13', 8, 'LUOC_CHU_NEN_KHI_KY_NGUON', '不註宜施恩封拜舉正直襲爵受封'],
      ['Q10:PHO_CHU_14', 9, 'LUOC_CHU_NEN_KHI_KY_NGUON', '亦不註宜詔命公卿招賢'],
    ] as const;
    const traces = valid.map(([maKhoan, n, lyDo, expected]) => {
      const source = timChuThaoTacNguonQ10({ maKhoan, maMucNguon: id(n), lyDo });
      expect(source, maKhoan + ' ' + lyDo).not.toBeNull();
      expect(source!.chuThaoTacHan).toBe(expected);
      const q10 = DIEU_LE_PHO_CHU_Q10.find((x) => x.ma === maKhoan)!;
      expect(
        q10.nguyenVanHan.slice(
          source!.viTriTrongKhoan,
          source!.viTriTrongKhoan + source!.chuThaoTacHan.length,
        ),
      ).toBe(expected);
      expect(source!.trangHanNguon).toEqual(q10.trangHan);
      expect(source!.phamVi).toBe('CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG');
      expect(source!.duocPhepPhoChu).toBe(false);
      return source!;
    });
    expect(traces).toHaveLength(valid.length);
    expect(traces.every((x) => !('ngayTot' in x))).toBe(true);
  });

  it('unknown or ambiguous synthetic traces never obtain a fake Hán operation witness', () => {
    const cases = [
      ['Q10:PHO_CHU_01', 'THEO_KY_CHU_KY'],
      ['Q10:PHO_CHU_25', 'DUC_VAN_KY_GIU_KY'],
      ['Q10:PHO_CHU_08', 'LUOC_CHU_NEN_KHI_KY_NGUON'],
      ['Q10:PHO_CHU_23', 'LUOC_CHU_NEN_KHI_KY_NGUON'],
      ['Q10:PHO_CHU_04', 'CHUA_KHOA'],
      ['Q10:PHO_CHU_05', 'CHUA_KHOA_NGU_CAN'],
      ['Q10:PHO_CHU_07', 'KHONG_DU_DIEU_KIEN'],
    ] as const;
    for (const [maKhoan, lyDo] of cases) {
      const row = { maKhoan, maMucNguon: id(51), lyDo };
      expect(timChuThaoTacNguonQ10(row)).toBeNull();
      expect(kiemTraChuNguonCuaCacThaoTacQ10([row])).toEqual([]);
    }
  });

  it('the annotation-operation gate refuses an actionable but misattributed original clause', () => {
    const forged = [
      { maKhoan: 'Q10:PHO_CHU_25', maMucNguon: id(72), lyDo: 'DUC_VAN_KY_GIU_KY' as const },
      { maKhoan: 'Q10:PHO_CHU_04', maMucNguon: id(51), lyDo: 'CAT_HUNG_CAN_CO_NEN_RIENG' as const },
      { maKhoan: 'Q10:PHO_CHU_08', maMucNguon: id(56), lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON' as const },
    ];
    for (const fake of forged) {
      expect(() => kiemTraVetThaoTacGocQ10(fake)).toThrow(
        'Thao tác Phô chú Q10 không có chữ nguồn đúng khoản',
      );
    }
    for (const supported of [
      { maKhoan: 'Q10:PHO_CHU_04', maMucNguon: id(51), lyDo: 'DUC_VAN_KY_GIU_KY' as const },
      { maKhoan: 'Q10:PHO_CHU_25', maMucNguon: id(72), lyDo: 'CAT_HUNG_CAN_CO_NEN_RIENG' as const },
    ])
      expect(() => kiemTraVetThaoTacGocQ10(supported)).not.toThrow();
    for (const unknown of [
      { maKhoan: 'Q10:PHO_CHU_25', maMucNguon: id(72), lyDo: 'CHUA_KHOA_NGU_CAN' as const },
      { maKhoan: 'Q10:PHO_CHU_01', maMucNguon: id(51), lyDo: 'THEO_KY_CHU_KY' as const },
    ])
      expect(() => kiemTraVetThaoTacGocQ10(unknown)).not.toThrow();
  });

  it('normal exception still keeps original source Yi/Ji while the exact PC04/05 trace stays shadow', () => {
    for (const phepCan of ['CAT_THANG_HUNG_THEO_NEN', 'CAT_HUNG_CAN_BANG_KHONG_CHU'] as const) {
      const outcome = thuPhoChuNenKyQ10([mk(51, { phepCan, ducVanKy: true })]);
      const q10 = phepCan === 'CAT_THANG_HUNG_THEO_NEN' ? 'Q10:PHO_CHU_04' : 'Q10:PHO_CHU_05';
      const witness = outcome.vetChuNguonThaoTac.find(
        (x) => x.maKhoan === q10 && x.lyDo === 'DUC_VAN_KY_GIU_KY',
      );
      expect(witness?.chuThaoTacHan).toBe('如遇徳猶忌之事則仍註忌');
      expect(witness?.duocPhepPhoChu).toBe(false);
      expect(row(outcome, 51).coKyGoc).toBe(true);
      expect(row(outcome, 51).chuKy).toBe(true);
    }
  });
});
