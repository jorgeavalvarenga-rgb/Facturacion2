// app.js - Lógica del sistema de facturación
const customerNameInput = document.querySelector('#customerName');
const customerDocumentInput = document.querySelector('#customerDocument');
const invoiceDateInput = document.querySelector('#invoiceDate');
const invoiceNumberInput = document.querySelector('#invoiceNumber');
const productTableBody = document.querySelector('#productTableBody');
const addProductBtn = document.querySelector('#addProductBtn');
const printInvoiceBtn = document.querySelector('#printInvoiceBtn');
const subtotalGeneralOutput = document.querySelector('#subtotalGeneral');
const taxAmountOutput = document.querySelector('#taxAmount');
const grandTotalOutput = document.querySelector('#grandTotal');

const TAX_RATE = 0.10;
const USD_TO_PYG_RATE = 7500; // Tasa de cambio aproximada USD a PYG
let invoiceCounter = 1;

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  // Inicialización
  initInvoice();
  addProductRow();

  // Event listeners
  addProductBtn.addEventListener('click', () => {
    addProductRow();
  });

  printInvoiceBtn.addEventListener('click', () => {
    console.log("Iniciando impresión...");
    if (validateInvoice()) {
      updateTotals();
      // Pequeño delay para asegurar que el DOM se actualice antes de imprimir
      setTimeout(() => {
        console.log("Ejecutando window.print()");
        window.print();
      }, 100);
    } else {
      console.log("Validación fallida, no se ejecuta impresión");
    }
  });

  productTableBody.addEventListener('input', updateRowCalculations);
  productTableBody.addEventListener('click', handleRemoveProduct);
});

// Inicializa datos y número de factura automático
function initInvoice() {
  invoiceDateInput.value = new Date().toISOString().slice(0, 10);
  invoiceNumberInput.value = generateInvoiceNumber();
}

// Genera un número de factura con formato 001-001-XXXX
function generateInvoiceNumber() {
  const prefix = '001-001';
  const sequence = String(invoiceCounter).padStart(4, '0');
  invoiceCounter += 1;
  return `${prefix}-${sequence}`;
}

// Añade una fila nueva a la tabla de productos
function addProductRow() {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>
      <input type="text" class="product-description" placeholder="Descripción del producto" />
    </td>
    <td>
      <input type="number" class="product-quantity" min="0" step="1" value="1" />
    </td>
    <td>
      <input type="number" class="product-price" min="0" step="0.01" value="0.00" />
    </td>
    <td>
      <input type="text" class="product-subtotal" value="0.00" readonly />
    </td>
    <td class="product-actions">
      <button type="button" class="btn btn-danger remove-product-btn">Eliminar</button>
    </td>
  `;

  productTableBody.appendChild(row);
  updateTotals();
}

// Maneja la eliminación de productos
function handleRemoveProduct(event) {
  if (event.target.classList.contains('remove-product-btn')) {
    event.target.closest('tr').remove();
    updateTotals();
  }
}

// Actualiza el subtotal de la fila y el total general
function updateRowCalculations(event) {
  const row = event.target.closest('tr');
  if (!row) return;

  const quantityInput = row.querySelector('.product-quantity');
  const priceInput = row.querySelector('.product-price');
  const subtotalInput = row.querySelector('.product-subtotal');

  const quantity = parseFloat(quantityInput.value) || 0;
  const price = parseFloat(priceInput.value) || 0;
  const subtotal = quantity * price;

  subtotalInput.value = formatAmount(subtotal);
  updateTotals();
}

// Recorre todas las filas para calcular los totales completos
function updateTotals() {
  const productRows = productTableBody.querySelectorAll('tr');
  let subtotalGeneral = 0;

  productRows.forEach((row) => {
    const quantity = parseFloat(row.querySelector('.product-quantity').value) || 0;
    const price = parseFloat(row.querySelector('.product-price').value) || 0;
    const rowSubtotal = quantity * price;
    subtotalGeneral += rowSubtotal;
  });

  const taxAmount = subtotalGeneral * TAX_RATE;
  const grandTotal = subtotalGeneral + taxAmount;

  subtotalGeneralOutput.textContent = formatAmount(subtotalGeneral);
  taxAmountOutput.textContent = formatAmount(taxAmount);
  grandTotalOutput.textContent = formatAmount(grandTotal);
}

// Devuelve un número con formato de dos decimales en USD y PYG
function formatAmount(value) {
  const usdValue = parseFloat(value || 0).toFixed(2);
  const pygValue = Math.round(parseFloat(value || 0) * USD_TO_PYG_RATE).toLocaleString('es-PY');
  return `$${usdValue} USD\n${pygValue} PYG`;
}

// Valida datos obligatorios antes de imprimir
function validateInvoice() {
  const name = customerNameInput.value.trim();
  const document = customerDocumentInput.value.trim();
  const date = invoiceDateInput.value;
  const productRows = productTableBody.querySelectorAll('tr');

  if (!name) {
    alert('Por favor, ingresa el nombre del cliente.');
    customerNameInput.focus();
    return false;
  }

  if (!document) {
    alert('Por favor, ingresa el RUC o CI del cliente.');
    customerDocumentInput.focus();
    return false;
  }

  if (!date) {
    alert('Por favor, selecciona la fecha de emisión.');
    invoiceDateInput.focus();
    return false;
  }

  if (productRows.length === 0) {
    alert('Debes agregar al menos un producto para imprimir la factura.');
    return false;
  }

  let hasValidProduct = false;
  productRows.forEach((row) => {
    const description = row.querySelector('.product-description').value.trim();
    const quantity = parseFloat(row.querySelector('.product-quantity').value) || 0;
    const price = parseFloat(row.querySelector('.product-price').value) || 0;

    if (description && quantity > 0 && price >= 0) {
      hasValidProduct = true;
    }
  });

  if (!hasValidProduct) {
    alert('Asegúrate de que al menos un producto tenga descripción, cantidad y precio válidos.');
    return false;
  }

  return true;
}


























































































































productTableBody.addEventListener('input', updateTotals);// Actualiza totales cuando el formulario pierde el foco después de cambios en inputs existentesinvoiceDateInput.addEventListener('change', updateTotals);// Actualiza totales cada vez que la fecha del formular io cambia o se agregan filas});  window.print();  }    return;  if (!validateInvoice()) {  updateTotals();printInvoiceBtn.addEventListener('click', () => {});  addProductRow();addProductBtn.addEventListener('click', () => {}  return true;  }    return false;    alert('Asegúrate de que al menos un producto tenga descripción, cantidad y precio válidos.');  if (!hasValidProduct) {  });    }      hasValidProduct = true;    if (description && quantity > 0 && price >= 0) {    const price = parseFloat(row.querySelector('.product-price').value) || 0;    const quantity = parseFloat(row.querySelector('.product-quantity').value) || 0;    const description = row.querySelector('.product-description').value.trim();  productRows.forEach((row) => {  let hasValidProduct = false;  }    return false;    alert('Debes agregar al menos un producto para imprimir la factura.');  if (productRows.length === 0) {  }    return false;    invoiceDateInput.focus();    alert('Por favor, selecciona la fecha de emisión.');  if (!date) {  }    return false;    customerDocumentInput.focus();    alert('Por favor, ingresa el RUC o CI del cliente.');  if (!document) {  }    return false;    customerNameInput.focus();    alert('Por favor, ingresa el nombre del cliente.');  if (!name) {  const productRows = productTableBody.querySelectorAll('tr');  const date = invoiceDateInput.value;  const document = customerDocumentInput.value.trim();  const name = customerNameInput.value.trim();function validateInvoice() {// Valida datos obligatorios antes de imprimir}  return parseFloat(value || 0).toFixed(2);function formatAmount(value) {// Devuelve un número con formato de dos decimales}  grandTotalOutput.textContent = formatAmount(grandTotal);  taxAmountOutput.textContent = formatAmount(taxAmount);  subtotalGeneralOutput.textContent = formatAmount(subtotalGeneral);  const grandTotal = subtotalGeneral + taxAmount;  const taxAmount = subtotalGeneral * TAX_RATE;  });    subtotalInput.value = formatAmount(rowSubtotal);    const subtotalInput = row.querySelector('.product-subtotal');    subtotalGeneral += rowSubtotal;    const rowSubtotal = quantity * price;    const price = parseFloat(row.querySelector('.product-price').value) || 0;    const quantity = parseFloat(row.querySelector('.product-quantity').value) || 0;  productRows.forEach((row) => {  const productRows = productTableBody.querySelectorAll('tr');  let subtotalGeneral = 0;function updateTotals() {// Recorre todas las filas para calcular los totales completos}  updateTotals();  subtotalInput.value = formatAmount(subtotal);  const subtotal = quantity * price;  const price = parseFloat(priceInput.value) || 0;  const quantity = parseFloat(quantityInput.value) || 0;  const subtotalInput = row.querySelector('.product-subtotal');  const priceInput = row.querySelector('.product-price');  const quantityInput = row.querySelector('.product-quantity');  const row = event.target.closest('tr');function updateRowCalculations(event) {// Actualiza el subtotal de la fila y el total general}  });    updateTotals();    row.remove();  removeBtn.addEventListener('click', () => {  priceInput.addEventListener('input', updateRowCalculations);  quantityInput.addEventListener('input', updateRowCalculations);  const removeBtn = row.querySelector('.remove-product-btn');3