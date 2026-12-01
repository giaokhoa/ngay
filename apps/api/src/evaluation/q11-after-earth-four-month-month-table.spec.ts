import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import {
  BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU,
  lapChungCuPhuChuThoVuongQ20Q31,
  THANG_CHI_NGUYET_BIEU_Q20_Q31,
} from './q11-after-earth-four-month-month-table';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const vn = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = vn) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);
const idsAfter = [40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71] as const;

// Written INDEPENDENTLY after examining exact original Hán Q20–31
// month headers and user's Vietnamese Tập II FOUR scanned pages, not
// computed by inspecting the production whitelist or day-factor table.
const MONTHS: readonly {
  month: number;
  branch: DiaChi;
  quyen: number;
  hanSha: string;
  hanMonth: string;
  originalNote: string | null;
}[] = [
  [
    1,
    DiaChi.DAN,
    20,
    '7956e6476e51bae012401f410f8a231be68a61a9ac73157ae0aa81b958d10f35',
    '正月',
    null,
  ],
  [
    2,
    DiaChi.MAO,
    21,
    'cea650c6d5c9f0fd9c36768daee5350fbae1067aac6b84e43b235f5dab63344b',
    '二月',
    null,
  ],
  [
    3,
    DiaChi.THIN,
    22,
    'c6811132942bd838528140f73d9f70722216141702e54b11ee248daab3851f31',
    '三月',
    '土王用事後忌修造動土巳午日添母倉',
  ],
  [
    4,
    DiaChi.TI,
    23,
    '343ad7832817a00be1e0ca564899238ac91ce36e64b0981b3f783a6a3b922f96',
    '四月',
    null,
  ],
  [
    5,
    DiaChi.NGO,
    24,
    '689200f954c68caeaacc93eea3e3511c3eabe4d79afc032862785ed62afd1468',
    '五月',
    null,
  ],
  [
    6,
    DiaChi.MUI,
    25,
    '96b95ad5b6711753a1e54d1acff7605cba63409333bbf84980da3b84642a7bfe',
    '六月',
    '土王用事後忌修造動土巳午日添母倉',
  ],
  [
    7,
    DiaChi.THAN,
    26,
    'ec4527ea7672dc8d816b5154c740ad7a0f2631de7d3639bcc6a266a8f6ec6a48',
    '七月',
    null,
  ],
  [
    8,
    DiaChi.DAU,
    27,
    'd9d313ca80daed661b1c9a8ce99056754a78c9cac58a3de2160c22019eaa134b',
    '八月',
    null,
  ],
  [
    9,
    DiaChi.TUAT,
    28,
    'fe897ecabf590ea4717ab419a07fe46df590b729110df4151f9feaa7337d0637',
    '九月',
    '土王用事後忌修造動土己午日添母倉',
  ],
  [
    10,
    DiaChi.HOI,
    29,
    '4bb1c2ce1bbe5287106495a3cfe79a9a561e2048935f2d4463cebd7f3c4f4b0c',
    '十月',
    null,
  ],
  [
    11,
    DiaChi.TY,
    30,
    '45523a5fb5f1e9f48142cad155679574f4c94f8013d62509b525ccf38aa77f1f',
    '十一月',
    null,
  ],
  [
    12,
    DiaChi.SUU,
    31,
    'f8cf5e238118df08e96adc1b247a016866b9db312d4e3e66bf73653eb4614394',
    '十二月',
    '土王用事後忌修造動土巳午日添母倉',
  ],
].map(([month, branch, quyen, hanSha, hanMonth, originalNote]) => ({
  month: month as number,
  branch: branch as DiaChi,
  quyen: quyen as number,
  hanSha: hanSha as string,
  hanMonth: hanMonth as string,
  originalNote: originalNote as string | null,
}));

describe('D4 source only: 12 Q20–31 Nguyệt biểu headers, FOUR 土王用事後 notes, 15 Q11 Ji STILL UNKNOWN', () => {
  it('all twelve complete pinned Han archives + manifest SHAs: exactly four month HEADER notes; full-original source vs missing annotation', () => {
    expect(MONTHS).toHaveLength(12);
    let notes = 0;
    for (const m of MONTHS) {
      const filename = 'KR3g0051_' + String(m.quyen - 1).padStart(3, '0') + '.txt';
      const raw = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/' + filename));
      const contents = raw.toString('utf8');
      expect(createHash('sha256').update(raw).digest('hex'), filename).toBe(m.hanSha);
      const manifest = HAN_CORPUS_MANIFEST.find((x) => x.quyen === m.quyen)!;
      expect(manifest.sha256).toBe(m.hanSha);
      expect(manifest.revision).toBe(KANRIPO_KR3G0051_REVISION);
      expect(manifest.tep).toBe(filename);
      expect(contents).toContain(
        '月表' +
          ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'][
            m.month - 1
          ]!,
      );
      expect(contents).toContain(m.hanMonth);
      const prefix = contents.split('<pb:KR3g0051_WYG_')[2] ?? '';
      if (m.originalNote) {
        expect(contents, m.hanMonth).toContain(m.originalNote);
        notes++;
      } else {
        expect(contents, m.hanMonth).not.toContain('土王用事後忌修造動土');
      }
      expect(prefix.length).toBeGreaterThan(5);
    }
    expect(notes).toBe(4);
  });

  it('four Vietnamese scanned headers: 3/6 have Mother text, 9/12 omit ENTIRE Mother line; Hán preserves 己/巳', () => {
    expect(BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU).toHaveLength(4);
    const scanned = [
      {
        month: 3,
        branch: DiaChi.THIN,
        quyen: 22,
        page: 367,
        pdf: 368,
        han: '巳午',
        viet: 'Tị, Ngọ',
      },
      {
        month: 6,
        branch: DiaChi.MUI,
        quyen: 25,
        page: 451,
        pdf: 453,
        han: '巳午',
        viet: 'Tị, Ngọ',
      },
      { month: 9, branch: DiaChi.TUAT, quyen: 28, page: 535, pdf: 538, han: '己午', viet: null },
      { month: 12, branch: DiaChi.SUU, quyen: 31, page: 622, pdf: 625, han: '巳午', viet: null },
    ] as const;
    for (const expected of scanned) {
      const source = BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.find(
        (x) => x.soThang === expected.month,
      )!;
      expect(source).toMatchObject({
        soThang: expected.month,
        chiThangTheoTiet: expected.branch,
        quyen: expected.quyen,
        vietTrangIn: expected.page,
        vietTrangPdf: expected.pdf,
        mauThuongBanHan: expected.han,
        mauThuongBanViet: expected.viet,
      });
      expect(source.chuHan).toContain('土王用事後忌修造動土');
    }
    expect(
      BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.filter(
        (m) => m.mauThuongBanViet === 'Tị, Ngọ',
      ).map((m) => m.soThang),
    ).toEqual([3, 6]);
    expect(
      BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.filter((m) => m.mauThuongBanViet === null).map(
        (m) => m.soThang,
      ),
    ).toEqual([9, 12]);
    expect(MONTHS.filter((m) => m.originalNote !== null).map((m) => m.month)).toEqual([
      3, 6, 9, 12,
    ]);
    expect(MONTHS.filter((m) => m.originalNote === null).map((m) => m.month)).toEqual([
      1, 2, 4, 5, 7, 8, 10, 11,
    ]);
  });

  it('12 solar-Jie monthly branches: header PRESENCE only, never true/false Q11 土王用事後 or modern Mother source day', () => {
    expect(Object.keys(THANG_CHI_NGUYET_BIEU_Q20_Q31)).toHaveLength(12);
    expect(MONTHS.map((x) => x.branch).sort()).toEqual([...DIA_CHI_THEO_THU_TU].sort());
    for (const m of MONTHS) {
      expect(THANG_CHI_NGUYET_BIEU_Q20_Q31[m.branch]).toBe(m.month);
      const witness = lapChungCuPhuChuThoVuongQ20Q31(m.branch, false);
      expect(witness.soThangTrongNguyetBieu).toBe(m.month);
      expect(witness.coGhiChuTrongDauThang).toBe(
        m.originalNote ? 'CO_GHI_CHU_O_THANG' : 'KHONG_CO_GHI_CHU_O_DAU_THANG',
      );
      expect(witness.ghiChuNguon?.chuHan ?? null).toBe(m.originalNote);
      expect(witness.ketQuaMenhDeQ11ThoVuongDungSuHau).toBe('CHUA_DU_CHUNG_CU');
      expect(witness.duocPhepGanKyTuTaoDongTho).toBe(false);
      expect(witness.duocPhepGanMauThuongQ5).toBe(false);
      expect(witness.duocKetLuanNgay).toBe(false);
      expect(witness.saiKhacNguonMauThuong).toBe(
        m.month === 9
          ? 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC'
          : m.month === 12
            ? 'HAN_Q31_TY_NGO_VIET_THIEU_DONG_MAU_THUONG'
            : 'KHONG_CO_SAI_KHAC_DA_BIET',
      );
      const jie = lapChungCuPhuChuThoVuongQ20Q31(m.branch, true);
      expect(jie.coGhiChuTrongDauThang).toBe('CHUA_XAC_DINH_CA_NGAY_GIAO_TIET');
      expect(jie.ghiChuNguon).toBeNull();
      expect(jie.soThangTrongNguyetBieu).toBeNull();
      expect(jie.ketQuaMenhDeQ11ThoVuongDungSuHau).toBe('CHUA_DU_CHUNG_CU');
    }
  });

  it('731 real 2026/2028 local civil dates: one shared factor pass; all 15 AFTER Q11 Ji never go TRUE/FALSE even if header has note', () => {
    let withNote = 0,
      withoutNote = 0,
      unstable = 0,
      checkedLeaves = 0;
    for (const [start, days] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const)
      for (let i = 0; i < days; i++) {
        const date = congNgayDanSu(start, i);
        const out = bundle(date);
        const source = out.phuChuThoVuongNguyetBieu;
        const changing = out.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
        expect(source).toEqual(
          lapChungCuPhuChuThoVuongQ20Q31(out.q10.ngay.chiThangTaiGiuaNgay, changing),
        );
        expect(source.ketQuaMenhDeQ11ThoVuongDungSuHau).toBe('CHUA_DU_CHUNG_CU');
        expect(
          out.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.daKhoaCanCatHungVaNgoaiLeQ10,
        ).toBe(false);
        expect(out.soLanTinhYeuToNgay).toBe(1);
        if (changing) unstable++;
        else if (source.ghiChuNguon) withNote++;
        else withoutNote++;
        for (const sec of idsAfter) {
          const row = out.q11.theoMuc[sec - 1]!.chungNhanTronMenhDeNguon!;
          expect(row.cacMenhDeKy.find((x) => x.chuHan === '土王用事後')?.ketQuaDieuKien).toBe(
            'CHUA_DU_CHUNG_CU',
          );
          expect(row.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(row.duocKetLuanNgay).toBe(false);
          checkedLeaves++;
        }
      }
    expect(withNote).toBeGreaterThan(210);
    expect(withoutNote).toBeGreaterThan(430);
    expect(unstable).toBeGreaterThan(20);
    expect(checkedLeaves).toBe(731 * 15);
  }, 120000);

  it('12 month-changing Jie ×3 IANA: never infer whole-day header from a single noon branch', () => {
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
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of terms) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const out = bundle(date, zone);
        expect(out.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(out.phuChuThoVuongNguyetBieu.coGhiChuTrongDauThang).toBe(
          'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET',
        );
        expect(out.phuChuThoVuongNguyetBieu.ghiChuNguon).toBeNull();
        expect(out.phuChuThoVuongNguyetBieu.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 two-way queries §40: shared bundle notes and same Q11 UNKNOWN, one factor pass per date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-04-01', i));
    const spy = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(input));
    const dual = traChungCuHaiChieuQ11(
      dates,
      vn,
      {
        lich: calendar,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      'Q11:SECTION_40',
    );
    expect(spy).toHaveBeenCalledTimes(29);
    for (const [i, date] of dates.entries()) {
      const actual = bundle(date);
      const expected = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const fromSource =
        dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon;
      expect(expected).toBe(fromSource);
      expect(expected.cacMenhDeKy.find((x) => x.chuHan === '土王用事後')!.ketQuaDieuKien).toBe(
        'CHUA_DU_CHUNG_CU',
      );
      expect(actual.phuChuThoVuongNguyetBieu.ketQuaMenhDeQ11ThoVuongDungSuHau).toBe(
        'CHUA_DU_CHUNG_CU',
      );
      expect(expected.duocKetLuanNgay).toBe(false);
    }
  }, 35000);

  it('anti-tamper month/header/status/glyph and fake Q10/Q11 authority: all forbidden after calendar source replay', () => {
    for (const date of ['2026-04-25', '2026-09-25', '2026-11-29', '2026-02-04']) {
      const out = bundle(date);
      const pair = calendar.tinhCanChiNgay(date);
      const raw = factors.tinh({
        chiThang: out.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: out.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(out, pair, raw, calendar)).not.toThrow();
      const mutants = [
        (x: typeof out) =>
          Object.assign(x.phuChuThoVuongNguyetBieu, {
            ketQuaMenhDeQ11ThoVuongDungSuHau: 'KHONG_KHOP_DIEU_KIEN',
          }),
        (x: typeof out) =>
          Object.assign(x.phuChuThoVuongNguyetBieu, { duocPhepGanKyTuTaoDongTho: true }),
        (x: typeof out) =>
          Object.assign(x.phuChuThoVuongNguyetBieu, { duocPhepGanMauThuongQ5: true }),
        (x: typeof out) => Object.assign(x.phuChuThoVuongNguyetBieu, { duocKetLuanNgay: true }),
        (x: typeof out) => Object.assign(x.phuChuThoVuongNguyetBieu, { soThangTrongNguyetBieu: 3 }),
        (x: typeof out) =>
          Object.assign(x.phuChuThoVuongNguyetBieu, {
            coGhiChuTrongDauThang: 'CO_GHI_CHU_O_THANG',
          }),
        (x: typeof out) =>
          Object.assign(x.phuChuThoVuongNguyetBieu, {
            saiKhacNguonMauThuong: 'KHONG_CO_SAI_KHAC_DA_BIET',
          }),
        (x: typeof out) =>
          Object.assign(x.phuChuThoVuongNguyetBieu, { ghiChuNguon: { chuHan: 'FAKE:土王用事後' } }),
        (x: typeof out) =>
          Object.assign(x.q11.theoMuc[39]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
            ketQuaDieuKien: 'KHOP_DIEU_KIEN',
          }),
      ];
      for (const poison of mutants) {
        const fake = structuredClone(out);
        poison(fake);
        if (JSON.stringify(fake) === JSON.stringify(out)) continue; // no-op category on one month
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, raw, calendar)).toThrow();
      }
    }
  }, 90000);
});
