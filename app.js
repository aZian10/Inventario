// Inventario inicial para probar la aplicacion.
let products = [
  {
    name: "Arroz",
    category: "Granos",
    price: 4500,
    quantity: 12,
    brand: "Diana"
  },
  {
    name: "Leche",
    category: "Lacteos",
    price: 3800,
    quantity: 8,
    brand: "Alpina"
  }
];

let visibleProducts = [...products];

const form = document.querySelector("#productForm");
const formTitle = document.querySelector("#formTitle");
const editingIndex = document.querySelector("#editingIndex");
const saveButton = document.querySelector("#saveButton");
const cancelButton = document.querySelector("#cancelButton");
const tableBody = document.querySelector("#productsTable");
const message = document.querySelector("#message");
const searchName = document.querySelector("#searchName");
const minPrice = document.querySelector("#minPrice");
const maxPrice = document.querySelector("#maxPrice");
const filterButton = document.querySelector("#filterButton");
const clearFilterButton = document.querySelector("#clearFilterButton");
const reportButton = document.querySelector("#reportButton");
const report = document.querySelector("#report");
const reportDate = document.querySelector("#reportDate");
const reportContent = document.querySelector("#reportContent");
const exitButton = document.querySelector("#exitButton");

function formatMoney(value) {
  return `$${Number(value).toLocaleString("es-CO")}`;
}

function showMessage(text) {
  message.textContent = text;
}

function clearForm() {
  form.reset();
  editingIndex.value = "";
  formTitle.textContent = "Agregar producto";
  saveButton.textContent = "Guardar";
}

function getFormProduct() {
  return {
    name: document.querySelector("#name").value.trim(),
    category: document.querySelector("#category").value.trim(),
    price: Number(document.querySelector("#price").value),
    quantity: Number(document.querySelector("#quantity").value),
    brand: document.querySelector("#brand").value.trim()
  };
}

function renderProducts(list = products) {
  visibleProducts = list;
  tableBody.innerHTML = "";

  if (list.length === 0) {
    tableBody.innerHTML = `<tr><td class="empty" colspan="7">No hay productos para mostrar.</td></tr>`;
    return;
  }

  list.forEach((product, position) => {
    const realIndex = products.indexOf(product);
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${position + 1}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${formatMoney(product.price)}</td>
      <td>${product.quantity}</td>
      <td>${product.brand}</td>
      <td>
        <div class="table-actions">
          <button class="button button--ghost" type="button" data-edit="${realIndex}">Editar</button>
          <button class="button button--danger" type="button" data-delete="${realIndex}">Eliminar</button>
        </div>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function addProduct(product) {
  products.push(product);
  renderProducts();
  showMessage("Producto agregado correctamente.");
}

function updateProduct(index, product) {
  products[index] = product;
  renderProducts();
  showMessage("Producto modificado correctamente.");
}

function deleteProduct(index) {
  const productName = products[index].name;
  products.splice(index, 1);
  renderProducts();
  showMessage(`Producto eliminado: ${productName}.`);
}

function editProduct(index) {
  const product = products[index];

  document.querySelector("#name").value = product.name;
  document.querySelector("#category").value = product.category;
  document.querySelector("#price").value = product.price;
  document.querySelector("#quantity").value = product.quantity;
  document.querySelector("#brand").value = product.brand;

  editingIndex.value = index;
  formTitle.textContent = "Modificar producto";
  saveButton.textContent = "Actualizar";
  showMessage(`Editando producto: ${product.name}.`);
}

function filterProducts() {
  const name = searchName.value.trim().toLowerCase();
  const min = minPrice.value === "" ? 0 : Number(minPrice.value);
  const max = maxPrice.value === "" ? Infinity : Number(maxPrice.value);

  if (min > max) {
    showMessage("El precio minimo no puede ser mayor al precio maximo.");
    return;
  }

  const filtered = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(name);
    const matchesPrice = product.price >= min && product.price <= max;
    return matchesName && matchesPrice;
  });

  renderProducts(filtered);
  showMessage(`Productos encontrados: ${filtered.length}.`);
}

function createReport() {
  report.hidden = false;
  reportDate.textContent = `Fecha: ${new Date().toLocaleDateString("es-CO")}`;

  if (products.length === 0) {
    reportContent.innerHTML = `<p>No hay productos en el inventario.</p>`;
    return;
  }

  const items = products
    .map((product) => {
      return `<li>${product.name} | ${product.category} | ${formatMoney(product.price)} | Cantidad: ${product.quantity} | Marca: ${product.brand}</li>`;
    })
    .join("");

  reportContent.innerHTML = `<ol class="report-list">${items}</ol>`;
  showMessage("Reporte creado correctamente.");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const product = getFormProduct();
  const index = editingIndex.value;

  if (index === "") {
    addProduct(product);
  } else {
    updateProduct(Number(index), product);
  }

  clearForm();
});

cancelButton.addEventListener("click", () => {
  clearForm();
  showMessage("Formulario limpiado.");
});

tableBody.addEventListener("click", (event) => {
  const editIndex = event.target.dataset.edit;
  const deleteIndex = event.target.dataset.delete;

  if (editIndex !== undefined) {
    editProduct(Number(editIndex));
  }

  if (deleteIndex !== undefined) {
    deleteProduct(Number(deleteIndex));
  }
});

filterButton.addEventListener("click", filterProducts);

clearFilterButton.addEventListener("click", () => {
  searchName.value = "";
  minPrice.value = "";
  maxPrice.value = "";
  renderProducts();
  showMessage("Filtros limpiados.");
});

reportButton.addEventListener("click", createReport);

exitButton.addEventListener("click", () => {
  document.body.classList.add("is-closed");
  showMessage("Gestion de inventario finalizada.");
});

renderProducts();
