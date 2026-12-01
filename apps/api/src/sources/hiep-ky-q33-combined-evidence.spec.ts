import { describe, expect, it } from 'vitest';
import { BANG_60_CAP_TUONG_CHU_Q33 } from './hiep-ky-q33-60-tuong-chu-pairs';
import { traDauVetTuongChuQ33 } from './hiep-ky-q33-combined-evidence';

describe('D1/Q33: combined original source lookup is NOT a full good/bad day oracle', () => {
  it('Giáp Tý/Mậu Ngọ is an original 60-row witness only', () => {
    const result = traDauVetTuongChuQ33('Giáp Tý', 'Mậu Ngọ');
    expect(result).toMatchObject({
      trangThai: 'CO_DAU_VET_NGUON_DA_KHOA',
      duocPhepKetLuanNgay: false,
      dongBang60: {
        namSinhCanChi: 'Giáp Tý',
        canChiDuocNeuLaKi: 'Mậu Ngọ',
        trangInViet: 739,
        doiChieuHan: { trichHan: '甲子忌戊午' },
      },
      menhDeTruocBang: [],
    });
    expect(result).not.toHaveProperty('nen');
    expect(result).not.toHaveProperty('ky');
  });

  it('Giáp Tý/Canh Ngọ is absent from 60-row list BUT present in the original preceding statement', () => {
    const result = traDauVetTuongChuQ33('Giáp Tý', 'Canh Ngọ');
    expect(result.trangThai).toBe('CO_DAU_VET_NGUON_DA_KHOA');
    expect(result.dongBang60).toBeNull();
    expect(result.menhDeTruocBang.map((x) => x.id)).toEqual(['Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG']);
    expect(result.menhDeTruocBang[0]!.trichHan).toContain('庚午之類');
    expect(result.duocPhepKetLuanNgay).toBe(false);
  });

  it('Giáp Tý/Giáp Ngọ similarly comes from 天比地衝 not the 60-row list', () => {
    const result = traDauVetTuongChuQ33('Giáp Tý', 'Giáp Ngọ');
    expect(result.trangThai).toBe('CO_DAU_VET_NGUON_DA_KHOA');
    expect(result.dongBang60).toBeNull();
    expect(result.menhDeTruocBang.map((x) => x.id)).toEqual(['Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG']);
    expect(result.menhDeTruocBang[0]!.tenViet).toContain('天比地衝');
    expect(result.duocPhepKetLuanNgay).toBe(false);
  });

  it('Mậu Ngọ/Bính Tý preserves TWO witnesses, with a burial-only scope on the precedent', () => {
    const result = traDauVetTuongChuQ33('Mậu Ngọ', 'Bính Tý');
    expect(result.trangThai).toBe('CO_DAU_VET_NGUON_DA_KHOA');
    expect(result.dongBang60).toMatchObject({
      trangInViet: 740,
      doiChieuHan: { trichHan: '戊午忌丙子' },
    });
    expect(result.menhDeTruocBang.map((x) => x.id)).toEqual([
      'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH',
    ]);
    expect(result.menhDeTruocBang[0]!.phamVi).toBe('RIENG_AN_TANG');
    expect(result.duocPhepKetLuanNgay).toBe(false);
  });

  it('not found in BOTH imported source scopes is unknown, NOT safe', () => {
    const unknown = traDauVetTuongChuQ33('Giáp Tý', 'Canh Tuất');
    expect(unknown).toEqual({
      namSinhCanChi: 'Giáp Tý',
      canChiDangXet: 'Canh Tuất',
      trangThai: 'CHUA_TIM_THAY_DAU_VET_TRONG_PHAM_VI_DA_NHAP',
      dongBang60: null,
      menhDeTruocBang: [],
      duocPhepKetLuanNgay: false,
    });
    expect(unknown).not.toHaveProperty('khongKy');
  });

  it('wrong Can Chi, typo, wrong Unicode stem or impossible stem-branch pair is invalid', () => {
    const badPairs: readonly (readonly [string, string])[] = [
      ['Giáp Mão', 'Canh Ngọ'],
      ['Giáp  Tý', 'Mậu Ngọ'],
      ['甲子', '戊午'],
      ['Giáp Tý', 'Canh Mão'],
      ['', 'Mậu Ngọ'],
    ];
    for (const [person, compared] of badPairs) {
      const response = traDauVetTuongChuQ33(person, compared);
      expect(response.trangThai).toBe('CAN_CHI_KHONG_HOP_LE');
      expect(response.duocPhepKetLuanNgay).toBe(false);
      expect(response.dongBang60).toBeNull();
      expect(response.menhDeTruocBang).toEqual([]);
    }
  });

  it('reverse of a directional printed source row is NOT a claim about the reverse relation', () => {
    const forward = traDauVetTuongChuQ33('Giáp Tý', 'Mậu Ngọ');
    const reverse = traDauVetTuongChuQ33('Mậu Ngọ', 'Giáp Tý');
    expect(forward.trangThai).toBe('CO_DAU_VET_NGUON_DA_KHOA');
    expect(reverse.trangThai).toBe('CHUA_TIM_THAY_DAU_VET_TRONG_PHAM_VI_DA_NHAP');
    expect(reverse.duocPhepKetLuanNgay).toBe(false);
  });

  it('all 60 Hán–Việt source rows remain available, zero are promoted to a full-day verdict', () => {
    const seen = new Set<string>();
    for (const pair of BANG_60_CAP_TUONG_CHU_Q33) {
      const row = traDauVetTuongChuQ33(pair.namSinhCanChi, pair.canChiDuocNeuLaKi);
      expect(row.trangThai).toBe('CO_DAU_VET_NGUON_DA_KHOA');
      expect(row.dongBang60?.thamChieuHan?.daXacMinh).toBe(true);
      expect(row.duocPhepKetLuanNgay).toBe(false);
      seen.add(row.namSinhCanChi);
    }
    expect(seen.size).toBe(60);
  });
});
