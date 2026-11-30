import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import {
  BANG_60_TUONG_CHU_HAN_Q33,
  chuyenChuCanChiTuVietSangHanQ33,
  timDungDongHanTheoCapQ33,
} from './hiep-ky-q33-60-han-witness';
import { BANG_60_CAP_TUONG_CHU_Q33, kiemTraBang60CapQ33 } from './hiep-ky-q33-60-tuong-chu-pairs';
import { LoaiNguon } from './source-reference';

/**
 * Verifies 60 ORIGINAL Hán entries in actual pinned source archive, not
 * calculated expected rows from the same Vietnamese transcript.
 */
const ARCHIVE = resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_032.txt');

function extractHanOriginal(): Array<{
  folio: string;
  canChiMenhHan: string;
  canChiKiHan: string;
  trichHan: string;
}> {
  const raw = readFileSync(ARCHIVE, 'utf8');
  const rows: ReturnType<typeof extractHanOriginal> = [];
  let folio = '';
  for (const line of raw.split(/\r?\n/)) {
    const page = /^<pb:KR3g0051_(WYG_032-\d+[ab])>¶/.exec(line);
    if (page) {
      folio = page[1]!;
    }
    if (!['WYG_032-38b', 'WYG_032-39a', 'WYG_032-39b'].includes(folio)) {
      continue;
    }
    const pattern =
      /([甲乙丙丁戊己庚辛壬癸][子丑寅夘辰巳午未申酉戌亥])忌([甲乙丙丁戊己庚辛壬癸][子丑寅夘辰巳午未申酉戌亥])/g;
    for (const match of line.matchAll(pattern)) {
      rows.push({
        folio,
        canChiMenhHan: match[1]!,
        canChiKiHan: match[2]!,
        trichHan: match[0],
      });
    }
  }
  return rows;
}

describe('Q33 exact Hán original 60 rows WYG_032-38b..39b, independently pinned', () => {
  it('the archived Kanripo book file is BYTE-EXACT the manifest Q33 SHA256', () => {
    const raw = readFileSync(ARCHIVE);
    const digest = createHash('sha256').update(raw).digest('hex');
    expect(digest).toBe('adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87');
    expect(digest).toBe(HAN_CORPUS_MANIFEST.find((x) => x.quyen === 33)?.sha256);
    expect(HAN_CORPUS_MANIFEST.find((x) => x.quyen === 33)?.tep).toBe('KR3g0051_032.txt');
  });

  it('all 60 Hán pairs and their exact source folios match pinned original rows in original order', () => {
    const exact = extractHanOriginal();
    expect(exact).toHaveLength(60);
    expect(BANG_60_TUONG_CHU_HAN_Q33).toHaveLength(60);
    expect(BANG_60_TUONG_CHU_HAN_Q33).toEqual(exact);
    expect(exact.filter((row) => row.folio === 'WYG_032-38b')).toHaveLength(24);
    expect(exact.filter((row) => row.folio === 'WYG_032-39a')).toHaveLength(24);
    expect(exact.filter((row) => row.folio === 'WYG_032-39b')).toHaveLength(12);
    expect(new Set(exact.map((x) => x.canChiMenhHan)).size).toBe(60);
    expect(new Set(exact.map((x) => x.canChiKiHan)).size).toBe(60);
  });

  it('each Vietnamese original matches a true Hán original pair WITHOUT assuming the same printed order', () => {
    const hanIndex = new Map(BANG_60_TUONG_CHU_HAN_Q33.map((x) => [x.canChiMenhHan, x]));
    expect(hanIndex.size).toBe(60);
    expect(BANG_60_CAP_TUONG_CHU_Q33).toHaveLength(60);
    for (const viet of BANG_60_CAP_TUONG_CHU_Q33) {
      const hanStemBranch = chuyenChuCanChiTuVietSangHanQ33(viet.namSinhCanChi);
      const hanClash = chuyenChuCanChiTuVietSangHanQ33(viet.canChiDuocNeuLaKi);
      const exact = hanIndex.get(hanStemBranch!);
      expect(exact).toBeDefined();
      expect(exact!.canChiKiHan).toBe(hanClash);
      expect(viet.doiChieuHan).toEqual(exact);
      expect(viet.thamChieuHan).toMatchObject({
        loaiNguon: LoaiNguon.HAN_BAN,
        quyen: 33,
        muc: '論相主',
        tenGoc: '論相主',
        daXacMinh: true,
        ghiChu: exact!.folio + ': ' + exact!.trichHan,
      });
      expect(viet.duocPhepKetLuanNgay).toBe(false);
    }
    // In Vietnamese printed order the 11th row is 甲申, not Hán archive's 甲戌:
    // comparing the two arrays by index would falsely reject legitimate text.
    expect(chuyenChuCanChiTuVietSangHanQ33(BANG_60_CAP_TUONG_CHU_Q33[10]!.namSinhCanChi)).toBe(
      '甲申',
    );
    expect(BANG_60_TUONG_CHU_HAN_Q33[10]!.canChiMenhHan).toBe('甲戌');
    expect(kiemTraBang60CapQ33()).toEqual([]);
  });

  it('distinguishes exact glyph 夘 in source from a silently normalized 卯 or a fabricated reading', () => {
    expect(chuyenChuCanChiTuVietSangHanQ33('Đinh Mão')).toBe('丁夘');
    expect(chuyenChuCanChiTuVietSangHanQ33('Quý Mão')).toBe('癸夘');
    expect(chuyenChuCanChiTuVietSangHanQ33('Đinh  Mão')).toBeNull();
    expect(chuyenChuCanChiTuVietSangHanQ33('Giáp Mèo')).toBeNull();
    expect(timDungDongHanTheoCapQ33('Giáp Tý', 'Mậu Ngọ')).toMatchObject({
      folio: 'WYG_032-38b',
      trichHan: '甲子忌戊午',
    });
    expect(timDungDongHanTheoCapQ33('Giáp Tý', 'Bính Ngọ')).toBeNull();
  });

  it('a tampered individual Hán quote, folio or reference fails the source-admission audit', () => {
    const first = BANG_60_CAP_TUONG_CHU_Q33[0]!;
    for (const patch of [
      { doiChieuHan: null },
      { thamChieuHan: null },
      { doiChieuHan: { ...first.doiChieuHan!, trichHan: '甲子忌庚午' } },
      { doiChieuHan: { ...first.doiChieuHan!, folio: 'WYG_032-39b' as never } },
      { thamChieuHan: { ...first.thamChieuHan!, daXacMinh: false } },
      { thamChieuHan: { ...first.thamChieuHan!, muc: '論修方' } },
    ]) {
      const changed = BANG_60_CAP_TUONG_CHU_Q33.map((row, idx) =>
        idx === 0 ? { ...row, ...patch } : row,
      );
      expect(kiemTraBang60CapQ33(changed).join(' ')).toContain('không khớp nguyên chữ Hán');
    }
  });

  it('a Hán-matched pair is still NOT a civil-day Yi/Ji, source existence never allows election', () => {
    for (const row of BANG_60_CAP_TUONG_CHU_Q33) {
      const trace = timDungDongHanTheoCapQ33(row.namSinhCanChi, row.canChiDuocNeuLaKi);
      expect(trace).not.toBeNull();
      expect(row.duocPhepKetLuanNgay).toBe(false);
    }
  });
});
