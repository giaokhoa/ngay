import { DiaChi, ThienCan } from './can-chi';
import { tinhNenTracCat } from './engine';

// Both examples are explicitly given Can/Chi, NOT guessed Gregorian dates.
const tinhThu = (chiNgay: DiaChi) => {
  const dauVao = {
    canNam: ThienCan.GIAP,
    chiThang: DiaChi.DAN,
    canNgay: ThienCan.GIAP,
    chiNgay,
    chiGio: DiaChi.TY,
  };
  return { dauVao, ketQua: tinhNenTracCat(dauVao) };
};

process.stdout.write(
  JSON.stringify(
    {
      giapTuat: tinhThu(DiaChi.TUAT), // Nguyệt Yếm và Địa Hỏa
      giapThin: tinhThu(DiaChi.THIN), // Yếm Đối, Lục Nghi, Chiêu Diêu
    },
    null,
    2,
  ) + '\n',
);
