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
import { doiChieuSauKhoanNguonConLaiQ10TheoNgay } from './q10-remaining-source-day-bridges';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, activities);

describe('D4 Q10 final six source-bridges: 31/31 texts, 0/31 Q10 final annotation oracles', () => {
  it('six exact Q10 clauses, PC23 Hán ONLY, PC31 has EIGHT month×CanChi and does NOT begin 凡', () => {
    expect(DIEU_LE_PHO_CHU_Q10).toHaveLength(31);
    expect(DIEU_LE_PHO_CHU_Q10[0]).toMatchObject({
      so: 1,
      trangHan: ['73b'],
      trangViet: 835,
      nguyenVanHan:
        '凡鋪註萬年書通書先依用事次第察其所宜忌之日於某日下註宜某事某日下註忌某事次按宜忌較量其吉凶之輕重以定去取',
    });
    expect(DIEU_LE_PHO_CHU_Q10[22]).toMatchObject({
      so: 23,
      trangHan: ['76a'],
      banDichViet: 'BI_LUOC_KHOAN',
      saiKhacIds: ['Q10_PHO_CHU_PC23_VIET_OMISSION'],
      nguyenVanHan: '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌',
    });
    expect(MUC_NGUON_PHO_CHU_Q10[22]).toMatchObject({
      ma: 'Q10:PHO_CHU_23',
      trangThai: 'BI_CHAN_NGUON',
    });
    expect(MUC_NGUON_PHO_CHU_Q10[22]?.thamChieu).toHaveLength(1);
    expect(DIEU_LE_PHO_CHU_Q10[27]?.nguyenVanHan).toBe(
      '凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢',
    );
    expect(DIEU_LE_PHO_CHU_Q10[28]?.nguyenVanHan).toBe(
      '凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論',
    );
    expect(DIEU_LE_PHO_CHU_Q10[29]?.nguyenVanHan).toBe(
      '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日',
    );
    expect(DIEU_LE_PHO_CHU_Q10[30]?.nguyenVanHan).toBe(
      '二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌',
    );
    const source = day('2026-11-29').nguonSauKhoanConLaiQ10;
    expect(source.pc01).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_01',
      trangHanQ10: '73b',
      trangVietQ10: 835,
      soMucQ11Nguon: 73,
      soMucQ11ChungNhan: 73,
      thuTu: [
        'TRA_DUNG_SU_NEN_KY_GOC_Q11',
        'CAN_CAT_HUNG_THEO_VIEC_Q10',
        'QUYET_DINH_CHU_NEN_KY_SAU_CAN',
      ],
      daKhoaPhepCanCuoi: false,
    });
    expect(source.pc23).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_23',
      banViet: 'BI_LUOC_KHOAN',
      trangVietLienKeKhongPhaiNguonPC23: 837,
      haiNguonNhom: ['Q11:SECTION_51', 'Q11:SECTION_52'],
      maDich: 'Q11:SECTION_54',
      ketQuaNhomNguon: 'CHUA_KHOA_AND_OR_Q10_PC23',
      ngoaiLeChuyenKy: 'CHUA_CO_ORACLE_CHUYEN_KY',
      duocPhepBoChuKy: false,
    });
    expect(source.pc31.tamThangCanChi).toEqual([
      '二月甲戌',
      '四月丙申',
      '六月甲子',
      '七月戊申',
      '八月庚辰',
      '九月辛夘',
      '十月甲子',
      '十二月甲子',
    ]);
    expect(source.pc31.nguyenVanKhongBatDauBangPhan).toBe(true);
    expect(source.pc31.duocPhepTuyenBoMoiViecKhongKy).toBe(false);
    expect(source.ungVienPC29PC31).toMatchObject({
      ngayDanSu: '2026-11-29',
      pc29: { duocThayDoiPhanLoai: false },
      pc30: { nguonBang: 'Q4:WYG_010-48b', duocXoaKy: false },
      pc31: {
        thangAm: 'CHUA_CO_CHUNG_CU_THANG_AM_VA_THANG_NHUAN',
        vanTuNguyenBan: '九月辛夘',
        duocBoTatCaKy: false,
      },
      duocKetLuanNgay: false,
    });
    expect(source.duocKetLuanNgay).toBe(false);
    expect(source).not.toHaveProperty('ngayTot');
  });

  it('PC28 four separate Ji/Yi lexemes, PC29 death/failure, PC30 month Ji, no output permission', () => {
    const source = day('2026-11-29').nguonSauKhoanConLaiQ10;
    expect(source.pc28).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_28',
      maKyNguon: 'Q11:SECTION_72',
      haiDichKhongNen: ['Q11:SECTION_71', 'Q11:SECTION_73'],
      kyHan: ['四忌', '四窮'],
      nghiHan: ['鳴吠', '鳴吠對'],
      nguPhapToHop: 'CHUA_CO_ORACLE_NGU_PHAP_TO_HOP_PC28',
      kyAnTangSauCan: 'CHUA_CO_ORACLE_KY_DA_PHEP_CHU_Q10',
      duocPhepBoChuNen: false,
      duocPhepGhiKy: false,
    });
    expect(source.pc29).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_29',
      nguonTuBai: ['天吏', '大時'],
      ngoaiLeVanTuBai: ['四廢', '嵗薄', '逐陣'],
      ketQuaTuBai: 'CHUA_CO_ORACLE_CAC_LOAI_TU_BAI',
      duocPhepThayPhanLoaiKy: false,
    });
    expect(source.pc30).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_30',
      nguonNgay: ['嵗薄', '逐陣'],
      kyHanGioiHan: '月厭',
      nguonHanQ10NoiBo: 'Q10:WYG_010-48b',
      cauKyHanQ10NoiBo: '皆從月厭所忌',
      cauHaiNgayDucNguyen: '四月丙午六月戊午亦不從德願所宜',
      kyVietGioiHan: 'Nguyệt kiến',
      saiKhacId: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
      tinhTrangDanhXungKy: 'VIET_NGUYET_KIEN_KHAC_HAN_NGUYET_YEM_CHUA_PHAN_XU',
      phepXoaKy: 'CHUA_CO_ORACLE_NGU_CAN_NGUYET_YEM_VA_CAC_KY',
      duocPhepBoChuKy: false,
    });
    expect(
      source.q11LienQuan.map((row) => [
        row.maMucNguon,
        row.trangViet,
        row.trangHanMoDau,
        row.soNghiGoc,
        row.soKyGoc,
      ]),
    ).toEqual([
      ['Q11:SECTION_51', 857, '20a', 6, 19],
      ['Q11:SECTION_52', 857, '20b', 7, 19],
      ['Q11:SECTION_54', 858, '21a', 5, 23],
      ['Q11:SECTION_71', 862, '25a', 2, 18],
      ['Q11:SECTION_72', 862, '25b', 8, 16],
      ['Q11:SECTION_73', 862, '26a', 1, 14],
    ]);
    expect(source.q11LienQuan[3]?.nghiNguon.map((r) => r.chuHan)).toEqual(['鳴吠', '鳴吠對']);
    expect(source.q11LienQuan[4]?.kyNguon.some((r) => r.chuHan === '四忌')).toBe(true);
    expect(source.q11LienQuan[4]?.kyNguon.some((r) => r.chuHan === '四窮')).toBe(true);
    expect(source.q11LienQuan[5]?.nghiNguon.map((r) => r.chuHan)).toEqual(['鳴吠對']);
  });

  it('12 months ×60 CanChi: no calendar decisions inferred from raw PC23/28 or month×CanChi string PC31', () => {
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
          [53, 5, 23],
          [70, 2, 18],
          [71, 8, 16],
          [72, 1, 14],
        ] as const) {
          const section = DANH_MUC_73_DUNG_SU_Q11[index]!;
          const production = section.coVerticalHienTai
            ? activities.layQuyTac(section.maVerticalHienTai!)
            : [];
          const cert = chungNhanTronMenhDeNguonQ11(section, production, {
            chiThangTheoTiet,
            tietKhiDoiChiThangTrongNgay: [],
            canChiNgay,
            yeuTo,
          })!;
          expect(cert.cacMenhDeNen).toHaveLength(yi);
          expect(cert.cacMenhDeKy).toHaveLength(ji);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (index === 70)
            expect(cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          if (index === 71) {
            expect(cert.cacMenhDeNen.at(-1)?.chuHan).toBe('鳴吠');
            expect(cert.cacMenhDeNen.map((x) => x.chuHan)).not.toContain('鳴吠對');
          }
        }
      }
    }
  }, 90000);

  it('365 genuine civil dates of 2026: 73 original texts, no PC31 unconditional all-day Ji exception', () => {
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i);
      const b = day(d);
      const c = b.nguonSauKhoanConLaiQ10;
      expect(c.ngayDanSu).toBe(d);
      expect(c.pc01.soMucQ11ChungNhan).toBe(73);
      expect(c.pc01.trangThaiNguonTheoNgay.soMucQ11DaKhoaVanBan).toBe(73);
      expect(
        c.pc01.trangThaiNguonTheoNgay.soMucQ11DaKhoaDieuKienTrongNgay +
          c.pc01.trangThaiNguonTheoNgay.soMucQ11ChuaKhoaDieuKienTrongNgay,
      ).toBe(73);
      expect(c.pc01.trangThaiNguonTheoNgay.daKhoaCanCatHungVaNgoaiLeQ10).toBe(false);
      expect(c.pc01.trangThaiNguonTheoNgay.duocQuyetDinhChuNenKy).toBe(false);
      expect(c.pc01.trangThaiNguonTheoNgay.duDieuKienQ11DeBatDauCanQ10).toBe(false);
      expect(c.pc23.banViet).toBe('BI_LUOC_KHOAN');
      expect(c.pc28.duocPhepBoChuNen).toBe(false);
      expect(c.pc28.duocPhepGhiKy).toBe(false);
      expect(c.pc29.duocPhepThayPhanLoaiKy).toBe(false);
      expect(c.pc30.duocPhepBoChuKy).toBe(false);
      expect(c.pc31.duocPhepTuyenBoMoiViecKhongKy).toBe(false);
      expect(c.ungVienPC29PC31.pc30.duocXoaKy).toBe(false);
      expect(c.ungVienPC29PC31.pc31.duocBoTatCaKy).toBe(false);
      expect(c.ungVienPC29PC31.duocKetLuanNgay).toBe(false);
      expect(c.q11LienQuan).toHaveLength(6);
      for (const row of c.q11LienQuan) {
        expect(row.nghiNguon).toHaveLength(row.soNghiGoc);
        expect(row.kyNguon).toHaveLength(row.soKyGoc);
        expect(row.soKyDocDuoc).toBeLessThanOrEqual(row.soKyGoc);
      }
      expect(c.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie ×3 IANA: no inventing whole-day Q10 rules from incomplete month source witnesses', () => {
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
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(d, tz),
          c = b.nguonSauKhoanConLaiQ10;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(c.pc31.tinhTrang).toBe('CHUA_CO_ORACLE_THANG_AM_VA_DUC_HOP_XA_NGUYEN');
        expect(
          c.q11LienQuan.some((r) => r.kyNguon.some((x) => x.ketQua === 'CHUA_DU_CHUNG_CU')),
        ).toBe(true);
        expect(c.pc28.nguPhapToHop).toBe('CHUA_CO_ORACLE_NGU_PHAP_TO_HOP_PC28');
        expect(c.pc23.ngoaiLeChuyenKy).toBe('CHUA_CO_ORACLE_CHUYEN_KY');
        expect(c.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('refuses forged §71 Yi, §72 original Ji, §73 page, PC23 target source, and future full-day conclusion', () => {
    const real = day('2026-11-29');
    const edits: Array<(v: typeof real) => void> = [
      (v) => Object.assign(v.q11.theoMuc[70]!.chungNhanTronMenhDeNguon!, { trangViet: 863 }),
      (v) => Object.assign(v.q11.theoMuc[71]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 15 }),
      (v) => Object.assign(v.q11.theoMuc[72]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '25b' }),
      (v) => Object.assign(v.q11.theoMuc[53]!.chungNhanTronMenhDeNguon!, { tenHan: '開倉庫' }),
      (v) =>
        Object.assign(v.q11.theoMuc[71]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '假煞',
        }),
      (v) =>
        Object.assign(v.q11.theoMuc[70]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!, {
          chuHan: '鳴吠對',
        }),
      (v) => Object.assign(v.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true }),
    ];
    for (const edit of edits) {
      const fake = structuredClone(real);
      edit(fake);
      expect(() => doiChieuSauKhoanNguonConLaiQ10TheoNgay(fake)).toThrow('Q10');
    }
  });

  it('PC29 two Q6 premises, 3 exceptions, conjunction and fake classification cannot be forged', () => {
    const date = '2026-11-29';
    const original = day(date);
    const sex = calendar.tinhCanChiNgay(date);
    const checkedFactors = factors.tinh({
      chiThang: original.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: sex.can,
      chiNgay: sex.chi,
      dangThoVuong: original.thoVuong.dangThoVuong,
    });
    const p = original.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29;
    const attacks: readonly Record<string, unknown>[] = [
      { haiTienDeTaiGiuaNgay: p.haiTienDeTaiGiuaNgay.length ? [] : ['天吏'] },
      { nguonTienDeQ6: 'Q6:NOT_A_SOURCE' },
      { ketQuaTienDeCaNgay: 'CHUA_DU_CHUNG_CU' },
      { coGiaoTienDeVaNgoaiLeTaiGiuaNgay: !p.coGiaoTienDeVaNgoaiLeTaiGiuaNgay },
      { ketQuaGiaoHaiTapCaNgay: 'CHUA_DU_CHUNG_CU' },
      { duocThayDoiPhanLoai: true },
    ];
    for (const attack of attacks) {
      const forged = structuredClone(original);
      Object.assign(forged.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29, attack);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, sex, checkedFactors)).toThrow(
        'Q10 PC01/23/28–31',
      );
    }
    expect(p.duocThayDoiPhanLoai).toBe(false);
    expect(original.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
  });

  it('PC30 WYG_010-48b two Đức/Nguyện source days, Hán 月厭 and no-Yi-waiver cannot be forged', () => {
    const date = '2026-11-29';
    const original = day(date);
    const sex = calendar.tinhCanChiNgay(date);
    const checkedFactors = factors.tinh({
      chiThang: original.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: sex.can,
      chiNgay: sex.chi,
      dangThoVuong: original.thoVuong.dangThoVuong,
    });
    const pc30 = original.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc30;
    const attacks: readonly Record<string, unknown>[] = [
      { haiNgayKhongTheoDucNguyenTaiGiuaNgay: ['四月丙午'] },
      { nguonHaiNgayKhongTheoDucNguyen: 'Q10:FAKE_SOURCE' },
      { ketQuaHaiNgayKhongTheoDucNguyenCaNgay: 'CHUA_DU_CHUNG_CU' },
      { tinhTrangPhepDucNguyen: 'DA_KHOA_NEN' },
      { duocLoaiNenDucNguyen: true },
      { doiChieuKyHan: '月建' },
      { doiChieuKyViet: 'Nguyệt Yếm' },
    ];
    for (const attack of attacks) {
      const fake = structuredClone(original);
      Object.assign(fake.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc30, attack);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, sex, checkedFactors)).toThrow(
        'Q10 PC01/23/28–31',
      );
    }
    for (const attack of [
      { nguonHanQ10NoiBo: 'Q10:WYG_010-77a' },
      { cauKyHanQ10NoiBo: '皆從月建所忌' },
      { cauHaiNgayDucNguyen: '四月丙午六月戊午諸事不忌' },
      { duocPhepBoChuKy: true },
    ]) {
      const fake = structuredClone(original);
      Object.assign(fake.nguonSauKhoanConLaiQ10.pc30, attack);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, sex, checkedFactors)).toThrow(
        'Q10 PC01/23/28–31',
      );
    }
    expect(pc30.haiNgayKhongTheoDucNguyenTaiGiuaNgay).toEqual([]);
    expect(pc30.duocLoaiNenDucNguyen).toBe(false);
    expect(pc30.duocXoaKy).toBe(false);
    expect(original.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
  });

  it('one factor pass and shared anti-forgery gate reject PC31 all-Ji waiver and faux Vietnamese PC23', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      activities,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuSauKhoanNguonConLaiQ10TheoNgay(b)).toEqual(b.nguonSauKhoanConLaiQ10);
    expect(spy).toHaveBeenCalledTimes(1);
    const fabricated = structuredClone(b);
    Object.assign(fabricated.nguonSauKhoanConLaiQ10.pc31, {
      tinhTrang: 'DA_KHOA_NGAY',
      duocPhepTuyenBoMoiViecKhongKy: true,
    });
    Object.assign(fabricated.nguonSauKhoanConLaiQ10.pc23, {
      banViet: 'DA_DOI_CHIEU_VIET_HAN',
      duocPhepBoChuKy: true,
    });
    Object.assign(fabricated.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc31, {
      thangAm: 'DA_CHUNG_NHAN_THANG_AM',
      duocBoTatCaKy: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fabricated, canChi, f)).toThrow(
      'Q10 PC01/23/28–31',
    );
  });
});
