import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU } from './q11-after-earth-four-month-month-table';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  BA_MUI_GIO_CAN_DOI_CHIEU_Q11,
  BON_LAP_CAN_DOI_CHIEU_Q11,
  DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU,
  MUOI_LAM_KY_SAU_THO_VUONG_Q11,
  SAU_KICH_BAN_RANH_Q1_KHONG_QUYET_DINH_Q11,
} from './q11-after-earth-source-evidence';

/**
 * Expected = transcribed book evidence and explicit epistemic UNKNOWN.
 * Do NOT replace the unresolved 後 with the Q1 interval calculated below.
 * Q1 calendar check is a separate technical invariant, not a Q11-day oracle.
 * This spec is staged for later authorized verification; NOT_RUN initially.
 */
const sourceIds = [40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71];
const lapTerms = [TietKhi.LAP_XUAN, TietKhi.LAP_HA, TietKhi.LAP_THU, TietKhi.LAP_DONG] as const;
const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();

describe('A1 #440 — 15 after-earth Q11 book clauses and independent negative oracle', () => {
  it('pin exact original Hán file and preserve 15 book clauses including scoped tails', () => {
    const data = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_011.txt'),
    );
    expect(createHash('sha256').update(data).digest('hex')).toBe(
      'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
    );
    expect(MUOI_LAM_KY_SAU_THO_VUONG_Q11.map((e) => e.so)).toEqual(sourceIds);
    expect(new Set(MUOI_LAM_KY_SAU_THO_VUONG_Q11.map((e) => e.maMucNguon)).size).toBe(15);
    for (const source of MUOI_LAM_KY_SAU_THO_VUONG_Q11) {
      const original = layNguyenVanHanMucQ11(source.maMucNguon)!;
      expect(original.so).toBe(source.so);
      expect(original.tieuDeHan).toBe(source.tenHan);
      expect(original.trangHanMoDau).toBe(source.toHanMoDau);
      expect(original.kyHan).toContain(source.chuHanDieuKien);
      expect(original.nenHan ?? '').not.toContain(source.chuHanDieuKien);
      const position = original.kyHan.indexOf(source.chuHanDieuKien);
      expect(position).toBeGreaterThan(0);
      // Preserve the Hán restricted scope of §56/§58, do not merge it.
      expect(original.kyHan.slice(position + source.chuHanDieuKien.length)).toBe(
        source.hanCheViecHan ?? '',
      );
      expect(source.trangVietPdf).toEqual(source.trangVietIn.map((n) => n + 7));
      expect(source.ketQuaTheoNgay).toBe('CHUA_DU_CHUNG_CU');
      expect(source.duocPhepPhatKyQ11).toBe(false);
      expect(source.duocKetLuanNgay).toBe(false);
    }
    expect(MUOI_LAM_KY_SAU_THO_VUONG_Q11.find((e) => e.so === 56)?.hanCheViecHan).toBe(
      '壬日止忌開渠卯日止忌穿井',
    );
    expect(MUOI_LAM_KY_SAU_THO_VUONG_Q11.find((e) => e.so === 58)?.hanCheViecHan).toBe('止忌補垣');
  });

  it('Q10 WYG_010-70a..70b independently lists the 15 activities under 土王用事 WITHOUT 後', () => {
    // Separate directly pinned Hán Q10 source; never import Q11 list into this expected.
    const raw = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'));
    expect(createHash('sha256').update(raw).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const page = raw.toString('utf8');
    const heading = '土王用事¶';
    const afterHeading = page.indexOf(heading, page.indexOf('<pb:KR3g0051_WYG_010-70a>'));
    expect(afterHeading).toBeGreaterThan(0);
    const ending = page.indexOf('義同土府', afterHeading);
    expect(ending).toBeGreaterThan(afterHeading);
    const q10 = page.slice(afterHeading, ending);
    expect(q10).toContain('忌營建宫室修宫室繕城郭築隄防興造動土修倉');
    expect(q10).toContain('庫修置産室開渠穿井安碓磑補垣修飾垣墻平治');
    expect(q10).toContain('道塗破屋壊垣栽種破土');
    expect(q10).not.toContain('土王用事後');
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.vietTrangIn).toBe(829);
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.vietTrangPdf).toBe(836);
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.nhanViet).toBe('THỔ VƯỢNG DỤNG SỰ');
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.cauKetViet).toBe('Nghĩa giống Thổ phủ.');
    const q10MauThuong = page.slice(
      page.indexOf('<pb:KR3g0051_WYG_010-11a>'),
      page.indexOf('<pb:KR3g0051_WYG_010-11b>'),
    );
    expect(q10MauThuong).toContain('土王後之己午日');
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.chuMauThuongHanQ10).toBe('土王後之己午日');
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.danhSachViecHan).toHaveLength(15);
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.danhSachViecHan).toEqual([
      '營建宫室',
      '修宫室',
      '繕城郭',
      '築隄防',
      '興造動土',
      '修倉庫',
      '修置産室',
      '開渠穿井',
      '安碓磑',
      '補垣',
      '修飾垣墻',
      '平治道塗',
      '破屋壊垣',
      '栽種',
      '破土',
    ]);
    // Q10 補垣 is narrower than Q11 §58 補垣塞穴; no implicit widened scope.
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.danhSachViecHan[9]).toBe('補垣');
    expect(MUOI_LAM_KY_SAU_THO_VUONG_Q11[9]!.tenHan).toBe('補垣塞穴');
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.coChuHau).toBe(false);
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.duocPhepDongNhatHaiCau).toBe(false);
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.ketQuaQ11).toBe('CHUA_DU_CHUNG_CU');
    expect(DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU.duocKetLuanNgay).toBe(false);
  });

  it('raw Hán after-earth text is 15 across page breaks, Q5 differs, all four headers have exact independent bytes', () => {
    const read = (id: string, expectedSha: string) => {
      const raw = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + id + '.txt'),
      );
      expect(createHash('sha256').update(raw).digest('hex')).toBe(expectedSha);
      return raw.toString('utf8').replace(/<pb:[^>]+>|[\s¶]/g, '');
    };
    // Q11 has only ten contiguous matches BEFORE restoring book folio breaks.
    const q11Raw = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_011.txt'),
      'utf8',
    );
    expect(q11Raw.match(/土王用事後/g)).toHaveLength(10);
    const q11 = read('011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be');
    expect(q11.match(/土王用事後/g)).toHaveLength(15);
    // Q5 spells 巳午, whereas Q10/Q28 use 己午; this is NOT a source
    // license to silently correct one witness or to emit a day oracle.
    const q5 = read('005', '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4');
    expect(q5).toContain('如遇土王後則以巳午為之');
    expect(q5).toContain('土王後巳午');
    for (const [id, sha, expectedHan] of [
      [
        '021',
        'c6811132942bd838528140f73d9f70722216141702e54b11ee248daab3851f31',
        '土王用事後忌修造動土巳午日添母倉',
      ],
      [
        '024',
        '96b95ad5b6711753a1e54d1acff7605cba63409333bbf84980da3b84642a7bfe',
        '土王用事後忌修造動土巳午日添母倉',
      ],
      [
        '027',
        'fe897ecabf590ea4717ab419a07fe46df590b729110df4151f9feaa7337d0637',
        '土王用事後忌修造動土己午日添母倉',
      ],
      [
        '030',
        'f8cf5e238118df08e96adc1b247a016866b9db312d4e3e66bf73653eb4614394',
        '土王用事後忌修造動土巳午日添母倉',
      ],
    ] as const) {
      const monthly = read(id, sha);
      expect(monthly).toContain(expectedHan);
      expect(monthly.match(/土王用事後/g)).toHaveLength(1);
    }
  });

  it('four original month headings retain the Q28 己午 scribal conflict and two Vietnamese omissions', () => {
    // Hand-entered from Việt T2 PDF 368,453,538,625 and Hán WYG 021/024/027/030.
    expect(
      BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.map((e) => [
        e.soThang,
        e.vietTrangIn,
        e.vietTrangPdf,
        e.han,
        e.mauThuongBanHan,
        e.mauThuongBanViet,
      ]),
    ).toEqual([
      [3, 367, 368, 'WYG_021-2b', '巳午', 'Tị, Ngọ'],
      [6, 451, 453, 'WYG_024-2b', '巳午', 'Tị, Ngọ'],
      [9, 535, 538, 'WYG_027-2a', '己午', null],
      [12, 622, 625, 'WYG_030-2b', '巳午', null],
    ]);
    expect(BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.map((e) => e.chuHan)).toEqual([
      '土王用事後忌修造動土巳午日添母倉',
      '土王用事後忌修造動土巳午日添母倉',
      '土王用事後忌修造動土己午日添母倉',
      '土王用事後忌修造動土巳午日添母倉',
    ]);
  });

  it('4 Lập × 3 IANA zones × 6 positions: Q1 interval does NOT adjudicate any of the 15 Q11 Ji', () => {
    expect(BON_LAP_CAN_DOI_CHIEU_Q11).toEqual(['LAP_XUAN', 'LAP_HA', 'LAP_THU', 'LAP_DONG']);
    expect(BA_MUI_GIO_CAN_DOI_CHIEU_Q11).toEqual([
      'Asia/Ho_Chi_Minh',
      'Asia/Shanghai',
      'America/Los_Angeles',
    ]);
    expect(SAU_KICH_BAN_RANH_Q1_KHONG_QUYET_DINH_Q11.map((v) => v.lechNgayTuLap)).toEqual([
      -19, -18, -17, -1, 0, 1,
    ]);

    let totalDates = 0;
    let totalUnknown = 0;
    let withinQ1 = 0;
    let outsideQ1 = 0;
    for (const zone of BA_MUI_GIO_CAN_DOI_CHIEU_Q11) {
      for (const term of lapTerms) {
        const lapDate = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        for (const expected of SAU_KICH_BAN_RANH_Q1_KHONG_QUYET_DINH_Q11) {
          const date = congNgayDanSu(lapDate, expected.lechNgayTuLap);
          const bundle = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);
          totalDates++;
          expect(bundle.thoVuong.dangThoVuong).toBe(expected.dangThoVuongQ1);
          if (expected.dangThoVuongQ1) withinQ1++;
          else outsideQ1++;
          expect(bundle.soLanTinhYeuToNgay).toBe(1);
          expect(bundle.nguonSauKhoanConLaiQ10.pc31.duocPhepTuyenBoMoiViecKhongKy).toBe(false);
          for (const source of MUOI_LAM_KY_SAU_THO_VUONG_Q11) {
            const cert = bundle.q11.theoMuc[source.so - 1]!.chungNhanTronMenhDeNguon!;
            const after = cert.cacMenhDeKy.filter((item) => item.chuHan === '土王用事後');
            expect(after).toHaveLength(1);
            expect(after[0]!.ketQuaDieuKien).toBe(expected.ketQuaQ11);
            expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
            expect(cert.duocKetLuanNgay).toBe(false);
            totalUnknown++;
          }
        }
      }
    }
    expect(totalDates).toBe(72);
    expect(totalUnknown).toBe(1080);
    expect(withinQ1).toBe(36);
    expect(outsideQ1).toBe(36);
  });

  it('two contrasting Q1 facts must NOT be promoted to either Q11 TRUE or FALSE', () => {
    expect(SAU_KICH_BAN_RANH_Q1_KHONG_QUYET_DINH_Q11[1]).toMatchObject({
      nhan: 'DAU_KY',
      dangThoVuongQ1: true,
      ketQuaQ11: 'CHUA_DU_CHUNG_CU',
    });
    expect(SAU_KICH_BAN_RANH_Q1_KHONG_QUYET_DINH_Q11[5]).toMatchObject({
      nhan: 'SAU_LAP',
      dangThoVuongQ1: false,
      ketQuaQ11: 'CHUA_DU_CHUNG_CU',
    });
    // This is a counterexample to "Q1 false -> Q11 Ji false", not proof
    // that 後 starts or ends on either sampled civil date.
  });
});
