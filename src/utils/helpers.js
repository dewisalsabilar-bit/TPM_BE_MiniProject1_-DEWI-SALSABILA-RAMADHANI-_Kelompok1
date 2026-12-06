export const formatRupiah = (angka) => `Rp ${angka.toLocaleString("id-ID")}`;

export const validateForm = ({ nama, email, tipe }) => {
  const errors = {};

  if (nama.trim().length < 3) {
    errors.nama = "Nama minimal 3 karakter";
  }
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = "Format email tidak valid";
  }
  if (!tipe) {
    errors.tipe = "Pilih jenis pesanan dulu";
  }

  return errors;
};