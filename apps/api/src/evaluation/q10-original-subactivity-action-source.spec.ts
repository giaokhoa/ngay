import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { VetPhoChuCoNguonQ10, ViecConKhongChuNenQ10 } from './q10-annotation-priority-proof';
import {
  kiemTraChuNguonCuaCacThaoTacQ10,
  kiemTraVetThaoTacGocQ10,
  timChuThaoTacNguonQ10,
} from './q10-original-action-proof';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

const cases = [
  {
    pc: 'Q10:PHO_CHU_08',
    id: 'Q11:SECTION_56',
    action: '開渠',
    text: '夘日忌穿井不註宜開渠',
    q11Title: '開渠穿井',
    q11Ji: '卯日止忌穿井',
    q10Folio: '74a',
    q11Folio: '21b',
    viTri: 1,
  },
  {
    pc: 'Q10:PHO_CHU_08',
    id: 'Q11:SECTION_56',
    action: '穿井',
    text: '壬日忌開渠不註宜穿井',
    q11Title: '開渠穿井',
    q11Ji: '壬日止忌開渠',
    q10Folio: '74a',
    q11Folio: '21b',
    viTri: 1 + '夘日忌穿井不註宜開渠'.length,
  },
  {
    pc: 'Q10:PHO_CHU_09',
    id: 'Q11:SECTION_22',
    action: '出師',
    text: '巳日忌出行不註宜出師遣使',
    q11Title: '出師',
    q11Ji: '忌月破',
    q10Folio: '74a',
    q11Folio: '12a',
    viTri: 1,
  },
  {
    pc: 'Q10:PHO_CHU_09',
    id: 'Q11:SECTION_19',
    action: '遣使',
    text: '巳日忌出行不註宜出師遣使',
    q11Title: '行幸遣使(出行同/)',
    q11Ji: '巳日',
    q10Folio: '74a',
    q11Folio: '11a',
    viTri: 1,
  },
  {
    pc: 'Q10:PHO_CHU_11',
    id: 'Q11:SECTION_34',
    action: '整容',
    text: '丁日忌剃頭亦不註宜整容',
    q11Title: '整容剃頭',
    q11Ji: '丁日每月十二日十五日',
    q10Folio: '74b',
    q11Folio: '15b',
    viTri: 1,
  },
] as const;

const asVet = (value: (typeof cases)[number]): VetPhoChuCoNguonQ10 => ({
  maKhoan: value.pc,
  maMucNguon: value.id,
  lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON',
  viecConDichHan: value.action,
});

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();

describe('D4 Q10 PC08/09/11: five exact ORIGINAL Hán subactivity annotation verbs, source-only', () => {
  it('pins independent Hán Q10/Q11 SHA and each original operation glyph; Vietnamese Q10 T1 in835/PDF842 visually checked', () => {
    for (const [vol, sha] of [
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const bytes = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + vol + '.txt'),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
    }
    const hanQ10 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
      'utf8',
    ).replace(/[¶\s\u3000]/g, '');
    for (const tuple of cases) {
      const clause = DIEU_LE_PHO_CHU_Q10.find((x) => x.ma === tuple.pc)!;
      expect(clause.trangViet).toBe(835);
      expect(clause.trangHan).toEqual([tuple.q10Folio]);
      expect(clause.nguyenVanHan).toContain(tuple.text);
      expect(hanQ10).toContain(tuple.text);
      expect(clause.nguyenVanHan.indexOf(tuple.text)).toBe(tuple.viTri);
      const q11 = layNguyenVanHanMucQ11(tuple.id)!;
      expect(q11.tieuDeHan).toBe(tuple.q11Title);
      expect(q11.trangHanMoDau).toBe(tuple.q11Folio);
      expect(q11.kyHan).toContain(tuple.q11Ji);
    }
    // Original Hán PC08 Q10 writes 夘, Q11 §56 writes 卯.
    expect(cases[0]!.text.startsWith('夘日')).toBe(true);
    expect(cases[0]!.q11Ji.startsWith('卯日')).toBe(true);
    expect(cases[1]!.text.startsWith('壬日')).toBe(true);
    // Q10 PC09 targets two DISTINCT original Q11 sections, not an alias.
    expect(cases[2]!.id).toBe('Q11:SECTION_22');
    expect(cases[3]!.id).toBe('Q11:SECTION_19');
  });

  it('five hand-independent originals have a direct source token, exact Q11 subactivity scope, and ZERO date/annotation authorization', () => {
    const proofs = cases.map((value) => {
      const vet = asVet(value);
      kiemTraVetThaoTacGocQ10(vet);
      const proof = timChuThaoTacNguonQ10(vet)!;
      expect(proof, JSON.stringify(vet)).not.toBeNull();
      expect(proof).toMatchObject({
        maKhoan: value.pc,
        maMucNguon: value.id,
        lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON',
        viecConDichHan: value.action,
        chuThaoTacHan: value.text,
        viTriTrongKhoan: value.viTri,
        trangHanNguon: [value.q10Folio],
        phamVi: 'CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG',
        duocPhepPhoChu: false,
      });
      expect(proof).not.toHaveProperty('ngayTot');
      expect(proof).not.toHaveProperty('duocKetLuanNgay');
      expect(proof).not.toHaveProperty('coPhepBoChuNen');
      return vet;
    });
    expect(kiemTraChuNguonCuaCacThaoTacQ10(proofs)).toHaveLength(5);
  });

  it('ALL wrong target, missing subaction, non-source reason, alias/borrowed PC, or fake operation fails closed', () => {
    let rejects = 0;
    for (const value of cases) {
      const valid = asVet(value);
      const allBad: VetPhoChuCoNguonQ10[] = (
        [
          { ...valid, maMucNguon: 'Q11:SECTION_72' },
          { ...valid, maMucNguon: 'Q11:SECTION_74' },
          { ...valid, maKhoan: 'Q10:PHO_CHU_23' },
          { ...valid, maKhoan: 'Q10:PHO_CHU_07' },
          { ...valid, viecConDichHan: undefined },
          { ...valid, viecConDichHan: '整容' },
          { ...valid, viecConDichHan: '穿井' },
          { ...valid, viecConDichHan: '開渠' },
          { ...valid, viecConDichHan: '遣使' },
          { ...valid, viecConDichHan: '出師' },
          { ...valid, lyDo: 'GIU_CHU_NEN_UU_TIEN' },
        ] satisfies VetPhoChuCoNguonQ10[]
      ).filter(
        (bad) =>
          !cases.some(
            (pair) =>
              pair.pc === bad.maKhoan &&
              pair.id === bad.maMucNguon &&
              pair.action === bad.viecConDichHan &&
              bad.lyDo === 'LUOC_CHU_NEN_KHI_KY_NGUON',
          ),
      );
      for (const bad of allBad) {
        expect(timChuThaoTacNguonQ10(bad)).toBeNull();
        expect(() => kiemTraVetThaoTacGocQ10(bad)).toThrow();
        expect(kiemTraChuNguonCuaCacThaoTacQ10([bad])).toEqual([]);
        rejects++;
      }
      // Missing subactivity cannot guess one PC08 branch from heading §56.
      const noScope = { maKhoan: value.pc, maMucNguon: value.id, lyDo: valid.lyDo };
      expect(timChuThaoTacNguonQ10(noScope)).toBeNull();
    }
    expect(rejects).toBeGreaterThanOrEqual(40);
    expect(
      timChuThaoTacNguonQ10({
        maKhoan: 'Q10:PHO_CHU_08',
        maMucNguon: 'Q11:SECTION_56',
        lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON',
        viecConDichHan: '穿井',
      })?.chuThaoTacHan,
    ).toBe('壬日忌開渠不註宜穿井');
  });

  it('empty forged subactivity is never permitted to borrow a PC07 Q11 lexical source', () => {
    const forged = {
      maKhoan: 'Q10:PHO_CHU_07',
      maMucNguon: 'Q11:SECTION_02',
      lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON' as const,
      viecConDichHan: '' as never,
    };
    expect(timChuThaoTacNguonQ10(forged)).toBeNull();
    expect(() => kiemTraVetThaoTacGocQ10(forged)).toThrow();
    expect(
      timChuThaoTacNguonQ10({
        maKhoan: forged.maKhoan,
        maMucNguon: forged.maMucNguon,
        lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON',
      })?.duocPhepPhoChu,
    ).toBe(false);
  });

  it('rejects borrowed source operation text across unrelated original Q11 headings for established PCs', () => {
    const fixed: readonly (readonly [string, readonly string[], string])[] = [
      ['Q10:PHO_CHU_02', ['Q11:SECTION_12', 'Q11:SECTION_13'], 'GIU_CHU_NEN_UU_TIEN'],
      ['Q10:PHO_CHU_03', ['Q11:SECTION_40', 'Q11:SECTION_41'], 'GIU_CHU_NEN_UU_TIEN'],
      [
        'Q10:PHO_CHU_06',
        [
          'Q11:SECTION_28',
          'Q11:SECTION_31',
          'Q11:SECTION_49',
          'Q11:SECTION_50',
          'Q11:SECTION_51',
          'Q11:SECTION_52',
          'Q11:SECTION_53',
          'Q11:SECTION_54',
        ],
        'CAT_THAN_KHOAN_06_KHONG_CHU_KY',
      ],
      ['Q10:PHO_CHU_07', ['Q11:SECTION_02', 'Q11:SECTION_03'], 'LUOC_CHU_NEN_KHI_KY_NGUON'],
      ['Q10:PHO_CHU_10', ['Q11:SECTION_15'], 'LUOC_CHU_NEN_KHI_KY_NGUON'],
      ['Q10:PHO_CHU_13', ['Q11:SECTION_08', 'Q11:SECTION_10'], 'LUOC_CHU_NEN_KHI_KY_NGUON'],
      ['Q10:PHO_CHU_14', ['Q11:SECTION_09'], 'LUOC_CHU_NEN_KHI_KY_NGUON'],
    ];
    let valid = 0,
      invalid = 0;
    for (const [pc, allowed, reason] of fixed) {
      for (let n = 1; n <= 73; n++) {
        const id = 'Q11:SECTION_' + String(n).padStart(2, '0');
        const vet = { maKhoan: pc, maMucNguon: id, lyDo: reason } as VetPhoChuCoNguonQ10;
        const proof = timChuThaoTacNguonQ10(vet);
        if (allowed.includes(id)) {
          expect(proof, JSON.stringify(vet)).not.toBeNull();
          expect(proof?.duocPhepPhoChu).toBe(false);
          valid++;
        } else {
          expect(proof, JSON.stringify(vet)).toBeNull();
          expect(() => kiemTraVetThaoTacGocQ10(vet)).toThrow();
          invalid++;
        }
      }
    }
    expect(valid).toBe(18);
    expect(invalid).toBe(7 * 73 - 18);
  });

  it('cross-checks five lexical witnesses against existing ONE Q10/Q11 source bundle, 29 real dates, never skips the balance gate', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    let matched = 0,
      unmatched = 0;
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2026-03-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(
        date,
        'Asia/Ho_Chi_Minh',
        calendar,
        { tinh: spy },
        rules,
      );
      const scopeRows = b.lienHePhamViQ10Q11;
      const dayRows = b.lienHeNgayCanChiQ10Q11;
      const targets = [
        ...scopeRows.map((row) => ({
          maKhoan: row.maKhoanQ10,
          maMucNguon: row.maMucNguonQ11,
          viecConDichHan: row.viecConDichKhongChuNenHan,
          ketQua: row.ketQuaDieuKienNguon,
        })),
        ...dayRows
          .filter(
            (row) => row.maKhoanQ10 === 'Q10:PHO_CHU_09' || row.maKhoanQ10 === 'Q10:PHO_CHU_11',
          )
          .map((row) => ({
            maKhoan: row.maKhoanQ10,
            maMucNguon: row.maMucDichQ11,
            viecConDichHan: row.viecConDichKhongChuNenHan,
            ketQua: row.ketQuaDieuKienNgayNguon,
          })),
      ];
      expect(targets).toHaveLength(5);
      for (const original of targets) {
        const proof = timChuThaoTacNguonQ10({
          maKhoan: original.maKhoan,
          maMucNguon: original.maMucNguon,
          lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON',
          viecConDichHan: original.viecConDichHan as ViecConKhongChuNenQ10,
        })!;
        expect(proof).toBeDefined();
        expect(proof.duocPhepPhoChu).toBe(false);
        expect(['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU']).toContain(
          original.ketQua,
        );
        if (original.ketQua === 'KHOP_DIEU_KIEN') matched++;
        if (original.ketQua === 'KHONG_KHOP_DIEU_KIEN') unmatched++;
      }
      expect(b.q11.theoMuc).toHaveLength(73);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
      expect(b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.duocQuyetDinhChuNenKy).toBe(
        false,
      );
    }
    expect(spy).toHaveBeenCalledTimes(29);
    expect(matched).toBeGreaterThan(0);
    expect(unmatched).toBeGreaterThan(0);
  }, 90000);

  it('Q11 independent §34 grooming Ji fixed 丁 day and PC08 source scopes are NOT a global bad-day claim', () => {
    expect(layNguyenVanHanMucQ11('Q11:SECTION_34')!.kyHan).toContain('丁日');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_56')!.kyHan).toContain('卯日止忌穿井');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_56')!.kyHan).toContain('壬日止忌開渠');
    expect(DiaChi.MAO).toBe('MAO');
    expect(TietKhi.LAP_XUAN).toBeDefined();
    for (const c of cases) {
      expect(timChuThaoTacNguonQ10(asVet(c))?.duocPhepPhoChu).toBe(false);
    }
  });
});
