import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { NGUON_MAU_THUONG_Q5 } from '../factors/q5-mau-thuong-after-earth-source';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11 } from './q11-original-grammar-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/** Independently fixed Q11 source sections with the explicit Kị 土王用事後,
 * not a runtime-derived count or assumption that Q1 DURING == Q11 AFTER.
 * The first, middle and last day of each 18-day window must all fail CLOSED.
 */
const fifteen = [40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71] as const;
const terms = [TietKhi.LAP_XUAN, TietKhi.LAP_HA, TietKhi.LAP_THU, TietKhi.LAP_DONG] as const;
const solar = new TinhTietKhiService();
const earth = new TinhThoVuongService(solar);
const calendar = new TinhLichService(solar, earth);
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const actual = (day: string, zone: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, zone, calendar, factors, activities);

const original = (n: number) => layNguyenVanHanMucQ11('Q11:SECTION_' + String(n).padStart(2, '0'))!;
const source = (bundle: ReturnType<typeof actual>, n: number) =>
  bundle.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!;

describe('D4: exact fifteen original Q11 AFTER-earth Kị are UNKNOWN at every Q1 DURING calendar boundary', () => {
  it('Hán Q11 pinned original corpus and 15 EXACT JI occurrences never become a SOURCE day Yi/Ji oracle', () => {
    const data = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_011.txt'),
    );
    expect(createHash('sha256').update(data).digest('hex')).toBe(
      'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
    );
    const markers = DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.flatMap((row) =>
      row.dauHieu
        .filter((marker) => marker.loai === 'SAU_THO_VUONG')
        .map((marker) => ({ id: row.so, marker })),
    );
    expect(markers.map((m) => m.id)).toEqual(fifteen);
    for (const n of fifteen) {
      const originalClause = original(n);
      expect(originalClause.kyHan).toContain('土王用事後');
      const mark = markers.find((m) => m.id === n)!.marker;
      expect(mark).toMatchObject({
        chuHanNguon: '土王用事後',
        phia: 'JI',
        phamVi: 'DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA',
      });
      expect(originalClause.kyHan!.slice(mark.viTri, mark.viTri + '土王用事後'.length)).toBe(
        '土王用事後',
      );
    }
    // The pinned raw Hán archive contains 10 contiguous glyph strings in
    // this source section; the 15 per-section contracts follow book layout.
    expect(data.toString('utf8').match(/土王用事後/g)?.length).toBe(10);
  });

  it('four seasons 2026×3 timezones×5 border civil dates: 15 unknown JI each; no invented full-day recommendations', () => {
    let days = 0,
      unknown = 0,
      during = 0,
      outside = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'Asia/Shanghai', 'America/Los_Angeles']) {
      for (const term of terms) {
        const lap = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const start = congNgayDanSu(lap, -18);
        const dateSet = [
          congNgayDanSu(start, -1),
          start,
          congNgayDanSu(start, 1),
          congNgayDanSu(lap, -1),
          lap,
        ];
        expect(soSanhNgayDanSu(lap, start)).toBe(18);
        for (const [index, date] of dateSet.entries()) {
          const q = actual(date, zone);
          days++;
          expect(q.soLanTinhYeuToNgay).toBe(1);
          const expectedInside = index >= 1 && index <= 3;
          expect(q.thoVuong.dangThoVuong).toBe(expectedInside);
          if (expectedInside) during++;
          else outside++;
          expect(q).not.toHaveProperty('duocKetLuanNgay');
          expect(q.nguonSauKhoanConLaiQ10.pc31.duocPhepTuyenBoMoiViecKhongKy).toBe(false);
          for (const n of fifteen) {
            const cert = source(q, n);
            const after = cert.cacMenhDeKy.filter((x) => x.chuHan === '土王用事後');
            expect(after).toHaveLength(1);
            expect(after[0]!.loai).toBe('THO_VUONG');
            expect(after[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
            expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
            expect(cert.duocKetLuanNgay).toBe(false);
            unknown++;
          }
          const q5 = q.ranhMauThuongQ5;
          expect(q5.ketQuaMenhDeMauThuong).toBe('CHUA_DU_CHUNG_CU');
          expect(q5.duocPhepGhiNhanNhanToQ11).toBe(false);
        }
      }
    }
    expect(days).toBe(60);
    expect(unknown).toBe(900);
    expect(during).toBe(36);
    expect(outside).toBe(24);
  });

  it('source-locked Q5 is not a false translation of Q1 and is never promoted at start or next day', () => {
    expect(NGUON_MAU_THUONG_Q5.banHan.cauGoc).toBe('如遇土王後則以巳午為之');
    expect(NGUON_MAU_THUONG_Q5.banViet.cauGoc).toBe('Sau Thổ vượng là Tị Ngọ');
    expect(NGUON_MAU_THUONG_Q5.khongDongNhat).toBe(
      'DANG_THO_VUONG_KHAC_CHUNG_CU_NGAY_SAU_THO_VUONG',
    );
    expect(NGUON_MAU_THUONG_Q5.duocPhepGhiNhanNhanToQ11).toBe(false);
    expect(NGUON_MAU_THUONG_Q5.duocPhepKetLuanNgay).toBe(false);
    for (const day of ['2026-01-16', '2026-01-17', '2026-01-18', '2026-02-03', '2026-02-04']) {
      const out = actual(day, 'Asia/Ho_Chi_Minh');
      expect(out.ranhMauThuongQ5.ketQuaMenhDeMauThuong).toBe('CHUA_DU_CHUNG_CU');
      expect(out.ranhMauThuongQ5.duocPhepKetLuanNgay).toBe(false);
      for (const n of [53, 68, 69, 70]) {
        const cert = source(out, n);
        const member = cert.cacMenhDeNen.filter((x) => x.chuHan === '母倉');
        expect(member).toHaveLength(1);
        expect(member[0]?.ketQuaDieuKien).toBe(
          member[0]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
        );
        expect(member[0]?.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        // Q1 DURING cannot decide Q5 AFTER: even when this one Mother
        // Yi is refuted by BOTH branch sets, its AFTER boundary is UNKNOWN.
        expect(member[0]?.chiMuaNguonMauThuongQ5?.ketQuaRanhSauThoVuong).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    }
  });
});
