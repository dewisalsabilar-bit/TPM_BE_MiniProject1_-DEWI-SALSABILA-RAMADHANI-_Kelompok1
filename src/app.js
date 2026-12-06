import {
  changeDraft, getDraftItems, addDraftToOrder, getOrderItems,
  updateOrderQty, deleteOrderItem, setCustomer, setEditingId, getEditingId,
} from "./data/state.js";
import { validateForm } from "./utils/helpers.js";
import { simulateSaveOrder } from "./utils/asyncSim.js";
import { renderMenu, renderOrder, showErrors, showStatus, setLoading } from "./ui/render.js";

const form = document.querySelector("#order-form");

// Klik tombol + / − di menu
const handleMenuClick = (e) => {
  const { action, id } = e.target.dataset;
  if (!action) return;

  if (action === "draft-plus") changeDraft(Number(id), 1);
  if (action === "draft-minus") changeDraft(Number(id), -1);
  renderMenu();
};

// Klik tombol Edit / Hapus / + / − di daftar barang
const handleOrderClick = (e) => {
  const { action, id } = e.target.dataset;
  if (!action) return;

  const itemId = Number(id);
  const item = getOrderItems().find((i) => i.id === itemId);

  if (action === "order-edit") setEditingId(itemId);
  if (action === "order-done") setEditingId(null);
  if (action === "order-plus") updateOrderQty(itemId, item.qty + 1);
  if (action === "order-minus" && item.qty > 1) updateOrderQty(itemId, item.qty - 1);
  if (action === "order-delete") {
    deleteOrderItem(itemId);
    if (getEditingId() === itemId) setEditingId(null);
  }
  renderOrder();
};

// Klik tombol Tambah Pesanan
const handleSubmit = async (e) => {
  e.preventDefault();

  const { nama, email, tipe } = form.elements;
  const data = { nama: nama.value, email: email.value, tipe: tipe.value };

  const errors = validateForm(data);
  showErrors(errors);
  if (Object.keys(errors).length > 0) {
    showStatus("Periksa lagi isian form ya.", "error");
    return;
  }

  setLoading(true);
  showStatus("Sedang menyimpan pesanan...", "success");

  try {
    const { message } = await simulateSaveOrder(getDraftItems());
    setCustomer(data);
    addDraftToOrder();
    renderMenu();
    renderOrder();
    showStatus(message, "success");
  } catch (error) {
    showStatus(error.message, "error");
  } finally {
    setLoading(false);
  }
};

// Jalankan saat halaman dibuka
renderMenu();
renderOrder();
document.querySelector("#menu-section").addEventListener("click", handleMenuClick);
document.querySelector("#order-list").addEventListener("click", handleOrderClick);
form.addEventListener("submit", handleSubmit);