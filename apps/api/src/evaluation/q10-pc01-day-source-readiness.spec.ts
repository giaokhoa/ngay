import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DungSuService } from '../activities/activities.service';
import {
  kiemTraNguonQ11TheoNgayTruocPC01,
  kiemTraMucDaChonTheoPC01,
} from './q10-pc01-day-source-readiness';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { doiChieuSauKhoanNguonConLaiQ10TheoNgay } from './q10-remaining-source-day-bridges';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, muiGio = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, muiGio, lich, factors, rules);

describe('Q10 PC01 original-book operation order, NOT a full-day oracle', () => {
  it.each([
    ['2026-01-01', 24],
    ['2026-02-04', 0],
    ['2026-05-01', 52],
    ['2026-11-29', 56],
    ['2028-02-29', 56],
  ] as const)(
    '%s: text is 73/73 but only %i/73 Q11 daily conditions independently resolved',
    (date, verified) => {
      const b = day(date);
      const evidence = b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay;
      expect(evidence).toEqual(kiemTraNguonQ11TheoNgayTruocPC01(b.q11));
      expect(evidence.soMucQ11DaKhoaVanBan).toBe(73);
      expect(evidence.soMucQ11DaKhoaDieuKienTrongNgay).toBe(verified);
      expect(evidence.soMucQ11ChuaKhoaDieuKienTrongNgay).toBe(73 - verified);
      expect(evidence.mucQ11ChuaKhoaDieuKienTrongNgay).toHaveLength(73 - verified);
      expect(evidence.soMenhDeGocChuaKhoaDieuKienTrongNgay).toBeGreaterThan(0);
      expect(evidence.duDieuKienQ11DeBatDauCanQ10).toBe(false);
      expect(evidence.daKhoaCanCatHungVaNgoaiLeQ10).toBe(false);
      expect(evidence.duocQuyetDinhChuNenKy).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
    },
  );

  it('Q10 PC01 reads the ORIGINAL selected activity: 56/73 on sampled normal day (Q5 Mother both-set nonmatch; still no positive Yi); 0/73 during Lập Xuân', () => {
    for (const [date, expected] of [
      ['2026-11-29', 56],
      ['2026-02-04', 0],
    ] as const) {
      const b = day(date);
      let complete = 0;
      for (const section of b.q11.theoMuc) {
        const status = kiemTraMucDaChonTheoPC01(
          section.chungNhanTronMenhDeNguon,
          section.maMucNguon,
        );
        expect(status.daKhoaVanBanNguonQ11).toBe(true);
        expect(status.duDieuKienNguonQ11TheoNgay).toBe(
          status.soMenhDeGocChuaDinhNguonTrongNgay === 0,
        );
        expect(status.daKhoaCanCatHungQ10).toBe(false);
        expect(status.duocKetLuanNgay).toBe(false);
        if (status.duDieuKienNguonQ11TheoNgay) complete++;
      }
      expect(complete).toBe(expected);
      expect(complete).toBe(
        b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.soMucQ11DaKhoaDieuKienTrongNgay,
      );
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  });

  it('73 individual per-activity proofs reject mutation of original identity, Q10 day authorization and predicate completion', () => {
    const b = day('2026-11-29');
    let forgeries = 0;
    for (const section of b.q11.theoMuc) {
      const cert = section.chungNhanTronMenhDeNguon!;
      const id = section.maMucNguon;
      const corrupted = [
        { ...cert, maMucNguon: 'Q11:SECTION_74' },
        { ...cert, duocKetLuanNgay: true as never },
        { ...cert, daKhoaToanBoMucQ11TrongNgay: !cert.daKhoaToanBoMucQ11TrongNgay },
        {
          ...cert,
          trangThai:
            cert.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
              ? ('CHUA_CO_ORACLE_DINH_NGAY_YEU_TO' as never)
              : ('DA_KHOA_MENH_DE_TRONG_NGAY' as never),
        },
        { ...cert, daKhoaVanBanHaiChungBan: false as never },
      ];
      for (const forged of corrupted) {
        expect(() => kiemTraMucDaChonTheoPC01(forged, id)).toThrow('Q10 PC01');
        forgeries++;
      }
    }
    expect(forgeries).toBe(365);
  });

  it('aggregates exact Hán-source missing predicates by ORIGINAL glyph, with source pages and no extra factor pass', () => {
    const b = day('2026-11-29');
    const status = b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay;
    expect(status.soNhomMenhDeGocChuaKhoa).toBe(3);
    expect(status.soMenhDeGocChuaKhoaDieuKienTrongNgay).toBe(17);
    expect(status.namNhomMenhDeGocChuaKhoaXuatHienNhieu).toHaveLength(3);
    expect(status.namNhomMenhDeGocChuaKhoaXuatHienNhieu[0]).toMatchObject({
      chuHan: '土王用事後',
      loai: 'THO_VUONG',
      soMucLienQuan: 15,
      soLanChuaKhoa: 15,
    });
    expect(status.namNhomMenhDeGocChuaKhoaXuatHienNhieu.some((row) => row.chuHan === '母倉')).toBe(
      false,
    ); // Mùi day outside winter Thân/Dậu AND fallback Tị/Ngọ.
    expect(
      status.namNhomMenhDeGocChuaKhoaXuatHienNhieu.every(
        (entry) =>
          entry.mucLienQuan.length === entry.soMucLienQuan &&
          entry.mucLienQuan.every((ref) => ref.trangHanMoDau.length > 1 && ref.trangViet >= 838),
      ),
    ).toBe(true);
    expect(status.daKhoaCanCatHungVaNgoaiLeQ10).toBe(false);
    expect(status.duocQuyetDinhChuNenKy).toBe(false);
    expect(b.soLanTinhYeuToNgay).toBe(1);
  });

  it('Q10 PC01 ledger keeps 3 unresolved groups after Q5 Mother both-set necessary negative', () => {
    const bundle = day('2026-11-29');
    const groups = new Map<string, string[]>();
    for (const section of bundle.q11.theoMuc) {
      const cert = section.chungNhanTronMenhDeNguon!;
      for (const clause of [...cert.cacMenhDeNen, ...cert.cacMenhDeKy]) {
        if (clause.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU') continue;
        const key = clause.loai + ':' + clause.chuHan;
        groups.set(key, [...(groups.get(key) ?? []), section.maMucNguon]);
      }
    }
    const ids = (...numbers: number[]) =>
      numbers.map((n) => 'Q11:SECTION_' + String(n).padStart(2, '0'));
    const expected: readonly (readonly [string, readonly string[]])[] = [
      ['THO_VUONG:土王用事後', ids(40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71)],
      ['YEU_TO:母倉', ids(53, 68, 69, 70)],
      ['CHUA_KHOA:兵福', ids(20, 21, 22)],
      ['CHUA_KHOA:兵寶', ids(20, 21, 22)],
      ['CHUA_KHOA:又天恩與驛馬天馬建日併者', ids(6, 12)],
      ['CHUA_KHOA:(又忌禄空上朔等日/見鋪註條例餘倣此)', ids(2)],
      ['CHUA_KHOA:官日守日相日止宜襲爵受封', ids(8)],
      ['CHUA_KHOA:又月恩四相時徳吉期天喜與驛馬天馬併者', ids(9)],
      ['YEU_TO:伏社', ids(33)],
      ['YEU_TO:朔弦望', ids(36)],
      ['CHUA_KHOA:血忌', ids(38)],
      ['CHUA_KHOA:又收日母倉六合五富天倉與月徳四相時徳開日併者', ids(46)],
      ['CHUA_KHOA:立冬後立春前危日午日申日', ids(63)],
      ['CHUA_KHOA:霜降後立春前執日危日收日', ids(65)],
      ['CHUA_KHOA:雨水後立夏前執日危日收日', ids(66)],
    ];
    // The original corpus still has fifteen SOURCE patterns. On this specific
    // day the THREE seasonal Yi are proven NOT APPLICABLE (never promoted to Yi).
    const unresolvedOnThisDay = expected.filter(
      ([glyph]) =>
        ![
          '立冬後',
          '霜降後',
          '雨水後',
          '又天恩與驛馬天馬建日併者',
          '又月恩四相時徳吉期天喜與驛馬天馬併者',
          '又收日母倉六合五富天倉與月徳四相時徳開日併者',
          '官日守日相日止宜襲爵受封',
          '兵福',
          '兵寶',
          '伏社',
          '母倉',
          '血忌',
        ].some((prefix) => glyph.includes(prefix)),
    );
    expect([...groups.entries()].sort(([a], [b]) => a.localeCompare(b))).toEqual(
      [...unresolvedOnThisDay].sort(([a], [b]) => a.localeCompare(b)),
    );
    for (const id of ids(63, 65, 66)) {
      const cert = bundle.q11.theoMuc.find((x) => x.maMucNguon === id)!.chungNhanTronMenhDeNguon!;
      expect(cert.cacMenhDeNen).toHaveLength(1);
      expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(cert.duocKetLuanNgay).toBe(false);
    }
    for (const id of ids(6, 12)) {
      const cert = bundle.q11.theoMuc.find((x) => x.maMucNguon === id)!.chungNhanTronMenhDeNguon!;
      expect(cert.cacMenhDeNen.at(-1)!.chuHan).toBe('又天恩與驛馬天馬建日併者');
      expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(cert.duocKetLuanNgay).toBe(false);
    }
    for (const id of ids(9, 46)) {
      const cert = bundle.q11.theoMuc.find((x) => x.maMucNguon === id)!.chungNhanTronMenhDeNguon!;
      expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(cert.duocKetLuanNgay).toBe(false);
    }
    // §46 is still source-INCOMPLETE: its separate 土王用事後 Ji remains UNKNOWN.
    expect(
      bundle.q11.theoMuc[45]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien,
    ).toBe('CHUA_DU_CHUNG_CU');
    const cert08 = bundle.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!;
    expect(cert08.cacMenhDeNen.at(-1)!.chuHan).toBe('官日守日相日止宜襲爵受封');
    expect(cert08.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(cert08.duocKetLuanNgay).toBe(false);
    for (const id of ids(20, 21, 22)) {
      const cert = bundle.q11.theoMuc.find((x) => x.maMucNguon === id)!.chungNhanTronMenhDeNguon!;
      for (const han of ['兵福', '兵寶']) {
        const leaf = cert.cacMenhDeNen.find((x) => x.chuHan === han)!;
        expect(leaf.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
        expect(leaf.viTriNguonQ4?.ketQuaNenQuanSuQ11).toBe('CHUA_DU_CHUNG_CU');
      }
      expect(cert.duocKetLuanNgay).toBe(false);
    }
    const phucXa33 = bundle.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!;
    expect(phucXa33.cacMenhDeKy[0]!.chuHan).toBe('伏社');
    expect(phucXa33.cacMenhDeKy[0]!.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(phucXa33.duocKetLuanNgay).toBe(false);
    for (const n of [53, 68, 69, 70]) {
      const cert = bundle.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!;
      const mother = cert.cacMenhDeNen.find((x) => x.chuHan === '母倉')!;
      expect(mother.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(mother.chiMuaNguonMauThuongQ5?.ketQuaMenhDeNenQ11).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(mother.chiMuaNguonMauThuongQ5?.ketQuaRanhSauThoVuong).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.duocKetLuanNgay).toBe(false);
    }
    expect(groups.size).toBe(3);
    expect([...groups.values()].reduce((n, group) => n + group.length, 0)).toBe(17);
    expect(bundle.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.soNhomMenhDeGocChuaKhoa).toBe(
      3,
    );
    expect(
      bundle.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay
        .soMenhDeGocChuaKhoaDieuKienTrongNgay,
    ).toBe(17);
    expect(bundle.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.duocQuyetDinhChuNenKy).toBe(
      false,
    );
    expect(bundle.soLanTinhYeuToNgay).toBe(1);
  });

  it('Hán Q11 archive really contains the five leading glyphs; source contracts are NOT literal token counts', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_011.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
    );
    const archive = bytes.toString('utf8');
    const stable = day('2026-11-29').nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay;
    for (const group of stable.namNhomMenhDeGocChuaKhoaXuatHienNhieu) {
      // Some Hán clauses are split at folio line breaks or inherited from
      // sections referred to as 同; count of literal tokens is NOT the
      // count of affected original Q11 activity sections.
      expect(archive.includes(group.chuHan), group.chuHan).toBe(true);
    }
    expect(archive.split('土王用事後').length - 1).toBe(10);
    expect(stable.namNhomMenhDeGocChuaKhoaXuatHienNhieu[0]?.soMucLienQuan).toBe(15);
  });

  it('Jie is an UNKNOWN time-scope proof, not proof that monthly factor formulas do not exist', () => {
    const source = day('2026-02-04');
    const status = source.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay;
    // Both the main Hán Q12 equinox rule and the different Vietnamese
    // Lập parenthesis REQUIRE a Mậu day for She. This Lập Xuân date
    // (2026-02-04) is Kỷ and falls OUTSIDE all possible Fu periods,
    // so the single §33 Ji leaf is now source-negative, not UNKNOWN.
    // Jie still leaves all 73 Q11 headings source-INCOMPLETE due to
    // independent monthly predicates, never a date verdict.
    expect(status.soNhomMenhDeGocChuaKhoa).toBe(109);
    expect(source.phuDinhPhucXaQ12.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(source.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(
      'KHONG_KHOP_DIEU_KIEN',
    );
    const adjacentMau = day('2026-02-03');
    expect(adjacentMau.phuDinhPhucXaQ12.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(
      adjacentMau.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien,
    ).toBe('CHUA_DU_CHUNG_CU');
    expect(status.namNhomMenhDeGocChuaKhoaXuatHienNhieu[0]).toMatchObject({
      chuHan: '月厭',
      loai: 'YEU_TO',
      soMucLienQuan: 59,
      soLanChuaKhoa: 59,
    });
    expect(status.mucQ11ChuaKhoaDieuKienTrongNgay).toHaveLength(73);
    expect(status.duocQuyetDinhChuNenKy).toBe(false);
  });

  it('day-changing Lập Xuân is UNKNOWN for all 73 original predicates, never falsely labeled verified absence', () => {
    const value = day('2026-02-04').nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay;
    expect(
      value.mucQ11ChuaKhoaDieuKienTrongNgay.every(
        (row) => row.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET' && row.soMenhDeChuaKhoa > 0,
      ),
    ).toBe(true);
    expect(value.soMucQ11ChuaKhoaDieuKienTrongNgay).toBe(73);
  });

  it('no second calendar/factor pass: detailed Q11 readiness is a projection of the SAME bundle', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay('2026-11-29', zone, lich, { tinh: spy }, rules);
    expect(spy).toHaveBeenCalledTimes(1);
    const source = kiemTraNguonQ11TheoNgayTruocPC01(b.q11);
    expect(source).toEqual(b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('Q10 and Q11 witnesses must agree about month-changing Jie before even exposing PC01 source readiness', () => {
    const unstable = day('2026-02-04');
    expect(
      unstable.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.soMucQ11DaKhoaDieuKienTrongNgay,
    ).toBe(0);
    const stable = day('2026-11-29');
    const forgedUnstable = structuredClone(unstable);
    forgedUnstable.q10.ngay.tietKhiDoiChiThangTrongNgay = [];
    // The source bridge itself crosschecks Q10 calendar and Q11 text conditions.
    expect(() => doiChieuSauKhoanNguonConLaiQ10TheoNgay(forgedUnstable)).toThrow('Q10 PC01');
    const forgedStable = structuredClone(stable);
    forgedStable.q10.ngay.tietKhiDoiChiThangTrongNgay =
      unstable.q10.ngay.tietKhiDoiChiThangTrongNgay;
    expect(() => doiChieuSauKhoanNguonConLaiQ10TheoNgay(forgedStable)).toThrow('Q10 PC01');
  });

  it('all 73 sections reject individually forged source text, Q10/day authority and inconsistent predicate status', () => {
    const b = day('2026-11-29');
    let probes = 0;
    for (let i = 0; i < 73; i++) {
      const original = b.q11.theoMuc[i]!;
      const cert = original.chungNhanTronMenhDeNguon!;
      for (const patch of [
        { daKhoaToanBoMucQ11TrongNgay: !cert.daKhoaToanBoMucQ11TrongNgay },
        {
          trangThai:
            cert.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
              ? 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO'
              : 'DA_KHOA_MENH_DE_TRONG_NGAY',
        },
        { duocKetLuanNgay: true },
        { maMucNguon: 'Q11:SECTION_74' },
        { daKhoaVanBanHaiChungBan: false },
      ]) {
        const forged = {
          ...b.q11,
          theoMuc: b.q11.theoMuc.map((x, j) =>
            j === i ? { ...original, chungNhanTronMenhDeNguon: { ...cert, ...patch } } : x,
          ),
        } as typeof b.q11;
        expect(() => kiemTraNguonQ11TheoNgayTruocPC01(forged)).toThrow('Q10 PC01');
        probes++;
      }
    }
    expect(probes).toBe(365);
    expect(() =>
      kiemTraNguonQ11TheoNgayTruocPC01({
        ...b.q11,
        theoMuc: [...b.q11.theoMuc].reverse(),
      }),
    ).toThrow('Q10 PC01');
    expect(() =>
      kiemTraNguonQ11TheoNgayTruocPC01({
        ...b.q11,
        theoMuc: b.q11.theoMuc.slice(1),
      }),
    ).toThrow('Q10 PC01');
  });
});
