export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const simulateSaveOrder = async (items) => {
  if (items.length === 0) {
    throw new Error("Pilih minimal 1 menu dulu ya!");
  }

  await wait(1500); // pura-pura menyimpan selama 1,5 detik

  return { success: true, message: "Pesanan berhasil ditambahkan!" };
};