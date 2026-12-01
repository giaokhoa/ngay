import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { MaYeuTo } from './domain/factor-code';
import { TinhYeuToNgayService } from './factors.service';
import { DINH_NGHIA_BAT_TUONG } from './bat-tuong-definition';
import {
  BANG_12_THANG_BAT_TUONG_HAN_Q4,
  SAI_KHAC_BAT_TUONG_Q4,
  HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET,
  nguonBatTuongQ4ChuaDuPhepNoiNen,
  lapGioiHanNguonBatTuongQ4TheoNgay,
  NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4,
  kiemTraBang12ThangBatTuongHanQ4,
  laBatTuongNhungKhongDuocSuDungQ4,
} from './q4-bat-tuong-12-original-han-months';

const raw = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_004.txt'),
  'utf8',
);
const original = raw.split('○厯例曰隂陽不將者¶')[1]!.split('○考原曰')[0]!;
const text = original.replace(/<pb:[^>]+>/g, '').replace(/¶|\n|\u3000/g, '');
const months = [
  '正月',
  '二月',
  '三月',
  '四月',
  '五月',
  '六月',
  '七月',
  '八月',
  '九月',
  '十月',
  '十一月',
  '十二月',
];
const counts = [13, 12, 13, 13, 12, 13, 12, 13, 12, 12, 13, 12];
const factors = new TinhYeuToNgayService();

describe('D2.2 Q4 陰陽不將: full 12-month Hán original Lịch lệ, 150 rows + two exceptions', () => {
  it('exact pinned archive and all 12 original Hán month strings, in sequence, not generated from production translation', () => {
    expect(createHash('sha256').update(raw).digest('hex')).toBe(
      'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae',
    );
    expect(BANG_12_THANG_BAT_TUONG_HAN_Q4).toHaveLength(12);
    expect(kiemTraBang12ThangBatTuongHanQ4()).toEqual([]);
    expect(text).toBe(
      BANG_12_THANG_BAT_TUONG_HAN_Q4.map((row) => row.thangHan + row.chuCanChiHanGoc).join(''),
    );
    expect(BANG_12_THANG_BAT_TUONG_HAN_Q4.map((row) => row.thangHan)).toEqual(months);
    expect(BANG_12_THANG_BAT_TUONG_HAN_Q4.map((row) => row.soCap)).toEqual(counts);
    expect(counts.reduce((sum, x) => sum + x, 0)).toBe(150);
    expect(raw).toContain('<pb:KR3g0051_WYG_004-53a>¶');
    expect(raw).toContain('<pb:KR3g0051_WYG_004-53b>¶');
  });

  it('preserves Hán 八月癸己 PRINTED discrepancy and Vietnamese Tập I p358 Quý Tị as an explicit editorial reconciliation', () => {
    const rawAugust = BANG_12_THANG_BAT_TUONG_HAN_Q4[7]!;
    expect(rawAugust.thangHan).toBe('八月');
    expect(rawAugust.chuCanChiHanGoc).toContain('癸己');
    expect(rawAugust.chuCanChiHanGoc).not.toContain('癸巳');
    expect(SAI_KHAC_BAT_TUONG_Q4).toMatchObject({
      thangHan: '八月',
      chuHanGoc: '癸己',
      chuHanDoiChieuViet: '癸巳',
      banViet: 'Quý Tị',
      trangInViet: 358,
      trangPdfViet: 365,
      folioHan: 'WYG_004-53b',
      duocPhepKetLuanNgay: false,
    });
    const vietnameseRow = DINH_NGHIA_BAT_TUONG.tapCanChiNgayTheoChiThang[DiaChi.DAU];
    expect(vietnameseRow).toContainEqual({ can: ThienCan.QUY, chi: DiaChi.TI });
    expect(vietnameseRow).not.toContainEqual({ can: ThienCan.QUY, chi: DiaChi.TY });
  });

  it('Vietnamese Tập I p358/PDF365 additionally has Canh Thìn + Canh Ngọ, absent from pinned Hán 八月', () => {
    const august = BANG_12_THANG_BAT_TUONG_HAN_Q4[7]!;
    expect(august.soCap).toBe(13);
    expect(august.chuCanChiHanGoc).not.toContain('庚辰');
    expect(august.chuCanChiHanGoc).not.toContain('庚午');
    expect(HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET).toMatchObject({
      thangHan: '八月',
      chiThang: DiaChi.DAU,
      trangInViet: 358,
      trangPdfViet: 365,
      folioHanThieu: 'WYG_004-53b',
      duocPhepKetLuanNgay: false,
    });
    expect(
      HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET.canChiViet.map((row) => row.tenViet),
    ).toEqual(['Canh Thìn', 'Canh Ngọ']);
    expect(DINH_NGHIA_BAT_TUONG.tapCanChiNgayTheoChiThang[DiaChi.DAU]).toHaveLength(15);
    expect(DINH_NGHIA_BAT_TUONG.tapCanChiNgayTheoChiThang[DiaChi.DAU].slice(-2)).toEqual([
      { can: ThienCan.CANH, chi: DiaChi.THIN },
      { can: ThienCan.CANH, chi: DiaChi.NGO },
    ]);
    expect(nguonBatTuongQ4ChuaDuPhepNoiNen(DiaChi.DAU, ThienCan.CANH, DiaChi.THIN)).toBe(
      'HAI_CAP_BAN_VIET_THIEU_HAN',
    );
    expect(nguonBatTuongQ4ChuaDuPhepNoiNen(DiaChi.DAU, ThienCan.CANH, DiaChi.NGO)).toBe(
      'HAI_CAP_BAN_VIET_THIEU_HAN',
    );
    expect(nguonBatTuongQ4ChuaDuPhepNoiNen(DiaChi.DAU, ThienCan.QUY, DiaChi.TI)).toBe(
      'CHU_HAN_KHONG_THANH_CAN_CHI',
    );
  });

  it('source explicitly says 唯六月戊午為逐陣不可用 despite 六月戊午 listed in the Bất Tương table', () => {
    expect(raw).toContain(NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4.trichHan);
    expect(NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4).toMatchObject({
      thangHan: '六月',
      chiThang: DiaChi.MUI,
      canNgay: ThienCan.MAU,
      chiNgay: DiaChi.NGO,
      phamVi: 'BANG_CO_MAU_NGO_NHUNG_NGUON_CAM_SU_DUNG',
      trangInViet: 358,
      trangPdfViet: 365,
      folioHan: 'WYG_004-54a',
      duocPhepKetLuanNgay: false,
    });
    expect(DINH_NGHIA_BAT_TUONG.tapCanChiNgayTheoChiThang[DiaChi.MUI]).toContainEqual({
      can: ThienCan.MAU,
      chi: DiaChi.NGO,
    });
    expect(laBatTuongNhungKhongDuocSuDungQ4(DiaChi.MUI, ThienCan.MAU, DiaChi.NGO)).toBe(true);
    expect(nguonBatTuongQ4ChuaDuPhepNoiNen(DiaChi.MUI, ThienCan.MAU, DiaChi.NGO)).toBe(
      'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG',
    );
    expect(laBatTuongNhungKhongDuocSuDungQ4(DiaChi.TI, ThienCan.MAU, DiaChi.NGO)).toBe(false);
    expect(laBatTuongNhungKhongDuocSuDungQ4(DiaChi.MUI, ThienCan.BINH, DiaChi.NGO)).toBe(false);
  });

  it('720 month×CanChi factor checks agree with Hán original ledger, including ambiguous one-glyph correction only', () => {
    let positive = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      const source = BANG_12_THANG_BAT_TUONG_HAN_Q4.find((row) => row.chiThang === month)!;
      const known = new Set(
        DINH_NGHIA_BAT_TUONG.tapCanChiNgayTheoChiThang[month].map((x) => x.can + ':' + x.chi),
      );
      expect(known.size).toBe(source.soCap + (month === DiaChi.DAU ? 2 : 0));
      for (let n = 0; n < 60; n++) {
        const day = {
          can: THIEN_CAN_THEO_THU_TU[n % 10]!,
          chi: DIA_CHI_THEO_THU_TU[n % 12]!,
        };
        const match = known.has(day.can + ':' + day.chi);
        const available = factors
          .tinh({
            chiThang: month,
            canNgay: day.can,
            chiNgay: day.chi,
            dangThoVuong: false,
          })
          .some((x) => x.ma === MaYeuTo.BAT_TUONG);
        expect(available).toBe(match);
        if (available) positive++;
      }
    }
    expect(positive).toBe(152);
  }, 30000);

  it('fails closed on swapped month rows, missing May/JUNE exception, manipulated bilingual witness and extra original entry', () => {
    const originalTable = DINH_NGHIA_BAT_TUONG;
    const jan = originalTable.tapCanChiNgayTheoChiThang[DiaChi.DAN];
    const jun = originalTable.tapCanChiNgayTheoChiThang[DiaChi.MUI];
    const newMonth = (patch: Record<string, unknown>) => ({
      ...originalTable,
      tapCanChiNgayTheoChiThang: {
        ...originalTable.tapCanChiNgayTheoChiThang,
        ...patch,
      },
    });
    const bad = [
      newMonth({ [DiaChi.DAN]: [...jan].reverse() }),
      newMonth({
        [DiaChi.MUI]: jun.filter((x) => !(x.can === ThienCan.MAU && x.chi === DiaChi.NGO)),
      }),
      newMonth({ [DiaChi.DAU]: [...originalTable.tapCanChiNgayTheoChiThang[DiaChi.DAU]].slice(1) }),
      newMonth({ [DiaChi.MUI]: [...jun, jun[0]] }),
      {
        ...originalTable,
        nguon: [{ ...originalTable.nguon[0]!, trang: 357 }, originalTable.nguon[1]!],
      },
      {
        ...originalTable,
        nguon: [originalTable.nguon[0]!, { ...originalTable.nguon[1]!, daXacMinh: false }],
      },
    ];
    for (const table of bad) {
      expect(kiemTraBang12ThangBatTuongHanQ4(table as typeof originalTable).length).toBeGreaterThan(
        0,
      );
    }
  });

  it('exposes each of four excluded Q11 §27 Bất Tương cells with actual Hán/Viet source labels and NEVER a Yi verdict', () => {
    const witnesses = [
      [
        DiaChi.MUI,
        ThienCan.MAU,
        DiaChi.NGO,
        'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG',
        'Mậu Ngọ',
        'WYG_004-54a',
        '惟六月戊午為逐陣不可用',
      ],
      [
        DiaChi.DAU,
        ThienCan.QUY,
        DiaChi.TI,
        'CHU_HAN_KHONG_THANH_CAN_CHI',
        'Quý Tị',
        'WYG_004-53b',
        '癸己',
      ],
      [
        DiaChi.DAU,
        ThienCan.CANH,
        DiaChi.THIN,
        'HAI_CAP_BAN_VIET_THIEU_HAN',
        'Canh Thìn',
        'WYG_004-53b',
        null,
      ],
      [
        DiaChi.DAU,
        ThienCan.CANH,
        DiaChi.NGO,
        'HAI_CAP_BAN_VIET_THIEU_HAN',
        'Canh Ngọ',
        'WYG_004-53b',
        null,
      ],
    ] as const;
    for (const [month, can, chi, reason, vietnamese, folio, han] of witnesses) {
      const witness = lapGioiHanNguonBatTuongQ4TheoNgay(month, can, chi, false);
      expect(witness).toMatchObject({
        maMucNguon: 'Q11:SECTION_27',
        maYeuTo: 'BAT_TUONG',
        chiThangTheoTiet: month,
        canNgay: can,
        chiNgay: chi,
        maLyDo: reason,
        chuBanHan: han,
        chuBanViet: vietnamese,
        folioHan: folio,
        trangInViet: 358,
        trangPdfViet: 365,
        tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN',
        duocPhepNoiNen: false,
        duocKetLuanNgay: false,
      });
      expect(lapGioiHanNguonBatTuongQ4TheoNgay(month, can, chi, true)).toBeNull();
      expect(witness).not.toHaveProperty('ngayTot');
      expect(witness).not.toHaveProperty('ngayXau');
    }
    expect(
      lapGioiHanNguonBatTuongQ4TheoNgay(DiaChi.DAU, ThienCan.GIAP, DiaChi.DAN, false),
    ).toBeNull();
  });

  it('source identity alone never creates a whole-day Xi/Ji oracle or bypasses Q10 PC30', () => {
    expect(BANG_12_THANG_BAT_TUONG_HAN_Q4.every((x) => x.duocPhepKetLuanNgay === false)).toBe(true);
    expect(SAI_KHAC_BAT_TUONG_Q4.duocPhepKetLuanNgay).toBe(false);
    expect(NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4.duocPhepKetLuanNgay).toBe(false);
    expect(BANG_12_THANG_BAT_TUONG_HAN_Q4).not.toHaveProperty('ngayTot');
    expect(BANG_12_THANG_BAT_TUONG_HAN_Q4).not.toHaveProperty('ngayXau');
  });
});
