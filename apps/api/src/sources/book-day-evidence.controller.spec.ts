import { BadRequestException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { taoUngDung } from '../bootstrap';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { ChungCuNguonQ11CongKhaiController } from './book-day-evidence.controller';
import { layNguyenVanHanMucQ11 } from './hiep-ky-q11-han-clause-ledger';

const terms = new TinhTietKhiService();
const lich = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const ctrl = () => new ChungCuNguonQ11CongKhaiController(lich, factors, rules);
const tz = 'Asia/Ho_Chi_Minh';

describe('D8 Q11 public one-day raw source evidence, not a selected-day API', () => {
  it('one day, one shared factor pass and 73-source scope; no good/bad-day verdict', () => {
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const endpoint = new ChungCuNguonQ11CongKhaiController(
      lich,
      { tinh: call } as TinhYeuToNgayService,
      rules,
    );
    const result = endpoint.xemChungCuNgay('2026-11-29', tz);
    expect(call).toHaveBeenCalledTimes(1);
    expect(result.ngayDanSu).toBe('2026-11-29');
    expect(result.muiGio).toBe(tz);
    expect(result.phamVi).toBe('CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10');
    expect(result.trangThaiKetLuan).toBe('CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH');
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result.soMucChuaCoCrosswalk).toBe(35);
    expect(result.maKhoanQ10BiChanNguon).toContain('Q10:PHO_CHU_23');
    expect(result.chiTietMucDaChon).toBeNull();
    expect(
      result.mucCoChungCuTungRule.every(
        (row) =>
          row.duocKetLuanNgay === false && row.soDieuKienNenNguon + row.soDieuKienKyNguon > 0,
      ),
    ).toBe(true);
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('ngayXau');
    expect(result).not.toHaveProperty('xepLoai');
    expect(result).not.toHaveProperty('ngayCoTheChon');
  });

  it('§72 安葬 original source traces with actual rule IDs and Việt–Hán references, no verdict', () => {
    const result = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_72');
    const detail = result.chiTietMucDaChon!;
    expect(detail.maMucNguon).toBe('Q11:SECTION_72');
    expect(detail.tenHan).toBe('安葬');
    expect(detail.duocKetLuanNgay).toBe(false);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    const traces = [...detail.nenNguonTungRule, ...detail.kyNguonTungRule];
    for (const trace of traces) {
      expect(trace.maRule).toBeTruthy();
      const source = layNguyenVanHanMucQ11(detail.maMucNguon)!;
      const raw = trace.tacDong === 'NEN' ? source.nenHan! : source.kyHan;
      expect(trace.chuHanCuaDieuKien.maMucNguon).toBe(detail.maMucNguon);
      expect(trace.chuHanCuaDieuKien.tacDong).toBe(trace.tacDong);
      expect(trace.chuHanCuaDieuKien.phamVi).toBe('TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN');
      expect(
        raw.slice(
          trace.chuHanCuaDieuKien.viTriTrongDoan,
          trace.chuHanCuaDieuKien.viTriTrongDoan + trace.chuHanCuaDieuKien.chuNguonHan.length,
        ),
      ).toBe(trace.chuHanCuaDieuKien.chuNguonHan);
      expect(trace.nguonQ11.every((ref) => ref.quyen === 11 && ref.daXacMinh)).toBe(true);
      expect(trace.nguonQ11.some((ref) => ref.loaiNguon === 'BAN_VIET')).toBe(true);
      expect(trace.nguonQ11.some((ref) => ref.loaiNguon === 'HAN_BAN')).toBe(true);
    }
    expect(result).not.toHaveProperty('khuyenNghiChonNgay');
  });

  it('§12 宣政事 has zero coded witnesses, remains explicitly UNKNOWN not a bad day', () => {
    const result = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_12');
    const detail = result.chiTietMucDaChon!;
    expect(detail.tenHan).toBe('宣政事');
    expect(detail.nenNguonTungRule).toEqual([]);
    expect(detail.kyNguonTungRule).toEqual([]);
    expect(detail.soDieuKienNenNguon).toBe(0);
    expect(detail.soDieuKienKyNguon).toBe(0);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.duocKetLuanNgay).toBe(false);
  });

  it('section-specific missing-book proofs are visible without changing date verdicts', () => {
    const bySection = [
      ['Q11:SECTION_33', 'Q12_PHUC_XA_HAI_XA_CHUA_GIAI_NGAY_TIE'],
      ['Q11:SECTION_53', 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA'],
      ['Q11:SECTION_02', 'Q5_Q10_VO_LOC_THIEU_NGOAI_LE_NAM_THANG'],
      ['Q11:SECTION_02', 'Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM'],
      ['Q11:SECTION_36', 'Q10_SOC_HUYEN_VONG_CHUA_ORACLE_PHA_NGAY'],
    ] as const;
    for (const [id, reason] of bySection) {
      const result = ctrl().xemChungCuNgay('2026-11-29', tz, id);
      expect(result.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(reason);
      expect(result.chiTietMucDaChon?.duocKetLuanNgay).toBe(false);
      expect(result).not.toHaveProperty('ngayTot');
    }
    const other = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_12');
    expect(other.chiTietMucDaChon?.lyDoChuaDuKetLuan).not.toContain(
      'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
    );
  });

  it('§33 沐浴 preserves the incomplete Fu/She method and never reports final Yi/Ji', () => {
    const result = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_33');
    expect(result.chiTietMucDaChon?.tenHan).toBe('沐浴');
    expect(result.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain('Q11_CON_RULE_CHUA_CO_PHEP_DOC');
    expect(result.chiTietMucDaChon?.duocKetLuanNgay).toBe(false);
  });

  it('input validates date, IANA timezone, and exact 73 Q11 headings before any factor call', () => {
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const endpoint = new ChungCuNguonQ11CongKhaiController(
      lich,
      { tinh: call } as TinhYeuToNgayService,
      rules,
    );
    for (const [day, zone, item] of [
      [undefined, tz, undefined],
      ['2026-11-31', tz, undefined],
      ['2026-11-29', 'No/Timezone', undefined],
      ['2026-11-29', tz, 'Q11:SECTION_74'],
      ['2026-11-29', tz, 'Q11:SECTION_01/FAKE'],
    ] as const) {
      expect(() => endpoint.xemChungCuNgay(day, zone, item)).toThrow(BadRequestException);
    }
    expect(call).not.toHaveBeenCalled();
  });

  it('day result shares source facts; selecting section never recomputes the same day factors', () => {
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const endpoint = new ChungCuNguonQ11CongKhaiController(
      lich,
      { tinh: call } as TinhYeuToNgayService,
      rules,
    );
    const data = endpoint.xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_64');
    expect(call).toHaveBeenCalledTimes(1);
    const target = data.mucCoChungCuTungRule.find((x) => x.maMucNguon === 'Q11:SECTION_64');
    if (target) {
      expect(target.soDieuKienNenNguon).toBe(data.chiTietMucDaChon?.soDieuKienNenNguon);
      expect(target.soDieuKienKyNguon).toBe(data.chiTietMucDaChon?.soDieuKienKyNguon);
    }
    expect(data.duocKetLuanNgay).toBe(false);
  });
});

describe('GET /book/volumes/11/day-source-evidence', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });

  it('HTTP returns raw source witness and reason, no DOB or date-selection verdict', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const res = await fetch(
      base +
        '/book/volumes/11/day-source-evidence?ngayDanSu=2026-11-29&maMucNguon=Q11%3ASECTION_72',
    );
    expect(res.status).toBe(200);
    const data = (await res.json()) as ReturnType<
      ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
    >;
    expect(data.chiTietMucDaChon?.maMucNguon).toBe('Q11:SECTION_72');
    expect(data.duocKetLuanNgay).toBe(false);
    expect(data.maKhoanQ10BiChanNguon).toContain('Q10:PHO_CHU_23');
    expect(JSON.stringify(data)).not.toContain('ngayTot');
    expect(JSON.stringify(data)).not.toContain('ngaySinh');
    const invalid = await fetch(base + '/book/volumes/11/day-source-evidence?ngayDanSu=2026-11-31');
    expect(invalid.status).toBe(400);
    const other = await fetch(base + '/book/volumes/11/sections');
    expect(other.status).toBe(200);
  });
});
