const STORAGE_KEY = "currencyOrders.v1";
const DRAFT_STORAGE_KEY = "currencyOrderDrafts.v1";
const RATE_STORAGE_KEY = "currencyDailyRates.v1";
const COLLABORATOR_STORAGE_KEY = "currencyCollaborators.v1";
const INVENTORY_STORAGE_KEY = "currencyMyrInventory.v1";
const CUSTOMER_STORAGE_KEY = "currencyCustomers.v1";
const STORAGE_ACCOUNT_KEY = "currencyStorageAccounts.v1";
const RATE_OFFSETS = {
  myrCtvHigh: 10,
  myrCtvLow: 5,
  vndRetail: 80,
  vndCtv: 60,
};
const SAMPLE_RATES = {
  myrRetail: 6666,
  myrCtvHigh: 6676,
  myrCtvLow: 6671,
  vndRetail: 6746,
  vndCtv: 6726,
  note: "Giá áp dụng đến khi có giá mới (Valid until new rates are available). Trong ngày có deal giá tốt sẽ cập nhật theo tỷ giá và số lượng có hạn (Limited better deals may be updated during the day).",
  updatedAt: "",
};
const RATE_TYPE_OPTIONS = {
  MYR_TO_VND: [
    ["myrRetail", "Khách lẻ (Retail)"],
    ["myrCtvHigh", "Cộng tác viên bill > 10k Hoa/cty (Collaborator, Chinese/company name)"],
    ["myrCtvLow", "Cộng tác viên bill < 10k/Tên VN (Collaborator, Vietnamese name)"],
  ],
  VND_TO_MYR: [
    ["vndRetail", "Khách lẻ (Retail)"],
    ["vndCtv", "Cộng tác viên (Collaborator)"],
  ],
};
const money = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
const myrMoney = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
const moneyInputs = document.querySelectorAll(".money-input");

const form = document.querySelector("#orderForm");
const draftForm = document.querySelector("#draftForm");
const rateForm = document.querySelector("#rateForm");
const collaboratorForm = document.querySelector("#collaboratorForm");
const inventoryForm = document.querySelector("#inventoryForm");
const ordersBody = document.querySelector("#ordersBody");
const toggleOrdersBtn = document.querySelector("#toggleOrdersBtn");
const draftList = document.querySelector("#draftList");
const collaboratorList = document.querySelector("#collaboratorList");
const inventoryList = document.querySelector("#inventoryList");
const inventorySummary = document.querySelector("#inventorySummary");
const customerList = document.querySelector("#customerList");
const storageAccountList = document.querySelector("#storageAccountList");
const emptyState = document.querySelector("#emptyState");
const draftEmptyState = document.querySelector("#draftEmptyState");
const collaboratorEmptyState = document.querySelector("#collaboratorEmptyState");
const inventoryEmptyState = document.querySelector("#inventoryEmptyState");
const customerEmptyState = document.querySelector("#customerEmptyState");
const searchInput = document.querySelector("#searchInput");
const exportBtn = document.querySelector("#exportBtn");
const clearBtn = document.querySelector("#clearBtn");
const featureMenuBtn = document.querySelector("#featureMenuBtn");
const closeFeatureMenuBtn = document.querySelector("#closeFeatureMenuBtn");
const featureDrawer = document.querySelector("#featureDrawer");
const featureOverlay = document.querySelector("#featureOverlay");
const featureMenuItems = document.querySelectorAll("[data-feature-target]");
const copyDraftBtn = document.querySelector("#copyDraftBtn");
const confirmCurrentDraftBtn = document.querySelector("#confirmCurrentDraftBtn");
const copyGroupRateBtn = document.querySelector("#copyGroupRateBtn");
const addStorageAccountBtn = document.querySelector("#addStorageAccountBtn");
const cancelEditBtn = document.querySelector("#cancelEditBtn");
const cancelInventoryEditBtn = document.querySelector("#cancelInventoryEditBtn");
const editingLabel = document.querySelector("#editingLabel");
const draftCount = document.querySelector("#draftCount");
const collaboratorCount = document.querySelector("#collaboratorCount");
const rateUpdatedLabel = document.querySelector("#rateUpdatedLabel");
const inventoryTotal = document.querySelector("#inventoryTotal");
const collaboratorOptions = document.querySelector("#collaboratorOptions");
const customerOptions = document.querySelector("#customerOptions");
const customerCount = document.querySelector("#customerCount");
const inventoryAccountOptions = document.querySelector("#inventoryAccountOptions");
const inventoryStatus = document.querySelector("#inventoryStatus");

const fields = {
  date: document.querySelector("#date"),
  customer: document.querySelector("#customer"),
  direction: document.querySelector("#direction"),
  sourceAmount: document.querySelector("#sourceAmount"),
  sourceAmountUnit: document.querySelector("#orderSourceAmountUnit"),
  rate: document.querySelector("#rate"),
  convertedAmount: document.querySelector("#convertedAmount"),
  paidAmount: document.querySelector("#paidAmount"),
  costAmount: document.querySelector("#costAmount"),
  feeMyr: document.querySelector("#feeMyr"),
  feeDiscountMyr: document.querySelector("#feeDiscountMyr"),
  note: document.querySelector("#note"),
};

const draftFields = {
  customer: document.querySelector("#draftCustomer"),
  direction: document.querySelector("#draftDirection"),
  rateType: document.querySelector("#draftRateType"),
  collaboratorMatch: document.querySelector("#draftCollaboratorMatch"),
  amountMode: document.querySelector("#draftAmountMode"),
  sourceAmount: document.querySelector("#draftSourceAmount"),
  amountUnit: document.querySelector("#draftAmountUnit"),
  amountLabel: document.querySelector("#draftAmountLabel"),
  amountHint: document.querySelector("#draftAmountHint"),
  rate: document.querySelector("#draftRate"),
  inventorySourcesWrap: document.querySelector("#draftInventorySourcesWrap"),
  inventorySources: Array.from({ length: 5 }, (_, index) => document.querySelector(`#draftInventorySource${index + 1}`)),
  inventorySourceAmounts: Array.from({ length: 5 }, (_, index) => document.querySelector(`#draftInventorySourceAmount${index + 1}`)),
  inventorySourceStatus: document.querySelector("#inventorySourceStatus"),
  inventoryAccount: document.querySelector("#draftInventoryAccount"),
  inventoryAccountWrap: document.querySelector("#draftInventoryAccountWrap"),
  ctvInventoryWrap: document.querySelector("#draftCtvInventoryWrap"),
  ctvInventory: document.querySelector("#draftCtvInventory"),
  retailPoolWrap: document.querySelector("#retailPoolWrap"),
  retailPoolToggle: document.querySelector("#toggleRetailPoolBtn"),
  retailPoolFields: document.querySelector("#retailPoolFields"),
  retailPoolSeller: document.querySelector("#retailPoolSeller"),
  retailPoolAmount: document.querySelector("#retailPoolAmount"),
  retailPoolRate: document.querySelector("#retailPoolRate"),
  retailPoolUsed: document.querySelector("#retailPoolUsed"),
  retailPoolStorageAccount: document.querySelector("#retailPoolStorageAccount"),
  vndRecipientWrap: document.querySelector("#draftVndRecipientWrap"),
  vndRecipientType: document.querySelector("#draftVndRecipientType"),
  vndRecipientFields: document.querySelector("#draftVndRecipientFields"),
  vndRecipientName: document.querySelector("#draftVndRecipientName"),
  vndRecipientAmount: document.querySelector("#draftVndRecipientAmount"),
  vndRecipientHint: document.querySelector("#draftVndRecipientHint"),
  discountMyr: document.querySelector("#draftDiscountMyr"),
  netAmount: document.querySelector("#draftNetAmount"),
  collaboratorPaidVndWrap: document.querySelector("#draftCollaboratorPaidVndWrap"),
  collaboratorPaidVnd: document.querySelector("#draftCollaboratorPaidVnd"),
  collaboratorBalanceHint: document.querySelector("#draftCollaboratorBalanceHint"),
  note: document.querySelector("#draftNote"),
  message: document.querySelector("#draftMessage"),
};

const rateFields = {
  myrRetail: document.querySelector("#rateMyrRetail"),
  myrCtvHigh: document.querySelector("#rateMyrCtvHigh"),
  myrCtvLow: document.querySelector("#rateMyrCtvLow"),
  vndRetail: document.querySelector("#rateVndRetail"),
  vndCtv: document.querySelector("#rateVndCtv"),
  note: document.querySelector("#rateNote"),
  groupMessage: document.querySelector("#groupRateMessage"),
};

const collaboratorFields = {
  name: document.querySelector("#collaboratorName"),
  myrRateType: document.querySelector("#collaboratorMyrRateType"),
  note: document.querySelector("#collaboratorNote"),
};

const inventoryFields = {
  collaborator: document.querySelector("#inventoryCollaborator"),
  amount: document.querySelector("#inventoryAmount"),
  rate: document.querySelector("#inventoryRate"),
  note: document.querySelector("#inventoryNote"),
  bankAmount: document.querySelector("#inventoryBankAmount"),
};

const storageAccountFields = {
  name: document.querySelector("#storageAccountName"),
  note: document.querySelector("#storageAccountNote"),
};

const summary = {
  totalCredit: document.querySelector("#totalCredit"),
  totalDebt: document.querySelector("#totalDebt"),
  totalProfit: document.querySelector("#totalProfit"),
  netResult: document.querySelector("#netResult"),
  previewBookValue: document.querySelector("#previewBookValue"),
  previewNetFee: document.querySelector("#previewNetFee"),
  previewDebt: document.querySelector("#previewDebt"),
  previewProfit: document.querySelector("#previewProfit"),
  draftFee: document.querySelector("#draftFee"),
  draftLateFee: document.querySelector("#draftLateFee"),
  draftDiscountPreview: document.querySelector("#draftDiscountPreview"),
  draftFeeVnd: document.querySelector("#draftFeeVnd"),
  draftNetPreview: document.querySelector("#draftNetPreview"),
};

let orders = loadOrders();
let drafts = loadDrafts();
let dailyRates = loadRates();
let collaborators = loadCollaborators();
let inventoryLots = loadInventoryLots();
let customers = loadCustomers();
let storageAccounts = loadStorageAccounts();
let editingId = null;
let showAllOrders = false;
let collaboratorPaidVndTouched = false;
let lastAutoVndRecipientAmount = "";
let editingInventoryLotId = null;

fields.date.valueAsDate = new Date();
setupMoneyInputs();
populateRateForm();
renderRateTypeOptions();
reconcileInventoryFromOrders();
renderInventorySourceOptions();
setDefaultDraftAmountModeForDirection();
applySelectedDailyRate();
render();
updatePreview();
updateDraftPreview();
updateDraftAmountPrompt();
renderCollaborators();
renderInventory();
renderCustomers();
renderStorageAccounts();
updateInventoryBankPreview();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!editingId) return;
  if (!confirm("Confirm lưu thay đổi cho đơn này?")) return;
  const order = readForm();
  const originalOrder = orders.find((item) => item.id === editingId);
  if (!syncInventoryForEditedOrder(originalOrder, order)) return;

  orders = orders.map((item) => (item.id === editingId ? { ...item, ...order, id: editingId, updatedAt: new Date().toISOString() } : item));

  saveOrders();
  saveInventoryLots();
  resetForm();
  render();
  renderInventory();
  renderInventorySourceOptions();
  renderCollaborators();
});

form.addEventListener("input", (event) => {
  syncEditAmounts(event.target);
  updatePreview();
});
fields.direction.addEventListener("change", updatePreview);
draftForm.addEventListener("input", updateDraftPreview);
draftFields.collaboratorPaidVnd.addEventListener("input", () => {
  collaboratorPaidVndTouched = true;
  updateDraftPreview();
});
draftFields.ctvInventory.addEventListener("change", () => {
  if (draftFields.ctvInventory.checked) {
    draftFields.collaboratorPaidVnd.value = "0";
    collaboratorPaidVndTouched = true;
  } else {
    collaboratorPaidVndTouched = false;
  }
  updateDraftPreview();
});
draftFields.customer.addEventListener("input", applyCollaboratorRate);
draftFields.direction.addEventListener("change", () => {
  collaboratorPaidVndTouched = false;
  setDefaultDraftAmountModeForDirection();
  resetDraftAmountsForDirectionChange();
  renderRateTypeOptions();
  renderInventorySourceOptions();
  applyCollaboratorRate();
  applySelectedDailyRate();
  updateDraftAmountPrompt();
});
draftFields.amountMode.addEventListener("change", updateDraftAmountPrompt);
draftFields.rateType.addEventListener("change", applySelectedDailyRate);
draftFields.vndRecipientType.addEventListener("change", updateDraftPreview);
draftForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const draft = readDraftForm();
  if (!validateDraftForSave(draft)) return;
  drafts.unshift({ ...draft, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
  saveDrafts();
  resetDraftForm();
  renderDrafts();
});
rateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  dailyRates = readRateForm();
  saveRates();
  populateRateForm();
  applySelectedDailyRate();
});
rateFields.myrRetail.addEventListener("input", syncDerivedRatesFromBase);
rateForm.addEventListener("input", updateGroupRatePreview);
collaboratorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const collaborator = readCollaboratorForm();
  const existingIndex = collaborators.findIndex((item) => normalizeText(item.name) === normalizeText(collaborator.name));

  if (existingIndex >= 0) {
    collaborators[existingIndex] = { ...collaborators[existingIndex], ...collaborator };
  } else {
    collaborators.unshift({ ...collaborator, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
  }

  saveCollaborators();
  resetCollaboratorForm();
  renderCollaborators();
  applyCollaboratorRate();
});
inventoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const lot = readInventoryForm();
  if (!lot.collaborator || lot.amountMyr <= 0 || lot.buyRate <= 0) {
    inventoryStatus.textContent = "Chưa lưu: cần nhập CTV, số RM và giá mua hợp lệ.";
    inventoryStatus.className = "form-status form-status-error";
    return;
  }

  const wasEditingInventoryLot = Boolean(editingInventoryLotId);
  if (editingInventoryLotId) {
    inventoryLots = inventoryLots.map((item) => {
      if (item.id !== editingInventoryLotId) return item;
      return {
        ...item,
        ...lot,
        remainingMyr: lot.amountMyr,
        updatedAt: new Date().toISOString(),
      };
    });
  } else {
    inventoryLots.unshift({ ...lot, id: crypto.randomUUID(), remainingMyr: lot.amountMyr, createdAt: new Date().toISOString() });
  }

  saveInventoryLots();
  resetInventoryForm();
  renderInventory();
  renderInventorySourceOptions();
  inventoryStatus.textContent = `${wasEditingInventoryLot ? "Đã cập nhật" : "Đã lưu"} ${formatMyr(lot.amountMyr)} CTV ${lot.collaborator} đang giữ hộ.`;
  inventoryStatus.className = "form-status form-status-success";
});
inventoryForm.addEventListener("input", updateInventoryBankPreview);
searchInput.addEventListener("input", () => {
  showAllOrders = Boolean(searchInput.value.trim());
  render();
});
toggleOrdersBtn.addEventListener("click", () => {
  showAllOrders = !showAllOrders;
  render();
});
cancelEditBtn.addEventListener("click", resetForm);
cancelInventoryEditBtn.addEventListener("click", resetInventoryForm);
exportBtn.addEventListener("click", exportCsv);
copyDraftBtn.addEventListener("click", copyDraftMessage);
featureMenuBtn.addEventListener("click", openFeatureMenu);
closeFeatureMenuBtn.addEventListener("click", closeFeatureMenu);
featureOverlay.addEventListener("click", closeFeatureMenu);
featureMenuItems.forEach((button) => {
  button.addEventListener("click", () => {
    openFeatureTarget(button.dataset.featureTarget);
    closeFeatureMenu();
  });
});
if (confirmCurrentDraftBtn) {
  confirmCurrentDraftBtn.addEventListener("click", confirmCurrentDraft);
}
draftFields.retailPoolToggle.addEventListener("click", () => {
  const willOpen = draftFields.retailPoolFields.classList.contains("hidden");
  setRetailPoolExpanded(willOpen);
  if (!willOpen) {
    clearRetailPoolFields();
    updateDraftPreview();
  }
});
copyGroupRateBtn.addEventListener("click", () => copyText(rateFields.groupMessage.value));
addStorageAccountBtn.addEventListener("click", () => {
  saveStorageAccount(storageAccountFields.name.value, storageAccountFields.note.value);
  storageAccountFields.name.value = "";
  storageAccountFields.note.value = "";
  renderStorageAccounts();
});
clearBtn.addEventListener("click", () => {
  if (!orders.length) return;
  if (!confirmDelete("Bạn chắc chắn muốn xóa toàn bộ dữ liệu đơn đã thực hiện?")) return;
  orders = [];
  saveOrders();
  resetForm();
  render();
});

collaboratorList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  if (button.dataset.action === "delete-collaborator") {
    if (!confirmDelete("Xóa cộng tác viên này?")) return;
    collaborators = collaborators.filter((collaborator) => collaborator.id !== id);
    saveCollaborators();
    renderCollaborators();
    applyCollaboratorRate();
  }
});

inventoryList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  if (button.dataset.action === "edit-inventory-lot") {
    startInventoryEdit(id);
  }

  if (button.dataset.action === "delete-inventory-lot") {
    if (!confirmDelete("Xóa lô RM này?")) return;
    inventoryLots = inventoryLots.filter((lot) => lot.id !== id);
    saveInventoryLots();
    renderInventory();
    renderInventorySourceOptions();
  }
});

customerList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  if (button.dataset.action === "delete-customer") {
    if (!confirmDelete("Xóa khách hàng này khỏi danh sách?")) return;
    customers = customers.filter((customer) => customer.id !== id);
    saveCustomers();
    renderCustomers();
  }
});

storageAccountList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  if (button.dataset.action === "delete-storage-account") {
    if (!confirmDelete("Xóa tài khoản trữ RM này khỏi danh sách?")) return;
    storageAccounts = storageAccounts.filter((account) => account.id !== id);
    saveStorageAccounts();
    renderStorageAccounts();
  }
});

draftList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  if (button.dataset.action === "confirm-draft") {
    confirmDraft(id);
  }

  if (button.dataset.action === "delete-draft") {
    if (!confirmDelete("Xóa nháp này?")) return;
    drafts = drafts.filter((draft) => draft.id !== id);
    saveDrafts();
    renderDrafts();
  }

  if (button.dataset.action === "copy-draft") {
    const draft = drafts.find((item) => item.id === id);
    if (draft) copyText(draft.message);
  }
});

ordersBody.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  if (button.dataset.action === "edit") {
    startEdit(id);
  }

  if (button.dataset.action === "delete") {
    if (!confirmDelete("Xóa đơn đã thực hiện này? Nếu đơn có liên quan kho RM, tồn kho sẽ được cập nhật lại.")) return;
    const order = orders.find((item) => item.id === id);
    if (order) restoreInventoryAllocations(order.inventoryAllocations);
    if (order?.inventoryPurchaseLotId) {
      inventoryLots = inventoryLots.filter((lot) => lot.id !== order.inventoryPurchaseLotId);
    }
    if (order?.inventoryRetailLeftoverLotId) {
      inventoryLots = inventoryLots.filter((lot) => lot.id !== order.inventoryRetailLeftoverLotId);
    }
    orders = orders.filter((order) => order.id !== id);
    saveInventoryLots();
    saveOrders();
    render();
    renderInventory();
    renderInventorySourceOptions();
    renderCollaborators();
  }
});

function readForm() {
  const direction = fields.direction.value;
  const sourceAmount = toNumber(fields.sourceAmount.value);
  const rate = toNumber(fields.rate.value);
  const feeMyr = toNumber(fields.feeMyr.value);
  const feeDiscountMyr = toNumber(fields.feeDiscountMyr.value);
  const convertedAmount = calculateOrderConverted(direction, sourceAmount, rate, feeMyr, feeDiscountMyr);
  const paidAmount = toNumber(fields.paidAmount.value);
  const costAmount = toNumber(fields.costAmount.value);
  const feeAmount = round(feeMyr * rate);

  return {
    date: fields.date.value,
    customer: fields.customer.value.trim(),
    direction,
    sourceAmount,
    rate,
    convertedAmount,
    paidAmount,
    costAmount,
    feeAmount,
    feeDiscountMyr,
    note: fields.note.value.trim(),
    createdAt: new Date().toISOString(),
  };
}

function calculateOrderConverted(direction, sourceAmount, rate, feeMyr = 0, discountMyr = 0) {
  if (!sourceAmount || !rate) return 0;
  const netFeeMyr = Math.max(feeMyr - discountMyr, 0);
  if (direction === "MYR_TO_VND") return Math.max((sourceAmount - netFeeMyr) * rate, 0);
  return Math.max(sourceAmount / rate - netFeeMyr, 0);
}

function calculateConverted(direction, sourceAmount, rate) {
  if (!sourceAmount || !rate) return 0;
  return direction === "MYR_TO_VND" ? sourceAmount * rate : sourceAmount / rate;
}

function syncInventoryForEditedOrder(originalOrder, editedOrder) {
  if (!originalOrder?.inventoryPurchaseLotId) return true;

  const lot = inventoryLots.find((item) => item.id === originalOrder.inventoryPurchaseLotId);
  if (!lot) return true;

  const currentRemainingMyr = lot.remainingMyr ?? lot.amountMyr ?? 0;
  const soldMyr = round((lot.amountMyr || 0) - currentRemainingMyr);
  if (editedOrder.direction !== "MYR_TO_VND") {
    if (soldMyr > 0.000001) {
      alert("Không thể đổi chiều đơn này vì lô RM đã bán một phần. Hãy xử lý kho trước.");
      return false;
    }
    inventoryLots = inventoryLots.filter((item) => item.id !== lot.id);
    editedOrder.inventoryPurchaseLotId = "";
    return true;
  }

  if (editedOrder.sourceAmount + 0.000001 < soldMyr) {
    alert(`Không thể sửa lô xuống ${formatMyr(editedOrder.sourceAmount)} vì đã bán ${formatMyr(soldMyr)} từ lô này.`);
    return false;
  }

  const newRemainingMyr = round(editedOrder.sourceAmount - soldMyr);
  lot.collaborator = editedOrder.customer || lot.collaborator;
  lot.amountMyr = editedOrder.sourceAmount;
  lot.remainingMyr = newRemainingMyr;
  lot.buyRate = editedOrder.rate;
  lot.note = updateInventoryLotNoteFromOrder(lot.note, editedOrder);
  lot.updatedAt = new Date().toISOString();
  editedOrder.note = updateStoredPurchaseNote(editedOrder.note, lot);
  return true;
}

function reconcileInventoryFromOrders() {
  let changed = false;

  orders.forEach((order) => {
    if (!order.inventoryPurchaseLotId) return;
    const lot = inventoryLots.find((item) => item.id === order.inventoryPurchaseLotId);
    if (!lot) return;

    if (order.direction !== "MYR_TO_VND") {
      const currentRemainingMyr = lot.remainingMyr ?? lot.amountMyr ?? 0;
      const soldMyr = Math.max(round((lot.amountMyr || 0) - currentRemainingMyr), 0);
      if (soldMyr <= 0.000001) {
        inventoryLots = inventoryLots.filter((item) => item.id !== lot.id);
        changed = true;
      }
      return;
    }

    const currentRemainingMyr = lot.remainingMyr ?? lot.amountMyr ?? 0;
    const soldMyr = Math.max(round((lot.amountMyr || 0) - currentRemainingMyr), 0);
    const nextRemainingMyr = Math.max(round((order.sourceAmount || 0) - soldMyr), 0);
    const nextNote = updateInventoryLotNoteFromOrder(lot.note, order);
    const nextOrderNote = updateStoredPurchaseNote(order.note, {
      ...lot,
      amountMyr: order.sourceAmount,
      buyRate: order.rate,
    });

    if (
      lot.amountMyr !== order.sourceAmount
      || lot.remainingMyr !== nextRemainingMyr
      || lot.buyRate !== order.rate
      || lot.collaborator !== order.customer
      || lot.note !== nextNote
      || order.note !== nextOrderNote
    ) {
      lot.amountMyr = order.sourceAmount;
      lot.remainingMyr = nextRemainingMyr;
      lot.buyRate = order.rate;
      lot.collaborator = order.customer || lot.collaborator;
      lot.note = nextNote;
      lot.updatedAt = new Date().toISOString();
      order.note = nextOrderNote;
      changed = true;
    }
  });

  if (changed) {
    saveOrders();
    saveInventoryLots();
  }
}

function updateInventoryLotNoteFromOrder(note, order) {
  const parts = (note || "").split("|").map((part) => part.trim()).filter(Boolean);
  const fixedParts = parts.filter((part) => !["Tự nhập kho từ đơn RM sang VND", "Tự nhập kho từ đơn RM → VND"].includes(part));
  return [...fixedParts, "Tự nhập kho từ đơn RM → VND"].join(" | ");
}

function updateStoredPurchaseNote(note, lot) {
  const nextText = buildInventoryPurchaseNote(lot);
  if (!note) return nextText;
  const parts = note.split("|").map((part) => part.trim()).filter(Boolean);
  const nextParts = parts.map((part) => (/^(Trữ RM:|CTV đang giữ hộ:)/i.test(part) ? nextText : part));
  if (!nextParts.some((part) => part === nextText)) nextParts.push(nextText);
  return Array.from(new Set(nextParts)).join(" | ");
}

function syncEditAmounts(target) {
  const shouldSync = [
    fields.direction,
    fields.sourceAmount,
    fields.rate,
    fields.feeMyr,
    fields.feeDiscountMyr,
  ].includes(target);
  if (!shouldSync || fields.direction.value !== "MYR_TO_VND") return;

  const sourceAmount = toNumber(fields.sourceAmount.value);
  const rate = toNumber(fields.rate.value);
  const feeMyr = toNumber(fields.feeMyr.value);
  const discountMyr = toNumber(fields.feeDiscountMyr.value);
  const convertedAmount = calculateOrderConverted(fields.direction.value, sourceAmount, rate, feeMyr, discountMyr);
  fields.paidAmount.value = formatInputNumber(convertedAmount);
  fields.costAmount.value = formatInputNumber(convertedAmount);
}

function readDraftForm() {
  const customer = draftFields.customer.value.trim();
  const selectedCollaborator = findMatchingCollaborator(customer);
  const direction = draftFields.direction.value;
  const rateType = draftFields.rateType.value;
  const amountMode = draftFields.amountMode.value;
  const inventorySources = readInventorySourceRows();
  const inventoryAccount = draftFields.inventoryAccount.value.trim();
  const ctvHoldInventory = Boolean(selectedCollaborator && direction === "MYR_TO_VND" && draftFields.ctvInventory.checked);
  const retailPool = readRetailPoolFields();
  const vndRecipient = readVndRecipientFields();
  const inputAmount = toNumber(draftFields.sourceAmount.value);
  const rate = toNumber(draftFields.rate.value);
  const discountMyr = toNumber(draftFields.discountMyr.value);
  const collaboratorPaidVndInput = toNumber(draftFields.collaboratorPaidVnd.value);
  const lateSurchargeApplies = shouldApplyLateSurcharge(direction);
  return buildDraftQuote({
    customer,
    collaboratorId: selectedCollaborator?.id || "",
    collaboratorName: selectedCollaborator?.name || "",
    isCollaboratorOrder: Boolean(selectedCollaborator),
    direction,
    rateType,
    amountMode,
    inventorySources,
    inventoryAccount,
    ctvHoldInventory,
    retailPool,
    vndRecipient,
    inputAmount,
    rate,
    discountMyr,
    collaboratorPaidVndInput,
    collaboratorPaidVndTouched,
    lateSurchargeApplies,
    note: draftFields.note.value.trim(),
  });
}

function readRetailPoolFields() {
  return {
    seller: draftFields.retailPoolSeller.value.trim(),
    amountMyr: toNumber(draftFields.retailPoolAmount.value),
    buyRate: toNumber(draftFields.retailPoolRate.value),
    usedMyr: toNumber(draftFields.retailPoolUsed.value),
    storageAccount: draftFields.retailPoolStorageAccount.value.trim(),
  };
}

function readVndRecipientFields() {
  return {
    type: draftFields.vndRecipientType.value,
    name: draftFields.vndRecipientName.value.trim(),
    amountVnd: toNumber(draftFields.vndRecipientAmount.value),
  };
}

function openFeatureMenu() {
  featureDrawer.classList.remove("hidden");
  featureOverlay.classList.remove("hidden");
  featureMenuBtn.setAttribute("aria-expanded", "true");
}

function closeFeatureMenu() {
  featureDrawer.classList.add("hidden");
  featureOverlay.classList.add("hidden");
  featureMenuBtn.setAttribute("aria-expanded", "false");
}

function openFeatureTarget(selector) {
  const target = document.querySelector(selector);
  if (!target) return;

  const section = target.classList.contains("feature-section") ? target : target.closest(".feature-section");
  if (section) {
    section.classList.remove("feature-collapsed");
    section.classList.add("feature-open");
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function hasRetailPoolData() {
  return Boolean(
    draftFields.retailPoolSeller.value.trim()
      || draftFields.retailPoolAmount.value.trim()
      || draftFields.retailPoolRate.value.trim()
      || draftFields.retailPoolUsed.value.trim()
      || draftFields.retailPoolStorageAccount.value.trim()
  );
}

function clearRetailPoolFields() {
  draftFields.retailPoolSeller.value = "";
  draftFields.retailPoolAmount.value = "";
  draftFields.retailPoolRate.value = "";
  draftFields.retailPoolUsed.value = "";
  draftFields.retailPoolStorageAccount.value = "";
}

function setRetailPoolExpanded(isExpanded) {
  draftFields.retailPoolFields.classList.toggle("hidden", !isExpanded);
  draftFields.retailPoolToggle.textContent = isExpanded ? "Ẩn gom khách lẻ" : "+ Gom khách lẻ";
}

function readInventorySourceRows() {
  return draftFields.inventorySources.map((select, index) => ({
    source: select.value,
    amountMyr: toNumber(draftFields.inventorySourceAmounts[index].value),
  }));
}

function buildDraftQuote(base) {
  const amounts = resolveDraftAmounts(base);
  const grossConverted = calculateConverted(base.direction, amounts.sourceAmount, base.rate);
  const baseFeeMyr = base.isCollaboratorOrder
    ? 0
    : getServiceFeeMyr(base.direction, amounts.sourceAmount, grossConverted);
  const lateFeeMyr = base.isCollaboratorOrder
    ? 0
    : base.lateSurchargeApplies ? 10 : 0;
  const discountMyr = Math.min(base.discountMyr, baseFeeMyr + lateFeeMyr);
  const feeMyr = Math.max(baseFeeMyr + lateFeeMyr - discountMyr, 0);
  const feeVnd = feeMyr * base.rate;
  const rawNetAmount =
    base.direction === "MYR_TO_VND"
      ? Math.max((amounts.sourceAmount - feeMyr) * base.rate, 0)
      : Math.max(grossConverted - feeMyr, 0);
  const netUnit = base.direction === "MYR_TO_VND" ? "VND" : "RM";
  const sourceUnit = base.direction === "MYR_TO_VND" ? "RM" : "VND";
  const netAmount = base.amountMode === "TARGET"
    ? amounts.requestedTargetAmount
    : roundReceiveAmount(rawNetAmount, netUnit);
  const canTrackCollaboratorVnd = base.isCollaboratorOrder && base.direction === "MYR_TO_VND";
  const ctvHoldInventory = canTrackCollaboratorVnd && Boolean(base.ctvHoldInventory);
  const hasManualCollaboratorPaidVnd = canTrackCollaboratorVnd && base.collaboratorPaidVndTouched;
  const collaboratorPaidVnd = hasManualCollaboratorPaidVnd
    ? base.collaboratorPaidVndInput
    : ctvHoldInventory
      ? 0
      : canTrackCollaboratorVnd
        ? netAmount
        : netAmount;
  const collaboratorBalanceVnd = canTrackCollaboratorVnd ? round(netAmount - collaboratorPaidVnd) : 0;
  const isCollaboratorVndPayoutOnly = hasManualCollaboratorPaidVnd && !amounts.sourceAmount && !netAmount && collaboratorPaidVnd > 0;
  const vndRecipient = {
    ...(base.vndRecipient || { type: "self", name: "", amountVnd: 0 }),
    amountVnd: base.direction === "VND_TO_MYR" && base.vndRecipient?.type === "collaborator"
      ? (base.vndRecipient.amountVnd || amounts.sourceAmount)
      : 0,
  };
  const message = [
    isCollaboratorVndPayoutOnly ? `Ghi nhận trả VND cho CTV ${base.customer || ""}:` : `Báo giá đổi tiền (Exchange quote) cho ${base.customer || "khách"}:`,
    `Chiều đổi (Direction): ${directionLabel(base.direction)}`,
    `Loại giá (Rate type): ${rateTypeLabel(base.direction, base.rateType)}`,
    base.amountMode === "TARGET" ? `Muốn nhận (Receive): ${formatAmount(amounts.requestedTargetAmount, netUnit)}` : "",
    `Đổi từ (From): ${formatAmount(amounts.sourceAmount, sourceUnit)}`,
    `Tỷ giá (Rate): ${money.format(round(base.rate))}`,
    `Phí dịch vụ (Service fee): ${formatMyr(feeMyr)}${lateFeeMyr ? " (đã gồm phụ phí sau 23h giờ VN / includes late fee after 23:00 VN time)" : ""}${discountMyr ? `, đã giảm giá (discounted) ${formatMyr(discountMyr)}` : ""}`,
    `Khách nhận dự kiến (Estimated received): ${formatAmount(netAmount, netUnit)}`,
    canTrackCollaboratorVnd && collaboratorPaidVnd !== netAmount ? `CTV nhận thực tế: ${formatVnd(collaboratorPaidVnd)}` : "",
    canTrackCollaboratorVnd && collaboratorBalanceVnd > 0 ? `CTV dư bên tôi: ${formatVnd(collaboratorBalanceVnd)}` : "",
    canTrackCollaboratorVnd && collaboratorBalanceVnd < 0 ? `Trả bớt VND cho CTV: ${formatVnd(Math.abs(collaboratorBalanceVnd))}` : "",
    base.direction === "VND_TO_MYR" && vndRecipient.type === "collaborator" && vndRecipient.name ? `Khách bank VND cho ${vndRecipient.name}: ${formatVnd(vndRecipient.amountVnd)}` : "",
    base.note ? `Ghi chú (Note): ${base.note}` : "",
  ].filter(Boolean).join("\n");

  return {
    ...base,
    sourceAmount: amounts.sourceAmount,
    requestedTargetAmount: amounts.requestedTargetAmount,
    grossConverted,
    baseFeeMyr,
    lateFeeMyr,
    discountMyr,
    feeMyr,
    feeVnd,
    netAmount,
    collaboratorPaidVnd,
    collaboratorBalanceVnd,
    canTrackCollaboratorVnd,
    isCollaboratorVndPayoutOnly,
    ctvHoldInventory,
    vndRecipient,
    netUnit,
    sourceUnit,
    rateTypeName: rateTypeLabel(base.direction, base.rateType),
    rateNote: dailyRates.note || "",
    message,
  };
}

function resolveDraftAmounts(base) {
  if (base.amountMode === "SOURCE") {
    return {
      sourceAmount: base.inputAmount,
      requestedTargetAmount: 0,
    };
  }

  const targetUnit = base.direction === "MYR_TO_VND" ? "VND" : "RM";
  const roundedTarget = roundReceiveAmount(base.inputAmount, targetUnit);
  const sourceAmount =
    base.direction === "MYR_TO_VND"
      ? estimateSourceMyrForTargetVnd(roundedTarget, base.rate, base.discountMyr, base.lateSurchargeApplies, base.isCollaboratorOrder)
      : estimateSourceVndForTargetMyr(roundedTarget, base.rate, base.discountMyr, base.isCollaboratorOrder);

  return {
    sourceAmount,
    requestedTargetAmount: roundedTarget,
  };
}

function estimateSourceMyrForTargetVnd(targetVnd, rate, discountMyr, lateSurchargeApplies, isCollaboratorOrder = false) {
  if (!targetVnd || !rate) return 0;
  const lateFeeMyr = lateSurchargeApplies && !isCollaboratorOrder ? 10 : 0;
  let sourceMyr = Math.max(targetVnd / rate, 0);

  for (let index = 0; index < 8; index += 1) {
    const baseFeeMyr = isCollaboratorOrder ? 0 : getServiceFeeMyr("MYR_TO_VND", sourceMyr, sourceMyr * rate);
    const feeMyr = Math.max(baseFeeMyr + lateFeeMyr - discountMyr, 0);
    sourceMyr = targetVnd / rate + feeMyr;
  }

  return roundPayAmount(sourceMyr, "RM");
}

function estimateSourceVndForTargetMyr(targetMyr, rate, discountMyr, isCollaboratorOrder = false) {
  if (!targetMyr || !rate) return 0;
  let sourceVnd = targetMyr * rate;

  for (let index = 0; index < 8; index += 1) {
    const grossMyr = sourceVnd / rate;
    const baseFeeMyr = isCollaboratorOrder ? 0 : getServiceFeeMyr("VND_TO_MYR", sourceVnd, grossMyr);
    const feeMyr = Math.max(baseFeeMyr - discountMyr, 0);
    sourceVnd = (targetMyr + feeMyr) * rate;
  }

  return roundPayAmount(sourceVnd, "VND");
}

function getServiceFeeMyr(direction, sourceAmount, grossConverted) {
  if (!sourceAmount) return 0;

  if (direction === "VND_TO_MYR") {
    if (!grossConverted) return 0;
    return grossConverted < 5000 ? 10 : 0;
  }

  let fee = getMyrToVndFeeByAmount(sourceAmount);
  for (let index = 0; index < 8; index += 1) {
    fee = getMyrToVndFeeByAmount(Math.max(sourceAmount - fee, 0));
  }

  return fee;
}

function getMyrToVndFeeByAmount(amountMyr) {
  if (!amountMyr) return 0;
  if (amountMyr <= 500) return 10;
  if (amountMyr <= 1500) return 15;
  if (amountMyr <= 3000) return 20;
  if (amountMyr <= 7000) return 30;
  if (amountMyr <= 10000) return 40;
  if (amountMyr <= 13000) return 50;
  if (amountMyr <= 17000) return 60;
  if (amountMyr <= 20000) return 80;
  return Math.ceil(amountMyr / 10000) * 40;
}

function shouldApplyLateSurcharge(direction) {
  const vietnamHour = (new Date().getUTCHours() + 7) % 24;
  return direction === "MYR_TO_VND" && vietnamHour >= 23;
}

function updateDraftPreview() {
  const draft = readDraftForm();
  updateDraftAmountPrompt();
  draftFields.netAmount.value = `Đưa ${formatAmount(draft.sourceAmount, draft.sourceUnit)} / Nhận ${formatAmount(draft.netAmount, draft.netUnit)}`;
  updateCtvInventoryField(draft);
  updateCollaboratorPaidVndField(draft);
  updateInventorySourceAmounts(draft);
  updateVndRecipientField(draft);
  draftFields.message.value = draft.message;
  summary.draftFee.textContent = formatMyr(draft.feeMyr);
  summary.draftLateFee.textContent = formatMyr(draft.lateFeeMyr);
  summary.draftDiscountPreview.textContent = formatMyr(draft.discountMyr);
  summary.draftFeeVnd.textContent = formatVnd(draft.feeVnd);
  summary.draftNetPreview.textContent = formatAmount(draft.netAmount, draft.netUnit);
}

function updateVndRecipientField(draft) {
  const isSellingMyr = draft.direction === "VND_TO_MYR";
  draftFields.vndRecipientWrap.classList.toggle("hidden", !isSellingMyr);
  if (!isSellingMyr) {
    draftFields.vndRecipientType.value = "self";
    draftFields.vndRecipientName.value = "";
    draftFields.vndRecipientAmount.value = "";
    draftFields.vndRecipientHint.textContent = "";
    lastAutoVndRecipientAmount = "";
    return;
  }

  const isRoutedToCtv = draftFields.vndRecipientType.value === "collaborator";
  draftFields.vndRecipientFields.classList.toggle("hidden", !isRoutedToCtv);
  if (!isRoutedToCtv) {
    draftFields.vndRecipientName.value = "";
    draftFields.vndRecipientAmount.value = "";
    draftFields.vndRecipientHint.textContent = "Không ghi công nợ CTV từ luồng tiền này.";
    lastAutoVndRecipientAmount = "";
    return;
  }

  const autoAmount = draft.sourceAmount > 0 ? formatInputNumber(draft.sourceAmount) : "";
  if (autoAmount && (!draftFields.vndRecipientAmount.value || draftFields.vndRecipientAmount.value === lastAutoVndRecipientAmount)) {
    draftFields.vndRecipientAmount.value = autoAmount;
    lastAutoVndRecipientAmount = autoAmount;
  }
  draftFields.vndRecipientHint.textContent = "Chỉ cập nhật số dư VND người nhận. Lợi nhuận vẫn tính theo giá bán trừ vốn RM.";
}

function updateCollaboratorPaidVndField(draft) {
  draftFields.collaboratorPaidVndWrap.classList.toggle("hidden", !draft.canTrackCollaboratorVnd);
  if (!draft.canTrackCollaboratorVnd) {
    draftFields.collaboratorPaidVnd.value = "";
    draftFields.collaboratorBalanceHint.textContent = "";
    collaboratorPaidVndTouched = false;
    return;
  }

  if (!collaboratorPaidVndTouched && draft.ctvHoldInventory) {
    draftFields.collaboratorPaidVnd.value = "0";
  } else if (!collaboratorPaidVndTouched && draft.netAmount <= 0) {
    draftFields.collaboratorPaidVnd.value = "0";
  } else if (!collaboratorPaidVndTouched) {
    draftFields.collaboratorPaidVnd.value = formatInputNumber(draft.netAmount);
  }

  if (draft.collaboratorBalanceVnd > 0) {
    draftFields.collaboratorBalanceHint.textContent = `CTV còn dư bên tôi ${formatVnd(draft.collaboratorBalanceVnd)}.`;
  } else if (draft.collaboratorBalanceVnd < 0) {
    draftFields.collaboratorBalanceHint.textContent = `Đang trả dư cho CTV ${formatVnd(Math.abs(draft.collaboratorBalanceVnd))}.`;
  } else {
    draftFields.collaboratorBalanceHint.textContent = "Không phát sinh số dư VND.";
  }
}

function updateCtvInventoryField(draft) {
  draftFields.ctvInventoryWrap.classList.toggle("hidden", !draft.canTrackCollaboratorVnd);
  if (!draft.canTrackCollaboratorVnd) {
    draftFields.ctvInventory.checked = false;
  }
}

function setDefaultDraftAmountModeForDirection() {
  draftFields.amountMode.value = draftFields.direction.value === "MYR_TO_VND" ? "SOURCE" : "TARGET";
}

function updateDraftAmountPrompt() {
  const direction = draftFields.direction.value;
  const amountMode = draftFields.amountMode.value;
  const sourceUnit = direction === "MYR_TO_VND" ? "RM" : "VND";
  const targetUnit = direction === "MYR_TO_VND" ? "VND" : "RM";
  const sourceOption = draftFields.amountMode.querySelector('option[value="SOURCE"]');
  const targetOption = draftFields.amountMode.querySelector('option[value="TARGET"]');

  if (sourceOption) sourceOption.textContent = `Đổi từ ${sourceUnit}`;
  if (targetOption) targetOption.textContent = `Muốn nhận ${targetUnit}`;

  if (amountMode === "SOURCE") {
    draftFields.amountUnit.textContent = sourceUnit;
    draftFields.amountLabel.textContent = `Số tiền đổi từ (${sourceUnit})`;
    draftFields.amountHint.textContent = `Nhập số ${sourceUnit} khách đưa để đổi.`;
    draftFields.sourceAmount.placeholder = sourceUnit === "RM" ? "VD: 999" : "VD: 13.000.000";
    return;
  }

  draftFields.amountUnit.textContent = targetUnit;
    draftFields.amountLabel.textContent = `Số tiền muốn nhận (${targetUnit})`;
    draftFields.amountHint.textContent = `Nhập số ${targetUnit} khách muốn nhận.`;
  draftFields.sourceAmount.placeholder = targetUnit === "RM" ? "VD: 4.000" : "VD: 9.191.000";
}

function updateInventorySourceAmounts(draft) {
  if (draft.direction !== "VND_TO_MYR") {
    draftFields.inventorySourceStatus.textContent = "";
    updateInventorySourceRowsVisibility(0);
    return;
  }

  const rows = readInventorySourceRows().map((row, index) => ({ ...row, index }));
  let runningTotal = 0;

  rows.forEach((row, index) => {
    if (!row.source) return;
    const availableMyr = getAvailableMyrForSource(row.source);
    if (!row.amountMyr) {
      const neededMyr = Math.max(draft.netAmount - runningTotal, 0);
      const autoAmount = Math.min(neededMyr, availableMyr);
      if (autoAmount > 0) {
        draftFields.inventorySourceAmounts[index].value = formatInputNumber(autoAmount);
        row.amountMyr = autoAmount;
      }
    }
    runningTotal += row.amountMyr;
  });

  const totalMyr = rows.reduce((sum, row) => sum + (row.source ? row.amountMyr : 0), 0);
  const missingBeforeRetail = Math.max(round(draft.netAmount - totalMyr), 0);
  const retailPoolMyr = draft.retailPool.amountMyr && draft.retailPool.buyRate
    ? (draft.retailPool.usedMyr || Math.min(draft.retailPool.amountMyr, missingBeforeRetail))
    : 0;
  const diffMyr = round(draft.netAmount - totalMyr - retailPoolMyr);
  updateInventorySourceRowsVisibility(draft.netAmount);

  if (!rows.some((row) => row.source)) {
    draftFields.inventorySourceStatus.textContent = retailPoolMyr ? `Gom khách lẻ ${formatMyr(retailPoolMyr)}.` : "";
  } else if (diffMyr === 0) {
    draftFields.inventorySourceStatus.textContent = retailPoolMyr
      ? `Đã đủ nguồn RM: kho ${formatMyr(totalMyr)} + gom ${formatMyr(retailPoolMyr)}.`
      : "Đã đủ nguồn RM.";
  } else if (diffMyr > 0) {
    draftFields.inventorySourceStatus.textContent = `Còn thiếu ${formatMyr(diffMyr)}. Chọn thêm nguồn tiếp theo hoặc bấm Gom khách lẻ.`;
  } else {
    draftFields.inventorySourceStatus.textContent = `Đang dư ${formatMyr(Math.abs(diffMyr))}.`;
  }
}

function updateInventorySourceRowsVisibility(requiredMyr) {
  const rows = readInventorySourceRows();
  let runningTotal = 0;
  let shouldShowNext = true;

  rows.forEach((row, index) => {
    const sourceField = draftFields.inventorySources[index].closest("label");
    const amountField = draftFields.inventorySourceAmounts[index].closest("label");
    const hasData = Boolean(row.source || row.amountMyr);
    const shouldShow = index === 0 || hasData || shouldShowNext;

    sourceField.classList.toggle("hidden", !shouldShow);
    amountField.classList.toggle("hidden", !shouldShow);

    if (!shouldShow) {
      draftFields.inventorySources[index].value = "";
      draftFields.inventorySourceAmounts[index].value = "";
    }

    runningTotal += row.amountMyr;
    shouldShowNext = shouldShow && Boolean(row.source) && requiredMyr > 0 && runningTotal < requiredMyr && index < rows.length - 1;
  });
}

function getAvailableMyrForSource(source) {
  const sourceFilter = parseInventorySource(source);
  return inventoryLots.reduce((sum, lot) => {
    const remainingMyr = lot.remainingMyr ?? lot.amountMyr;
    if (remainingMyr <= 0) return sum;
    if (sourceFilter.type === "all") return sum + remainingMyr;
    if (sourceFilter.type === "account" && lot.account === sourceFilter.value) return sum + remainingMyr;
    if (sourceFilter.type === "collaborator" && !lot.account && (lot.collaborator || "Không rõ CTV") === sourceFilter.value) return sum + remainingMyr;
    return sum;
  }, 0);
}

function readRateForm() {
  return {
    myrRetail: toNumber(rateFields.myrRetail.value),
    myrCtvHigh: toNumber(rateFields.myrCtvHigh.value),
    myrCtvLow: toNumber(rateFields.myrCtvLow.value),
    vndRetail: toNumber(rateFields.vndRetail.value),
    vndCtv: toNumber(rateFields.vndCtv.value),
    note: rateFields.note.value.trim(),
    updatedAt: new Date().toISOString(),
  };
}

function populateRateForm() {
  rateFields.myrRetail.value = formatInputNumber(dailyRates.myrRetail);
  rateFields.myrCtvHigh.value = formatInputNumber(dailyRates.myrCtvHigh);
  rateFields.myrCtvLow.value = formatInputNumber(dailyRates.myrCtvLow);
  rateFields.vndRetail.value = formatInputNumber(dailyRates.vndRetail);
  rateFields.vndCtv.value = formatInputNumber(dailyRates.vndCtv);
  rateFields.note.value = dailyRates.note || SAMPLE_RATES.note;
  rateFields.groupMessage.value = buildGroupRateMessage(dailyRates);
  rateUpdatedLabel.textContent = dailyRates.updatedAt ? `Cập nhật (Updated) ${formatDateTime(dailyRates.updatedAt)}` : "Chưa cập nhật (Not updated)";
}

function syncDerivedRatesFromBase() {
  const baseRate = toNumber(rateFields.myrRetail.value);
  if (!baseRate) return;

  rateFields.myrCtvHigh.value = formatInputNumber(baseRate + RATE_OFFSETS.myrCtvHigh);
  rateFields.myrCtvLow.value = formatInputNumber(baseRate + RATE_OFFSETS.myrCtvLow);
  rateFields.vndRetail.value = formatInputNumber(baseRate + RATE_OFFSETS.vndRetail);
  rateFields.vndCtv.value = formatInputNumber(baseRate + RATE_OFFSETS.vndCtv);
}

function updateGroupRatePreview() {
  rateFields.groupMessage.value = buildGroupRateMessage(readRateForm());
}

function buildGroupRateMessage(rates) {
  return [
    "⛰ TỶ GIÁ HIỆN TẠI ⛰",
    "",
    `RM-VND: ${formatPlainNumber(rates.myrRetail)}`,
    `Cộng tác viên: ${formatPlainNumber(rates.myrCtvHigh)} (bill > 10k tên người Hoa/ tên cty)`,
    `Cộng tác viên: ${formatPlainNumber(rates.myrCtvLow)} (bill < 10k/Tên VN)`,
    "",
    `VND-RM: ${formatPlainNumber(rates.vndRetail)} (trên 5k FREE, dưới 5k RM10 phí)`,
    `Cộng tác viên: ${formatPlainNumber(rates.vndCtv)}`,
    "",
    "-----",
    "Giá áp dụng đến khi có giá mới",
    "Trong ngày có deal giá tốt sẽ cập nhật theo tỷ giá và số lượng có hạn",
    "",
    "Lưu ý: khách sỉ hôm nay lấy trước 6:00pm",
  ].join("\n");
}

function readCollaboratorForm() {
  return {
    name: collaboratorFields.name.value.trim(),
    myrRateType: collaboratorFields.myrRateType.value,
    note: collaboratorFields.note.value.trim(),
    updatedAt: new Date().toISOString(),
  };
}

function resetCollaboratorForm() {
  collaboratorForm.reset();
}

function renderCollaborators() {
  collaboratorList.innerHTML = collaborators.length ? [
    renderCollaboratorVndLedger(),
    ...collaborators.map(renderCollaboratorItem),
  ].join("") : "";
  collaboratorEmptyState.classList.toggle("hidden", collaborators.length > 0);
  collaboratorCount.textContent = `${collaborators.length} người`;
  collaboratorOptions.innerHTML = sortNames(collaborators.map((collaborator) => collaborator.name))
    .map((name) => `<option value="${escapeHtml(name)}"></option>`)
    .join("");
  renderCustomerOptions();
}

function saveCustomerName(name) {
  const customerName = String(name || "").trim();
  if (!customerName) return;

  const normalizedName = normalizeText(customerName);
  const existingIndex = customers.findIndex((customer) => normalizeText(customer.name) === normalizedName);

  if (existingIndex >= 0) {
    customers[existingIndex] = {
      ...customers[existingIndex],
      name: customerName,
      updatedAt: new Date().toISOString(),
    };
  } else {
    customers.unshift({
      id: crypto.randomUUID(),
      name: customerName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  saveCustomers();
}

function renderCustomers() {
  renderCustomerOptions();
  customerList.innerHTML = customers.map(renderCustomerItem).join("");
  customerEmptyState.classList.toggle("hidden", customers.length > 0);
  customerCount.textContent = `${customers.length} khách`;
}

function renderCustomerOptions() {
  const names = [
    ...customers.map((customer) => customer.name),
    ...collaborators.map((collaborator) => collaborator.name),
  ];
  customerOptions.innerHTML = sortNames([...new Set(names)])
    .map((name) => `<option value="${escapeHtml(name)}"></option>`)
    .join("");
}

function renderCollaboratorVndLedger() {
  const rows = collaborators
    .map((collaborator) => ({
      name: collaborator.name,
      balanceVnd: getCollaboratorVndBalance(collaborator),
    }))
    .filter((row) => row.balanceVnd !== 0)
    .sort((a, b) => Math.abs(b.balanceVnd) - Math.abs(a.balanceVnd));

  const totalOwedToCollaborators = rows
    .filter((row) => row.balanceVnd > 0)
    .reduce((sum, row) => sum + row.balanceVnd, 0);
  const totalOwedByCollaborators = rows
    .filter((row) => row.balanceVnd < 0)
    .reduce((sum, row) => sum + Math.abs(row.balanceVnd), 0);

  return `
    <article class="collaborator-ledger">
      <div class="panel-heading compact-heading">
        <h3>Đối soát VND CTV</h3>
        <span>${rows.length} người có số dư</span>
      </div>
      <div class="collaborator-ledger-totals">
        <div>
          <span>Tôi còn phải trả CTV</span>
          <strong class="gain">${formatVnd(totalOwedToCollaborators)}</strong>
        </div>
        <div>
          <span>CTV còn giữ/nợ tôi</span>
          <strong class="loss">${formatVnd(totalOwedByCollaborators)}</strong>
        </div>
      </div>
      ${rows.length ? `
        <div class="collaborator-ledger-rows">
          ${rows.map(renderCollaboratorLedgerRow).join("")}
        </div>
      ` : `<p class="draft-meta">Không có công nợ VND CTV.</p>`}
    </article>
  `;
}

function renderCollaboratorLedgerRow(row) {
  const isOwedToCollaborator = row.balanceVnd > 0;
  return `
    <div class="collaborator-ledger-row">
      <strong>${escapeHtml(row.name)}</strong>
      <span>${isOwedToCollaborator ? "Tôi còn phải trả" : "CTV còn giữ/nợ tôi"}</span>
      <b class="${isOwedToCollaborator ? "gain" : "loss"}">${formatVnd(Math.abs(row.balanceVnd))}</b>
    </div>
  `;
}

function sortNames(names) {
  return names
    .filter(Boolean)
    .sort((a, b) => normalizeText(a).localeCompare(normalizeText(b), "vi"));
}

function renderCustomerItem(customer) {
  return `
    <article class="customer-item">
      <strong>${escapeHtml(customer.name)}</strong>
      <button class="danger" type="button" data-action="delete-customer" data-id="${customer.id}">Xóa</button>
    </article>
  `;
}

function saveStorageAccount(name, note = "") {
  const accountName = String(name || "").trim();
  if (!accountName) return;

  const normalizedName = normalizeText(accountName);
  const existingIndex = storageAccounts.findIndex((account) => normalizeText(account.name) === normalizedName);

  if (existingIndex >= 0) {
    storageAccounts[existingIndex] = {
      ...storageAccounts[existingIndex],
      name: accountName,
      note: String(note || "").trim() || storageAccounts[existingIndex].note,
      updatedAt: new Date().toISOString(),
    };
  } else {
    storageAccounts.unshift({
      id: crypto.randomUUID(),
      name: accountName,
      note: String(note || "").trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  saveStorageAccounts();
}

function renderStorageAccounts() {
  const accountNames = [
    ...storageAccounts.map((account) => account.name),
    ...inventoryLots.map((lot) => lot.account).filter(Boolean),
  ];
  const uniqueNames = [...new Set(accountNames)];

  if (inventoryAccountOptions) {
    inventoryAccountOptions.innerHTML = uniqueNames.map((name) => `<option value="${escapeHtml(name)}"></option>`).join("");
  }
  storageAccountList.innerHTML = storageAccounts.map((account) => `
    <article class="customer-item">
      <div>
        <strong>${escapeHtml(account.name)}</strong>
        ${account.note ? `<span>${escapeHtml(account.note)}</span>` : ""}
      </div>
      <button class="danger" type="button" data-action="delete-storage-account" data-id="${account.id}">Xóa</button>
    </article>
  `).join("");
}

function renderCollaboratorItem(collaborator) {
  const balanceVnd = getCollaboratorVndBalance(collaborator);
  const balanceClass = balanceVnd > 0 ? "gain" : balanceVnd < 0 ? "loss" : "";
  const balanceLabel = balanceVnd > 0
    ? "CTV dư bên tôi"
    : balanceVnd < 0 ? "CTV còn thiếu tôi" : "Không dư VND";

  return `
    <article class="collaborator-item">
      <div>
        <h3>${escapeHtml(collaborator.name)}</h3>
        <p>${escapeHtml(rateTypeLabel("MYR_TO_VND", collaborator.myrRateType))}${collaborator.note ? ` · ${escapeHtml(collaborator.note)}` : ""}</p>
        <p class="collaborator-balance ${balanceClass}">${balanceLabel}: <strong>${formatVnd(Math.abs(balanceVnd))}</strong></p>
      </div>
      <button class="danger" type="button" data-action="delete-collaborator" data-id="${collaborator.id}">Xóa (Delete)</button>
    </article>
  `;
}

function renderCollaboratorBalanceSummary(totalBalanceVnd) {
  const label = totalBalanceVnd > 0
    ? "Tổng VND CTV dư bên tôi"
    : totalBalanceVnd < 0 ? "Tổng VND CTV còn thiếu tôi" : "Tổng VND CTV";
  const balanceClass = totalBalanceVnd > 0 ? "gain" : totalBalanceVnd < 0 ? "loss" : "";

  return `
    <article class="collaborator-balance-summary">
      <span>${label}</span>
      <strong class="${balanceClass}">${formatVnd(Math.abs(totalBalanceVnd))}</strong>
    </article>
  `;
}

function getTotalCollaboratorVndBalance() {
  return round(collaborators.reduce((sum, collaborator) => sum + getCollaboratorVndBalance(collaborator), 0));
}

function getCollaboratorVndBalance(collaborator) {
  return round(orders.reduce((balance, order) => {
    let nextBalance = balance;
    if (matchesName(order.vndRecipientName, collaborator.name)) {
      nextBalance += order.vndRecipientBalanceDeltaVnd ?? round((order.vndRecipientCostVnd || 0) - (order.vndRecipientAmount || 0));
    }
    if (!isOrderForCollaborator(order, collaborator)) return nextBalance;
    const bookValue = getBookValueVnd(order);
    const delta = bookValue - (order.paidAmount || 0);
    if (order.direction === "MYR_TO_VND") return nextBalance + delta;
    return nextBalance - delta;
  }, 0));
}

function isOrderForCollaborator(order, collaborator) {
  const customerName = normalizeText(order.customer);
  if (!customerName) return false;
  const names = [collaborator.name, ...(collaborator.note || "").split(/[,;|]/)];
  return names.some((name) => {
    const normalizedName = normalizeText(name);
    return normalizedName && (customerName === normalizedName || customerName.includes(normalizedName));
  });
}

function matchesName(value, expected) {
  const normalizedValue = normalizeText(value);
  const normalizedExpected = normalizeText(expected);
  if (!normalizedValue || !normalizedExpected) return false;
  return normalizedValue === normalizedExpected || normalizedValue.includes(normalizedExpected) || normalizedExpected.includes(normalizedValue);
}

function applyCollaboratorRate() {
  const collaborator = findMatchingCollaborator(draftFields.customer.value);
  if (!collaborator) {
    draftFields.collaboratorMatch.textContent = "";
    return;
  }

  draftFields.rateType.value = draftFields.direction.value === "MYR_TO_VND" ? collaborator.myrRateType : "vndCtv";
  draftFields.collaboratorMatch.textContent = `Đã nhận diện cộng tác viên: ${collaborator.name}`;
  applySelectedDailyRate();
}

function findMatchingCollaborator(customerName) {
  const normalizedCustomer = normalizeText(customerName);
  if (!normalizedCustomer) return null;

  return collaborators.find((collaborator) => {
    const names = [collaborator.name, ...(collaborator.note || "").split(/[,;|]/)];
    return names.some((name) => {
      const normalizedName = normalizeText(name);
      return normalizedName && (normalizedCustomer === normalizedName || normalizedCustomer.includes(normalizedName));
    });
  }) || null;
}

function renderRateTypeOptions() {
  const direction = draftFields.direction.value;
  const current = draftFields.rateType.value;
  draftFields.rateType.innerHTML = RATE_TYPE_OPTIONS[direction]
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("");

  const hasCurrent = RATE_TYPE_OPTIONS[direction].some(([value]) => value === current);
  draftFields.rateType.value = hasCurrent ? current : RATE_TYPE_OPTIONS[direction][0][0];
}

function readInventoryForm() {
  return {
    collaborator: inventoryFields.collaborator.value.trim(),
    account: "",
    amountMyr: toNumber(inventoryFields.amount.value),
    buyRate: toNumber(inventoryFields.rate.value),
    note: inventoryFields.note.value.trim(),
  };
}

function updateInventoryBankPreview() {
  const amountMyr = toNumber(inventoryFields.amount.value);
  const buyRate = toNumber(inventoryFields.rate.value);
  inventoryFields.bankAmount.textContent = formatVnd(amountMyr * buyRate);
}

function resetInventoryForm() {
  inventoryForm.reset();
  editingInventoryLotId = null;
  cancelInventoryEditBtn.classList.add("hidden");
  updateInventoryBankPreview();
}

function startInventoryEdit(id) {
  const lot = inventoryLots.find((item) => item.id === id);
  if (!lot) return;

  const remainingMyr = lot.remainingMyr ?? lot.amountMyr;
  if (Math.abs(remainingMyr - lot.amountMyr) >= 0.000001) {
    alert("Lô này đã bán một phần nên không sửa trực tiếp được.");
    return;
  }

  editingInventoryLotId = id;
  inventoryFields.collaborator.value = lot.collaborator || "";
  inventoryFields.amount.value = formatInputNumber(lot.amountMyr);
  inventoryFields.rate.value = formatInputNumber(lot.buyRate);
  inventoryFields.note.value = lot.note || "";
  cancelInventoryEditBtn.classList.remove("hidden");
  updateInventoryBankPreview();
  inventoryStatus.textContent = `Đang sửa lô ${formatMyr(lot.amountMyr)} của ${lot.collaborator || "CTV"}.`;
  inventoryStatus.className = "form-status form-status-success";
  inventoryForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getInventoryGroups(groupBy = "collaborator") {
  return inventoryLots.reduce((groups, lot) => {
    const remainingMyr = lot.remainingMyr ?? lot.amountMyr;
    if (remainingMyr <= 0) return groups;
    if (groupBy === "account" && !lot.account) return groups;
    if (groupBy === "collaborator" && lot.account) return groups;

    const key = groupBy === "account" ? lot.account : (lot.collaborator || "Không rõ CTV");
    if (!groups[key]) groups[key] = { name: key, remainingMyr: 0, costVnd: 0 };
    groups[key].remainingMyr += remainingMyr;
    groups[key].costVnd += remainingMyr * lot.buyRate;
    return groups;
  }, {});
}

function renderInventory() {
  const collaboratorGroups = Object.values(getInventoryGroups("collaborator"));
  const accountGroups = Object.values(getInventoryGroups("account"));
  const totalMyr = [...accountGroups, ...collaboratorGroups].reduce((sum, group) => sum + group.remainingMyr, 0);

  inventoryTotal.textContent = `${formatMyr(totalMyr)} tồn`;
  inventorySummary.innerHTML = "";
  inventoryList.innerHTML = renderInventoryLotGroups();
  inventoryEmptyState.classList.toggle("hidden", totalMyr > 0);
}

function renderInventoryLotGroups() {
  const visibleLots = inventoryLots.filter((lot) => (lot.remainingMyr ?? lot.amountMyr) > 0);
  const groups = visibleLots.reduce((acc, lot) => {
    const locationType = lot.account ? "account" : "collaborator";
    const name = lot.account || lot.collaborator || "Không rõ CTV";
    const key = `${locationType}:${name}`;
    const remainingMyr = lot.remainingMyr ?? lot.amountMyr;

    if (!acc[key]) {
      acc[key] = {
        key,
        name,
        locationType,
        lots: [],
        remainingMyr: 0,
        costVnd: 0,
      };
    }

    acc[key].lots.push(lot);
    acc[key].remainingMyr += remainingMyr;
    acc[key].costVnd += remainingMyr * lot.buyRate;
    return acc;
  }, {});

  return Object.values(groups).map(renderInventoryLotGroup).join("");
}

function renderInventoryLotGroup(group) {
  const label = group.locationType === "account" ? "Tài khoản của tôi" : "CTV đang giữ hộ";
  return `
    <article class="draft-item inventory-group">
      <div class="inventory-group-header">
        <div class="inventory-group-main">
          <h3 class="inventory-group-title">${escapeHtml(group.name)}</h3>
          <span class="draft-meta">${label} · vốn TB ${money.format(round(group.costVnd / group.remainingMyr))} VND/RM · tổng vốn ${formatVnd(group.costVnd)}</span>
        </div>
        <strong class="inventory-group-value">${formatMyr(group.remainingMyr)}</strong>
      </div>
      <div class="inventory-lot-list">
        ${group.lots.map(renderInventoryLot).join("")}
      </div>
    </article>
  `;
}

function renderInventoryLot(lot) {
  const remainingMyr = lot.remainingMyr ?? lot.amountMyr;
  const isUntouched = Math.abs(remainingMyr - lot.amountMyr) < 0.000001;
  return `
    <article class="inventory-lot-row">
      <div class="draft-item-header">
        <div>
          <strong class="inventory-lot-title">Lô ${formatMyr(lot.amountMyr)}</strong>
          <span class="draft-meta">Còn ${formatMyr(remainingMyr)} · giá mua ${money.format(round(lot.buyRate))}</span>
        </div>
        <strong class="inventory-lot-value">${formatVnd(remainingMyr * lot.buyRate)}</strong>
      </div>
      ${lot.note ? `<p class="draft-meta">${escapeHtml(lot.note)}</p>` : ""}
      <div class="row-actions">
        ${isUntouched ? `<button class="secondary" type="button" data-action="edit-inventory-lot" data-id="${lot.id}">Sửa</button><button class="danger" type="button" data-action="delete-inventory-lot" data-id="${lot.id}">Xóa lô</button>` : `<span class="draft-meta">Đã bán một phần</span>`}
      </div>
    </article>
  `;
}

function renderInventorySourceOptions() {
  const collaboratorGroups = Object.values(getInventoryGroups("collaborator"));
  const accountGroups = Object.values(getInventoryGroups("account"));
  const isSellingMyr = draftFields.direction.value === "VND_TO_MYR";
  const isBuyingMyr = draftFields.direction.value === "MYR_TO_VND";
  draftFields.inventorySourcesWrap.classList.toggle("hidden", !isSellingMyr);
  draftFields.retailPoolWrap.classList.toggle("hidden", !isSellingMyr);
  setRetailPoolExpanded(isSellingMyr && hasRetailPoolData());
  draftFields.inventoryAccountWrap.classList.toggle("hidden", !isBuyingMyr);
  const options = [
    `<option value="">Không dùng kho</option>`,
    ...accountGroups.map((group) => `<option value="account:${escapeHtml(group.name)}">Tài khoản của tôi: ${escapeHtml(group.name)} - còn ${formatMyr(group.remainingMyr)}</option>`),
    ...collaboratorGroups.map((group) => `<option value="collaborator:${escapeHtml(group.name)}">CTV đang giữ hộ: ${escapeHtml(group.name)} - còn ${formatMyr(group.remainingMyr)}</option>`),
  ].join("");
  draftFields.inventorySources.forEach((select) => {
    const current = select.value;
    select.innerHTML = options;
    select.value = current;
  });
  updateInventorySourceRowsVisibility(0);
}

function applySelectedDailyRate() {
  const rate = dailyRates[draftFields.rateType.value];
  if (rate) {
    draftFields.rate.value = rate;
  }
  updateDraftPreview();
}

function getDebt(order) {
  return Math.max(getBookValueVnd(order) - order.paidAmount, 0);
}

function getProfit(order) {
  return getBookValueVnd(order) + getNetFeeAmountVnd(order) - order.costAmount;
}

function getBookValueVnd(order) {
  return order.direction === "MYR_TO_VND" ? order.convertedAmount : order.sourceAmount;
}

function getNetFeeAmountVnd(order) {
  const discountVnd = (order.feeDiscountMyr || 0) * (order.rate || 0);
  return Math.max((order.feeAmount || 0) - discountVnd, 0);
}

function updatePreview() {
  const order = readForm();
  fields.sourceAmountUnit.textContent = order.direction === "MYR_TO_VND" ? "RM" : "VND";
  fields.convertedAmount.value = formatInputNumber(order.convertedAmount);
  summary.previewBookValue.textContent = formatVnd(getBookValueVnd(order));
  summary.previewNetFee.textContent = formatVnd(getNetFeeAmountVnd(order));
  summary.previewDebt.textContent = formatVnd(getDebt(order));
  summary.previewProfit.textContent = formatVnd(getProfit(order));
  summary.previewProfit.className = getProfit(order) < 0 ? "loss" : "gain";
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleOrders = orders.filter((order) => {
    return `${order.customer} ${order.note}`.toLowerCase().includes(query);
  });
  const shouldLimitOrders = !showAllOrders && !query;
  const renderedOrders = shouldLimitOrders ? visibleOrders.slice(0, 3) : visibleOrders;

  ordersBody.innerHTML = renderedOrders.map(renderRow).join("");
  emptyState.classList.toggle("hidden", visibleOrders.length > 0);
  toggleOrdersBtn.classList.toggle("hidden", visibleOrders.length <= 3);
  toggleOrdersBtn.textContent = showAllOrders || query ? "Thu gọn còn 3 đơn gần nhất" : `Xem thêm ${visibleOrders.length - 3} đơn`;
  renderSummary();
  renderDrafts();
}

function renderDrafts() {
  draftList.innerHTML = drafts.map(renderDraftItem).join("");
  draftEmptyState.classList.toggle("hidden", drafts.length > 0);
  draftCount.textContent = `${drafts.length} nháp`;
}

function renderDraftItem(draft) {
  const discountMyr = draft.discountMyr || 0;
  return `
    <article class="draft-item">
      <div class="draft-item-header">
        <div>
          <h3>${escapeHtml(draft.customer || "Khách chưa đặt tên (Unnamed customer)")}</h3>
          <span class="draft-meta">${directionLabel(draft.direction)} · ${escapeHtml(draft.rateTypeName || rateTypeLabel(draft.direction, draft.rateType))} · ${formatAmount(draft.sourceAmount, draft.sourceUnit)}</span>
        </div>
        <strong>${formatAmount(draft.netAmount, draft.netUnit)}</strong>
      </div>
      <p>Phí (Fee): <strong>${formatMyr(draft.feeMyr)}</strong> · Tỷ giá (Rate): <strong>${money.format(round(draft.rate))}</strong>${discountMyr ? ` · Giảm giá (Discount): <strong>${formatMyr(discountMyr)}</strong>` : ""}</p>
      ${draft.note ? `<p class="draft-meta">${escapeHtml(draft.note)}</p>` : ""}
      <div class="row-actions">
        <button class="secondary" type="button" data-action="copy-draft" data-id="${draft.id}">Copy</button>
        <button type="button" data-action="confirm-draft" data-id="${draft.id}">Thực hiện đơn</button>
        <button class="danger" type="button" data-action="delete-draft" data-id="${draft.id}">Xóa (Delete)</button>
      </div>
    </article>
  `;
}

function renderRow(order) {
  const debt = getDebt(order);
  const profit = getProfit(order);
  const profitClass = profit < 0 ? "loss" : "gain";

  return `
    <tr>
      <td>${escapeHtml(order.date)}</td>
      <td>
        <strong>${escapeHtml(order.customer)}</strong>
        ${order.note ? `<br><span>${escapeHtml(order.note)}</span>` : ""}
      </td>
      <td>${directionLabel(order.direction)}</td>
      <td class="amount">${formatSource(order)}</td>
      <td class="amount">${formatConverted(order)}</td>
      <td class="amount">${formatVnd(order.paidAmount)}</td>
      <td class="amount ${debt > 0 ? "loss" : ""}">${formatVnd(debt)}</td>
      <td class="amount ${profitClass}">${formatVnd(profit)}</td>
      <td>
        <div class="row-actions">
          <button class="secondary" type="button" data-action="edit" data-id="${order.id}">Sửa</button>
          <button class="danger" type="button" data-action="delete" data-id="${order.id}">Xóa (Delete)</button>
        </div>
      </td>
    </tr>
  `;
}

function renderSummary() {
  const totals = orders.reduce(
    (acc, order) => {
      acc.credit += order.paidAmount;
      acc.debt += getDebt(order);
      acc.profit += getProfit(order);
      return acc;
    },
    { credit: 0, debt: 0, profit: 0 },
  );

  summary.totalCredit.textContent = formatVnd(totals.credit);
  summary.totalDebt.textContent = formatVnd(totals.debt);
  summary.totalProfit.textContent = formatVnd(totals.profit);
  summary.netResult.textContent = formatVnd(totals.profit - totals.debt);
}

function startEdit(id) {
  const order = orders.find((item) => item.id === id);
  if (!order) return;

  editingId = id;
  fields.date.value = order.date;
  fields.customer.value = order.customer;
  fields.direction.value = order.direction;
  fields.sourceAmount.value = formatInputNumber(order.sourceAmount);
  fields.rate.value = formatInputNumber(order.rate);
  fields.convertedAmount.value = formatInputNumber(order.convertedAmount);
  fields.paidAmount.value = formatInputNumber(order.paidAmount);
  fields.costAmount.value = formatInputNumber(order.costAmount);
  fields.feeMyr.value = formatInputNumber(order.rate ? (order.feeAmount || 0) / order.rate : 0);
  fields.feeDiscountMyr.value = formatInputNumber(order.feeDiscountMyr || 0);
  fields.note.value = order.note;
  editingLabel.textContent = "Đang sửa";
  form.classList.remove("hidden");
  cancelEditBtn.classList.remove("hidden");
  updatePreview();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetForm() {
  form.reset();
  fields.date.valueAsDate = new Date();
  fields.paidAmount.value = "0";
  fields.costAmount.value = "0";
  fields.feeMyr.value = "0";
  fields.feeDiscountMyr.value = "0";
  editingId = null;
  editingLabel.textContent = "Đơn mới";
  form.classList.add("hidden");
  cancelEditBtn.classList.add("hidden");
  updatePreview();
}

function resetDraftForm() {
  draftForm.reset();
  collaboratorPaidVndTouched = false;
  setDefaultDraftAmountModeForDirection();
  renderRateTypeOptions();
  renderInventorySourceOptions();
  applySelectedDailyRate();
  updateDraftPreview();
}

function resetDraftAmountsForDirectionChange() {
  draftFields.sourceAmount.value = "";
  draftFields.netAmount.value = "";
  draftFields.message.value = "";
  draftFields.discountMyr.value = "0";
  draftFields.inventorySources.forEach((select) => {
    select.value = "";
  });
  draftFields.inventorySourceAmounts.forEach((input) => {
    input.value = "";
  });
  draftFields.inventorySourceStatus.textContent = "";
  draftFields.inventoryAccount.value = "";
  draftFields.ctvInventory.checked = false;
  draftFields.collaboratorPaidVnd.value = "";
  draftFields.collaboratorBalanceHint.textContent = "";
  draftFields.vndRecipientType.value = "self";
  draftFields.vndRecipientName.value = "";
  draftFields.vndRecipientAmount.value = "";
  draftFields.vndRecipientHint.textContent = "";
  lastAutoVndRecipientAmount = "";
  collaboratorPaidVndTouched = false;
  clearRetailPoolFields();
  setRetailPoolExpanded(false);
}

function confirmDraft(id) {
  const draft = drafts.find((item) => item.id === id);
  if (!draft) return;
  if (!saveDraftAsOrder(draft)) return;
  saveCustomerName(draft.customer);
  drafts = drafts.filter((item) => item.id !== id);
  saveDrafts();
  render();
  renderInventory();
  renderInventorySourceOptions();
  renderCollaborators();
  renderCustomers();
  renderStorageAccounts();
}

function confirmCurrentDraft() {
  const draft = readDraftForm();
  if (!validateDraftForSave(draft)) return;
  if (!saveDraftAsOrder(draft)) return;
  saveCustomerName(draft.customer);
  resetDraftForm();
  render();
  renderInventory();
  renderInventorySourceOptions();
  renderCollaborators();
  renderCustomers();
  renderStorageAccounts();
}

function validateDraftForSave(draft) {
  if (!draft.customer) {
    alert("Vui lòng nhập khách hàng/CTV.");
    draftFields.customer.focus();
    return false;
  }

  if (draft.isCollaboratorVndPayoutOnly) return true;

  if (!draft.sourceAmount) {
    alert("Vui lòng nhập số tiền đổi.");
    draftFields.sourceAmount.focus();
    return false;
  }

  if (!draft.rate) {
    alert("Vui lòng nhập tỷ giá.");
    draftFields.rate.focus();
    return false;
  }

  if (draft.direction === "VND_TO_MYR" && draft.vndRecipient?.type === "collaborator" && !draft.vndRecipient.name) {
    alert("Vui lòng nhập tên người nhận VND.");
    draftFields.vndRecipientName.focus();
    return false;
  }

  return true;
}

function saveDraftAsOrder(draft) {
  const bookValue = draft.isCollaboratorVndPayoutOnly ? 0 : draft.direction === "MYR_TO_VND" ? draft.netAmount : draft.sourceAmount;
  const usesInventorySources = draft.inventorySources.some((row) => row.source || row.amountMyr);
  const usesMyrFunding = draft.direction === "VND_TO_MYR" && (usesInventorySources || draft.retailPool.amountMyr || draft.retailPool.buyRate);
  const inventorySale = usesMyrFunding
    ? buildMyrSaleFunding(draft)
    : null;
  const inventoryPurchase = draft.direction === "MYR_TO_VND" && !draft.isCollaboratorVndPayoutOnly && (draft.inventoryAccount || draft.ctvHoldInventory)
    ? createInventoryLotFromDraft(draft)
    : null;

  if (usesMyrFunding && !inventorySale) return false;
  const vndRecipientSettlement = buildVndRecipientSettlement(draft, inventorySale);

  const order = {
    id: crypto.randomUUID(),
    date: new Date().toISOString().slice(0, 10),
    customer: draft.customer || "Khách nháp (Draft customer)",
    direction: draft.direction,
    rateType: draft.rateType,
    sourceAmount: draft.sourceAmount,
    rate: draft.rate,
    convertedAmount: draft.netAmount,
    paidAmount: draft.canTrackCollaboratorVnd ? draft.collaboratorPaidVnd : bookValue,
    costAmount: inventorySale ? inventorySale.costVnd : bookValue,
    feeAmount: round((draft.feeMyr + (draft.discountMyr || 0)) * draft.rate),
    feeDiscountMyr: draft.discountMyr || 0,
    inventoryAllocations: inventorySale ? inventorySale.allocations : [],
    inventoryPurchaseLotId: inventoryPurchase ? inventoryPurchase.id : "",
    inventoryRetailLeftoverLotId: inventorySale?.retailLot?.leftoverLotId || "",
    vndRecipientName: vndRecipientSettlement?.name || "",
    vndRecipientAmount: vndRecipientSettlement?.amountVnd || 0,
    vndRecipientCostVnd: vndRecipientSettlement?.costVnd || 0,
    vndRecipientBalanceDeltaVnd: vndRecipientSettlement?.balanceDeltaVnd || 0,
    note: [
      draft.note,
      draft.collaboratorName ? `CTV: ${draft.collaboratorName}` : "",
      draft.rateTypeName || rateTypeLabel(draft.direction, draft.rateType),
      inventorySale ? `Kho RM: ${inventorySale.label}, vốn FIFO ${formatVnd(inventorySale.costVnd)}` : "",
      inventorySale?.retailLot ? `Gom khách lẻ: dùng ${formatMyr(inventorySale.retailLot.usedMyr)} giá ${money.format(round(inventorySale.retailLot.buyRate))}${inventorySale.retailLot.leftoverMyr ? `, dư ${formatMyr(inventorySale.retailLot.leftoverMyr)} trữ ${inventorySale.retailLot.storageAccount}` : ""}` : "",
      vndRecipientSettlement ? buildVndRecipientNote(vndRecipientSettlement) : "",
      inventoryPurchase ? buildInventoryPurchaseNote(inventoryPurchase) : "",
      draft.canTrackCollaboratorVnd ? `CTV nhận VND thực tế: ${formatVnd(draft.collaboratorPaidVnd)}` : "",
      draft.collaboratorBalanceVnd > 0 ? `CTV dư bên tôi: ${formatVnd(draft.collaboratorBalanceVnd)}` : "",
      draft.collaboratorBalanceVnd < 0 ? `Trả bớt VND cho CTV: ${formatVnd(Math.abs(draft.collaboratorBalanceVnd))}` : "",
      `Chuyển từ nháp (Converted from draft), phí sau giảm ${formatMyr(draft.feeMyr)}${draft.discountMyr ? `, giảm ${formatMyr(draft.discountMyr)}` : ""}`,
    ].filter(Boolean).join(" | "),
    createdAt: new Date().toISOString(),
  };

  orders.unshift(order);
  saveOrders();
  if (inventorySale || inventoryPurchase) saveInventoryLots();
  return true;
}

function buildVndRecipientSettlement(draft, inventorySale) {
  if (draft.direction !== "VND_TO_MYR" || draft.vndRecipient?.type !== "collaborator") return null;

  const name = draft.vndRecipient.name.trim();
  if (!name) return null;
  const amountVnd = draft.vndRecipient.amountVnd || draft.sourceAmount;
  const inventoryCostVnd = (inventorySale?.allocations || []).reduce((sum, allocation) => {
    if (allocation.account || !matchesName(allocation.collaborator, name)) return sum;
    return sum + allocation.amountMyr * allocation.buyRate;
  }, 0);
  const retailCostVnd = inventorySale?.retailLot && matchesName(inventorySale.retailLot.seller, name)
    ? inventorySale.retailLot.costVnd
    : 0;
  const costVnd = round(inventoryCostVnd + retailCostVnd);
  const balanceDeltaVnd = round(costVnd - amountVnd);

  return {
    name,
    amountVnd: round(amountVnd),
    costVnd,
    balanceDeltaVnd,
  };
}

function buildVndRecipientNote(settlement) {
  const balanceNote = settlement.balanceDeltaVnd > 0
    ? `tôi còn phải trả ${settlement.name} ${formatVnd(settlement.balanceDeltaVnd)}`
    : settlement.balanceDeltaVnd < 0
      ? `${settlement.name} còn giữ/nợ tôi ${formatVnd(Math.abs(settlement.balanceDeltaVnd))}`
      : "đã cân đủ";
  return `Khách bank VND cho ${settlement.name}: ${formatVnd(settlement.amountVnd)}, vốn RM của người nhận ${formatVnd(settlement.costVnd)}, ${balanceNote}`;
}

function buildMyrSaleFunding(draft) {
  const requiredMyr = draft.netAmount;
  if (!requiredMyr) return { costVnd: 0, allocations: [], label: "Không có RM" };
  const hasRetailPool = Boolean(draft.retailPool.amountMyr || draft.retailPool.buyRate);
  const splitSale = buildInventorySourcesFunding(draft, requiredMyr, hasRetailPool);
  if (splitSale && splitSale.missingMyr <= 0) return splitSale;

  const inventorySale = splitSale || { costVnd: 0, allocations: [], usedMyr: 0, missingMyr: requiredMyr, label: "Không dùng kho" };

  const retailLot = buildRetailPoolLot(draft.retailPool, inventorySale.missingMyr);
  if (inventorySale.missingMyr > 0 && !retailLot) {
    alert(`Nguồn RM chưa đủ. Còn thiếu ${formatMyr(inventorySale.missingMyr)}. Hãy nhập phần Gom khách lẻ để bù.`);
    return null;
  }

  return {
    ...inventorySale,
    costVnd: round(inventorySale.costVnd + (retailLot ? retailLot.costVnd : 0)),
    retailLot,
    missingMyr: 0,
    usedMyr: round((inventorySale.usedMyr || 0) + (retailLot?.usedMyr || 0)),
    label: [inventorySale.usedMyr ? inventorySale.label : "", retailLot ? "Gom khách lẻ" : ""].filter(Boolean).join(" + ") || "Không dùng kho",
  };
}

function buildInventorySourcesFunding(draft, requiredMyr, allowRetailPoolTopUp = false) {
  const selectedRows = draft.inventorySources.filter((row) => row.source || row.amountMyr);
  if (!selectedRows.length) return null;

  if (selectedRows.some((row) => !row.source || !row.amountMyr)) {
    alert("Mỗi dòng nguồn RM cần có đủ nguồn và số RM.");
    return null;
  }

  const totalMyr = round(selectedRows.reduce((sum, row) => sum + row.amountMyr, 0));
  if (totalMyr > round(requiredMyr)) {
    alert(`Tổng nguồn RM đang dư. Cần ${formatMyr(requiredMyr)}, hiện đang là ${formatMyr(totalMyr)}.`);
    return null;
  }

  if (!allowRetailPoolTopUp && totalMyr !== round(requiredMyr)) {
    alert(`Tổng nguồn RM phải bằng ${formatMyr(requiredMyr)}. Hiện đang là ${formatMyr(totalMyr)}.`);
    return null;
  }

  const fundingParts = [];
  for (const row of selectedRows) {
    const sale = allocateInventory(row.amountMyr, row.source);
    if (!sale) {
      fundingParts.forEach((item) => restoreInventoryAllocations(item.allocations));
      return null;
    }
    fundingParts.push(sale);
  }

  return {
    costVnd: round(fundingParts.reduce((sum, item) => sum + item.costVnd, 0)),
    allocations: fundingParts.flatMap((item) => item.allocations),
    usedMyr: totalMyr,
    missingMyr: round(requiredMyr - totalMyr),
    label: fundingParts.map((item) => `${item.label} ${formatMyr(item.usedMyr)}`).join(" + "),
  };
}

function buildRetailPoolLot(retailPool, missingMyr) {
  if (!retailPool || !retailPool.amountMyr || !retailPool.buyRate) return null;
  const usedMyr = retailPool.usedMyr || Math.min(retailPool.amountMyr, missingMyr);

  if (usedMyr + 0.000001 < missingMyr) {
    alert(`Phần gom khách lẻ chưa đủ. Cần ${formatMyr(missingMyr)}, mới dùng ${formatMyr(usedMyr)}.`);
    return null;
  }

  if (usedMyr > retailPool.amountMyr + 0.000001) {
    alert("RM dùng cho đơn này không được lớn hơn số RM gom thêm.");
    return null;
  }

  const leftoverMyr = round(retailPool.amountMyr - usedMyr);
  let leftoverLotId = "";
  if (leftoverMyr > 0) {
    if (!retailPool.storageAccount) {
      alert(`Gom dư ${formatMyr(leftoverMyr)}. Hãy chọn tài khoản trữ phần dư.`);
      return null;
    }
    saveStorageAccount(retailPool.storageAccount);
    leftoverLotId = crypto.randomUUID();
    inventoryLots.unshift({
      id: leftoverLotId,
      collaborator: retailPool.seller || "Gom khách lẻ",
      account: retailPool.storageAccount,
      amountMyr: leftoverMyr,
      remainingMyr: leftoverMyr,
      buyRate: retailPool.buyRate,
      note: `Dư từ gom khách lẻ, tổng gom ${formatMyr(retailPool.amountMyr)}, dùng cho đơn ${formatMyr(usedMyr)}`,
      createdAt: new Date().toISOString(),
    });
  }

  return {
    seller: retailPool.seller || "Gom khách lẻ",
    amountMyr: retailPool.amountMyr,
    buyRate: retailPool.buyRate,
    usedMyr,
    leftoverMyr,
    leftoverLotId,
    storageAccount: retailPool.storageAccount,
    costVnd: round(usedMyr * retailPool.buyRate),
  };
}

function createInventoryLotFromDraft(draft) {
  const account = draft.ctvHoldInventory ? "" : draft.inventoryAccount;
  if (account) saveStorageAccount(account);
  const lot = {
    id: crypto.randomUUID(),
    collaborator: draft.customer || "Không rõ CTV",
    account,
    amountMyr: draft.sourceAmount,
    remainingMyr: draft.sourceAmount,
    buyRate: draft.rate,
    note: [draft.note, draft.rateTypeName || rateTypeLabel(draft.direction, draft.rateType), draft.ctvHoldInventory ? "CTV đang giữ hộ từ đơn RM → VND" : "Tự nhập kho từ đơn RM → VND"].filter(Boolean).join(" | "),
    createdAt: new Date().toISOString(),
  };

  inventoryLots.unshift(lot);
  return lot;
}

function buildInventoryPurchaseNote(lot) {
  const holder = lot.account ? `Trữ RM: ${lot.account}` : `CTV đang giữ hộ: ${lot.collaborator || "Không rõ CTV"}`;
  return `${holder}, nhập kho ${formatMyr(lot.amountMyr)} giá ${money.format(round(lot.buyRate))}`;
}

function allocateInventory(requiredMyr, source, options = {}) {
  if (!requiredMyr) return { costVnd: 0, allocations: [], usedMyr: 0, missingMyr: 0, label: "Không có RM" };
  const sourceFilter = parseInventorySource(source);

  const eligibleLots = inventoryLots
    .filter((lot) => (lot.remainingMyr ?? lot.amountMyr) > 0)
    .filter((lot) => {
      if (sourceFilter.type === "all") return true;
      if (sourceFilter.type === "account") return lot.account === sourceFilter.value;
      return !lot.account && (lot.collaborator || "Không rõ CTV") === sourceFilter.value;
    })
    .slice()
    .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));

  const availableMyr = eligibleLots.reduce((sum, lot) => sum + (lot.remainingMyr ?? lot.amountMyr), 0);
  if (!options.allowPartial && availableMyr + 0.000001 < requiredMyr) {
    alert(`Kho RM không đủ. Cần ${formatMyr(requiredMyr)}, hiện có ${formatMyr(availableMyr)}.`);
    return null;
  }

  const targetMyr = options.allowPartial ? Math.min(requiredMyr, availableMyr) : requiredMyr;
  let remainingNeed = targetMyr;
  let costVnd = 0;
  const allocations = [];

  eligibleLots.forEach((lot) => {
    if (remainingNeed <= 0) return;
    const lotRemaining = lot.remainingMyr ?? lot.amountMyr;
    const usedMyr = Math.min(lotRemaining, remainingNeed);

    lot.remainingMyr = round(lotRemaining - usedMyr);
    remainingNeed = round(remainingNeed - usedMyr);
    costVnd += usedMyr * lot.buyRate;
    allocations.push({
      lotId: lot.id,
      collaborator: lot.collaborator,
      account: lot.account,
      amountMyr: usedMyr,
      buyRate: lot.buyRate,
    });
  });

  return {
    costVnd: round(costVnd),
    allocations,
    usedMyr: round(targetMyr),
    missingMyr: round(Math.max(requiredMyr - targetMyr, 0)),
    label: sourceFilter.label,
  };
}

function parseInventorySource(source) {
  if (!source || source === "__all") return { type: "all", value: "", label: "FIFO tất cả kho" };
  if (source.startsWith("account:")) {
    const value = source.slice("account:".length);
    return { type: "account", value, label: `Tài khoản của tôi ${value}` };
  }
  if (source.startsWith("collaborator:")) {
    const value = source.slice("collaborator:".length);
    return { type: "collaborator", value, label: `CTV đang giữ hộ ${value}` };
  }
  return { type: "collaborator", value: source, label: `CTV đang giữ hộ ${source}` };
}

function restoreInventoryAllocations(allocations = []) {
  allocations.forEach((allocation) => {
    const lot = inventoryLots.find((item) => item.id === allocation.lotId);
    if (!lot) return;
    lot.remainingMyr = round((lot.remainingMyr ?? 0) + allocation.amountMyr);
  });
}

function exportCsv() {
  if (!orders.length) return;

  const rows = [
    ["Ngay", "Khach", "Chieu", "So tien goc", "Ty gia", "Quy doi", "Gia tri VND", "Da thu", "No", "Gia von", "Phi", "Lai lo", "Ghi chu"],
    ...orders.map((order) => [
      order.date,
      order.customer,
      directionLabel(order.direction),
      order.sourceAmount,
      order.rate,
      round(order.convertedAmount),
      round(getBookValueVnd(order)),
      round(order.paidAmount),
      round(getDebt(order)),
      round(order.costAmount),
      round(order.feeAmount),
      round(getProfit(order)),
      order.note,
    ]),
  ];

  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `so-doi-tien-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function loadDrafts() {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function loadRates() {
  try {
    return { ...SAMPLE_RATES, ...(JSON.parse(localStorage.getItem(RATE_STORAGE_KEY)) || {}) };
  } catch {
    return { ...SAMPLE_RATES };
  }
}

function loadCollaborators() {
  try {
    return JSON.parse(localStorage.getItem(COLLABORATOR_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function loadInventoryLots() {
  try {
    return JSON.parse(localStorage.getItem(INVENTORY_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function loadCustomers() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function loadStorageAccounts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_ACCOUNT_KEY)) || [];
  } catch {
    return [];
  }
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function saveDrafts() {
  localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(drafts));
}

function saveRates() {
  localStorage.setItem(RATE_STORAGE_KEY, JSON.stringify(dailyRates));
}

function saveCollaborators() {
  localStorage.setItem(COLLABORATOR_STORAGE_KEY, JSON.stringify(collaborators));
}

function saveInventoryLots() {
  localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventoryLots));
}

function saveCustomers() {
  localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customers));
}

function saveStorageAccounts() {
  localStorage.setItem(STORAGE_ACCOUNT_KEY, JSON.stringify(storageAccounts));
}

function toNumber(value) {
  if (typeof value === "number") return value || 0;
  const normalized = String(value || "").replaceAll(".", "").replace(",", ".");
  return Number.parseFloat(normalized) || 0;
}

function setupMoneyInputs() {
  moneyInputs.forEach((input) => {
    input.addEventListener("input", () => {
      const caretAtEnd = input.selectionStart === input.value.length;
      input.value = formatInputNumberInput(input.value);
      if (caretAtEnd) input.setSelectionRange(input.value.length, input.value.length);
    });
    input.addEventListener("blur", () => {
      input.value = formatInputNumber(toNumber(input.value));
    });
  });
}

function formatInputNumberInput(value) {
  const cleanValue = String(value || "").replace(/[^\d,]/g, "");
  const [integerPart, decimalPart] = cleanValue.split(",");
  const formattedInteger = formatIntegerPart(integerPart);
  return decimalPart !== undefined ? `${formattedInteger},${decimalPart.slice(0, 2)}` : formattedInteger;
}

function formatInputNumber(value) {
  if (value === "" || value === null || value === undefined) return "";
  const [integerPart, decimalPart] = String(round(value)).split(".");
  return decimalPart ? `${formatIntegerPart(integerPart)},${decimalPart}` : formatIntegerPart(integerPart);
}

function formatIntegerPart(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function round(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function roundReceiveAmount(value, unit) {
  if (!value) return 0;
  if (unit === "VND") return roundReceiveVnd(value);
  return round(value);
}

function roundReceiveVnd(value) {
  return Math.ceil(value / 1000) * 1000;
}

function roundPayAmount(value, unit) {
  if (!value) return 0;
  if (unit === "VND") return Math.floor(value / 1000) * 1000;
  return Math.floor(value);
}

function formatVnd(value) {
  return `${money.format(round(value))} VND`;
}

function formatMyr(value) {
  return `${myrMoney.format(round(value))} RM`;
}

function formatAmount(value, unit) {
  return `${money.format(round(value))} ${unit}`;
}

function formatPlainNumber(value) {
  return money.format(round(value || 0));
}

function formatSource(order) {
  const unit = order.direction === "MYR_TO_VND" ? "RM" : "VND";
  return `${money.format(round(order.sourceAmount))} ${unit}`;
}

function formatConverted(order) {
  const unit = order.direction === "MYR_TO_VND" ? "VND" : "RM";
  return `${money.format(round(order.convertedAmount))} ${unit}`;
}

function directionLabel(direction) {
  return direction === "MYR_TO_VND" ? "RM → VND" : "VND → RM";
}

function rateTypeLabel(direction, value) {
  const option = RATE_TYPE_OPTIONS[direction]?.find(([key]) => key === value);
  return option ? option[1] : "Chưa chọn (Not selected)";
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

async function copyDraftMessage() {
  await copyText(draftFields.message.value);
}

async function copyText(text) {
  if (!text) return;

  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back to selecting the generated quote below.
    }
  }

  draftFields.message.select();
  document.execCommand("copy");
}

function confirmDelete(message) {
  return confirm(message);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
