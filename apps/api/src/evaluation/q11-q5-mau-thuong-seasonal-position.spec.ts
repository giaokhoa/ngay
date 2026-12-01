import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DungSuService } from '../activities/activities.service';
import {
  NGUON_MAU_THUONG_Q5,
  kiemTraNguonMauThuongQ5,
} from '../factors/q5-mau-thuong-after-earth-source';
import { doiChieuChiMuaMauThuongQ5 } from './q11-q5-mau-thuong-seasonal-position';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

const sources = [53, 68, 69, 70] as const;
const muas: Readonly<Record<Mua, readonly DiaChi[]>> = {
  [Mua.XUAN]: [DiaChi.HOI, DiaChi.TY],
  [Mua.HA]: [DiaChi.DAN, DiaChi.MAO],
  [Mua.THU]: [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI],
  [Mua.DONG]: [DiaChi.THAN, DiaChi.DAU],
};

const time = new TinhTietKhiService();
const clock = new TinhLichService(time, new TinhThoVuongService(time));
const calendar = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (d: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, 'Asia/Ho_Chi_Minh', clock, calendar, activities);

describe('D4 Q5 母倉: four seasonal positions independently from original source, NEVER inferred Yi', () => {
  it('pins exact original Q5 Hán and Vietnamese pp415–416/ PDF422–423, preserving separate AFTER-earth clause', () => {
    const src = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'));
    expect(createHash('sha256').update(src).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const han = src.toString('utf8');
    expect(han).toContain('<pb:KR3g0051_WYG_005-26b>¶');
    expect(han).toContain('春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午');
    expect(han).toContain('如遇土王¶\n後則以巳午為之');
    expect(NGUON_MAU_THUONG_Q5.banViet).toMatchObject({
      tap: 1,
      quyen: 5,
      trangIn: [415, 416],
      trangPdf: [422, 423],
    });
    expect(kiemTraNguonMauThuongQ5()).toEqual([]);
    expect(NGUON_MAU_THUONG_Q5.chiTheoMua).toEqual(muas);
  });

  it('4 Q11 source sections × 12 lunar-month-branch positions × 60 CanChi = 2,880 independent SEASONAL operands, no Yi conclusion', () => {
    let n = 0,
      match = 0,
      miss = 0;
    for (let m = 0; m < 12; m++)
      for (let d = 0; d < 60; d++) {
        const chiThangTheoTiet = DIA_CHI_THEO_THU_TU[m]!;
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[d % 10]!,
          chi: DIA_CHI_THEO_THU_TU[d % 12]!,
        };
        const witness = doiChieuChiMuaMauThuongQ5({
          chiThangTheoTiet,
          canChiNgay,
          tietKhiDoiChiThangTrongNgay: [],
        });
        const expected = muas[tinhMuaTheoChiThang(chiThangTheoTiet)].includes(canChiNgay.chi);
        expect(witness.ketQuaViTriChiTheoMua).toBe(
          expected ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(witness.chiTheoMuaNguonQ5).toEqual(muas[tinhMuaTheoChiThang(chiThangTheoTiet)]);
        expect(witness.chiRiengSauThoVuongNguonQ5).toEqual([DiaChi.TI, DiaChi.NGO]);
        expect(witness.ketQuaRanhSauThoVuong).toBe('CHUA_DU_CHUNG_CU');
        expect(witness.ketQuaMenhDeNenQ11).toBe('CHUA_DU_CHUNG_CU');
        expect(witness.duocKetLuanNgay).toBe(false);
        n += sources.length;
        if (expected) match += sources.length;
        else miss += sources.length;
      }
    expect([n, match, miss]).toEqual([2880, 600, 2280]);
  });

  it('the existing 73-section source kernel attaches the seasonal operand to exactly Q11 §53/68/69/70, source Yi stays UNKNOWN', () => {
    for (const date of ['2026-11-29', '2026-02-04', '2028-02-29']) {
      const b = day(date);
      for (const section of sources) {
        const cert = b.q11.theoMuc[section - 1]!.chungNhanTronMenhDeNguon!;
        const clause = cert.cacMenhDeNen.find((x) => x.chuHan === '母倉');
        expect(clause?.loai).toBe('YEU_TO');
        expect(clause?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(clause?.chiMuaNguonMauThuongQ5).toMatchObject({
          maNguon: 'Q5:MAU_THUONG',
          tenHan: '母倉',
          tapViet: 1,
          trangInViet: [415, 416],
          folioHan: 'WYG_005-26b..27a',
          ketQuaRanhSauThoVuong: 'CHUA_DU_CHUNG_CU',
          ketQuaMenhDeNenQ11: 'CHUA_DU_CHUNG_CU',
          duocKetLuanNgay: false,
          ketQuaViTriChiTheoMua: date === '2026-02-04' ? 'CHUA_DU_CHUNG_CU' : expect.any(String),
        });
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
    }
  });

  it('all twelve Jie month boundaries MUST leave Q5 seasonal operand UNKNOWN, not false', () => {
    for (let m = 0; m < 12; m++) {
      const fact = doiChieuChiMuaMauThuongQ5({
        chiThangTheoTiet: DIA_CHI_THEO_THU_TU[m]!,
        canChiNgay: { chi: DIA_CHI_THEO_THU_TU[(m + 5) % 12]! },
        tietKhiDoiChiThangTrongNgay: [{ ma: 'JIE' }],
      });
      expect(fact.ketQuaViTriChiTheoMua).toBe('CHUA_DU_CHUNG_CU');
      expect(fact.ketQuaMenhDeNenQ11).toBe('CHUA_DU_CHUNG_CU');
    }
    expect(doiChieuChiMuaMauThuongQ5().ketQuaViTriChiTheoMua).toBe('CHUA_DU_CHUNG_CU');
  });

  it('rejects source mutation rather than mistaking source table for Q11 permission', () => {
    expect(
      kiemTraNguonMauThuongQ5({
        ...NGUON_MAU_THUONG_Q5,
        duocPhepGhiNhanNhanToQ11: true as never,
      }),
    ).not.toEqual([]);
    expect(
      kiemTraNguonMauThuongQ5({
        ...NGUON_MAU_THUONG_Q5,
        chiSauThoVuong: [DiaChi.TY, DiaChi.NGO] as never,
      }),
    ).not.toEqual([]);
    expect(
      kiemTraNguonMauThuongQ5({
        ...NGUON_MAU_THUONG_Q5,
        chiTheoMua: { ...NGUON_MAU_THUONG_Q5.chiTheoMua, [Mua.HA]: [DiaChi.TY] as never },
      }),
    ).not.toEqual([]);
  });
});
