const menuItems = [
  { id: 1, nama: "Matcha Lova", harga: 25000, kategori: "Minuman",
    deskripsi: "Matcha dan strawberry pilihan dengan susu creamy. Manis, segar, dan sedikit asam." },
  { id: 2, nama: "Matcha Forest", harga: 20000, kategori: "Minuman",
    deskripsi: "Matcha pekat dengan susu dan taburan bubuk matcha. Rasa earthy, segar seperti udara hutan." },
  { id: 3, nama: "Matcha Rainbow", harga: 23000, kategori: "Minuman",
    deskripsi: "Matcha dengan lapisan sirup buah warna-warni. Cantik dan menyegarkan." },
  { id: 4, nama: "Matcha Queen", harga: 30000, kategori: "Minuman",
    deskripsi: "Matcha premium dengan krim vanila halus, dihias edible gold leaf." },
  { id: 5, nama: "Rare Cookie", harga: 20000, kategori: "Makanan",
    deskripsi: "Cookie matcha klasik dengan choco chips." },
  { id: 6, nama: "Epic Cookie", harga: 21500, kategori: "Makanan",
    deskripsi: "Cookie matcha dengan white chocolate yang lumer." },
  { id: 7, nama: "Legend Cookie", harga: 25000, kategori: "Makanan",
    deskripsi: "Cookie matcha dengan almond renyah dan lelehan cokelat." },
  { id: 8, nama: "Mythic Cookie", harga: 30000, kategori: "Makanan",
    deskripsi: "Cookie matcha ukuran jumbo dengan isian ganache matcha." },
];

let draft = {};          // pilihan sementara di menu, contoh: { 1: 2, 5: 1 }
let orderItems = [];     // daftar barang yang sudah ditambahkan
let customer = null;     // data pemesan
let editingId = null;    // id item yang sedang diedit

// ---------- Menu & pilihan sementara ----------
export const getMenuByKategori = (kategori) =>
  menuItems.filter((item) => item.kategori === kategori);

export const getDraftQty = (id) => draft[id] ?? 0;

export const changeDraft = (id, delta) => {
  draft = { ...draft, [id]: Math.max(0, getDraftQty(id) + delta) };
};

export const getDraftItems = () =>
  menuItems
    .filter(({ id }) => getDraftQty(id) > 0)
    .map((item) => ({ ...item, qty: getDraftQty(item.id) }));

// ---------- Daftar barang (pesanan) ----------
export const getOrderItems = () => [...orderItems];

export const addDraftToOrder = () => {
  getDraftItems().forEach(({ id, nama, harga, qty }) => {
    const index = orderItems.findIndex((item) => item.id === id);
    if (index === -1) {
      orderItems.push({ id, nama, harga, qty });
    } else {
      orderItems[index] = { ...orderItems[index], qty: orderItems[index].qty + qty };
    }
  });
  draft = {};
};

export const updateOrderQty = (id, qty) => {
  const index = orderItems.findIndex((item) => item.id === id);
  if (index === -1) return;
  orderItems[index] = { ...orderItems[index], qty };
};

export const deleteOrderItem = (id) => {
  orderItems = orderItems.filter((item) => item.id !== id);
};

export const getTotal = () =>
  orderItems.reduce((total, { harga, qty }) => total + harga * qty, 0);

// ---------- Data pemesan & mode edit ----------
export const setCustomer = (data) => { customer = { ...data }; };
export const getCustomer = () => customer;
export const setEditingId = (id) => { editingId = id; };
export const getEditingId = () => editingId;