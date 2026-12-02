import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { NGUYEN_VAN_HAN_73_MUC_Q11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  phuDinhToHopThienAnCuaMuc6Va12A2,
  phuDinhToHopNamYeuToMuc9A2,
} from './q11-a2-compound-necessary-negative';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const source = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);

describe('A2 M3/M4 — genuine source-negative 天恩 mandatory in §6/§12 conjunction', () => {
  it('hard-coded Hán strings + section 11 independent source referent; never 3 invented Yi atoms', () => {
    expect(NGUYEN_VAN_HAN_73_MUC_Q11[5]).toMatchObject({
      maMucNguon: 'Q11:SECTION_06',
      tieuDeHan: '頒詔',
      trangHanMoDau: '7b',
    });
    expect(NGUYEN_VAN_HAN_73_MUC_Q11[5]!.nenHan).toContain('又天恩與驛馬天馬建日併者');
    expect(NGUYEN_VAN_HAN_73_MUC_Q11[10]!.nenHan).toBe(
      '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
    );
    expect(NGUYEN_VAN_HAN_73_MUC_Q11[11]!.nenHan).toContain('又天恩與驛馬天馬建日併者');
    const b = source('2026-11-29');
    const rows = phuDinhToHopThienAnCuaMuc6Va12A2(b);
    expect(rows.map((x) => x.maMucNguon)).toEqual(['Q11:SECTION_06', 'Q11:SECTION_12']);
    expect(rows.map((x) => x.trangVietMuc)).toEqual([845, 847]);
    for (const r of rows) {
      expect(r.chuHanGhep).toBe('又天恩與驛馬天馬建日併者');
      expect(r.chuHanCanThiet).toBe('天恩');
      expect(r.maMucChungThanhPhan).toBe('Q11:SECTION_11');
      expect(r.duocPhepPhoChu).toBe(false);
      expect(r.duocKetLuanNgay).toBe(false);
      expect(r.ketQuaToanMuc).toBe('CHUA_DU_CHUNG_CU');
    }
  });

  it('31-day same book source, once-factor day; FALSE 天恩 -> negative compound, TRUE -> UNKNOWN', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    let negative = 0;
    let unknown = 0;
    for (let i = 0; i < 31; i++) {
      const d = congNgayDanSu('2026-10-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, { tinh: spy }, rules);
      const thienAn = b.q11.theoMuc[10]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
        (x) => x.chuHan === '天恩',
      )!;
      const witnesses = phuDinhToHopThienAnCuaMuc6Va12A2(b);
      expect(witnesses).toHaveLength(2);
      for (const w of witnesses) {
        expect(w.canThiet).toBe(thienAn.ketQuaDieuKien);
        expect(w.ketQuaToHop).toBe(
          thienAn.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
            ? 'KHONG_KHOP_DIEU_KIEN'
            : 'CHUA_DU_CHUNG_CU',
        );
        if (w.ketQuaToHop === 'KHONG_KHOP_DIEU_KIEN') negative++;
        else unknown++;
        expect(w.duocKetLuanNgay).toBe(false);
      }
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(negative).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
    expect(spy).toHaveBeenCalledTimes(31);
  }, 120000);

  it('year/month boundary and 12 Jie × 3 timezone: only an independently FALSE source operand may refute', () => {
    for (const z of [zone, 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of [
        TietKhi.LAP_XUAN,
        TietKhi.KINH_TRAP,
        TietKhi.THANH_MINH,
        TietKhi.LAP_HA,
        TietKhi.MANG_CHUNG,
        TietKhi.TIEU_THU,
        TietKhi.LAP_THU,
        TietKhi.BACH_LO,
        TietKhi.HAN_LO,
        TietKhi.LAP_DONG,
        TietKhi.DAI_TUYET,
        TietKhi.TIEU_HAN,
      ]) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = source(d, z);
        const rows = phuDinhToHopThienAnCuaMuc6Va12A2(b);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(rows.every((x) => x.ketQuaToanMuc === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(rows.every((x) => !x.duocKetLuanNgay)).toBe(true);
      }
  }, 120000);

  it('tamper a section identity, group or reused source-day operand -> reject', () => {
    const changes: Array<(b: ReturnType<typeof source>) => void> = [
      (b) => Object.assign(b.q11.theoMuc[5]!, { maMucNguon: 'Q11:SECTION_07' }),
      (b) => Object.assign(b.q11.theoMuc[11]!, { menhDeToHop: [] }),
      (b) => Object.assign(b.q11.theoMuc[10]!.chungNhanTronMenhDeNguon!, { chuHanNen: '宜不真' }),
      (b) => Object.assign(b, { soLanTinhYeuToNgay: 2 }),
    ];
    for (const mutate of changes) {
      const b = source('2026-11-29');
      mutate(b);
      expect(() => phuDinhToHopThienAnCuaMuc6Va12A2(b)).toThrow();
    }
  });

  it('§9 original five independent Yi atoms from §10: all FALSE safely refutes only the compound group', () => {
    expect(NGUYEN_VAN_HAN_73_MUC_Q11[8]!.nenHan).toContain('又月恩四相時徳吉期天喜與驛馬天馬併者');
    expect(NGUYEN_VAN_HAN_73_MUC_Q11[9]!.nenHan).toBe(
      '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日',
    );
    let negative = 0;
    let unknown = 0;
    for (let i = 0; i < 31; i++) {
      const day = congNgayDanSu('2026-10-01', i);
      const b = source(day);
      const a = phuDinhToHopNamYeuToMuc9A2(b);
      expect(a.cacThanhPhanCanThiet.map((x) => x.chuHan)).toEqual([
        '月恩',
        '四相',
        '時徳',
        '吉期',
        '天喜',
      ]);
      const allAbsent = a.cacThanhPhanCanThiet.every((x) => x.ketQua === 'KHONG_KHOP_DIEU_KIEN');
      expect(a.ketQuaToHop).toBe(allAbsent ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU');
      expect(a.duocKetLuanNgay).toBe(false);
      expect(a.duocPhepPhoChu).toBe(false);
      if (allAbsent) negative++;
      else unknown++;
    }
    expect(negative + unknown).toBe(31);
    expect(negative).toBeGreaterThan(0);
  }, 120000);

  it('§9 grouped oracle mutation must fail: no multiplication into individual Yi verdicts', () => {
    const poison: Array<(b: ReturnType<typeof source>) => void> = [
      (b) => Object.assign(b.q11.theoMuc[8]!, { maMucNguon: 'Q11:SECTION_10' }),
      (b) => Object.assign(b.q11.theoMuc[8]!, { menhDeToHop: [] }),
      (b) => Object.assign(b.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!, { chuHanNen: '宜偽' }),
      (b) => Object.assign(b, { soLanTinhYeuToNgay: 2 }),
    ];
    for (const change of poison) {
      const b = source('2026-11-29');
      change(b);
      expect(() => phuDinhToHopNamYeuToMuc9A2(b)).toThrow();
    }
  });
});
