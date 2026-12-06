import {
  getMenuByKategori, getDraftQty, getOrderItems,
  getEditingId, getCustomer, getTotal,
} from "../data/state.js";
import { formatRupiah } from "../utils/helpers.js";

const createButton = (text, action, id, className = "") => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  btn.dataset.action = action;
  btn.dataset.id = id;
  btn.className = className;
  return btn;
};

const createQtyText = (qty) => {
  const span = document.createElement("span");
  span.textContent = qty;
  return span;
};

// ---------- Menu ----------
const renderMenuList = (listEl, items) => {
  listEl.textContent = "";

  items.forEach(({ id, nama, harga, deskripsi }) => {
    const li = document.createElement("li");
    li.className = "menu-item";

    const info = document.createElement("div");
    info.className = "menu-info";
    const title = document.createElement("h3");
    title.textContent = nama;
    const desc = document.createElement("p");
    desc.textContent = deskripsi;
    const price = document.createElement("strong");
    price.textContent = formatRupiah(harga);
    info.append(title, desc, price);

    const qty = getDraftQty(id);
    const qtyBox = document.createElement("div");
    qtyBox.className = "qty-box";
    const minus = createButton("−", "draft-minus", id);
    minus.disabled = qty === 0; // belum di-add, tidak bisa dikurangi
    qtyBox.append(minus, createQtyText(qty), createButton("+", "draft-plus", id));

    li.append(info, qtyBox);
    listEl.append(li);
  });
};

export const renderMenu = () => {
  renderMenuList(document.querySelector("#drink-list"), getMenuByKategori("Minuman"));
  renderMenuList(document.querySelector("#food-list"), getMenuByKategori("Makanan"));
};

// ---------- Daftar barang ----------
export const renderOrder = () => {
  const items = getOrderItems();
  const editingId = getEditingId();
  const customer = getCustomer();
  const list = document.querySelector("#order-list");

  document.querySelector("#order-title").textContent = `Daftar Barang (${items.length})`;
  document.querySelector("#customer-info").textContent = customer
    ? `Pemesan: ${customer.nama} (${customer.tipe})`
    : "";
  document.querySelector("#order-total").textContent = items.length
    ? `Total: ${formatRupiah(getTotal())}`
    : "Belum ada pesanan.";

  list.textContent = "";

  items.forEach(({ id, nama, harga, qty }) => {
    const li = document.createElement("li");
    li.className = "order-item";

    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = nama;
    const detail = document.createElement("p");
    detail.textContent = `${formatRupiah(harga)} x ${qty} = ${formatRupiah(harga * qty)}`;
    info.append(title, detail);

    const actions = document.createElement("div");
    actions.className = "qty-box";

    if (id === editingId) {
      const minus = createButton("−", "order-minus", id);
      minus.disabled = qty <= 1;
      actions.append(
        minus,
        createQtyText(qty),
        createButton("+", "order-plus", id),
        createButton("Selesai", "order-done", id, "gold")
      );
    } else {
      actions.append(
        createButton("Edit", "order-edit", id, "gold"),
        createButton("Hapus", "order-delete", id, "danger")
      );
    }

    li.append(info, actions);
    list.append(li);
  });
};

// ---------- Pesan error & status ----------
export const showErrors = (errors = {}) => {
  ["nama", "email", "tipe"].forEach((field) => {
    document.querySelector(`#error-${field}`).textContent = errors[field] ?? "";
  });
};

export const showStatus = (message, type = "success") => {
  const el = document.querySelector("#status");
  el.textContent = message;
  el.className = `status ${type}`;
};

export const setLoading = (isLoading) => {
  const btn = document.querySelector("#btn-submit");
  btn.disabled = isLoading;
  btn.textContent = isLoading ? "Menyimpan..." : "Tambah Pesanan";
};