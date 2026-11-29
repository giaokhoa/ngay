import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from '../bootstrap';
import { SachHiepKyController } from './book-public.controller';

describe('D8 — public book registry, KHÔNG public knowledge DB', () => {
  const controller = new SachHiepKyController();

  it('36 quyển/12 nhóm, 23 partial, 13 chưa implement, 0 full', () => {
    const data = controller.danhMuc();
    expect(data.tacPham).toBe('欽定協紀辨方書');
    expect(data.soQuyen).toBe(36);
    expect(data.nhom).toHaveLength(12);
    expect(data.quyen).toHaveLength(36);
    expect(data.quyen.map((item) => item.quyen)).toEqual(
      Array.from({ length: 36 }, (_, i) => i + 1),
    );
    expect(data.soQuyenOracleMotPhan).toBe(23);
    expect(data.soQuyenChuaImplement).toBe(13);
    expect(data.soQuyenOracleDayDu).toBe(0);
    expect(new Set(data.quyen.map((item) => item.trangThaiKiemChung))).toEqual(
      new Set(['CHUA_IMPLEMENT', 'ORACLE_MOT_PHAN']),
    );
    expect(data).not.toHaveProperty('discrepancies');
    expect(data).not.toHaveProperty('database');
  });

  it('không nhầm Q14 fallback thành Kanripo, Q33 dùng Hán file shift từ registry', () => {
    expect(controller.motQuyen('14')).toMatchObject({
      quyen: 14,
      tapViet: 2,
      nguonHan: 'WIKISOURCE_WYG_FALLBACK',
      trangThaiKiemChung: 'CHUA_IMPLEMENT',
    });
    expect(controller.motQuyen('33')).toMatchObject({
      quyen: 33,
      tapViet: 2,
      nguonHan: 'KANRIPO_WYG',
      nhomHan: '利用',
    });
  });

  it('đọc 73 mục Q11 riêng như mục lục, không mở thêm 73 công cụ', () => {
    const q11 = controller.mucDungSuQ11();
    expect(q11.quyen).toBe(11);
    expect(q11.loai).toBe('MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY');
    expect(q11.soMuc).toBe(73);
    expect(q11.soMucCoVertical).toBe(38);
    expect(q11.soMucChuaCoVertical).toBe(35);
    expect(q11.muc[50]).toMatchObject({ so: 51, tenHan: '開市', trangHanMoDau: '20a' });
    expect(q11.muc[55]).toMatchObject({ so: 56, tenHan: '開渠穿井', coVerticalHienTai: false });
    expect(q11).not.toHaveProperty('ngayTot');
    expect(q11).not.toHaveProperty('xepLoai');
  });

  it('từ chối query sai quyển, không tạo tài liệu phán ngày giả', () => {
    for (const item of ['0', '37', '1e2', '-1', 'abc', '01', '1/2']) {
      expect(() => controller.motQuyen(item)).toThrow();
    }
  });
});

describe('HTTP /book/volumes — public metadata', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });

  it('trả 36 quyển không cần DOB, không truy cập PostgreSQL', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const url = await app.getUrl();

    const response = await fetch(url + '/book/volumes');
    expect(response.status).toBe(200);
    const data = (await response.json()) as {
      soQuyen: number;
      soQuyenOracleDayDu: number;
      quyen: Array<{ quyen: number; tenPhanHan: string }>;
    };
    expect(data.soQuyen).toBe(36);
    expect(data.soQuyenOracleDayDu).toBe(0);
    expect(data.quyen[9]?.tenPhanHan).toBe('宜忌');

    const q14 = await fetch(url + '/book/volumes/14');
    expect(q14.status).toBe(200);
    expect((await q14.json()) as { nguonHan: string }).toMatchObject({
      nguonHan: 'WIKISOURCE_WYG_FALLBACK',
    });

    const q11 = await fetch(url + '/book/volumes/11/sections');
    expect(q11.status).toBe(200);
    const sections = (await q11.json()) as { soMuc: number; muc: Array<{ so: number }> };
    expect(sections.soMuc).toBe(73);
    expect(sections.muc[72]?.so).toBe(73);

    expect((await fetch(url + '/book/volumes/37')).status).toBe(400);
    expect((await fetch(url + '/book/volumes/abc')).status).toBe(400);
  });
});
