import { afterEach, describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { taoUngDung } from '../bootstrap';
import { TrangThaiTrienKhaiNguonController } from './book-implementation-evidence.controller';

const ctrl = new TrangThaiTrienKhaiNguonController(new DungSuService());

describe('D8 — public CODE-EVIDENCE audit of one Q11 source registry, not 73 selection engines', () => {
  it('explicitly separates 73 book headings / 765 coded rules / 31 Q10 clauses', () => {
    const audit = ctrl.kiemKe();
    expect(audit.quyen).toBe(11);
    expect(audit.phamVi).toBe('KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT');
    expect(audit.soMuc).toBe(73);
    expect(audit.muc).toHaveLength(73);
    expect(audit.soMucCoCrosswalk).toBe(38);
    expect(audit.soMucChuaCrosswalk).toBe(35);
    expect(audit.soRuleTongTrongCode).toBe(765);
    expect(audit.soRuleQ11GocDaKhoaTrongCode).toBe(759);
    expect(audit.soRuleCoPhepDocTrongCode).toBe(749);
    expect(audit.soRuleChuaPhepDocTrongCode).toBe(10);
    expect(audit.soRuleKhongThuocQ11GocTrongCode).toBe(6);
    expect(audit.q10).toEqual({
      soKhoanGoc: 31,
      soKhoanDaCoOracleDayDu: 0,
      maKhoanBiChanNguon: ['Q10:PHO_CHU_23', 'Q10:PHO_CHU_30', 'Q10:PHO_CHU_31'],
    });
    expect(audit).not.toHaveProperty('phanTramHoanTatSach');
    expect(audit).not.toHaveProperty('ngayTot');
    expect(audit).not.toHaveProperty('ketQuaPhoChu');
  });

  it('every output is book-ordered implementation metadata and does not leak original rules', () => {
    const out = ctrl.kiemKe();
    expect(out.muc.map((row) => row.maMucNguon)).toEqual(
      Array.from({ length: 73 }, (_, i) => `Q11:SECTION_${String(i + 1).padStart(2, '0')}`),
    );
    const section = (n: number) => out.muc[n - 1]!;
    expect(section(12)).toMatchObject({
      maMucNguon: 'Q11:SECTION_12',
      soRuleTrongCode: 0,
      soRuleCoPhepDocTrongCode: 0,
      trangThai: 'CHUA_CO_CROSSWALK',
    });
    expect(section(33)).toMatchObject({
      tenHan: '沐浴',
      soRuleTrongCode: 6,
      soRuleCoNguonQ11DaKhoaTrongCode: 6,
      soRuleCoPhepDocTrongCode: 5,
      soRuleChuaPhepDocTrongCode: 1,
      trangThai: 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE',
    });
    // §19 is now source-locked by original Hán Q11 and BOTH Q10
    // independent Nguyệt Yếm refs; no longer 32 unrelated rules.
    expect(section(19).soRuleKhongThuocNguonQ11TrongCode).toBe(0);
    expect(section(19).soRuleCoNguonQ11DaKhoaTrongCode).toBe(32);
    expect(section(72).soRuleCoPhepDocTrongCode).toBeGreaterThan(0);
    expect(
      out.muc.every((row) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(row.trangThai),
      ),
    ).toBe(true);
    expect(JSON.stringify(out)).not.toContain('TAM_GOI_KY_PHUC_XA');
    expect(JSON.stringify(out)).not.toContain('XUAT_HANH_Q10_KY_NGUYET_YEM');
    expect(JSON.stringify(out)).not.toContain('maRuleChuaCoPhepDoc');
    expect(JSON.stringify(out)).not.toContain('daKhoaToanBoMucQ11');
  });

  it('all code counts form exact partitions, not % completion of the original book', () => {
    const out = ctrl.kiemKe();
    expect(out.soRuleQ11GocDaKhoaTrongCode + out.soRuleKhongThuocQ11GocTrongCode).toBe(
      out.soRuleTongTrongCode,
    );
    expect(out.soRuleCoPhepDocTrongCode + out.soRuleChuaPhepDocTrongCode).toBe(
      out.soRuleQ11GocDaKhoaTrongCode,
    );
    for (const section of out.muc) {
      expect(
        section.soRuleCoNguonQ11DaKhoaTrongCode + section.soRuleKhongThuocNguonQ11TrongCode,
      ).toBe(section.soRuleTrongCode);
      expect(section.soRuleCoPhepDocTrongCode + section.soRuleChuaPhepDocTrongCode).toBe(
        section.soRuleCoNguonQ11DaKhoaTrongCode,
      );
    }
  });
});

describe('GET /book/volumes/11/code-evidence-audit — public metadata without DOB or oracle claims', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });
  it('returns safe 73-section metadata over HTTP; original book endpoint still works', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const response = await fetch(base + '/book/volumes/11/code-evidence-audit');
    expect(response.status).toBe(200);
    const data = (await response.json()) as ReturnType<typeof ctrl.kiemKe>;
    expect(data.soRuleCoPhepDocTrongCode).toBe(749);
    expect(data.q10.maKhoanBiChanNguon).toEqual([
      'Q10:PHO_CHU_23',
      'Q10:PHO_CHU_30',
      'Q10:PHO_CHU_31',
    ]);
    expect(data.muc).toHaveLength(73);
    expect((await fetch(base + '/book/volumes/11/sections')).status).toBe(200);
    expect(JSON.stringify(data)).not.toContain('ngaySinh');
    expect(JSON.stringify(data)).not.toContain('ngayTot');
  });
});
