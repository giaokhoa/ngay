import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { LIEN_THONG_MUC_NGUON_Q10 } from './q10-annotation-unified-shadow';
import { doiChieuPC17PC20NguonTheoNgay } from './q10-pc17-pc20-source-day-bridge';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const run = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, activities);

describe('Q10 PC17/20 6 one-way source relations, Q10 cát–hung & Đức exceptions not certified', () => {
  it('Hán Q10 p75a/75b and Việt p836, §25→4 targets and §32→2 targets only', () => {
    expect(DIEU_LE_PHO_CHU_Q10[16]).toMatchObject({
      so: 17,
      trangViet: 836,
      trangHan: ['75a'],
      nguyenVanHan: '凡吉凶相抵不註忌結婚姻亦不註忌冠帶納采問名嫁娶進人口如遇徳猶忌之日則仍註忌',
    });
    expect(DIEU_LE_PHO_CHU_Q10[19]).toMatchObject({
      so: 20,
      trangViet: 836,
      trangHan: ['75b'],
      nguyenVanHan: '凡吉凶相抵不註忌解除亦不註忌整容剃頭整手足甲如遇徳猶忌之日則仍註忌',
    });
    expect(LIEN_THONG_MUC_NGUON_Q10.map((x) => x.maMucDich.length)).toEqual([4, 2]);
    const proof = run('2026-11-29').quanHePC17PC20;
    expect(proof.pc17).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_17',
      maNguon: 'Q11:SECTION_25',
      maDich: ['Q11:SECTION_18', 'Q11:SECTION_26', 'Q11:SECTION_27', 'Q11:SECTION_28'],
      tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
      duocPhepBoChuKy: false,
    });
    expect(proof.pc20).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_20',
      maNguon: 'Q11:SECTION_32',
      maDich: ['Q11:SECTION_34', 'Q11:SECTION_35'],
      tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
      duocPhepBoChuKy: false,
    });
    expect(proof.danhSachMucQ11.map((x) => [x.maMucNguon, x.trangViet, x.trangHanMoDau])).toEqual([
      ['Q11:SECTION_25', 850, '13a'],
      ['Q11:SECTION_18', 848, '11a'],
      ['Q11:SECTION_26', 851, '13b'],
      ['Q11:SECTION_27', 851, '14a'],
      ['Q11:SECTION_28', 851, '14a'],
      ['Q11:SECTION_32', 852, '15a'],
      ['Q11:SECTION_34', 853, '15b'],
      ['Q11:SECTION_35', 853, '16a'],
    ]);
    expect(proof.duocKetLuanNgay).toBe(false);
    expect(proof).not.toHaveProperty('ngayTot');
    expect(proof).not.toHaveProperty('chuKy');
  });

  it('12 months×60 CanChi: §25/26 nonvertical original Ji source does not grant day judgement', () => {
    for (const chiThangTheoTiet of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: chiThangTheoTiet,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        for (const sourceId of [25, 26]) {
          const muc = DANH_MUC_73_DUNG_SU_Q11[sourceId - 1]!;
          const c = chungNhanTronMenhDeNguonQ11(muc, [], {
            chiThangTheoTiet,
            tietKhiDoiChiThangTrongNgay: [],
            canChiNgay,
            yeuTo,
          })!;
          expect(c.daKhoaVanBanHaiChungBan).toBe(true);
          expect(c.cacMenhDeKy.length).toBeGreaterThan(0);
          expect(c.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 90000);

  it('365 genuine 2026 civil days: 8 original Q11 sections, 6 edges, no source-omission', () => {
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = run(date);
      const proof = b.quanHePC17PC20;
      expect(proof.ngayDanSu).toBe(date);
      expect(proof.danhSachMucQ11).toHaveLength(8);
      for (const c of proof.danhSachMucQ11) {
        expect(c.kyNguon).toHaveLength(c.soKyGoc);
        expect(c.soKyDocDuoc).toBeLessThanOrEqual(c.soKyGoc);
        expect(c.daKhoaVanBanHaiChungBan).toBe(true);
      }
      expect(proof.pc17.duocPhepBoChuKy).toBe(false);
      expect(proof.pc20.duocPhepBoChuKy).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie ×3 timezones: no whole-day Q10 吉凶相抵, no fake Đức exception', () => {
    const jie = [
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
    ];
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = run(date, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.quanHePC17PC20.pc17.tinhTrangCanBang).toBe('CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10');
        expect(b.quanHePC17PC20.pc20.ngoaiLeDucVanKy).toBe('CHUA_CO_ORACLE_DUC_VAN_KY');
        expect(b.quanHePC17PC20.duocKetLuanNgay).toBe(false);
        const section25 = b.quanHePC17PC20.danhSachMucQ11[0]!;
        // Fixed CanChi-based Ji can stay decidable on Jie, even though
        // monthly Ji cannot acquire one whole-day true/false result.
        expect(section25.soKyDocDuoc).toBeLessThan(section25.soKyGoc);
        expect(section25.kyNguon.some((r) => r.ketQua === 'CHUA_DU_CHUNG_CU')).toBe(true);
      }
    }
  }, 90000);

  it('refuses forged Q11 source page, wrong section, unknown original token, or invented §35 as §34', () => {
    const good = run('2026-11-29');
    const mutators: Array<(x: typeof good) => void> = [
      (x) => Object.assign(x.q11.theoMuc[24]!.chungNhanTronMenhDeNguon!, { trangViet: 851 }),
      (x) => Object.assign(x.q11.theoMuc[17]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '11b' }),
      (x) => Object.assign(x.q11.theoMuc[34]!.chungNhanTronMenhDeNguon!, { tenHan: '整容剃頭' }),
      (x) =>
        Object.assign(x.q11.theoMuc[27]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '假煞',
        }),
      (x) =>
        Object.assign(x.q11.theoMuc[31]!.chungNhanTronMenhDeNguon!, {
          daKhoaVanBanHaiChungBan: false,
        }),
      (x) => Object.assign(x.q11.theoMuc[33]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 99 }),
    ];
    for (const mutate of mutators) {
      const x = structuredClone(good);
      mutate(x);
      expect(() => doiChieuPC17PC20NguonTheoNgay(x)).toThrow('Q10 PC17/20');
    }
  });

  it('the one-pass consistency gate rejects forged Đức exception, omission, or date verdict', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const source = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      activities,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC17PC20NguonTheoNgay(source)).toEqual(source.quanHePC17PC20);
    expect(spy).toHaveBeenCalledTimes(1);
    const forged = structuredClone(source);
    Object.assign(forged.quanHePC17PC20.pc17, {
      tinhTrangCanBang: 'DA_CAN_BANG',
      ngoaiLeDucVanKy: 'KHONG_GAP_DUC',
      duocPhepBoChuKy: true,
    });
    Object.assign(forged.quanHePC17PC20, { duocKetLuanNgay: true });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const raw = factors.tinh({
      chiThang: source.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChi, raw)).toThrow(
      'Q10 PC17/20 bị giả nguồn',
    );
  });
});
