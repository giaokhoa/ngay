import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from '../bootstrap';
import { SachHiepKyController } from './book-public.controller';

const controller = new SachHiepKyController();

describe('D1/D8 Q33 60 original source pairs + preceding textual clauses via SAME book registry', () => {
  it('returns exact 60 source rows + four preceding clauses without fabricating final divination', () => {
    const result = controller.chungCuTuongChuQ33();
    expect(result).toMatchObject({
      quyen: 33,
      muc: '論相主',
      tapViet: 2,
      phamVi: 'NGUON_GOC_Q33_CHUA_DU_ORACLE_NGAY',
      soDongBangViet: 60,
      soDongDaDoiChieuHan: 60,
      soMenhDeTruocBang: 4,
      soMenhDeTuTao: 8,
      soMenhDeTuTaoDuocPhepKetLuanNgay: 0,
      soMenhDeTuPhuong: 8,
      soMenhDeTuPhuongDuocPhepKetLuanNgay: 0,
      soDongDuocPhepKetLuanNgay: 0,
      soMenhDeDuocPhepKetLuanNgay: 0,
      duocPhepKetLuanNgay: false,
      nguonHanSha256: 'adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87',
    });
    expect(result.bang60Cap).toHaveLength(60);
    expect(result.menhDeTruocBang).toHaveLength(4);
    expect(result.menhDeTuTao).toHaveLength(8);
    expect(result.menhDeTuPhuong).toHaveLength(8);
    expect(result.menhDeTuTao.every((row) => row.duocPhepKetLuanNgay === false)).toBe(true);
    expect(result.gioiHan).toContain(
      'Không thấy cặp trong bảng 60 KHÔNG có nghĩa an toàn: xem mệnh đề trước bảng',
    );
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('ngayXau');
    expect(result).not.toHaveProperty('ketQuaTuyenChon');
  });

  it('reports source provenance: Vietnamese printed/PDF pair and independently pinned Han folio', () => {
    const result = controller.chungCuTuongChuQ33();
    expect(result.bang60Cap[0]).toMatchObject({
      namSinhCanChi: 'Giáp Tý',
      canChiDuocNeuLaKi: 'Mậu Ngọ',
      trangInViet: 739,
      trangPdfViet: 742,
      doiChieuHan: {
        folio: 'WYG_032-38b',
        trichHan: '甲子忌戊午',
      },
      thamChieuHan: {
        loaiNguon: 'HAN_BAN',
        quyen: 33,
        daXacMinh: true,
      },
      duocPhepKetLuanNgay: false,
    });
    expect(result.bang60Cap[59]).toMatchObject({
      namSinhCanChi: 'Quý Hợi',
      canChiDuocNeuLaKi: 'Đinh Tị',
      trangInViet: 740,
      trangPdfViet: 743,
      doiChieuHan: { folio: 'WYG_032-39b', trichHan: '癸亥忌丁巳' },
    });
    expect(result.fingerprintBangVietSha256).toMatch(/^[0-9a-f]{64}$/);
    expect(result.phienBanKhoNguon).toMatch(/^HIEP_KY_SOURCE_REGISTRY_V1:[0-9a-f]{64}$/);
    expect(result.phienBanKhoNguon).not.toBe(result.fingerprintBangVietSha256);
    expect(JSON.stringify(result)).not.toContain('namSinhCaNhan');
  });

  it('provides 2 missing-from-table clash EXAMPLES and burial-only conditional source', () => {
    const x = controller.chungCuTuongChuQ33().menhDeTruocBang;
    expect(x.map((item) => item.id)).toEqual([
      'Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG',
      'Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG',
      'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH',
      'Q33:TRUOC_BANG:HAN_KHONG_LIET_HAI_LOAI',
    ]);
    expect(x[0]!.viDu?.coTrongBang60).toBe(false);
    expect(x[1]!.viDu?.coTrongBang60).toBe(false);
    expect(x[2]!.viDu?.coTrongBang60).toBe(true);
    expect(x[2]!.phamVi).toBe('RIENG_AN_TANG');
    expect(x[3]!.trichHan).toContain('衝天比地衝顯而易明故不列表');
    expect(x.every((item) => item.duocPhepKetLuanNgay === false)).toBe(true);
  });

  it('only raw Q33 source is returned: no DOB, calendar day or user-specific calculation', () => {
    const result = controller.chungCuTuongChuQ33();
    const keys = Object.keys(result);
    expect(keys).not.toContain('ngayDanSu');
    expect(keys).not.toContain('namSinhNguoiDung');
    expect(keys).not.toContain('lonelyDate');
    expect(keys).not.toContain('xepHangNgay');
    for (const row of result.bang60Cap) {
      expect(row.thamChieuHan?.quyen).toBe(33);
      expect(row.duocPhepKetLuanNgay).toBe(false);
    }
  });
});

describe('HTTP GET /book/volumes/33/source-evidence', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });

  it('returns original text evidence, never DOB input or a Yi/Ji result; same existing book controller', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const response = await fetch(base + '/book/volumes/33/source-evidence');
    expect(response.status).toBe(200);
    const result = (await response.json()) as ReturnType<typeof controller.chungCuTuongChuQ33>;
    expect(result.quyen).toBe(33);
    expect(result.bang60Cap).toHaveLength(60);
    expect(result.menhDeTruocBang).toHaveLength(4);
    expect(result.menhDeTuTao).toHaveLength(8);
    expect(result.menhDeTuPhuong).toHaveLength(8);
    expect(result.duocPhepKetLuanNgay).toBe(false);
    expect(result.bang60Cap[0]!.doiChieuHan?.trichHan).toBe('甲子忌戊午');
    expect(result.bang60Cap[59]!.doiChieuHan?.trichHan).toBe('癸亥忌丁巳');
    expect(JSON.stringify(result)).not.toContain('ketQuaNgayTot');
    expect(JSON.stringify(result)).not.toContain('ngaySinh');

    const volume = await fetch(base + '/book/volumes/33');
    expect(volume.status).toBe(200);
    expect((await volume.json()) as { quyen: number }).toMatchObject({ quyen: 33 });
    const q11 = await fetch(base + '/book/volumes/11/sections');
    expect(q11.status).toBe(200);
  }, 30000);

  it('never accepts a POST body that might expose the users birth year', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const resp = await fetch(base + '/book/volumes/33/source-evidence', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ namSinhCaNhan: 1980 }),
    });
    expect(resp.status).toBe(404);
  }, 30000);
});
