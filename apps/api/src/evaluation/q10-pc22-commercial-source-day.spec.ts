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
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { doiChieuPC22ThuongMaiTheoNgay } from './q10-pc22-commercial-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, rules);

describe('Q10 PC22: §51/52/53 commercial source-only six edges, PC23 remains Hán-only', () => {
  it('exact WYG_010-76a Viet p837, six ordered edges, source 6/19, 7/19, 12/16', () => {
    expect(DIEU_LE_PHO_CHU_Q10[21]).toMatchObject({
      so: 22,
      trangHan: ['76a'],
      trangViet: 837,
      nguyenVanHan:
        '凡吉凶相抵不註忌開市亦不註忌立劵交易納財不註忌納財亦不註忌開市立劵交易不註忌立劵交易亦不註忌開市納財',
    });
    const proof = day('2026-11-29').quanHeThuongMaiPC22;
    expect(proof.baNguonSauCan).toEqual([
      { maMucNguon: 'Q11:SECTION_51', haiDich: ['Q11:SECTION_52', 'Q11:SECTION_53'] },
      { maMucNguon: 'Q11:SECTION_52', haiDich: ['Q11:SECTION_51', 'Q11:SECTION_53'] },
      { maMucNguon: 'Q11:SECTION_53', haiDich: ['Q11:SECTION_51', 'Q11:SECTION_52'] },
    ]);
    expect(
      proof.mucThuongMaiQ11.map((r) => [
        r.maMucNguon,
        r.tenHan,
        r.trangHanMoDau,
        r.trangViet,
        r.soNghiGoc,
        r.soKyGoc,
      ]),
    ).toEqual([
      ['Q11:SECTION_51', '開市', '20a', 857, 6, 19],
      ['Q11:SECTION_52', '立劵交易', '20b', 857, 7, 19],
      ['Q11:SECTION_53', '納財', '20b', 857, 12, 16],
    ]);
    expect(proof.dieuKien).toBe('CAT_HUNG_CAN_BANG_KHONG_CHU_KY');
    expect(proof.nguCanCuCanBang).toBe('CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10');
    expect(proof.duocPhepBoChuKy).toBe(false);
    expect(proof.duocKetLuanNgay).toBe(false);
  });

  it('PC23 Hán-only clause is not a seventh PC22 commercial link or Vietnamese proof', () => {
    expect(MUC_NGUON_PHO_CHU_Q10[22]).toMatchObject({
      ma: 'Q10:PHO_CHU_23',
      trangThai: 'BI_CHAN_NGUON',
    });
    expect(DIEU_LE_PHO_CHU_Q10[22]).toMatchObject({
      banDichViet: 'BI_LUOC_KHOAN',
      nguyenVanHan: '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌',
    });
    const source = day('2026-11-29');
    expect(source.quanHeThuongMaiPC22.baNguonSauCan).toHaveLength(3);
    expect(source.quanHeThuongMaiPC22.mucThuongMaiQ11).toHaveLength(3);
    expect(source.quanHeThuongMaiPC22).not.toHaveProperty('PC23');
    expect(source.quanHeThuongMaiPC22.duocPhepBoChuKy).toBe(false);
  });

  it('12 months×60 CanChi: all original Yi/Ji still separate; 母倉 Q5 FALSE only when absent from BOTH source sets, never positive', () => {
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
        for (const [index, yi, ji] of [
          [50, 6, 19],
          [51, 7, 19],
          [52, 12, 16],
        ] as const) {
          const section = DANH_MUC_73_DUNG_SU_Q11[index]!;
          const cert = chungNhanTronMenhDeNguonQ11(
            section,
            rules.layQuyTac(section.maVerticalHienTai!),
            {
              chiThangTheoTiet,
              tietKhiDoiChiThangTrongNgay: [],
              canChiNgay,
              yeuTo,
            },
          )!;
          expect(cert.cacMenhDeNen).toHaveLength(yi);
          expect(cert.cacMenhDeKy).toHaveLength(ji);
          expect(cert.soMenhDeKyGoc).toBe(ji);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (index === 52) {
            const mother = cert.cacMenhDeNen.find((x) => x.chuHan === '母倉')!;
            expect(mother.ketQuaDieuKien).toBe(mother.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11);
            expect(mother.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
          }
        }
      }
    }
  }, 90000);

  it('365 genuine 2026 civil dates: full source chain and no Q10 licensed annotation', () => {
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const source = day(date);
      const proof = source.quanHeThuongMaiPC22;
      expect(proof.ngayDanSu).toBe(date);
      expect(proof.mucThuongMaiQ11).toHaveLength(3);
      for (const item of proof.mucThuongMaiQ11) {
        expect(item.nghi).toHaveLength(item.soNghiGoc);
        expect(item.ky).toHaveLength(item.soKyGoc);
        expect(item.soKyDocDuoc).toBeLessThanOrEqual(item.soKyGoc);
      }
      expect(proof.duocPhepBoChuKy).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(source.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie×3 IANA: monthly Ji remain UNKNOWN; no false day-wide balance', () => {
    const terms = [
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
      for (const term of terms) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(d, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const proof = b.quanHeThuongMaiPC22;
        for (const row of proof.mucThuongMaiQ11) {
          expect(row.ky.some((r) => r.ketQua === 'CHUA_DU_CHUNG_CU')).toBe(true);
        }
        expect(proof.duocPhepBoChuKy).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('rejects forged Han Yi/Ji, Vietnamese page and fabricated no-Ji balance', () => {
    const source = day('2026-11-29');
    const edit: Array<(b: typeof source) => void> = [
      (b) => Object.assign(b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!, { trangViet: 858 }),
      (b) => Object.assign(b.q11.theoMuc[51]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '20a' }),
      (b) =>
        Object.assign(b.q11.theoMuc[52]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!, {
          chuHan: '天德',
        }),
      (b) =>
        Object.assign(b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '四廢',
        }),
      (b) => Object.assign(b.q11.theoMuc[51]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 99 }),
    ];
    for (const change of edit) {
      const forged = structuredClone(source);
      change(forged);
      expect(() => doiChieuPC22ThuongMaiTheoNgay(forged)).toThrow('Q10 PC22');
    }
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const clean = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      rules,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC22ThuongMaiTheoNgay(clean)).toEqual(clean.quanHeThuongMaiPC22);
    expect(spy).toHaveBeenCalledTimes(1);
    const bogus = structuredClone(clean);
    Object.assign(bogus.quanHeThuongMaiPC22, { nguCanCuCanBang: 'DA_CAN', duocPhepBoChuKy: true });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const factorsOnce = factors.tinh({
      chiThang: clean.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(bogus, canChi, factorsOnce)).toThrow(
      'Q10 PC22 có giả sáu liên kết',
    );
  });
});
