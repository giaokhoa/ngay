import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { LoaiNguon } from './source-reference';
import {
  BANG_60_CAP_TUONG_CHU_Q33,
  danhSach60CanChi,
  kiemTraBang60CapQ33,
  traCapTuongChuTrongBangQ33,
  type CapBangXungTuongChuQ33,
} from './hiep-ky-q33-60-tuong-chu-pairs';

function altered(index: number, patch: Partial<CapBangXungTuongChuQ33>) {
  const rows = BANG_60_CAP_TUONG_CHU_Q33.map((x) => ({ ...x }));
  rows[index] = { ...rows[index]!, ...patch };
  return rows;
}

describe('Q33 60 source-table rows read directly from Tập II printed pp739–740', () => {
  it('covers 60 unique originals and destinations, and both printed-page totals are exact', () => {
    expect(BANG_60_CAP_TUONG_CHU_Q33).toHaveLength(60);
    expect(BANG_60_CAP_TUONG_CHU_Q33.filter((x) => x.trangInViet === 739)).toHaveLength(28);
    expect(BANG_60_CAP_TUONG_CHU_Q33.filter((x) => x.trangInViet === 740)).toHaveLength(32);
    const allNames = danhSach60CanChi();
    expect(new Set(allNames).size).toBe(60);
    expect(new Set(BANG_60_CAP_TUONG_CHU_Q33.map((x) => x.namSinhCanChi))).toEqual(
      new Set(allNames),
    );
    expect(new Set(BANG_60_CAP_TUONG_CHU_Q33.map((x) => x.canChiDuocNeuLaKi))).toEqual(
      new Set(allNames),
    );
    expect(kiemTraBang60CapQ33()).toEqual([]);
  });

  it('runtime audit pins exact 60 ordered source rows, not only branch opposition', () => {
    expect(kiemTraBang60CapQ33()).toEqual([]);
    // Can Chi and opposite branch remain valid; the source evidence changed.
    const changed = altered(0, { canChiDuocNeuLaKi: 'Canh Ngọ' });
    expect(kiemTraBang60CapQ33(changed)).toContain(
      'Fingerprint 60 cặp tương chủ Q33 đã thay đổi so với bản Việt đã chép',
    );
    expect(kiemTraBang60CapQ33(BANG_60_CAP_TUONG_CHU_Q33.slice().reverse())).toContain(
      'Fingerprint 60 cặp tương chủ Q33 đã thay đổi so với bản Việt đã chép',
    );
  });

  it('locks the 60 manually transcribed rows in printed column order against silent edits', () => {
    const text = BANG_60_CAP_TUONG_CHU_Q33.map(
      (row) => row.namSinhCanChi + '>' + row.canChiDuocNeuLaKi,
    ).join('\n');
    expect(createHash('sha256').update(text, 'utf8').digest('hex')).toBe(
      'cfc18c7c443e89ebee892ca4751bbfe3a44e0115b30deaffef50cce5fd9ca221',
    );
  });

  it('preserves literal counterexamples from page 739 rather than computes a generic Can Chi rule', () => {
    const rows: readonly (readonly [string, string])[] = [
      ['Giáp Tý', 'Mậu Ngọ'],
      ['Ất Sửu', 'Kỷ Mùi'],
      ['Bính Dần', 'Giáp Thân'],
      ['Mậu Thìn', 'Canh Tuất'],
      ['Giáp Tuất', 'Nhâm Thìn'],
      ['Bính Tý', 'Canh Ngọ'],
      ['Nhâm Ngọ', 'Giáp Tý'],
      ['Quý Mùi', 'Ất Sửu'],
      ['Giáp Thân', 'Mậu Dần'],
      ['Bính Tuất', 'Mậu Thìn'],
      ['Giáp Ngọ', 'Mậu Tý'],
      ['Đinh Dậu', 'Ất Mão'],
    ];
    for (const [original, k] of rows) {
      expect(traCapTuongChuTrongBangQ33(original, k)).toMatchObject({
        loai: 'CO_CAP_TRONG_VAN_BAN_Q33',
        duocPhepKetLuanNgay: false,
        dong: {
          namSinhCanChi: original,
          canChiDuocNeuLaKi: k,
          trangInViet: 739,
          trangPdfViet: 742,
        },
      });
    }
  });

  it('preserves page 740 left/right source rows and does not guess any arithmetic scoring', () => {
    const rows: readonly (readonly [string, string])[] = [
      ['Mậu Tý', 'Bính Ngọ'],
      ['Kỷ Sửu', 'Đinh Mùi'],
      ['Canh Dần', 'Nhâm Thân'],
      ['Nhâm Thìn', 'Bính Tuất'],
      ['Giáp Thìn', 'Nhâm Tuất'],
      ['Ất Tị', 'Quý Hợi'],
      ['Mậu Thân', 'Canh Dần'],
      ['Nhâm Tý', 'Giáp Ngọ'],
      ['Mậu Tuất', 'Canh Thìn'],
      ['Kỷ Hợi', 'Tân Tị'],
      ['Nhâm Dần', 'Bính Thân'],
      ['Giáp Dần', 'Mậu Thân'],
      ['Mậu Ngọ', 'Bính Tý'],
      ['Quý Hợi', 'Đinh Tị'],
    ];
    for (const [original, k] of rows) {
      expect(traCapTuongChuTrongBangQ33(original, k)).toMatchObject({
        loai: 'CO_CAP_TRONG_VAN_BAN_Q33',
        duocPhepKetLuanNgay: false,
        dong: {
          namSinhCanChi: original,
          canChiDuocNeuLaKi: k,
          trangInViet: 740,
          trangPdfViet: 743,
        },
      });
    }
  });

  it('a source lookup match never becomes a good/bad date, and absence never proves safe', () => {
    const positive = traCapTuongChuTrongBangQ33('Giáp Tý', 'Mậu Ngọ');
    expect(positive.loai).toBe('CO_CAP_TRONG_VAN_BAN_Q33');
    expect(positive.duocPhepKetLuanNgay).toBe(false);
    expect(positive).not.toHaveProperty('ngayTot');
    expect(positive).not.toHaveProperty('ngayXau');
    expect(positive).not.toHaveProperty('nenKy');

    const negative = traCapTuongChuTrongBangQ33('Giáp Tý', 'Canh Ngọ');
    expect(negative).toEqual({
      loai: 'KHONG_TIM_THAY_CAP_TRONG_BANG_Q33',
      duocPhepKetLuanNgay: false,
    });
    expect(negative).not.toHaveProperty('duocChon');

    const invalid = traCapTuongChuTrongBangQ33('Giáp Mão', 'Mậu Ngọ');
    expect(invalid).toEqual({
      loai: 'CAN_CHI_KHONG_HOP_LE',
      duocPhepKetLuanNgay: false,
    });
  });

  it('audits all 60 branch oppositions as an independent structural invariant', () => {
    const chi = [
      'Tý',
      'Sửu',
      'Dần',
      'Mão',
      'Thìn',
      'Tị',
      'Ngọ',
      'Mùi',
      'Thân',
      'Dậu',
      'Tuất',
      'Hợi',
    ] as const;
    for (const row of BANG_60_CAP_TUONG_CHU_Q33) {
      const origin = row.namSinhCanChi.split(' ')[1]!;
      const k = row.canChiDuocNeuLaKi.split(' ')[1]!;
      expect(
        (chi.indexOf(k as (typeof chi)[number]) -
          chi.indexOf(origin as (typeof chi)[number]) +
          12) %
          12,
      ).toBe(6);
      expect(row.duocPhepKetLuanNgay).toBe(false);
      expect(row.phamVi).toBe('CAC_CAP_MENH_CAN_CHI_KI_GHI_TRONG_SACH');
    }
  });

  it('all 60 source citations are scoped to Q33 Vietnamese book and printed page, not fabricated Han', () => {
    for (const row of BANG_60_CAP_TUONG_CHU_Q33) {
      expect(row.trangPdfViet).toBe(row.trangInViet + 3);
      expect(row.thamChieu).toMatchObject({
        loaiNguon: LoaiNguon.BAN_VIET,
        tap: 2,
        quyen: 33,
        trang: row.trangInViet,
        daXacMinh: true,
      });
      expect(row.thamChieu.ghiChu).toContain('đã đối chiếu từng cặp');
      expect(row.doiChieuHan).not.toBeNull();
      expect(row.thamChieuHan).toMatchObject({
        loaiNguon: LoaiNguon.HAN_BAN,
        quyen: 33,
        muc: '論相主',
        daXacMinh: true,
      });
      expect(row.thamChieu.ghiChu).not.toContain('đã chốt Hán');
    }
  });

  it('stops a fabricated source-table promotion, wrong-page citation or non-opposing row', () => {
    const a = BANG_60_CAP_TUONG_CHU_Q33[0]!;
    for (const rows of [
      BANG_60_CAP_TUONG_CHU_Q33.slice(1),
      altered(1, { namSinhCanChi: a.namSinhCanChi }),
      altered(0, { canChiDuocNeuLaKi: 'Mậu Tý' }),
      altered(0, { duocPhepKetLuanNgay: true as never }),
      altered(0, { trangInViet: 740, trangPdfViet: 743 }),
      altered(0, { thamChieu: { ...a.thamChieu, loaiNguon: LoaiNguon.HAN_BAN } }),
      altered(0, { thamChieu: { ...a.thamChieu, trang: 740 } }),
      altered(0, { namSinhCanChi: 'Giáp Mão' }),
    ]) {
      expect(kiemTraBang60CapQ33(rows).length).toBeGreaterThan(0);
    }
  });

  it('reading a source table is not a complete-year selection oracle for 60/60 rows', () => {
    for (const row of BANG_60_CAP_TUONG_CHU_Q33) {
      const lookup = traCapTuongChuTrongBangQ33(row.namSinhCanChi, row.canChiDuocNeuLaKi);
      expect(lookup.loai).toBe('CO_CAP_TRONG_VAN_BAN_Q33');
      expect(lookup.duocPhepKetLuanNgay).toBe(false);
      if (lookup.loai === 'CO_CAP_TRONG_VAN_BAN_Q33') {
        expect(lookup.dong.thamChieu.ghiChu).toContain('đã đối chiếu từng cặp');
        expect(lookup.dong.doiChieuHan?.trichHan).toContain('忌');
      }
    }
  });
});
