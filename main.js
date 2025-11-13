// Get elements
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let createBtn = document.getElementById("create");
let tbody = document.getElementById("tbody");
let search = document.getElementById("search");
let btndelete = document.getElementById("btndelete");

let mood = "create";
let tempIndex;

// *light and black mood*

// ...existing code...

function toggleDarkMode() {
  document.body.classList.toggle("light-mode");
}
window.toggleDarkMode = toggleDarkMode;
// ...existing code...

// Calculate total
function getTotal() {
  if (price.value !== "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = "";
    total.style.background = "#a00d02";
  }
}

// Clear inputs
function clearInputs() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}

// Load data from localStorage
let datapro = [];
if (localStorage.product != null) {
  datapro = JSON.parse(localStorage.product);
}

// Create or update product
createBtn.onclick = function () {
  let newProduct = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };

  if (
    title.value !== "" &&
    price.value !== "" &&
    category.value !== "" &&
    newProduct.count <= 100
  ) {
    if (mood === "create") {
      if (newProduct.count > 1) {
        for (let i = 0; i < newProduct.count; i++) {
          datapro.push({ ...newProduct });
        }
      } else {
        datapro.push({ ...newProduct });
      }
    } else {
      datapro[tempIndex] = { ...newProduct };
      mood = "create";
      createBtn.innerHTML = "Create";
      count.style.display = "block";
    }
    localStorage.setItem("product", JSON.stringify(datapro));
    clearInputs();
    showData();
  }
};

// Show data in table
function showData() {
  getTotal();
  let table = "";
  for (let i = 0; i < datapro.length; i++) {
    table += `
        <tr>
            <td>${i + 1}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="updateData(${i})">Update</button></td>
            <td><button onclick="deleteData(${i})">Delete</button></td>
        </tr>`;
  }
  tbody.innerHTML = table;

  if (datapro.length > 0) {
    btndelete.innerHTML = `<button onclick="deleteAll()">Delete All (${datapro.length})</button>`;
  } else {
    btndelete.innerHTML = "";
  }
}
showData();

// Delete product
function deleteData(i) {
  datapro.splice(i, 1);
  localStorage.setItem("product", JSON.stringify(datapro));
  showData();
}
window.deleteData = deleteData;

// Delete all products
function deleteAll() {
  localStorage.removeItem("product");
  datapro = [];
  showData();
}
window.deleteAll = deleteAll;

// Update product
function updateData(i) {
  let prod = datapro[i];
  title.value = prod.title;
  price.value = prod.price;
  taxes.value = prod.taxes;
  ads.value = prod.ads;
  discount.value = prod.discount;
  category.value = prod.category;
  getTotal();
  count.style.display = "none";
  createBtn.innerHTML = "Update";
  mood = "update";
  tempIndex = i;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.updateData = updateData;

// Search
let searchMood = "title";
function getSearchMood(id) {
  if (id === "SearchByCategory") {
    searchMood = "category";
    search.placeholder = "Search By Category";
  } else {
    searchMood = "title";
    search.placeholder = "Search By Title";
  }
  search.value = "";
  search.focus();
}
window.getSearchMood = getSearchMood;

function searchData(value) {
  let table = "";
  for (let i = 0; i < datapro.length; i++) {
    if (searchMood === "title") {
      if (datapro[i].title.includes(value.toLowerCase())) {
        table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updateData(${i})">Update</button></td>
                    <td><button onclick="deleteData(${i})">Delete</button></td>
                </tr>`;
      }
    } else {
      if (datapro[i].category.includes(value.toLowerCase())) {
        table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updateData(${i})">Update</button></td>
                    <td><button onclick="deleteData(${i})">Delete</button></td>
                </tr>`;
      }
    }
  }
  tbody.innerHTML = table;
}
window.searchData = searchData;

// Calculate total on input change
price.oninput = taxes.oninput = ads.oninput = discount.oninput = getTotal;
