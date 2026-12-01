/**
 * Frozen regression fingerprints from unmodified main 6067388, captured BEFORE
 * collapsing 36 copy-paste evaluator functions into one data-driven resolver.
 * 38 activities × 60 synthetic contexts: 2,280 behavior comparisons including
 * exceptions thrown for contradictory synthetic factor combinations.
 *
 * THIS IS NOT AN ORIGINAL-BOOK ORACLE. It checks compatibility only.
 * Independent Vietnamese/Hán source proof and canonical Q10/Q11 publication
 * gates remain separate; no source or calendar verdict is inferred here.
 */
import { createHash } from 'node:crypto';
import { describe, it, expect } from 'vitest';
import { LoaiCongViec } from '../activities/activity-rule';
import { DungSuService } from '../activities/activities.service';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { LoaiYeuTo } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DanhGiaNgayService } from './evaluation.service';

const service = new DanhGiaNgayService(),
  rules = new DungSuService();
const factorCodes = Object.values(MaYeuTo);
const branches = Object.values(DiaChi),
  stems = Object.values(ThienCan),
  officers = Object.values(ThapNhiTruc);
const statuses = [] as Array<{ work: LoaiCongViec; [key: string]: unknown }>;
for (const work of Object.values(LoaiCongViec)) {
  const selectedRules = rules.layQuyTac(work);
  for (let i = 0; i < 60; i++) {
    const presentCodes = factorCodes.filter((_, j) =>
      i % 10 === 0
        ? true
        : i % 10 === 1
          ? false
          : i % 10 === 2
            ? j % 2 === 0
            : i % 10 === 3
              ? j % 3 === 0
              : i % 10 === 4
                ? j % 4 === 0
                : i % 10 === 5
                  ? j % 7 === 0
                  : i % 10 === 6
                    ? j % 13 === 0
                    : i % 10 === 7
                      ? j % 17 === 0
                      : i % 10 === 8
                        ? j % 19 === 0
                        : j % 23 === 0,
    );
    const context = {
      chiThang: branches[i % 12]!,
      canNgay: stems[(i * 7) % 10]!,
      chiNgay: branches[(i * 5 + 3) % 12]!,
      truc: officers[(i * 7 + 4) % 12]!,
      dangThoVuong: i % 2 === 0,
      ngayAmTrongThang: (i % 30) + 1,
      yeuTo: presentCodes.map((ma) => ({ ma, loai: LoaiYeuTo.THAN_SAT, tenKhac: [], nguon: [] })),
    };
    try {
      const result = service.danhGia(selectedRules, context);
      statuses.push({
        work,
        i,
        coNen: result.coNen,
        coKy: result.coKy,
        camMoiViec: result.camMoiViec,
        donVi: result.dongGop.map((d) => [d.quyTac.ma, d.trangThai, d.lyDoLoai ?? null]),
        xungDot: result.xungDotDaApDung.map((d) => d.ma),
      });
    } catch (error) {
      statuses.push({ work, i, error: error instanceof Error ? error.message : String(error) });
    }
  }
}

const CAC_DAU_VAN_TAY_DA_KHOA_TRUOC_REFACTOR = {
  [LoaiCongViec.CUOI_HOI]: '52856e5e9da0dd9c51322118c177b460dcefa1482b844019761911b9fcdc3093',
  [LoaiCongViec.DI_CHUYEN]: 'd1e4157ea9619d816a9337158f8ad11cfeb3e63254bca242a797a1e1dd7f486e',
  [LoaiCongViec.AN_GIUONG]: 'ada2a1f8b26c8db84905ce4899e1d2ce6f6633072533acd1bbeafd4c65185d6a',
  [LoaiCongViec.QUAN_DAI]: 'b435d72c794e32d36d762d433fbf34bf73f3be399095c6fb5da5491a782161d7',
  [LoaiCongViec.NHAP_HOC]: 'a2456402db2d74f55f2739a998643e25552188137b3b424423c44b1176c4327f',
  [LoaiCongViec.YEN_HOI]: 'abf36b9b7e6715a8d3d1fdab817eca2ef086c7612c6c0a050a68955800b7af05',
  [LoaiCongViec.KHANH_THUONG]: '84c99eb0d569240cc6a56dec62e86b56dec603bbee7a2755319fe876bc30f1f9',
  [LoaiCongViec.TE_TU]: '070ca45f2b39d4ca4d0de5fbe094ebd521d0400b4258d80d9e482e6e51a10493',
  [LoaiCongViec.CAU_PHUC]: 'a30c8b503cea21b8aa9177cdd13da3da3ea5ee3fdd1305ef0d448bd45d3f7a0e',
  [LoaiCongViec.CAU_TU]: 'cc6532cdf300436a1debe6c869ad89bcf549c89dbfd723334a49c1e9a73dea8f',
  [LoaiCongViec.GIAI_TRU]: '77c3374c4834e83afa905170796f9d99135e2f4ff41d411269898ee443191791',
  [LoaiCongViec.CHINH_DUNG_CAT_TOC]:
    '2676623da922c840801e164787a0533a24b2aa96063c5d636122322297112f62',
  [LoaiCongViec.TAM_GOI]: '4a0f2bf0f74e8b83ec3e9b70fa8b3914e2a28961c5a46e79f32571f95b9edab2',
  [LoaiCongViec.CHUA_MAT]: 'c5c7bb9441e90aeb4104207bd612fec8adb5935c0b4681506f6dd270f73eeb1b',
  [LoaiCongViec.CAU_Y_TRI_BENH]: '2258ef18992d03e034f55b3c09c1dc19dacd86bf7c334f4c00486f48cd3d986b',
  [LoaiCongViec.SUA_MONG_TAY_CHAN]:
    'e77d61cbbdfbac3df1343287422d8203563f04c191d9db8d9d179f7693164b03',
  [LoaiCongViec.MAY_DO]: '4d948a616a81559d678905dceb87c0d4728d41663915a315c3514435e0c5536e',
  [LoaiCongViec.LAP_KHE_UOC_GIAO_DICH]:
    'eab53f1fbd8041c32de7fb6ee0b4c116aab642ffae3c57d8a1d719ec8c3d8443',
  [LoaiCongViec.NAP_TAI]: 'b7e32984013e711a2d9b7bb7cab214254ac41e903f3917ac31b56c47424dda66',
  [LoaiCongViec.MO_KHO_XUAT_HANG_TIEN]:
    '7f818c599d8e9ecf7be70b02ff62ea92d06b515d46f31ed39258918bbfc63548',
  [LoaiCongViec.SUA_BUONG_SAN_PHU]:
    '241bce060b70ab0bf520f6c21b78e5865103a5f4f3ae6e270e6a285131b5f569',
  [LoaiCongViec.DAT_COI_XAY_GIA]:
    'da630cae96e648548106e3e11169e6e9ce59907915a5d362ce163b285c0f070d',
  [LoaiCongViec.QUET_DON_NHA_CUA]:
    '571f31114d1affe2aa9d4657103654aa8f174012c0adf00a6fe02a550b8cba9d',
  [LoaiCongViec.TRANG_TRI_TUONG]:
    'a5e74367b835c05b8b15fad291bd743e19eef646dda39f74d831d8ee083dbd11',
  [LoaiCongViec.SUA_SANG_DUONG_SA]:
    '15938ab898ef7d15bb32db5e50390cbcc6fdeb093932f29f96fcdac99d9f87ea',
  [LoaiCongViec.PHA_NHA_HUY_TUONG]:
    '71d756e202b7ad225e0958b35da5c3db6b3b718902147df8a1f04755b79656a3',
  [LoaiCongViec.TROC_NA_BAT_BO]: '61a5be6a45ceac8ba86fccfc7714c6430d6238003b2bf048e7e7240f0661698c',
  [LoaiCongViec.DI_THUYEN_VUOT_SONG_NUOC]:
    '87a46a91c3bd3ff4eb21a42ebc29ffbd2f36b0726f24f9a3714343ad53712e58',
  [LoaiCongViec.TRONG_TROT]: '54107d49dc17ff182e62aac6c5584b26c4fe2efdfe2523287394044772ac5276',
  [LoaiCongViec.CHAN_THA_GIA_SUC_GIA_CAM]:
    '9b0c49721db673e9406bf91fd16523c7a10e64c5f73c7e08f9ac8037b04b220e',
  [LoaiCongViec.NHAN_NAP_GIA_SUC]:
    'b96aa6d73a14583707435a9ab23534ce7470c54ec920a44d6ecdfa754cdbca9d',
  [LoaiCongViec.DONG_THO]: '77710bb7f082db9c54a244e64feb1c62ee17070f4d92a0b2f3a6b941a11d5c2e',
  [LoaiCongViec.SUA_CUNG_THAT]: '16ff2d43619a1475dd666bc3d8b6e2b5ea7ffff0027a57eb1700e0230fcb62b8',
  [LoaiCongViec.KHAI_TRUONG]: '226d94bdd25461f9235e4716f1b299b472304115de392b285a92f2cf41e05807',
  [LoaiCongViec.XUAT_HANH]: '90d8371567080471253362037e38ab2eedbff212842b99070ed4ea8775ba9d9b',
  [LoaiCongViec.PHA_VO_DAT]: '090d508cc32e30c1e809868fc02dabcf929fce162fae3858aafe4ac473bee004',
  [LoaiCongViec.CAI_TANG_KHAI_TOAN]:
    'd7e6001267401f168c2ab4c8d7e968bdd183364bf500724809017e95880401b3',
  [LoaiCongViec.AN_TANG]: '43f9c286307eccae813e3157f651b49069d781f041543832a7457f1a6afc2320',
} satisfies Readonly<Record<LoaiCongViec, string>>;

describe('Legacy activity resolver compatibility: independent pre-refactor behavior pins', () => {
  it('keeps all 38 activities and all 60 deterministic contexts each', () => {
    expect(statuses).toHaveLength(38 * 60);
    expect(new Set(statuses.map((row) => row.work)).size).toBe(38);
  });
  it.each(Object.values(LoaiCongViec))(
    'keeps pre-refactor behavior for %s without claiming a Q10 book verdict',
    (work) => {
      const actual = statuses.filter((item) => item.work === work);
      expect(actual).toHaveLength(60);
      const fingerprint = createHash('sha256').update(JSON.stringify(actual)).digest('hex');
      expect(fingerprint).toBe(CAC_DAU_VAN_TAY_DA_KHOA_TRUOC_REFACTOR[work]);
    },
  );
});
