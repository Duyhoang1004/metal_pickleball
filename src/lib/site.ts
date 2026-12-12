// Thông tin thật của sân, dùng chung cho mọi ngôn ngữ.
// Giờ mở cửa chưa có: để null, giao diện sẽ hiện "Đang cập nhật".
export const site = {
  name: "Metal Pickleball",
  founded: 2026,
  courts: 3,
  phoneDisplay: "0987 267 699",
  phoneIntl: "+84 987 267 699",
  phoneHref: "tel:+84987267699",
  zaloHref: "https://zalo.me/0987267699",
  facebookHref: "https://www.facebook.com/metalpickleball",
  email: "metalpickleballdalat@gmail.com",
  address: {
    plusCode: "V8RW+VHC",
    street: "ĐT725",
    commune: "Nam Ban",
    district: "Lâm Hà",
    province: "Lâm Đồng",
    country: "Vietnam",
  },
  geo: { lat: 11.892079, lng: 108.347397 },
  mapsHref:
    "https://www.google.com/maps/place/Metal+Pickleball+%C4%90%C3%A0+L%E1%BA%A1t/@11.892079,108.347397,17z/data=!3m1!4b1!4m6!3m5!1s0x31716b003d3aa3ed:0x353721d9dd8f3612!8m2!3d11.892079!4d108.347397!16s%2Fg%2F11p7j5nvlp",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=11.892079,108.347397&z=16&output=embed",
  openingHours: null as string | null,
} as const;

export const fullAddress = `${site.address.plusCode}, ${site.address.street}, ${site.address.commune}, ${site.address.district}, ${site.address.province}`;
