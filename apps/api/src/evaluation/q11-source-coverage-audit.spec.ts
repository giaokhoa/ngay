import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec, QuyTacDungSu } from '../activities/activity-rule';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const source = new DungSuService();
const audit = () => kiemKeRuleNguonQ11(source);
const item = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const finding = (n: number) => audit().theoMuc.find((x) => x.maMucNguon === item(n).maMucNguon)!;

describe('D4 Q11: rule inventory is NOT book or date-oracle completeness', () => {
  it('tracks 73 original headings, 38 code crosswalks and 35 unknowns in book order', () => {
    const report = audit();
    expect(report.soMucGoc).toBe(73);
    expect(report.soMucCoCrosswalk).toBe(38);
    expect(report.soMucChuaCrosswalk).toBe(35);
    expect(report.theoMuc).toHaveLength(73);
    expect(report.theoMuc.map((x) => [x.maMucNguon, x.tenHan])).toEqual(
      DANH_MUC_73_DUNG_SU_Q11.map((x) => [x.maMucNguon, x.tenHan]),
    );
    expect(
      report.theoMuc.every((x) =>
        ['CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE', 'CHUA_CO_CROSSWALK'].includes(x.trangThai),
      ),
    ).toBe(true);
    expect(report.phamVi).toBe('KIEM_KE_RULE_DA_CO_KHONG_PHAI_DO_PHU_HAN_Q11_HAY_ORACLE_NGAY');
    expect(report).not.toHaveProperty('phanTramDaHoanThanhSach');
    expect(report).not.toHaveProperty('ngayTot');
    expect(report).not.toHaveProperty('coNenGoc');
  });

  it('crosswalk absent for Q11 §12/13/56/58 is UNKNOWN, not a source Ji', () => {
    for (const no of [12, 13, 56, 58]) {
      const row = finding(no);
      expect(row.trangThai).toBe('CHUA_CO_CROSSWALK');
      expect(row.maVerticalHienTai).toBeNull();
      expect(row.soRuleTrongCode).toBe(0);
      expect(row.soRuleCoPhepDocTungDieuKien).toBe(0);
      expect(row.maRuleKhongThuocNguonQ11).toEqual([]);
      expect(row.maRuleChuaCoPhepDoc).toEqual([]);
    }
  });

  it('code rule totals partition exactly into original Q11 sources, other sources and unread methods', () => {
    const report = audit();
    expect(report.soRuleTongTrongCode).toBeGreaterThan(0);
    expect(report.soRuleDaKhoaNguonQ11TrongCode).toBeGreaterThan(0);
    expect(report.soRuleDaCoPhepDocDieuKien).toBeGreaterThan(0);
    for (const row of report.theoMuc) {
      expect(row.soRuleTrongCode).toBe(
        row.soRuleCoNguonQ11DaKhoa + row.maRuleKhongThuocNguonQ11.length,
      );
      expect(row.soRuleCoNguonQ11DaKhoa).toBe(
        row.soRuleCoPhepDocTungDieuKien + row.maRuleChuaCoPhepDoc.length,
      );
      expect(row.soRuleCoPhepDocTungDieuKien).toBeLessThanOrEqual(row.soRuleTrongCode);
    }
    expect(report.soRuleDaKhoaNguonQ11TrongCode + report.soRuleKhongThuocNguonQ11).toBe(
      report.soRuleTongTrongCode,
    );
    expect(report.soRuleDaCoPhepDocDieuKien + report.soRuleChuaCoPhepDocDieuKien).toBe(
      report.soRuleDaKhoaNguonQ11TrongCode,
    );
  });

  it('Q10-carried YueYan has explicit original Hán Q11 Ji and separate Q10 proof, never fake Việt Q11', () => {
    const row = finding(19);
    expect(row.tenHan).toBe('行幸遣使');
    expect(row.maRuleKhongThuocNguonQ11).not.toContain('XUAT_HANH_Q10_KY_NGUYET_YEM');
    expect(row.soRuleTrongCode).toBe(32);
    expect(row.soRuleCoNguonQ11DaKhoa).toBe(32);
    expect(row.soRuleCoPhepDocTungDieuKien).toBe(32);
  });

  it('having mapped rule methods does not declare a complete Q11 section', () => {
    for (const no of [64, 71, 72, 73]) {
      const row = finding(no);
      expect(row.maVerticalHienTai).not.toBeNull();
      expect(row.soRuleCoPhepDocTungDieuKien).toBeGreaterThan(0);
      expect(row.trangThai).toBe('CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE');
      expect(row).not.toHaveProperty('duChungCuKetLuan');
    }
  });

  it('supports only proven condition classes, never assumes all factor names are oracles', () => {
    const rows = source.layQuyTac(LoaiCongViec.AN_TANG);
    const known = rows.find(
      (r) => r.dieuKien.loai === 'YEU_TO' && r.dieuKien.ma === MaYeuTo.O_PHE,
    )!;
    expect(coPhepDocTungDieuKienNguonQ11(known)).toBe(true);
    const unsupported: QuyTacDungSu = {
      ...known,
      dieuKien: { loai: 'YEU_TO', ma: 'TEST_UNSUPPORTED_SOURCE' as MaYeuTo },
    };
    expect(coPhepDocTungDieuKienNguonQ11(unsupported)).toBe(false);
    const officer = source
      .layQuyTac(LoaiCongViec.TROC_NA_BAT_BO)
      .find((r) => r.dieuKien.loai === 'TRUC')!;
    expect(coPhepDocTungDieuKienNguonQ11(officer)).toBe(true);
  });

  it('rejects repeated rule identities and rule assignments to a wrong vertical', () => {
    const duplicate = {
      layQuyTac: (id: LoaiCongViec) => {
        const rows = source.layQuyTac(id);
        return id === LoaiCongViec.AN_TANG ? [...rows, rows[0]!] : rows;
      },
    };
    expect(() => kiemKeRuleNguonQ11(duplicate)).toThrow('Chứng cứ rule trùng/sai vertical Q11');
    const wrongVertical = {
      layQuyTac: (id: LoaiCongViec) => {
        const rows = source.layQuyTac(id);
        return id === LoaiCongViec.AN_TANG
          ? [{ ...rows[0]!, congViec: LoaiCongViec.XUAT_HANH }, ...rows.slice(1)]
          : rows;
      },
    };
    expect(() => kiemKeRuleNguonQ11(wrongVertical)).toThrow('Chứng cứ rule trùng/sai vertical Q11');
  });

  it('a previously source-locked Q11 rule loses admission if its refs are tampered with', () => {
    const original = finding(72);
    const target = source
      .layQuyTac(LoaiCongViec.AN_TANG)
      .find(
        (rule) =>
          rule.nguon.length >= 2 &&
          rule.nguon.every(
            (ref) => ref.quyen === 11 && ref.daXacMinh && ref.tenGoc === original.tenHan,
          ),
      )!;
    expect(target).toBeDefined();
    const broken = {
      layQuyTac: (id: LoaiCongViec) =>
        source.layQuyTac(id).map((rule) =>
          id === LoaiCongViec.AN_TANG && rule.ma === target.ma
            ? {
                ...rule,
                nguon: rule.nguon.map((ref) => ({
                  ...ref,
                  quyen: 10,
                  daXacMinh: false,
                })),
              }
            : rule,
        ),
    };
    const altered = kiemKeRuleNguonQ11(broken).theoMuc.find(
      (row) => row.maMucNguon === original.maMucNguon,
    )!;
    expect(altered.maRuleKhongThuocNguonQ11).toContain(target.ma);
    expect(altered.soRuleCoNguonQ11DaKhoa).toBeLessThan(original.soRuleCoNguonQ11DaKhoa);
    expect(altered.trangThai).toBe('CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE');
  });
});
