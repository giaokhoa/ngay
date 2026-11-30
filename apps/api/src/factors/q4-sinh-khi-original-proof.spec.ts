import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhYeuToNgayService } from './factors.service';
import { kiemTraNguonSinhKhiQ4, doiChieuSinhKhiQ4TheoTruc } from './q4-sinh-khi-original-proof';
import { MaYeuTo } from './domain/factor-code';
import { LoaiNguon } from '../sources/source-reference';
import { layDacTaYeuToTrucDaKhoaQ11 } from './q11-officer-verified-registry';

const factors = new TinhYeuToNgayService();
const original = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_004.txt'),
);
const folio = (name: string) =>
  original
    .toString('utf8')
    .split('<pb:KR3g0051_WYG_004-' + name + '>¶')[1]
    ?.split('<pb:KR3g0051_')[0];

describe('D4 Q4 Sinh Khí source-day predicate, pinned Việt p326 + exact Hán', () => {
  it('source archive bytes match original Kanripo Q4 revision with independent exact source quotes', () => {
    expect(createHash('sha256').update(original).digest('hex')).toBe(
      'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae',
    );
    expect(folio('1b')).toContain('開(時陽/)　(生氣/)');
    expect(folio('19b')).toContain('故平為死神而開為生氣為時陽也');
    expect(kiemTraNguonSinhKhiQ4()).toEqual([]);
    const spec = layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.SINH_KHI)!;
    const row = spec.danhMuc.find((x) => x.ma === MaYeuTo.SINH_KHI)!;
    expect(row.viTri).toEqual([{ truc: ThapNhiTruc.KHAI }]);
    expect(row.nguon).toEqual([
      expect.objectContaining({
        loaiNguon: LoaiNguon.BAN_VIET,
        tap: 1,
        quyen: 4,
        trang: 326,
        tenGoc: '生氣',
        daXacMinh: true,
      }),
      expect.objectContaining({
        loaiNguon: LoaiNguon.HAN_BAN,
        quyen: 4,
        tenGoc: '生氣',
        daXacMinh: true,
      }),
    ]);
  });

  it('144 independent month/branch combinations and all 60 CanChi rows only allow Trực Khai, no day verdict', () => {
    let yes = 0,
      no = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const can = THIEN_CAN_THEO_THU_TU[i % 10]!;
        const chi = DIA_CHI_THEO_THU_TU[i % 12]!;
        const available = factors.tinh({
          chiThang: month,
          canNgay: can,
          chiNgay: chi,
          dangThoVuong: false,
        });
        const result = doiChieuSinhKhiQ4TheoTruc(month, chi, available, false);
        const expected = tinhThapNhiTruc(month, chi) === ThapNhiTruc.KHAI;
        expect(result).toEqual({
          ma: 'SINH_KHI',
          quyenNguon: 4,
          trucNguon: 'KHAI',
          tinhTrang: expected ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          duocKetLuanNgay: false,
        });
        if (expected) yes++;
        else no++;
      }
    }
    expect(yes).toBe(60);
    expect(no).toBe(660);
  }, 30000);

  it('month-changing Jie always UNKNOWN even if midday factor is Trực Khai', () => {
    const month = DiaChi.DAN;
    const chi = DiaChi.SUU;
    const factorsFromSingleMidday = factors.tinh({
      chiThang: month,
      canNgay: THIEN_CAN_THEO_THU_TU[0]!,
      chiNgay: chi,
      dangThoVuong: false,
    });
    const result = doiChieuSinhKhiQ4TheoTruc(month, chi, factorsFromSingleMidday, true);
    expect(result.tinhTrang).toBe('CHUA_DU_CHUNG_CU');
    expect(result.duocKetLuanNgay).toBe(false);
  });

  it('rejects tampered day-factor list and duplicate Sinh Khí even on otherwise valid month', () => {
    const month = DiaChi.DAN,
      chi = DiaChi.TY;
    const available = factors.tinh({
      chiThang: month,
      canNgay: THIEN_CAN_THEO_THU_TU[0]!,
      chiNgay: chi,
      dangThoVuong: false,
    });
    const sinh = available.find((x) => x.ma === MaYeuTo.SINH_KHI)!;
    expect(sinh).toBeDefined();
    expect(() =>
      doiChieuSinhKhiQ4TheoTruc(
        month,
        chi,
        available.filter((x) => x.ma !== MaYeuTo.SINH_KHI),
        false,
      ),
    ).toThrow('không khớp bảng Kiến trừ');
    expect(() => doiChieuSinhKhiQ4TheoTruc(month, chi, [...available, sinh], false)).toThrow(
      'trùng factor',
    );
  });
});
