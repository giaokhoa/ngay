import { BadRequestException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { taoUngDung } from '../bootstrap';
import { congNgayDanSu } from '../calendar/civil-date';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TietKhi } from '../calendar/domain/solar-term';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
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
    expect(result.maKhoanQ10BiChanNguon).toContain('Q10:PHO_CHU_31');
    expect(result.chiTietMucDaChon).toBeNull();
    expect(result.ketQuaLuanSachTheoMuc).toBeNull();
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

  it('§6/9/12/46 source-only compounds expose distinct grouped clauses, not four artificial Nên', () => {
    const date = '2026-11-29';
    const summary = ctrl().xemChungCuNgay(date, tz);
    const ids = ['Q11:SECTION_06', 'Q11:SECTION_09', 'Q11:SECTION_12', 'Q11:SECTION_46'];
    expect(summary.mucCoCauGhep.map((x) => x.maMucNguon)).toEqual(ids);
    expect(
      summary.mucCoCauGhep.every(
        (x) =>
          x.soCauGhep === 1 &&
          x.duocKetLuanNgay === false &&
          x.trangThai === 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU',
      ),
    ).toBe(true);
    for (const id of ids) {
      const result = ctrl().xemChungCuNgay(date, tz, id);
      const proof = result.chiTietMucDaChon!;
      expect(proof.menhDeToHop).toHaveLength(1);
      expect(proof.menhDeToHop[0]).toMatchObject({
        maMucNguon: id,
        phiaVanBanHan: 'YI',
        dauHieuGhep: '又_與_併者',
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        duocKetLuanNgay: false,
      });
      expect(proof.menhDeToHop[0]!.dieuKien).toMatchObject({
        loai: 'VA',
        cac: [{ loai: 'CHUA_KHOA' }, { loai: 'CHUA_KHOA' }],
      });
      if (ids.includes(id)) {
        // §6/§9/§12/§46 have original-text certificates, NOT positive
        // standalone Yi for the joined 又…與…併者 clause (still UNKNOWN).
        expect(proof.chungNhanTronMenhDeNguon).toMatchObject({
          daKhoaVanBanHaiChungBan: true,
          daKhoaToanBoMucQ11TrongNgay: [
            'Q11:SECTION_06',
            'Q11:SECTION_09',
            'Q11:SECTION_12',
          ].includes(id),
          duocKetLuanNgay: false,
        });
        // Grammar metadata stays UNKNOWN; the SAME day-source compiler
        // can prove a joined Yi FALSE from an absent mandatory Q5 天恩.
        expect(proof.chungNhanTronMenhDeNguon?.cacMenhDeNen.at(-1)?.ketQuaDieuKien).toBe(
          'KHONG_KHOP_DIEU_KIEN',
        );
      } else {
        expect(proof.chungNhanTronMenhDeNguon).toBeNull();
      }
      expect(proof.lyDoChuaDuKetLuan).toContain('Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE');
      expect(proof.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(result.duocKetLuanNgay).toBe(false);
      expect(result).not.toHaveProperty('ngayTot');
    }
    // §12 has NO legacy vertical: the grouped clause is source-only.
    const sourceOnly = ctrl().xemChungCuNgay(date, tz, 'Q11:SECTION_12');
    expect(sourceOnly.chiTietMucDaChon!.nenNguonTungRule).toEqual([]);
    expect(sourceOnly.chiTietMucDaChon!.kyNguonTungRule).toEqual([]);
    expect(sourceOnly.chiTietMucDaChon!.menhDeToHop[0]!.trangViet).toBe(847);
  });

  it('§63/65/66 temporal source intervals appear in existing day-source endpoint without invented Yi', () => {
    const day = '2026-11-29';
    const expectedIds = ['Q11:SECTION_63', 'Q11:SECTION_65', 'Q11:SECTION_66'];
    const response = ctrl().xemChungCuNgay(day, tz, 'Q11:SECTION_63');
    expect(response.mucCoKhoangTiet.map((x) => x.maMucNguon)).toEqual(expectedIds);
    expect(response.mucCoKhoangTiet.map((x) => x.ketQuaKhoang)).toEqual([
      'KHOP_DIEU_KIEN',
      'KHOP_DIEU_KIEN',
      'KHONG_KHOP_DIEU_KIEN',
    ]);
    expect(
      response.mucCoKhoangTiet.every(
        (x) =>
          x.trangThai === 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE' && x.duocKetLuanNgay === false,
      ),
    ).toBe(true);
    const detail = response.chiTietMucDaChon!;
    expect(detail.khoangTietNguonQ11).toMatchObject({
      maMucNguon: 'Q11:SECTION_63',
      tenHan: '伐木',
      trangViet: 860,
      trangHanMoDau: '23b',
      chuHanKhoang: '立冬後立春前',
      cacNgayNguonHan: ['危日', '午日', '申日'],
      ketQuaKhoang: 'KHOP_DIEU_KIEN',
      ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU',
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: 'Q11:SECTION_63',
      daKhoaVanBanHaiChungBan: true,
      chuHanNen: '宜立冬後立春前危日午日申日',
      chuHanKy: '忌月建月破月厭生氣',
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    });
    // Negative-only seasonal conjunction is now inside the ORIGINAL clause
    // certificate, not an independent permission to issue a Q10 Yi.
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeNen[0]?.ketQuaDieuKien).toBe(
      detail.phuDinhNghiMuaVuQ11?.ketQuaToanMenhDe,
    );
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeNen[0]?.ketQuaDieuKien).toBe(
      'KHONG_KHOP_DIEU_KIEN',
    );
    // Q4 生氣 is now Trực Khai; 2026-11-29 does not cross a month Jie.
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeKy[3]?.ketQuaDieuKien).not.toBe(
      'CHUA_DU_CHUNG_CU',
    );
    expect(detail.phuDinhNghiMuaVuQ11).toMatchObject({
      maMucNguon: 'Q11:SECTION_63',
      chuHanNghiNguon: '宜立冬後立春前危日午日申日',
      dieuKienKhoang: 'KHOP_DIEU_KIEN',
      phamVi: 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU',
      duocKetLuanNgay: false,
    });
    expect(detail.phuDinhNghiMuaVuQ11?.ketQuaToanMenhDe).not.toBe('KHOP_DIEU_KIEN');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(response.duocKetLuanNgay).toBe(false);
    expect(response).not.toHaveProperty('ngayTot');
    const nonSeason = ctrl().xemChungCuNgay(day, tz, 'Q11:SECTION_17');
    expect(nonSeason.chiTietMucDaChon?.khoangTietNguonQ11).toBeNull();
    expect(nonSeason.chiTietMucDaChon?.phuDinhNghiMuaVuQ11).toBeNull();
  });

  it('§17 入學 certifies BOTH original Hán/Viet Q11 conditions without issuing Q10 verdict', () => {
    const data = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_17');
    const proof = data.chiTietMucDaChon!;
    expect(data.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toEqual([
      'Q11:SECTION_01', // 16 Hán Yi including one Hán-only 福生, 2 Ji, source-only conclusion
      'Q11:SECTION_03', // source-only 12 Yi/14 Ji; inherited Q10 still no day verdict
      'Q11:SECTION_04', // Q6 臨日 source Yi solved, Q10 still unproven
      'Q11:SECTION_05', // separate 11-Yi original heading
      'Q11:SECTION_06', // joined Yi refuted from absent Q5 Tianen; never positive
      'Q11:SECTION_07',
      'Q11:SECTION_08', // Q5 scoped investiture Yi disproven, not general auspiciousness
      'Q11:SECTION_09', // two-horse B-group source-negative; never an Yi
      'Q11:SECTION_10',
      'Q11:SECTION_11',
      'Q11:SECTION_12', // same Tianen negative; Q10 annotations still unknown
      'Q11:SECTION_13',
      'Q11:SECTION_14',
      'Q11:SECTION_15',
      'Q11:SECTION_16',
      'Q11:SECTION_17',
      'Q11:SECTION_18',
      'Q11:SECTION_19',
      'Q11:SECTION_20', // Q4 military names ABSENT, not admissible military Yi
      'Q11:SECTION_21',
      'Q11:SECTION_22',
      'Q11:SECTION_23', // Q6 臨日 + independent three Q5 source Yi
      'Q11:SECTION_24', // retains separate 六儀 Yi from Q4
      'Q11:SECTION_25',
      'Q11:SECTION_26',
      'Q11:SECTION_27',
      'Q11:SECTION_28',
      'Q11:SECTION_29',
      'Q11:SECTION_30',
      'Q11:SECTION_31',
      'Q11:SECTION_32',
      'Q11:SECTION_33', // Q12 OFF-SEASON necessary negative, not Phuc/Xa truth
      'Q11:SECTION_34',
      'Q11:SECTION_35',
      'Q11:SECTION_37',
      'Q11:SECTION_38', // two original Ji Q4 血支 and Q6/Q9 血忌: no vertical, no Q10
      'Q11:SECTION_39',
      'Q11:SECTION_45',
      'Q11:SECTION_47',
      'Q11:SECTION_48',
      'Q11:SECTION_49',
      'Q11:SECTION_50',
      'Q11:SECTION_51',
      'Q11:SECTION_52',
      'Q11:SECTION_53', // Q5 seasonal/巳午 two-set necessary-negative, NEVER a positive Yi
      'Q11:SECTION_54',
      'Q11:SECTION_59',
      'Q11:SECTION_63', // source-negative conjunctive Yi is proved false, not admitted Yi
      'Q11:SECTION_64',
      'Q11:SECTION_65',
      'Q11:SECTION_66',
      'Q11:SECTION_67',
      'Q11:SECTION_69', // Q5 Mother-storehouse original Yi FALSE, not recognized auspicious day
      'Q11:SECTION_70',
      'Q11:SECTION_72',
      'Q11:SECTION_73',
    ]);
    expect(
      data.mucDaKhoaTronNguonQ11.every((x) => x.daKhoaTronNguonQ11 && !x.duocKetLuanNgay),
    ).toBe(true);
    expect(proof.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: 'Q11:SECTION_17',
      trangViet: 848,
      trangHanMoDau: '10b',
      chuHanNen: '宜成日開日',
      chuHanKy: '忌無',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 0,
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    });
    expect(proof.chungNhanTronMenhDeNguon?.cacMenhDeNen.map((x) => x.chuHan)).toEqual([
      '成日',
      '開日',
    ]);
    expect(proof.kyNguonTungRule).toEqual([]);
    expect(proof.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(proof.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(proof.duocKetLuanNgay).toBe(false);
    expect(data.duocKetLuanNgay).toBe(false);
    expect(data).not.toHaveProperty('ngayTot');

    const unrelated = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_72');
    expect(unrelated.chiTietMucDaChon?.chungNhanTronMenhDeNguon).toMatchObject({
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    });
    expect(unrelated.chiTietMucDaChon?.lyDoChuaDuKetLuan).not.toContain(
      'Q11_CHUA_KHOA_TOAN_BO_MENH_DE',
    );
    expect(unrelated.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(
      'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
    );
  });

  it('Q10 PC09/10/11 on one day yields exactly 4 source-scoped no-Yi operations via original Q11 sections', () => {
    const date = '2026-11-29';
    const base = ctrl().xemChungCuNgay(date, tz);
    expect(base.lienHeNgayCanChiQ10Q11).toHaveLength(4);
    expect(base.lienHeNgayCanChiQ10Q11.map((x) => x.maKhoanQ10)).toEqual([
      'Q10:PHO_CHU_09',
      'Q10:PHO_CHU_09',
      'Q10:PHO_CHU_10',
      'Q10:PHO_CHU_11',
    ]);
    expect(
      base.lienHeNgayCanChiQ10Q11.every((x) => !x.duocPhepBoChuNen && !x.duocKetLuanNgay),
    ).toBe(true);
    for (const [id, operation, subactivity] of [
      ['Q11:SECTION_19', 'Q10:PHO_CHU_09', '遣使'],
      ['Q11:SECTION_22', 'Q10:PHO_CHU_09', '出師'],
      ['Q11:SECTION_15', 'Q10:PHO_CHU_10', '慶賜賞賀'],
      ['Q11:SECTION_34', 'Q10:PHO_CHU_11', '整容'],
    ] as const) {
      const out = ctrl().xemChungCuNgay(date, tz, id);
      const detail = out.chiTietMucDaChon!;
      expect(detail.lienHeKhongChuNenPC09PC11).toHaveLength(1);
      expect(detail.lienHeKhongChuNenPC09PC11[0]).toMatchObject({
        maKhoanQ10: operation,
        maMucDichQ11: id,
        viecConDichKhongChuNenHan: subactivity,
        trangVietQ10: 835,
        duocPhepBoChuNen: false,
        duocKetLuanNgay: false,
      });
      expect(detail.lienHeKhongChuNenPC09PC11[0]).toBe(
        out.lienHeNgayCanChiQ10Q11.find((x) => x.maMucDichQ11 === id),
      );
      expect(detail.duocKetLuanNgay).toBe(false);
      expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    }
    for (const id of [
      'Q11:SECTION_17',
      'Q11:SECTION_37',
      'Q11:SECTION_38',
      'Q11:SECTION_39',
      'Q11:SECTION_56',
      'Q11:SECTION_64',
      'Q11:SECTION_67',
    ]) {
      const out = ctrl().xemChungCuNgay(date, tz, id);
      expect(out.chiTietMucDaChon?.lienHeKhongChuNenPC09PC11).toEqual([]);
    }
    expect(base.duocKetLuanNgay).toBe(false);
    expect(base).not.toHaveProperty('ngayTot');
  });

  it('§30 遠迴 is text+dated-source certified through Q4 月厭 and Q6 歸忌, never a selected day', () => {
    const response = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_30');
    expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain('Q11:SECTION_30');
    const detail = response.chiTietMucDaChon!;
    expect(detail).toMatchObject({
      maMucNguon: 'Q11:SECTION_30',
      tenHan: '遠迴',
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      trangViet: 852,
      trangHanMoDau: '15a',
      chuHanNen: null,
      chuHanKy: '忌月厭歸忌',
      soMenhDeKyGoc: 2,
      cacMenhDeNen: [],
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '月厭',
      '歸忌',
    ]);
    expect(
      detail.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY');
    expect(response.duocKetLuanNgay).toBe(false);
    expect(response).not.toHaveProperty('ngayTot');

    const transition = ctrl().xemChungCuNgay('2026-11-07', tz, 'Q11:SECTION_30');
    // Lập Đông itself is a month-change date; never assume Q4/Q6 monthly
    // factor status at midday proves an entire local civil day.
    const jieDate = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const atJie = ctrl().xemChungCuNgay(jieDate, tz, 'Q11:SECTION_30');
    expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
    expect(
      atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(transition.duocKetLuanNgay).toBe(false);
    expect(atJie.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain('Q11:SECTION_30');
  });

  it('§67 乘船渡水: five original Ji Q4/Q5/Q6 are complete on stable days, no Yi/no Q10 verdict', () => {
    const out = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_67');
    const detail = out.chiTietMucDaChon!;
    expect(out.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain('Q11:SECTION_67');
    expect(detail).toMatchObject({
      maMucNguon: 'Q11:SECTION_67',
      tenHan: '乘船渡水',
      soDieuKienNenNguon: 0,
      nenNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      trangViet: 861,
      trangHanMoDau: '24a',
      chuHanNen: null,
      chuHanKy: '忌招搖咸池八風九坎觸水龍',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 5,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '招搖',
      '咸池',
      '八風',
      '九坎',
      '觸水龍',
    ]);
    expect(
      detail.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(out.duocKetLuanNgay).toBe(false);
    expect(out).not.toHaveProperty('ngayTot');
    const term = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const change = ctrl().xemChungCuNgay(term, tz, 'Q11:SECTION_67');
    expect(change.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
    expect(
      change.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy
        .slice(0, 4)
        .every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
    ).toBe(true);
    expect(
      change.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[4]?.ketQuaDieuKien,
    ).not.toBe('CHUA_DU_CHUNG_CU');
    expect(change.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain('Q11:SECTION_67');
  });

  it('§31 安牀 full bilingual source: one 危日 Yi, fourteen Ji including fixed 申日 raw trace', () => {
    const data = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_31');
    const detail = data.chiTietMucDaChon!;
    expect(data.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain('Q11:SECTION_31');
    expect(detail).toMatchObject({
      maMucNguon: 'Q11:SECTION_31',
      tenHan: '安牀',
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: 'Q11:SECTION_31',
      trangViet: 852,
      trangHanMoDau: '15a',
      chuHanNen: '宜危日',
      chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日',
      cacMenhDeNen: [expect.objectContaining({ chuHan: '危日', loai: 'TRUC' })],
      soMenhDeKyGoc: 14,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeKy.map((c) => c.chuHan)).toEqual([
      '月破',
      '平日',
      '收日',
      '閉日',
      '劫煞',
      '災煞',
      '月煞',
      '月刑',
      '月厭',
      '大時',
      '天吏',
      '四廢',
      '五墓',
      '申日',
    ]);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(data.duocKetLuanNgay).toBe(false);
    expect(data).not.toHaveProperty('ngayTot');
    const monkey = Array.from({ length: 18 }, (_, i) => congNgayDanSu('2026-11-01', i)).find(
      (date) => lich.tinhCanChiNgay(date).chi === DiaChi.THAN,
    )!;
    expect(monkey).toBeDefined();
    const selected = ctrl().xemChungCuNgay(monkey, tz, 'Q11:SECTION_31');
    expect(selected.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[13]).toMatchObject({
      chuHan: '申日',
      loai: 'CHI_NGAY',
      chi: DiaChi.THAN,
      ketQuaDieuKien: 'KHOP_DIEU_KIEN',
    });
    expect(selected.chiTietMucDaChon?.kyNguonTungRule).toContainEqual(
      expect.objectContaining({
        loaiDieuKien: 'CHI_NGAY',
        maChiNgay: DiaChi.THAN,
        chuHanCuaDieuKien: expect.objectContaining({
          chuNguonHan: '申日',
          maMucNguon: 'Q11:SECTION_31',
        }),
        nguonLich: ['LICH:CAN_CHI_NGAY_DAN_SU'],
      }),
    );
    expect(selected.duocKetLuanNgay).toBe(false);

    const jieDate = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const day = ctrl().xemChungCuNgay(jieDate, tz, 'Q11:SECTION_31');
    const cert = day.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(cert.cacMenhDeNen[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(
      cert.cacMenhDeKy.slice(0, 13).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
    ).toBe(true);
    expect(cert.cacMenhDeKy[13]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
    expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(day.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain('Q11:SECTION_31');
  });

  it('§7 覃恩肆赦 source-only: nine Yi, 忌無, seven missing Yi oracles stay UNKNOWN', () => {
    const id = 'Q11:SECTION_07';
    const out = ctrl().xemChungCuNgay('2026-11-29', tz, id);
    const detail = out.chiTietMucDaChon!;
    expect(detail).toMatchObject({
      maMucNguon: id,
      tenHan: '覃恩肆赦',
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: id,
      trangHanMoDau: '7b',
      trangViet: 845,
      chuHanNen: '宜天徳月徳天徳合月徳合天恩天赦天願王日開日',
      chuHanKy: '忌無',
      soMenhDeKyGoc: 0,
      cacMenhDeKy: [],
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    const cert = detail.chungNhanTronMenhDeNguon!;
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual([
      '天徳',
      '月徳',
      '天徳合',
      '月徳合',
      '天恩',
      '天赦',
      '天願',
      '王日',
      '開日',
    ]);
    expect(cert.cacMenhDeNen).toHaveLength(9);
    expect(cert.cacMenhDeNen.some((x) => x.loai === 'CHUA_KHOA')).toBe(false);
    expect(cert.cacMenhDeNen[4]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
    expect(cert.cacMenhDeNen[8]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
    expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(out.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(id);
    expect(out.duocKetLuanNgay).toBe(false);
    const jieDate = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const onJie = ctrl().xemChungCuNgay(jieDate, tz, id);
    const atJie = onJie.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(atJie.cacMenhDeNen[4]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
    expect(atJie.cacMenhDeNen[8]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(atJie.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
    expect(atJie.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(onJie.duocKetLuanNgay).toBe(false);
  });

  it('§11 / §14 source-only 忌無: exact 11 Yi clauses, absent 陽徳/隂徳 date oracles stay UNKNOWN', () => {
    const cases = [
      ['Q11:SECTION_11', '施恩惠恤孤惸', '9a'],
      ['Q11:SECTION_14', '行惠愛雪寃枉緩刑獄', '9b'],
    ] as const;
    for (const [id, name, page] of cases) {
      const response = ctrl().xemChungCuNgay('2026-11-29', tz, id);
      const detail = response.chiTietMucDaChon!;
      expect(detail).toMatchObject({
        maMucNguon: id,
        tenHan: name,
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
      });
      expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
        maMucNguon: id,
        tenHan: name,
        trangHanMoDau: page,
        trangViet: 847,
        chuHanNen: '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
        chuHanKy: '忌無',
        soMenhDeKyGoc: 0,
        cacMenhDeKy: [],
        daKhoaVanBanHaiChungBan: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        daKhoaToanBoMucQ11TrongNgay: true,
        duocKetLuanNgay: false,
      });
      const proof = detail.chungNhanTronMenhDeNguon!;
      expect(proof.cacMenhDeNen).toHaveLength(11);
      expect(proof.cacMenhDeNen[4]).toMatchObject({
        chuHan: '天恩',
        loai: 'YEU_TO',
        maYeuTo: 'THIEN_AN',
      });
      expect(proof.cacMenhDeNen[4]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      expect(proof.cacMenhDeNen.slice(7, 9)).toEqual([
        expect.objectContaining({
          chuHan: '陽徳',
          loai: 'YEU_TO',
          maYeuTo: 'DUONG_DUC',
        }),
        expect.objectContaining({
          chuHan: '隂徳',
          loai: 'YEU_TO',
          maYeuTo: 'AM_DUC',
        }),
      ]);
      expect(proof.cacMenhDeNen[7]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      expect(proof.cacMenhDeNen[8]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      expect(
        proof.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
      ).toHaveLength(0);
      expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
      expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
      expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(id);
      expect(response.duocKetLuanNgay).toBe(false);
      expect(response).not.toHaveProperty('ngayTot');

      const jieDate = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const jie = ctrl().xemChungCuNgay(jieDate, tz, id);
      const unknown = jie.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(unknown.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      expect(unknown.cacMenhDeNen[4]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      expect(unknown.cacMenhDeNen[7]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(unknown.cacMenhDeNen[8]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(unknown.cacMenhDeNen[10]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(unknown.cacMenhDeKy).toEqual([]);
      expect(jie.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(id);
    }
  });

  it('§13 布政事 source-only: exact one Q5 天恩 Yi and ten Ji, no legacy raw rule or chosen date', () => {
    const result = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_13');
    const detail = result.chiTietMucDaChon!;
    expect(result.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain('Q11:SECTION_13');
    expect(detail).toMatchObject({
      maMucNguon: 'Q11:SECTION_13',
      tenHan: '布政事',
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: 'Q11:SECTION_13',
      trangViet: 847,
      trangHanMoDau: '9b',
      chuHanNen: '宜天恩',
      chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢',
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      soMenhDeKyGoc: 10,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    const certificate = detail.chungNhanTronMenhDeNguon!;
    expect(certificate.cacMenhDeNen).toEqual([
      expect.objectContaining({
        chuHan: '天恩',
        loai: 'YEU_TO',
        maYeuTo: 'THIEN_AN',
      }),
    ]);
    expect(certificate.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '月破',
      '平日',
      '收日',
      '閉日',
      '劫煞',
      '災煞',
      '月煞',
      '月刑',
      '月厭',
      '四廢',
    ]);
    expect(certificate.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(
      true,
    );
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result).not.toHaveProperty('ngayTot');

    const day = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const jie = ctrl().xemChungCuNgay(day, tz, 'Q11:SECTION_13');
    const proof = jie.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(proof.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
    expect(proof.cacMenhDeNen[0]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
    expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(jie.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain('Q11:SECTION_13');
  });

  it('§4/§5 Dâng sớ & biểu chương: 9/11 Yi and 15 Ji, original Q6 臨日 source-readiness, not date verdict', () => {
    for (const h of [
      {
        id: 'Q11:SECTION_04',
        name: '上冊進表章',
        page: '6b',
        nen: '宜天徳月徳天徳合月徳合天赦天願臨日福徳開日',
        len: 9,
        unknown: 6,
      },
      {
        id: 'Q11:SECTION_05',
        name: '上表章',
        page: '7a',
        nen: '宜天徳月徳天徳合月徳合月空天赦天願臨日福徳開日解神',
        len: 11,
        unknown: 7,
      },
    ] as const) {
      const stable = ctrl().xemChungCuNgay('2026-11-29', tz, h.id);
      const row = stable.chiTietMucDaChon!,
        cert = row.chungNhanTronMenhDeNguon!;
      expect(row).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
      });
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: 845,
        chuHanNen: h.nen,
        chuHanKy: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
        soMenhDeKyGoc: 15,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen).toHaveLength(h.len);
      expect(cert.cacMenhDeKy).toHaveLength(15);
      expect(cert.cacMenhDeNen[h.unknown]).toMatchObject({
        chuHan: '臨日',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SOURCE:臨日',
        ketQuaDieuKien: 'KHOP_DIEU_KIEN',
      });
      expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(row.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
      expect(row.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
      expect(row.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(stable.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(h.id);
      expect(stable.duocKetLuanNgay).toBe(false);
      expect(stable).not.toHaveProperty('ngayTot');

      const directional = ctrl().xemChungCuNgay('2026-03-25', tz, h.id);
      const quatrigram = directional.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(
        quatrigram.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
      ).toHaveLength(2);
      for (const i of [0, 2])
        expect(quatrigram.cacMenhDeNen[i]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(quatrigram.cacMenhDeNen[h.unknown]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      expect(quatrigram.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(
        true,
      );
      expect(quatrigram.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(directional.duocKetLuanNgay).toBe(false);

      const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const boundary = ctrl().xemChungCuNgay(date, tz, h.id);
      const atJie = boundary.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(atJie.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(atJie.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(atJie.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      expect(atJie.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(boundary.duocKetLuanNgay).toBe(false);
    }
  });

  it('§15/§16 celebration/banquet: original 15/18 Yi, 12/13 Ji and PC10 never annotates a date', () => {
    for (const h of [
      {
        id: 'Q11:SECTION_15',
        han: '慶賜賞賀',
        page: '10a',
        yi: 15,
        ji: 12,
        nen: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日三合福徳天喜開日',
        ky: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離',
      },
      {
        id: 'Q11:SECTION_16',
        han: '宴會',
        page: '10b',
        yi: 18,
        ji: 13,
        nen: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日民日三合福徳天喜開日六合五合',
        ky: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
      },
    ] as const) {
      const response = ctrl().xemChungCuNgay('2026-11-29', tz, h.id);
      const row = response.chiTietMucDaChon!,
        cert = row.chungNhanTronMenhDeNguon!;
      expect(row).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.han,
        soRuleChuaDuNguon: 0,
        duocKetLuanNgay: false,
      });
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.han,
        trangHanMoDau: h.page,
        trangViet: 848,
        chuHanNen: h.nen,
        chuHanKy: h.ky,
        soMenhDeKyGoc: h.ji,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen).toHaveLength(h.yi);
      expect(cert.cacMenhDeKy).toHaveLength(h.ji);
      expect(
        [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
          (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(row.soDieuKienNenNguon).toBe(row.nenNguonTungRule.length);
      expect(row.soDieuKienKyNguon).toBe(row.kyNguonTungRule.length);
      expect(row.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(h.id);
      expect(response.duocKetLuanNgay).toBe(false);
      expect(response).not.toHaveProperty('ngayTot');
      if (h.id === 'Q11:SECTION_15') {
        expect(row.lienHeKhongChuNenPC09PC11).toHaveLength(1);
        expect(row.lienHeKhongChuNenPC09PC11[0]).toMatchObject({
          maKhoanQ10: 'Q10:PHO_CHU_10',
          maMucDichQ11: h.id,
          viecConDichKhongChuNenHan: '慶賜賞賀',
          duocPhepBoChuNen: false,
          duocKetLuanNgay: false,
        });
      }

      const directional = ctrl().xemChungCuNgay('2026-03-25', tz, h.id);
      const t = directional.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(t.trangThai).toBe('CHUA_CO_ORACLE_DINH_NGAY_YEU_TO');
      expect(t.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toHaveLength(2);
      expect(t.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(t.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(directional.duocKetLuanNgay).toBe(false);

      const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const boundary = ctrl().xemChungCuNgay(date, tz, h.id);
      const atJie = boundary.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      const fixedYi = h.id === 'Q11:SECTION_16' ? [4, 17] : [4];
      const fixedJi = h.id === 'Q11:SECTION_16' ? [11, 12] : [11];
      expect(
        atJie.cacMenhDeNen.every((x, i) =>
          fixedYi.includes(i)
            ? x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'
            : x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(
        atJie.cacMenhDeKy.every((x, i) =>
          fixedJi.includes(i)
            ? x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'
            : x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(atJie.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      expect(atJie.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(boundary.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(h.id);
      expect(boundary.duocKetLuanNgay).toBe(false);
    }
  });

  it('§51 開市 / §52 立劵交易: original production rules 6/7 Yi and 19 Ji with Q10 final veto', () => {
    for (const h of [
      {
        id: 'Q11:SECTION_51',
        name: '開市',
        page: '20a',
        nYi: 6,
        yi: '宜天願民日滿日成日開日五富',
        ji: '忌月破大耗平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空',
      },
      {
        id: 'Q11:SECTION_52',
        name: '立劵交易',
        page: '20b',
        nYi: 7,
        yi: '宜天願民日三合滿日六合五富五合',
        ji: '忌月破大耗平日收日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空五離',
      },
    ] as const) {
      const response = ctrl().xemChungCuNgay('2026-11-29', tz, h.id);
      const row = response.chiTietMucDaChon!,
        cert = row.chungNhanTronMenhDeNguon!;
      expect(row).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        duocKetLuanNgay: false,
      });
      expect(row.soDieuKienNenNguon).toBe(row.nenNguonTungRule.length);
      expect(row.soDieuKienKyNguon).toBe(row.kyNguonTungRule.length);
      expect(row.soDieuKienNenNguon).toBeLessThanOrEqual(h.nYi);
      expect(row.soDieuKienKyNguon).toBeLessThanOrEqual(19);
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: 857,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: 19,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen).toHaveLength(h.nYi);
      expect(cert.cacMenhDeKy).toHaveLength(19);
      expect(
        [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
          (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(row.soRuleChuaDuNguon).toBe(0);
      expect(row.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
      expect(row.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(h.id);
      expect(response.duocKetLuanNgay).toBe(false);
      expect(response).not.toHaveProperty('ngayTot');

      const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const boundary = ctrl().xemChungCuNgay(date, tz, h.id);
      const atJie = boundary.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      const fixedYi = h.id === 'Q11:SECTION_52' ? atJie.cacMenhDeNen[6] : null;
      const fixedJi = h.id === 'Q11:SECTION_52' ? atJie.cacMenhDeKy[18] : null;
      if (h.id === 'Q11:SECTION_52') {
        expect(fixedYi?.chuHan).toBe('五合');
        expect(fixedJi?.chuHan).toBe('五離');
        expect(fixedYi?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        expect(fixedJi?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        expect(
          atJie.cacMenhDeNen.slice(0, 6).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(
          atJie.cacMenhDeKy.slice(0, 18).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
      } else {
        expect(
          [...atJie.cacMenhDeNen, ...atJie.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
      }
      expect(atJie.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      expect(atJie.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(boundary.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(h.id);
      expect(boundary.duocKetLuanNgay).toBe(false);
    }
  });

  it('§39 裁製(裁衣同/): 14 Nghi/9 Kị, Q5 復日 source and no day verdict', () => {
    const id = 'Q11:SECTION_39';
    const response = ctrl().xemChungCuNgay('2026-11-29', tz, id);
    const row = response.chiTietMucDaChon!,
      cert = row.chungNhanTronMenhDeNguon!;
    expect(row).toMatchObject({
      maMucNguon: id,
      tenHan: '裁製',
      soRuleChuaDuNguon: 0,
      duocKetLuanNgay: false,
    });
    expect(cert).toMatchObject({
      maMucNguon: id,
      tenHan: '裁製',
      trangHanMoDau: '17a',
      trangViet: 854,
      chuHanNen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日三合滿日開日復日',
      chuHanKy: '忌月破平日收日劫煞災煞月煞月刑月厭四廢',
      soMenhDeKyGoc: 9,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual([
      '天徳',
      '月徳',
      '天徳合',
      '月徳合',
      '天赦',
      '天願',
      '月恩',
      '四相',
      '時徳',
      '王日',
      '三合',
      '滿日',
      '開日',
      '復日',
    ]);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '月破',
      '平日',
      '收日',
      '劫煞',
      '災煞',
      '月煞',
      '月刑',
      '月厭',
      '四廢',
    ]);
    expect(
      [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
        (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(row.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(id);
    expect(response.duocKetLuanNgay).toBe(false);
    expect(response).not.toHaveProperty('ngayTot');

    const directional = ctrl().xemChungCuNgay('2026-03-25', tz, id);
    const t = directional.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(t.trangThai).toBe('CHUA_CO_ORACLE_DINH_NGAY_YEU_TO');
    expect(t.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toHaveLength(2);
    expect(t.cacMenhDeNen[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(t.cacMenhDeNen[2]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(t.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(t.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const atJie = ctrl().xemChungCuNgay(date, tz, id).chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(
      [...atJie.cacMenhDeNen, ...atJie.cacMenhDeKy].every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(atJie.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
    expect(atJie.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(atJie.duocKetLuanNgay).toBe(false);
  });

  it('§45 豎柱上梁: 11 Yi/14 Ji source contract, trigram-month unknown and Q10 veto', () => {
    const id = 'Q11:SECTION_45';
    const response = ctrl().xemChungCuNgay('2026-11-29', tz, id);
    const row = response.chiTietMucDaChon!;
    const cert = row.chungNhanTronMenhDeNguon!;
    expect(row).toMatchObject({
      maMucNguon: id,
      tenHan: '豎柱上梁',
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      duocKetLuanNgay: false,
    });
    expect(cert).toMatchObject({
      maMucNguon: id,
      tenHan: '豎柱上梁',
      trangHanMoDau: '18b',
      trangViet: 855,
      chuHanNen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日',
      chuHanKy: '忌月建月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓',
      soMenhDeKyGoc: 14,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual([
      '天徳',
      '月徳',
      '天徳合',
      '月徳合',
      '天赦',
      '天願',
      '月恩',
      '四相',
      '時徳',
      '三合',
      '開日',
    ]);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '月建',
      '月破',
      '平日',
      '收日',
      '閉日',
      '劫煞',
      '災煞',
      '月煞',
      '月刑',
      '月厭',
      '大時',
      '天吏',
      '四廢',
      '五墓',
    ]);
    expect(
      [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
        (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(id);
    expect(row.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(row.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(row.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(response.duocKetLuanNgay).toBe(false);
    expect(response).not.toHaveProperty('ngayTot');

    const directional = ctrl().xemChungCuNgay('2026-03-25', tz, id);
    const trigram = directional.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(trigram.trangThai).toBe('CHUA_CO_ORACLE_DINH_NGAY_YEU_TO');
    expect(
      trigram.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
    ).toHaveLength(2);
    expect(trigram.cacMenhDeNen[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(trigram.cacMenhDeNen[2]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(trigram.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(trigram.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(directional.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(id);

    const jieDate = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const boundary = ctrl().xemChungCuNgay(jieDate, tz, id);
    const atJie = boundary.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(atJie.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(atJie.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(atJie.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
    expect(atJie.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(boundary.duocKetLuanNgay).toBe(false);
  });

  it('§28 進人口: 7 Yi and 17 independent Ji with 死神, 天倉, 九空; Q10 veto remains', () => {
    const id = 'Q11:SECTION_28';
    const response = ctrl().xemChungCuNgay('2026-11-29', tz, id);
    const detail = response.chiTietMucDaChon!;
    const cert = detail.chungNhanTronMenhDeNguon!;
    expect(detail).toMatchObject({
      maMucNguon: id,
      tenHan: '進人口',
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      duocKetLuanNgay: false,
    });
    expect(cert).toMatchObject({
      maMucNguon: id,
      tenHan: '進人口',
      trangHanMoDau: '14a',
      trangViet: 851,
      chuHanNen: '宜天願民日三合滿日收日六合天倉',
      chuHanKy: '忌月破平日死神閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四窮五墓九空往亡',
      soMenhDeKyGoc: 17,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual([
      '天願',
      '民日',
      '三合',
      '滿日',
      '收日',
      '六合',
      '天倉',
    ]);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '月破',
      '平日',
      '死神',
      '閉日',
      '劫煞',
      '災煞',
      '月煞',
      '月刑',
      '月害',
      '月厭',
      '大時',
      '天吏',
      '四廢',
      '四窮',
      '五墓',
      '九空',
      '往亡',
    ]);
    expect(
      [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
        (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(id);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(response.duocKetLuanNgay).toBe(false);
    expect(response).not.toHaveProperty('ngayTot');
    const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const jie = ctrl().xemChungCuNgay(date, tz, id);
    const unknown = jie.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(unknown.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(unknown.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(unknown.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
    expect(unknown.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(jie.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(id);
    expect(jie.duocKetLuanNgay).toBe(false);
  });

  it('§25/§26 marriage source-only: exact 14/12 Yi and 20 Ji with fixed Ngũ Hợp/Ngũ Ly/Bát Chuyên', () => {
    for (const h of [
      {
        id: 'Q11:SECTION_25',
        name: '結婚姻',
        page: '13a',
        viet: 850,
        extra: true,
        nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜六合五合',
      },
      {
        id: 'Q11:SECTION_26',
        name: '納采問名',
        page: '13b',
        viet: 851,
        extra: false,
        nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜',
      },
    ] as const) {
      const response = ctrl().xemChungCuNgay('2026-11-29', tz, h.id);
      const row = response.chiTietMucDaChon!;
      const cert = row.chungNhanTronMenhDeNguon!;
      expect(row).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
      });
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangViet: h.viet,
        trangHanMoDau: h.page,
        chuHanNen: h.nen,
        chuHanKy:
          '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
        soMenhDeKyGoc: 20,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen).toHaveLength(h.extra ? 14 : 12);
      expect(cert.cacMenhDeKy).toHaveLength(20);
      expect(cert.cacMenhDeKy[18]?.chuHan).toBe('五離');
      expect(cert.cacMenhDeKy[19]?.chuHan).toBe('八專');
      if (h.extra) expect(cert.cacMenhDeNen[13]?.chuHan).toBe('五合');
      expect(
        [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
          (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(response.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(h.id);
      expect(row.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
      expect(row.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(response.duocKetLuanNgay).toBe(false);
      expect(response).not.toHaveProperty('ngayTot');

      const changed = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const jie = ctrl().xemChungCuNgay(changed, tz, h.id);
      const proof = jie.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(proof.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      expect(
        proof.cacMenhDeNen.slice(0, 12).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
      ).toBe(true);
      if (h.extra) {
        expect(proof.cacMenhDeNen[12]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(proof.cacMenhDeNen[13]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      }
      expect(
        proof.cacMenhDeKy.slice(0, 18).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
      ).toBe(true);
      expect(proof.cacMenhDeKy[18]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      expect(proof.cacMenhDeKy[19]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(jie.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(h.id);
      expect(jie.duocKetLuanNgay).toBe(false);
    }
  });

  it('§23/§24 original 18/19 Yi and 15 Ji, corrected Q5 守日 source predicate but no day verdict', () => {
    for (const info of [
      {
        id: 'Q11:SECTION_23',
        name: '上官赴任',
        yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日',
        count: 18,
        extra: false,
      },
      {
        id: 'Q11:SECTION_24',
        name: '臨政親民',
        yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日六儀',
        count: 19,
        extra: true,
      },
    ] as const) {
      const out = ctrl().xemChungCuNgay('2026-11-29', tz, info.id);
      const detail = out.chiTietMucDaChon!;
      const proof = detail.chungNhanTronMenhDeNguon!;
      expect(detail).toMatchObject({
        maMucNguon: info.id,
        tenHan: info.name,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
      });
      expect(proof).toMatchObject({
        maMucNguon: info.id,
        tenHan: info.name,
        trangViet: 850,
        trangHanMoDau: '12b',
        chuHanNen: info.yi,
        chuHanKy: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
        soMenhDeKyGoc: 15,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      });
      expect(proof.cacMenhDeNen).toHaveLength(info.count);
      expect(proof.cacMenhDeKy).toHaveLength(15);
      expect(proof.cacMenhDeNen.slice(10, 14)).toEqual([
        expect.objectContaining({
          chuHan: '官日',
          loai: 'CHUA_KHOA',
          maDieuKienNguon: 'Q11:SOURCE:官日',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        }),
        expect.objectContaining({
          chuHan: '守日',
          loai: 'CHUA_KHOA',
          maDieuKienNguon: 'Q11:SOURCE:守日',
          // 2026-11-29 is NOT corrected Q5 守日; it must NOT be UNKNOWN.
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        }),
        expect.objectContaining({
          chuHan: '相日',
          loai: 'CHUA_KHOA',
          maDieuKienNguon: 'Q11:SOURCE:相日',
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        }),
        expect.objectContaining({
          chuHan: '臨日',
          loai: 'CHUA_KHOA',
          maDieuKienNguon: 'Q11:SOURCE:臨日',
          ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        }),
      ]);
      expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(proof.cacMenhDeKy[13]?.chuHan).toBe('五墓');
      expect(proof.cacMenhDeKy[14]?.chuHan).toBe('往亡');
      if (info.extra) {
        expect(proof.cacMenhDeNen[18]).toMatchObject({
          chuHan: '六儀',
          loai: 'YEU_TO',
          maYeuTo: 'LUC_NGHI',
        });
      }
      expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
      expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
      expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(out.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(info.id);
      expect(out.duocKetLuanNgay).toBe(false);
      const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const jie = ctrl().xemChungCuNgay(date, tz, info.id);
      const unknown = jie.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(unknown.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(unknown.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(unknown.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
      expect(jie.duocKetLuanNgay).toBe(false);
    }
  });

  it('§10 舉正直 source-only: 14 Nghi, 13 Kị, with Q5 directional-trigram day limits', () => {
    const id = 'Q11:SECTION_10';
    const output = ctrl().xemChungCuNgay('2026-11-29', tz, id);
    const detail = output.chiTietMucDaChon!;
    expect(output.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(id);
    expect(detail).toMatchObject({
      maMucNguon: id,
      tenHan: '舉正直',
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    const cert = detail.chungNhanTronMenhDeNguon!;
    expect(cert).toMatchObject({
      maMucNguon: id,
      tenHan: '舉正直',
      trangViet: 846,
      trangHanMoDau: '8b',
      chuHanNen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日',
      chuHanKy: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢',
      soMenhDeKyGoc: 13,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen).toHaveLength(14);
    expect(cert.cacMenhDeKy).toHaveLength(13);
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual([
      '天徳',
      '月徳',
      '天徳合',
      '月徳合',
      '天赦',
      '天願',
      '月恩',
      '四相',
      '時徳',
      '王日',
      '建日',
      '吉期',
      '天喜',
      '開日',
    ]);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '月破',
      '平日',
      '收日',
      '滿日',
      '閉日',
      '劫煞',
      '災煞',
      '月煞',
      '月刑',
      '月厭',
      '大時',
      '天吏',
      '四廢',
    ]);
    expect(
      [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
        (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(output.duocKetLuanNgay).toBe(false);
    expect(output).not.toHaveProperty('ngayTot');

    // Use April: lunar month Mão has only directional-trigram Q5
    // 天德 / 天德合, so exactly two Yi UNKNOWN even on a stable day.
    const directional = ctrl().xemChungCuNgay('2026-03-25', tz, id);
    const dcert = directional.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(dcert.cacMenhDeNen[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(dcert.cacMenhDeNen[2]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(dcert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toHaveLength(
      2,
    );
    expect(dcert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(dcert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(directional.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(id);

    const day = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const boundary = ctrl().xemChungCuNgay(day, tz, id);
    const jie = boundary.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(jie.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
    expect(jie.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(jie.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    expect(boundary.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(id);
    expect(boundary.duocKetLuanNgay).toBe(false);
  });

  it('§49 經絡 and §50 醞釀 full bilingual original source: 5/4 Yi, 11 Ji, fixed 庚/辛 stem across Jie', () => {
    for (const h of [
      {
        id: 'Q11:SECTION_49',
        name: '經絡',
        han: '19b',
        viet: 856,
        yi: '宜天願三合滿日六合五富',
        ji: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢庚日',
        last: '庚日',
        can: ThienCan.CANH,
        len: 5,
      },
      {
        id: 'Q11:SECTION_50',
        name: '醞釀',
        han: '20a',
        viet: 857,
        yi: '宜天願三合六合五富',
        ji: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢辛日',
        last: '辛日',
        can: ThienCan.TAN,
        len: 4,
      },
    ] as const) {
      const result = ctrl().xemChungCuNgay('2026-11-29', tz, h.id);
      const row = result.chiTietMucDaChon!;
      const cert = row.chungNhanTronMenhDeNguon!;
      expect(result.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain(h.id);
      expect(row).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        duocKetLuanNgay: false,
      });
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.han,
        trangViet: h.viet,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: 11,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen).toHaveLength(h.len);
      expect(cert.cacMenhDeKy).toHaveLength(11);
      expect(cert.cacMenhDeKy[10]).toMatchObject({
        chuHan: h.last,
        loai: 'CAN_NGAY',
        can: h.can,
        ketQuaDieuKien:
          lich.tinhCanChiNgay('2026-11-29').can === h.can
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN',
      });
      expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(row.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
      expect(row.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(row.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
      expect(result.duocKetLuanNgay).toBe(false);
      expect(result).not.toHaveProperty('ngayTot');

      const canhOrTan = Array.from({ length: 15 }, (_, i) => congNgayDanSu('2026-11-01', i)).find(
        (date) => lich.tinhCanChiNgay(date).can === h.can,
      )!;
      const selected = ctrl().xemChungCuNgay(canhOrTan, tz, h.id);
      expect(selected.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[10]).toMatchObject({
        loai: 'CAN_NGAY',
        chuHan: h.last,
        can: h.can,
        ketQuaDieuKien: 'KHOP_DIEU_KIEN',
      });
      expect(selected.chiTietMucDaChon?.kyNguonTungRule).toEqual([]);

      const jieDate = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const boundary = ctrl().xemChungCuNgay(jieDate, tz, h.id);
      const proof = boundary.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(proof.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(
        proof.cacMenhDeKy.slice(0, 10).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
      ).toBe(true);
      expect(proof.cacMenhDeKy[10]?.ketQuaDieuKien).toBe(
        lich.tinhCanChiNgay(jieDate).can === h.can ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      );
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(boundary.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(h.id);
      expect(boundary.duocKetLuanNgay).toBe(false);
    }
  });

  it('§47 鼓鑄: ten independent Q4/Q5/Q6/Q20 Ji with NO Yi or vertical, never Q10 day verdict', () => {
    const result = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_47');
    expect(result.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain('Q11:SECTION_47');
    expect(result.chiTietMucDaChon).toMatchObject({
      maMucNguon: 'Q11:SECTION_47',
      tenHan: '鼓鑄',
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    const certificate = result.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    expect(certificate).toMatchObject({
      maMucNguon: 'Q11:SECTION_47',
      trangHanMoDau: '19b',
      trangViet: 856,
      chuHanNen: null,
      chuHanKy: '忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 10,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(certificate.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
      '月破',
      '平日',
      '收日',
      '劫煞',
      '災煞',
      '月煞',
      '月刑',
      '月厭',
      '四廢',
      '九焦',
    ]);
    expect(certificate.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(
      true,
    );
    expect(result.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(result.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(
      'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
    );
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result).not.toHaveProperty('ngayTot');

    const atJieDate = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const atJie = ctrl().xemChungCuNgay(atJieDate, tz, 'Q11:SECTION_47');
    expect(atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
    expect(
      atJie.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(atJie.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain('Q11:SECTION_47');
  });

  it('§48 苫蓋: exact Q11 Kị Thiên Hỏa (Q6/Q10 Tai Sát) and Ngọ, no vertical or date verdict', () => {
    const output = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_48');
    const detail = output.chiTietMucDaChon!;
    expect(output.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).toContain('Q11:SECTION_48');
    expect(detail).toMatchObject({
      maMucNguon: 'Q11:SECTION_48',
      tenHan: '苫蓋',
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: 'Q11:SECTION_48',
      trangViet: 856,
      trangHanMoDau: '19b',
      chuHanNen: null,
      chuHanKy: '忌天火午日',
      soMenhDeKyGoc: 2,
      cacMenhDeNen: [],
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeKy.map((x) => [x.chuHan, x.loai])).toEqual([
      ['天火', 'YEU_TO'],
      ['午日', 'CHI_NGAY'],
    ]);
    expect(
      detail.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
        (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
      ),
    ).toBe(true);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(output.duocKetLuanNgay).toBe(false);
    expect(output).not.toHaveProperty('ngayTot');
    const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
    const atBoundary = ctrl().xemChungCuNgay(date, tz, 'Q11:SECTION_48');
    expect(atBoundary.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.trangThai).toBe(
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    );
    expect(
      atBoundary.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[0]?.ketQuaDieuKien,
    ).toBe('CHUA_DU_CHUNG_CU');
    expect(atBoundary.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).not.toContain(
      'Q11:SECTION_48',
    );
  });

  it('§38 針刺 original Q4 血支 and Q6/Q9 血忌 dated only; still NO legacy vertical or Q10 verdict', () => {
    const date = '2026-11-29';
    const data = ctrl().xemChungCuNgay(date, tz, 'Q11:SECTION_38');
    const detail = data.chiTietMucDaChon!;
    expect(detail).toMatchObject({
      maMucNguon: 'Q11:SECTION_38',
      tenHan: '針刺',
      soDieuKienNenNguon: 0,
      soDieuKienKyNguon: 0,
      nenNguonTungRule: [],
      kyNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: 'Q11:SECTION_38',
      tenHan: '針刺',
      trangHanMoDau: '16b',
      trangViet: 854,
      chuHanNen: null,
      chuHanKy: '忌血支血忌',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 2,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      trangThai: 'DA_KHOA_MENH_DE_TRONG_NGAY',
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeKy).toEqual([
      expect.objectContaining({ chuHan: '血支', loai: 'YEU_TO', maYeuTo: 'HUYET_CHI' }),
      {
        chuHan: '血忌',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_38:血忌',
        ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
      },
    ]);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(data.mucDaKhoaTronNguonQ11).toContainEqual(
      expect.objectContaining({ maMucNguon: 'Q11:SECTION_38' }),
    );
    expect(data.soMucChuaCoCrosswalk).toBe(35);
    expect(data.duocKetLuanNgay).toBe(false);
    expect(data).not.toHaveProperty('ngayTot');

    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const d = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), z);
      const out = ctrl().xemChungCuNgay(d, z, 'Q11:SECTION_38');
      expect(out.chiTietMucDaChon?.chungNhanTronMenhDeNguon).toMatchObject({
        chuHanNen: null,
        chuHanKy: '忌血支血忌',
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(
        out.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
          (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(out.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(
        'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
      );
      expect(out.duocKetLuanNgay).toBe(false);
    }
  });

  it('§37 療目 exposes ONLY ORIGINAL Ji 閉日 and Hán conclusion 無宜日, never Yi even on non-Bế', () => {
    const day = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_37');
    const detail = day.chiTietMucDaChon!;
    expect(detail).toMatchObject({
      maMucNguon: 'Q11:SECTION_37',
      tenHan: '療目',
      soDieuKienNenNguon: 0,
      nenNguonTungRule: [],
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      maMucNguon: 'Q11:SECTION_37',
      tenHan: '療目',
      trangViet: 854,
      trangHanMoDau: '16b',
      chuHanNen: null,
      chuHanKy: '忌閉日',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 1,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    });
    expect(detail.chungNhanTronMenhDeNguon?.cacMenhDeKy).toEqual([
      expect.objectContaining({ chuHan: '閉日', loai: 'TRUC', truc: 'BE' }),
    ]);
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(day.mucDaKhoaTronNguonQ11.some((x) => x.maMucNguon === 'Q11:SECTION_37')).toBe(true);
    expect(day.duocKetLuanNgay).toBe(false);
    expect(day).not.toHaveProperty('ngayTot');
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const transition = ctrl().xemChungCuNgay(date, zone, 'Q11:SECTION_37');
      expect(transition.chiTietMucDaChon?.chungNhanTronMenhDeNguon).toMatchObject({
        chuHanNen: null,
        chuHanKy: '忌閉日',
        daKhoaToanBoMucQ11TrongNgay: false,
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
        duocKetLuanNgay: false,
      });
      expect(
        transition.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy[0]?.ketQuaDieuKien,
      ).toBe('CHUA_DU_CHUNG_CU');
      expect(transition.mucDaKhoaTronNguonQ11.some((x) => x.maMucNguon === 'Q11:SECTION_37')).toBe(
        false,
      );
    }
  });

  it('§59 cleaning and §64 capturing use whole original Yi AND Ji sources but never choose days', () => {
    const checks = [
      { n: 59, han: '掃舍宇', page: 859, yi: '宜除日除神', ji: '忌無', yiCount: 2, jiCount: 0 },
      { n: 64, han: '捕捉', page: 860, yi: '宜執日收日', ji: '忌往亡', yiCount: 2, jiCount: 1 },
    ] as const;
    for (const expected of checks) {
      const id = 'Q11:SECTION_' + expected.n;
      const out = ctrl().xemChungCuNgay('2026-11-29', tz, id);
      const detail = out.chiTietMucDaChon!;
      expect(detail.maMucNguon).toBe(id);
      expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
        maMucNguon: id,
        tenHan: expected.han,
        trangViet: expected.page,
        chuHanNen: expected.yi,
        chuHanKy: expected.ji,
        soMenhDeKyGoc: expected.jiCount,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: true,
        duocKetLuanNgay: false,
      });
      expect(detail.chungNhanTronMenhDeNguon!.cacMenhDeNen).toHaveLength(expected.yiCount);
      expect(detail.chungNhanTronMenhDeNguon!.cacMenhDeKy).toHaveLength(expected.jiCount);
      expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
      expect(detail.lyDoChuaDuKetLuan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
      expect(out.mucDaKhoaTronNguonQ11.some((x) => x.maMucNguon === id)).toBe(true);
      expect(out.duocKetLuanNgay).toBe(false);
      expect(out).not.toHaveProperty('ngayTot');
    }
  });

  it('§17 source text is complete but a month-changing Jie day cannot prove a full civil day', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const out = ctrl().xemChungCuNgay(date, zone, 'Q11:SECTION_17');
      expect(out.mucDaKhoaTronNguonQ11).toEqual([]);
      expect(out.chiTietMucDaChon?.chungNhanTronMenhDeNguon).toMatchObject({
        trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(
        out.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen.every(
          (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(out.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(
        'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY',
      );
      expect(out.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
      expect(out.duocKetLuanNgay).toBe(false);
    }
  });

  it('§72 安葬 original source traces with actual rule IDs and Việt–Hán references, no verdict', () => {
    const result = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_72');
    const detail = result.chiTietMucDaChon!;
    expect(detail.maMucNguon).toBe('Q11:SECTION_72');
    expect(detail.tenHan).toBe('安葬');
    expect(detail.duocKetLuanNgay).toBe(false);
    expect(detail.chungNhanTronMenhDeNguon).toMatchObject({
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: true,
      duocKetLuanNgay: false,
    });
    expect(detail.lyDoChuaDuKetLuan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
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

  it('unmapped §56 has two scoped Hán clauses, not false generic Ji days', () => {
    const target = 'Q11:SECTION_56';
    const date = '2026-11-29';
    const sexagenary = lich.tinhCanChiNgay(date);
    const result = ctrl().xemChungCuNgay(date, tz, target);
    const detail = result.chiTietMucDaChon!;
    expect(detail.tenHan).toBe('開渠穿井');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(detail.lyDoChuaDuKetLuan).toContain('Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA');
    expect(detail.nenNguonTungRule).toEqual([]);
    expect(detail.kyNguonTungRule).toEqual([]);
    expect(detail.soDieuKienKyNguon).toBe(0);
    expect(result.mucCoChungCuTungRule.some((row) => row.maMucNguon === target)).toBe(false);
    expect(detail.menhDeCoPhamVi.map((row) => row.chuHanNguon)).toEqual([
      '壬日止忌開渠',
      '卯日止忌穿井',
    ]);
    expect(detail.menhDeCoPhamVi.map((row) => row.ketQuaDieuKien)).toEqual([
      sexagenary.can === ThienCan.NHAM ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      sexagenary.chi === DiaChi.MAO ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    ]);
    expect(
      detail.menhDeCoPhamVi.every(
        (x) =>
          x.phiaVanBanHan === 'JI' &&
          x.duocKetLuanNgay === false &&
          x.phamVi === 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
      ),
    ).toBe(true);
    const source = layNguyenVanHanMucQ11(target)!.kyHan;
    for (const clause of detail.menhDeCoPhamVi) {
      expect(
        source.slice(clause.viTriTrongDoan, clause.viTriTrongDoan + clause.chuHanNguon.length),
      ).toBe(clause.chuHanNguon);
    }
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result).not.toHaveProperty('ngayTot');
  });

  it('§8 Yi-only scope and §58 Ji-only scope remain UNKNOWN on every real date', () => {
    const dates = ['2026-01-20', '2026-06-05', '2026-11-29'];
    for (const date of dates) {
      const index = ctrl().xemChungCuNgay(date, tz);
      expect(index.mucCoCauPhamVi.map((x) => x.maMucNguon)).toEqual([
        'Q11:SECTION_08',
        'Q11:SECTION_56',
        'Q11:SECTION_58',
      ]);
      expect(index.mucCoCauPhamVi.map((x) => x.soCauCoPhamVi)).toEqual([1, 2, 1]);
      for (const [id, text, side] of [
        ['Q11:SECTION_08', '止宜襲爵受封', 'YI'],
        ['Q11:SECTION_58', '止忌補垣', 'JI'],
      ] as const) {
        const data = ctrl().xemChungCuNgay(date, tz, id);
        expect(data.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(
          'Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA',
        );
        expect(data.chiTietMucDaChon?.menhDeCoPhamVi).toHaveLength(1);
        const source = data.chiTietMucDaChon!.menhDeCoPhamVi[0]!;
        expect(source.chuHanNguon).toBe(text);
        expect(source.phiaVanBanHan).toBe(side);
        expect(source.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(source.dieuKien.loai).toBe('CHUA_KHOA');
        expect(source.duocKetLuanNgay).toBe(false);
        expect(data.chiTietMucDaChon?.soDieuKienNenNguon).toBe(0);
        expect(data.chiTietMucDaChon?.soDieuKienKyNguon).toBe(0);
        expect(data.mucCoChungCuTungRule.some((x) => x.maMucNguon === id)).toBe(false);
        expect(data.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('Can Nhâm-only versus Chi Mão-only source conditions stay distinct across real dates', () => {
    const dates = Array.from({ length: 365 }, (_, i) => congNgayDanSu('2026-01-01', i));
    const byStem = dates.find((date) => lich.tinhCanChiNgay(date).can === ThienCan.NHAM)!;
    const byBranch = dates.find((date) => lich.tinhCanChiNgay(date).chi === DiaChi.MAO)!;
    expect(byStem).toBeDefined();
    expect(byBranch).toBeDefined();
    for (const [day, expectedStem, expectedBranch] of [
      [byStem, true, false],
      [byBranch, false, true],
    ] as const) {
      const result = ctrl().xemChungCuNgay(day, tz, 'Q11:SECTION_56');
      const subject = result.chiTietMucDaChon!;
      expect(subject.menhDeCoPhamVi[0]?.ketQuaDieuKien === 'KHOP_DIEU_KIEN').toBe(expectedStem);
      expect(subject.menhDeCoPhamVi[1]?.ketQuaDieuKien === 'KHOP_DIEU_KIEN').toBe(expectedBranch);
      expect(subject.soDieuKienKyNguon).toBe(0);
      expect(subject.duocKetLuanNgay).toBe(false);
    }
  });

  it('§56 source crosslink PC08 is shared with 2 Hán subactivities but cannot suppress Yi', () => {
    const selected = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_56');
    const source = selected.chiTietMucDaChon!;
    expect(source.lienHeNguonQ10TheoViecCon).toHaveLength(2);
    expect(source.lienHeNguonQ10TheoViecCon.map((x) => x.maKhoanQ10)).toEqual([
      'Q10:PHO_CHU_08',
      'Q10:PHO_CHU_08',
    ]);
    expect(source.lienHeNguonQ10TheoViecCon.map((x) => x.chuHanKhoanQ10)).toEqual([
      '夘日忌穿井不註宜開渠',
      '壬日忌開渠不註宜穿井',
    ]);
    expect(source.lienHeNguonQ10TheoViecCon.map((x) => x.chuHanMucQ11)).toEqual([
      '卯日止忌穿井',
      '壬日止忌開渠',
    ]);
    expect(
      source.lienHeNguonQ10TheoViecCon.every(
        (x) => x.duocPhepBoChuNen === false && x.duocKetLuanNgay === false,
      ),
    ).toBe(true);
    expect(source.nenNguonTungRule).toEqual([]);
    expect(source.kyNguonTungRule).toEqual([]);
    expect(source.duocKetLuanNgay).toBe(false);
    for (const key of ['Q11:SECTION_08', 'Q11:SECTION_58', 'Q11:SECTION_12']) {
      expect(
        ctrl().xemChungCuNgay('2026-11-29', tz, key).chiTietMucDaChon?.lienHeNguonQ10TheoViecCon,
      ).toEqual([]);
    }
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
    for (const [code, expected] of [
      ['Q11:SECTION_08', 1],
      ['Q11:SECTION_56', 2],
      ['Q11:SECTION_58', 1],
    ] as const) {
      const scoped = await fetch(
        base +
          '/book/volumes/11/day-source-evidence?ngayDanSu=2026-11-29&maMucNguon=' +
          encodeURIComponent(code),
      );
      expect(scoped.status).toBe(200);
      const detail = (await scoped.json()) as ReturnType<
        ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
      >;
      expect(detail.chiTietMucDaChon?.maMucNguon).toBe(code);
      expect(detail.chiTietMucDaChon?.menhDeCoPhamVi).toHaveLength(expected);
      expect(detail.chiTietMucDaChon?.soDieuKienKyNguon).toBe(0);
      expect(detail.chiTietMucDaChon?.lienHeNguonQ10TheoViecCon).toHaveLength(
        code === 'Q11:SECTION_56' ? 2 : 0,
      );
      expect(detail.chiTietMucDaChon?.soDieuKienNenNguon).toBe(0);
      expect(detail.mucCoCauPhamVi.map((x) => x.maMucNguon)).toEqual([
        'Q11:SECTION_08',
        'Q11:SECTION_56',
        'Q11:SECTION_58',
      ]);
      expect(detail.duocKetLuanNgay).toBe(false);
      expect(detail).not.toHaveProperty('ngayTot');
    }

    const full = await fetch(
      base +
        '/book/volumes/11/day-source-evidence?ngayDanSu=2026-11-29&maMucNguon=Q11%3ASECTION_17',
    );
    expect(full.status).toBe(200);
    const fullResponse = (await full.json()) as ReturnType<
      ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
    >;
    expect(fullResponse.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.chuHanNen).toBe('宜成日開日');
    expect(fullResponse.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.chuHanKy).toBe('忌無');
    expect(fullResponse.mucDaKhoaTronNguonQ11).toHaveLength(56);
    expect(fullResponse.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(
      'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
    );
    for (const [id, han, yi, ji] of [
      [
        'Q11:SECTION_04',
        '上冊進表章',
        '宜天徳月徳天徳合月徳合天赦天願臨日福徳開日',
        '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
      ],
      [
        'Q11:SECTION_05',
        '上表章',
        '宜天徳月徳天徳合月徳合月空天赦天願臨日福徳開日解神',
        '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
      ],
      [
        'Q11:SECTION_10',
        '舉正直',
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日',
        '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢',
      ],
      ['Q11:SECTION_07', '覃恩肆赦', '宜天徳月徳天徳合月徳合天恩天赦天願王日開日', '忌無'],
      [
        'Q11:SECTION_15',
        '慶賜賞賀',
        '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日三合福徳天喜開日',
        '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離',
      ],
      [
        'Q11:SECTION_16',
        '宴會',
        '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日民日三合福徳天喜開日六合五合',
        '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
      ],
      [
        'Q11:SECTION_51',
        '開市',
        '宜天願民日滿日成日開日五富',
        '忌月破大耗平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空',
      ],
      [
        'Q11:SECTION_52',
        '立劵交易',
        '宜天願民日三合滿日六合五富五合',
        '忌月破大耗平日收日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空五離',
      ],
      [
        'Q11:SECTION_39',
        '裁製',
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日三合滿日開日復日',
        '忌月破平日收日劫煞災煞月煞月刑月厭四廢',
      ],
      [
        'Q11:SECTION_45',
        '豎柱上梁',
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日',
        '忌月建月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓',
      ],
      [
        'Q11:SECTION_28',
        '進人口',
        '宜天願民日三合滿日收日六合天倉',
        '忌月破平日死神閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四窮五墓九空往亡',
      ],
      [
        'Q11:SECTION_25',
        '結婚姻',
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜六合五合',
        '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
      ],
      [
        'Q11:SECTION_26',
        '納采問名',
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜',
        '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
      ],
      [
        'Q11:SECTION_23',
        '上官赴任',
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日',
        '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
      ],
      [
        'Q11:SECTION_24',
        '臨政親民',
        '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日六儀',
        '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
      ],
      [
        'Q11:SECTION_49',
        '經絡',
        '宜天願三合滿日六合五富',
        '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢庚日',
      ],
      [
        'Q11:SECTION_50',
        '醞釀',
        '宜天願三合六合五富',
        '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢辛日',
      ],
      [
        'Q11:SECTION_11',
        '施恩惠恤孤惸',
        '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
        '忌無',
      ],
      ['Q11:SECTION_13', '布政事', '宜天恩', '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢'],
      [
        'Q11:SECTION_14',
        '行惠愛雪寃枉緩刑獄',
        '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
        '忌無',
      ],
      [
        'Q11:SECTION_31',
        '安牀',
        '宜危日',
        '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日',
      ],
      ['Q11:SECTION_37', '療目', null, '忌閉日'],
      ['Q11:SECTION_38', '針刺', null, '忌血支血忌'],
      ['Q11:SECTION_47', '鼓鑄', null, '忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦'],
      ['Q11:SECTION_48', '苫蓋', null, '忌天火午日'],
      ['Q11:SECTION_59', '掃舍宇', '宜除日除神', '忌無'],
      ['Q11:SECTION_64', '捕捉', '宜執日收日', '忌往亡'],
      ['Q11:SECTION_67', '乘船渡水', null, '忌招搖咸池八風九坎觸水龍'],
    ] as const) {
      const res = await fetch(
        base +
          '/book/volumes/11/day-source-evidence?ngayDanSu=2026-11-29&maMucNguon=' +
          encodeURIComponent(id),
      );
      expect(res.status).toBe(200);
      const data = (await res.json()) as ReturnType<
        ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
      >;
      expect(data.chiTietMucDaChon?.chungNhanTronMenhDeNguon).toMatchObject({
        maMucNguon: id,
        tenHan: han,
        chuHanNen: yi,
        chuHanKy: ji,
        duocKetLuanNgay: false,
      });
      expect(data.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(
        'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
      );
      expect(data.duocKetLuanNgay).toBe(false);
    }

    expect(fullResponse.duocKetLuanNgay).toBe(false);
    expect(JSON.stringify(data)).not.toContain('ngayTot');
    expect(JSON.stringify(data)).not.toContain('ngaySinh');
    for (const [id, operation] of [
      ['Q11:SECTION_19', 'Q10:PHO_CHU_09'],
      ['Q11:SECTION_22', 'Q10:PHO_CHU_09'],
      ['Q11:SECTION_15', 'Q10:PHO_CHU_10'],
      ['Q11:SECTION_34', 'Q10:PHO_CHU_11'],
    ] as const) {
      const res = await fetch(
        base +
          '/book/volumes/11/day-source-evidence?ngayDanSu=2026-11-29&maMucNguon=' +
          encodeURIComponent(id),
      );
      expect(res.status).toBe(200);
      const data = (await res.json()) as ReturnType<
        ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
      >;
      expect(data.lienHeNgayCanChiQ10Q11).toHaveLength(4);
      expect(data.chiTietMucDaChon?.lienHeKhongChuNenPC09PC11).toEqual([
        expect.objectContaining({
          maKhoanQ10: operation,
          maMucDichQ11: id,
          duocPhepBoChuNen: false,
          duocKetLuanNgay: false,
        }),
      ]);
      expect(data.duocKetLuanNgay).toBe(false);
    }
    // Same HTTP endpoint, four original Q11 uses of Q5 母倉.
    // The Q1 boundary fact is visible, but 土王後 has no day oracle.
    for (const [date, region] of [
      ['2026-04-16', 'NGOAI_18_NGAY_THO_VUONG'],
      ['2026-04-17', 'NGAY_DAU_18_NGAY'],
      ['2026-04-18', 'SAU_NGAY_DAU_TRUOC_LAP'],
      ['2026-05-05', 'NGAY_LAP'],
    ] as const) {
      const id = date === '2026-04-17' ? 'Q11:SECTION_70' : 'Q11:SECTION_53';
      const response = await fetch(
        base +
          '/book/volumes/11/day-source-evidence?ngayDanSu=' +
          date +
          '&maMucNguon=' +
          encodeURIComponent(id),
      );
      expect(response.status).toBe(200);
      const book = (await response.json()) as ReturnType<
        ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
      >;
      expect(book.chiTietMucDaChon?.thuTuMauThuongQ10).toMatchObject({
        ngayDanSu: date,
        banHanQ10: 'Q10:WYG_010-10b..11a',
        banVietQ10: 'T1_Q10_IN771_772_PDF778_779',
        kyHanQ10: '己午',
        kyHanQ5: '巳午',
        chuVietQ10: 'Tị Ngọ',
        duocPhepGhiNhanMauThuongQ11: false,
        duocPhepCanCatHungQ10: false,
        duocKetLuanNgay: false,
      });
      expect(book.chiTietMucDaChon?.ranhMauThuongQ5).toMatchObject({
        ngay: date,
        vungRanh: region,
        maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
        ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
        duocPhepGhiNhanNhanToQ11: false,
        duocPhepKetLuanNgay: false,
      });
      expect(
        book.chiTietMucDaChon?.nenNguonTungRule.some((trace) => trace.maYeuTo === 'MAU_THUONG'),
      ).toBe(false);
      expect(book.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
      expect(book.duocKetLuanNgay).toBe(false);
      expect(book).not.toHaveProperty('ngayTot');
      expect(book).not.toHaveProperty('ngayXau');
    }
    for (const id of ['Q11:SECTION_27', 'Q11:SECTION_52', 'Q11:SECTION_72']) {
      const unrelated = await fetch(
        base +
          '/book/volumes/11/day-source-evidence?ngayDanSu=2026-04-17&maMucNguon=' +
          encodeURIComponent(id),
      );
      expect(unrelated.status).toBe(200);
      const body = (await unrelated.json()) as ReturnType<
        ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
      >;
      expect(body.chiTietMucDaChon?.ranhMauThuongQ5).toBeNull();
      expect(body.chiTietMucDaChon?.thuTuMauThuongQ10).toBeNull();
    }

    // Actual Nest HTTP Q11 §27: three SOURCE-locked counterexamples
    // (a June forbidden pair, Hán malformed graph and a Việt-only pair).
    // Source text/status is exposed, never a whole-day Yi/Ji.
    for (const [date, reason, viet, folio, han] of [
      [
        '2028-08-01',
        'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG',
        'Mậu Ngọ',
        'WYG_004-54a',
        '惟六月戊午為逐陣不可用',
      ],
      ['2026-09-16', 'CHU_HAN_KHONG_THANH_CAN_CHI', 'Quý Tị', 'WYG_004-53b', '癸己'],
      ['2029-10-07', 'HAI_CAP_BAN_VIET_THIEU_HAN', 'Canh Ngọ', 'WYG_004-53b', null],
    ] as const) {
      const disputed = await fetch(
        base +
          '/book/volumes/11/day-source-evidence?ngayDanSu=' +
          date +
          '&maMucNguon=Q11%3ASECTION_27',
      );
      expect(disputed.status).toBe(200);
      const body = (await disputed.json()) as ReturnType<
        ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
      >;
      expect(body.chiTietMucDaChon?.gioiHanBatTuongQ4).toMatchObject({
        maMucNguon: 'Q11:SECTION_27',
        maYeuTo: 'BAT_TUONG',
        maLyDo: reason,
        chuBanViet: viet,
        chuBanHan: han,
        folioHan: folio,
        trangInViet: 358,
        trangPdfViet: 365,
        tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN',
        duocPhepNoiNen: false,
        duocKetLuanNgay: false,
      });
      expect(
        body.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeNen.find(
          (x) => x.chuHan === '不將',
        )?.ketQuaDieuKien,
      ).toBe('CHUA_DU_CHUNG_CU');
      expect(body.chiTietMucDaChon?.nenNguonTungRule.some((x) => x.maYeuTo === 'BAT_TUONG')).toBe(
        false,
      );
      expect(body.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
      expect(body.duocKetLuanNgay).toBe(false);
      expect(body).not.toHaveProperty('ngayTot');
      expect(body).not.toHaveProperty('ngayXau');
    }
    // Actual Nest HTTP: July is strictly OUTSIDE all three original Q11
    // seasonal Yi windows. This refutes only these source clauses, NOT a day.
    for (const id of ['Q11:SECTION_63', 'Q11:SECTION_65', 'Q11:SECTION_66']) {
      const seasonal = await fetch(
        base + '/book/volumes/11/day-source-evidence?ngayDanSu=2026-07-15&maMucNguon=' + id,
      );
      expect(seasonal.status).toBe(200);
      const body = (await seasonal.json()) as ReturnType<
        ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
      >;
      expect(body.chiTietMucDaChon?.phuDinhNghiMuaVuQ11).toMatchObject({
        maMucNguon: id,
        dieuKienKhoang: 'KHONG_KHOP_DIEU_KIEN',
        ketQuaToanMenhDe: 'KHONG_KHOP_DIEU_KIEN',
        phamVi: 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU',
        duocKetLuanNgay: false,
      });
      expect(body.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
      expect(body.duocKetLuanNgay).toBe(false);
      expect(body.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
      expect(body).not.toHaveProperty('ngayXau');
      expect(body).not.toHaveProperty('ngayTot');
    }
    const invalid = await fetch(base + '/book/volumes/11/day-source-evidence?ngayDanSu=2026-11-31');
    expect(invalid.status).toBe(400);
    const other = await fetch(base + '/book/volumes/11/sections');
    expect(other.status).toBe(200);
  });
});

describe('D1.7/D4 real one-day API adapter into canonical three-axis outcome', () => {
  it('§51 coded and §12 source-only both publish an UNDECIDED outcome, never count-matched Yi/Ji', () => {
    for (const id of ['Q11:SECTION_51', 'Q11:SECTION_12']) {
      const body = ctrl().xemChungCuNgay('2026-11-29', tz, id);
      const result = body.ketQuaLuanSachTheoMuc;
      expect(result).not.toBeNull();
      expect(result).toMatchObject({
        maDungSu: id,
        ngayIso: '2026-11-29',
        trangThaiChungMinh: 'CHUA_KHOA_NGUON',
        phoChu: { loai: 'CHUA_KET_LUAN' },
        khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
      });
      expect(result!.ruleRevision).toMatch(/^Q10:[0-9a-f]{64};Q11:[0-9a-f]{64}$/);
      expect(result!.bangChung.gioiHanPhamVi).toContain(
        'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
      );
      expect(result!.bangChung.gioiHanPhamVi).toContain(
        body.chiTietMucDaChon!.lyDoChuaDuKetLuan.join('; '),
      );
      expect(result!.bangChung.quyTacQ10).toEqual([]);
      expect(body.duocKetLuanNgay).toBe(false);
      expect(body).not.toHaveProperty('ngayTot');
    }
  });

  it('no extra calendar/factor pass when constructing book outcome for a selected source', () => {
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const api = new ChungCuNguonQ11CongKhaiController(
      lich,
      { tinh: call } as TinhYeuToNgayService,
      rules,
    );
    const response = api.xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_51');
    expect(call).toHaveBeenCalledTimes(1);
    expect(response.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
  });
});
