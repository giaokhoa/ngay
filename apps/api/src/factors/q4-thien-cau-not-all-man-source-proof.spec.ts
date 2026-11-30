import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { MaYeuTo } from './domain/factor-code';
import { TinhYeuToNgayService } from './factors.service';
import { DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4 } from './q4-shared-position-definitions';
import {
  NGOAI_LE_THIEN_CAU_GOC_Q4,
  kiemTraNgoaiLeThienCauTheoQ4,
} from './q4-thien-cau-not-all-man-source-proof';

const original = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_004.txt'),
);
const han = original.toString('utf8');
function hanFolio(name: string) {
  const part = han.split('<pb:KR3g0051_' + name + '>¶')[1];
  if (!part) throw new Error('No original Hán Q4 folio ' + name);
  return part.split('<pb:KR3g0051_')[0]!;
}

describe('D2.2/Q4 THIÊN CẨU: source says 申建戌日 only, not ALL 滿日', () => {
  it('locks 3 separate original Hán folio witnesses, including explicit anti-generalization note', () => {
    expect(createHash('sha256').update(original).digest('hex')).toBe(
      'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae',
    );
    const ref = NGOAI_LE_THIEN_CAU_GOC_Q4;
    expect(hanFolio(ref.folioBangTen)).toContain(ref.dongBangTen);
    expect(hanFolio(ref.folioGiaiThich)).toContain(ref.trichHanKhongMoRong);
    expect(hanFolio(ref.folioKetLuan)).toContain(ref.trichHanGioiHan);
    expect(ref).toMatchObject({
      ma: MaYeuTo.THIEN_CAU,
      tenHan: '天狗',
      trangViet: 311,
      chiThang: DiaChi.THAN,
      chiNgay: DiaChi.TUAT,
      trucTuongUng: ThapNhiTruc.MAN,
      duocPhepKetLuanNgay: false,
    });
    expect(kiemTraNgoaiLeThienCauTheoQ4()).toEqual([]);
  });

  it('all 12 source months x 60 CanChi dates have ONE real 天狗 position, not every Trực Mãn', () => {
    const service = new TinhYeuToNgayService();
    let exceptional = 0,
      otherMan = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const day = DIA_CHI_THEO_THU_TU[i % 12]!;
        const matched = service
          .tinh({
            chiThang: month,
            chiNgay: day,
            canNgay: ThienCan.GIAP,
            dangThoVuong: false,
          })
          .some((factor) => factor.ma === MaYeuTo.THIEN_CAU);
        const expected = month === DiaChi.THAN && day === DiaChi.TUAT;
        expect(matched).toBe(expected);
        if (matched) {
          exceptional++;
          expect(tinhThapNhiTruc(month, day)).toBe(ThapNhiTruc.MAN);
        } else if (tinhThapNhiTruc(month, day) === ThapNhiTruc.MAN) {
          otherMan++;
        }
      }
    }
    expect(exceptional).toBe(5);
    expect(otherMan).toBe(55);
  });

  it('explicit Hán counterexample Dần month/Thìn day is Mãn but NOT 天狗, leaving Phúc Đức/Thiên Vu intact', () => {
    const factors = new TinhYeuToNgayService().tinh({
      chiThang: DiaChi.DAN,
      chiNgay: DiaChi.THIN,
      canNgay: ThienCan.GIAP,
      dangThoVuong: false,
    });
    const all = new Set(factors.map((f) => f.ma));
    expect(tinhThapNhiTruc(DiaChi.DAN, DiaChi.THIN)).toBe(ThapNhiTruc.MAN);
    expect(all.has(MaYeuTo.PHUC_DUC)).toBe(true);
    expect(all.has(MaYeuTo.THIEN_VU)).toBe(true);
    expect(all.has(MaYeuTo.THIEN_CAU)).toBe(false);
  });

  it('rejects broadened month tables even if Hán reference keeps the same label 天狗', () => {
    const orig = DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4;
    const x = orig.find((row) => row.ma === MaYeuTo.THIEN_CAU)!;
    for (const patch of [
      { chiNgayTheoChiThang: { ...x.chiNgayTheoChiThang, [DiaChi.DAN]: [DiaChi.THIN] } },
      { chiNgayTheoChiThang: { ...x.chiNgayTheoChiThang, [DiaChi.THAN]: [] } },
      {
        chiNgayTheoChiThang: { ...x.chiNgayTheoChiThang, [DiaChi.THAN]: [DiaChi.TUAT, DiaChi.TY] },
      },
      { nguon: [{ ...x.nguon[0]!, trang: 312 }, x.nguon[1]!] },
      { nguon: [x.nguon[0]!, { ...x.nguon[1]!, daXacMinh: false }] },
      { nguon: [x.nguon[0]!, { ...x.nguon[1]!, tenGoc: '天犬' }] },
    ]) {
      const fake = orig.map((row) => (row.ma === MaYeuTo.THIEN_CAU ? { ...row, ...patch } : row));
      expect(kiemTraNgoaiLeThienCauTheoQ4(fake).length).toBeGreaterThan(0);
    }
    expect(kiemTraNgoaiLeThienCauTheoQ4(orig.slice(1))).not.toEqual([]);
  });

  it('does not turn an individual ritual Ji factor into a whole-book auspiciousness verdict', () => {
    expect(NGOAI_LE_THIEN_CAU_GOC_Q4.duocPhepKetLuanNgay).toBe(false);
    expect(NGOAI_LE_THIEN_CAU_GOC_Q4.phamVi).toBe('NGUON_THANG_CHI_RIENG_KHONG_PHAI_MOI_NGAY_MAN');
    expect(NGOAI_LE_THIEN_CAU_GOC_Q4).not.toHaveProperty('ngayTot');
    expect(NGOAI_LE_THIEN_CAU_GOC_Q4).not.toHaveProperty('ngayXau');
  });
});
