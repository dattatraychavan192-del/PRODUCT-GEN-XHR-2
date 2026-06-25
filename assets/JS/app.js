let baseUrl = "https://fakestoreapi.com";

const cl = console.log;

const productForm = document.getElementById("productForm");
const title = document.getElementById("title");
const price = document.getElementById("price");
const description = document.getElementById("description");
const category = document.getElementById("category");
const image = document.getElementById("image");
const addBtnn = document.getElementById("addbt");
const updatBtn = document.getElementById("updatId");
const productContainer = document.getElementById("productContainer");

let productArr = [];

function snackbar(msg, icon) {
  swal.fire({
    title: msg,
    icon: icon,
    timer: 2000,
  });
}

const spinner = document.getElementById("spinner");

spinner.classList.remove("d-none");

let postUrl = `${baseUrl}/products`;

function makeApicall(
  methodName,
  Api_Url,
  body = null,
  successcbFun,
  errorcbFun,
) {
  let xhr = new XMLHttpRequest();
  xhr.open(methodName, Api_Url);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.send(body ? JSON.stringify(body) : null);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let res = JSON.parse(xhr.response);
      if (methodName === "GET") {
        successcbFun(res);
        $(function () {
          $('[data-toggle="tooltip"]').tooltip();
        });
      } else if (methodName === "POST") {
        let obj = { ...body, id: res.id };
        successcbFun(obj);
        $(function () {
          $('[data-toggle="tooltip"]').tooltip();
        });
      } else if (methodName === "PATCH") {
        successcbFun(body);
        $(function () {
          $('[data-toggle="tooltip"]').tooltip();
        });
      } else {
        successcbFun(body);
      }
    } else {
    }
    spinner.classList.add("d-none");
  };
  xhr.onerror = function () {
    errorcbFun("something went wrong", "error");
  };
}

makeApicall("GET", postUrl, null, creatcards, snackbar);

function creatcards(arr) {
  let result = "";
  arr.forEach((ele) => {
    result += `
  <div class="col-md-3 mt-4" id="${ele.id}" >
        <div class="card h-100 bg-transparent text-black border-light">
          <div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}">${ele.title}</div>
          <div class="card-body text-center">
          <h5>${ele.category}</h5>
          <img src="${ele.image}" >
            <h4>Price : ${ele.price} $</h4>
            <p>${ele.description}</p>
          </div>
          <div class="card-footer d-flex justify-content-between border-danger">
            <button class="btn btn-light"  onclick="onEdit(this)"><i class="fa-solid text-info fa-2x fa-pen-to-square" ></i></button>
            <button class="btn btn-light disableBtn  " onclick="onDelete(this)"><i class="fa-solid text-danger fa-2x fa-trash"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
  `;
  });
  productContainer.innerHTML = result;
}

function cardSubmitHandalar(ele) {
  ele.preventDefault();

  spinner.classList.remove("d-none");

  let newObj = {
    title: title.value,
    price: price.value,
    category: category.value,
    description: description.value,
    image: image.value,
  };

  let postUrl = `${baseUrl}/products`;

  makeApicall("POST", postUrl, newObj, creatSinglecard, snackbar);
}

function creatSinglecard(newObj) {
  let div = document.createElement("div");

  div.className = "col-md-3 mt-4";
  div.id = newObj.id;

  div.innerHTML = `
        <div class="card h-100 bg-transparent text-black border-light">
          <div class="card-header" data-toggle="tooltip" data-placement="top" title="${newObj.title}">${newObj.title}</div>
          <div class="card-body">
                <img src="${newObj.image}" alt="">
                  <div>${newObj.price}</div>
                  <div>${newObj.category}</div>
                  <div>${newObj.description}</div>
                </div>
                <div class="card-footer d-flex justify-content-between border-danger" >
                  <button class="btn btn-light" onclick="onEdit(this)"> <i class="fa-solid text-info fa-2x fa-pen-to-square" ></i></button>
                  <button class="btn btn-light disableBtn  " onclick="onDelete(this)"><i class="fa-solid text-danger fa-2x fa-trash"></i></button>
              </div>
          </div>
        </div>
  
  `;
  productContainer.prepend(div);
  productForm.reset();
  spinner.classList.remove("d-none");
  snackbar(`New product add with ID ${newObj.id} Successfully`, "success");
}

function onEdit(ele) {
  spinner.classList.remove("d-none");

  let editId = ele.closest(".col-md-3").id;
  localStorage.setItem("editId", editId);

  let editUrl = `${baseUrl}/products/${editId}`;

  makeApicall("GET", editUrl, null, editCard, snackbar);
}

function editCard(editObj) {
  title.value = editObj.title;
  price.value = editObj.price;
  category.value = editObj.category;
  description.value = editObj.description;
  image.value = editObj.image;

  addBtnn.classList.add("d-none");
  updatBtn.classList.remove("d-none");

  productForm.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  spinner.classList.remove("d-none");
}

function onUpdateCard() {
  spinner.classList.remove("d-none");

  let updateId = localStorage.getItem("editCard");

  let updateObj = {
    title: title.value,
    price: price.value,
    category: category.value,
    description: description.value,
    image: image.value,
  };
  let updateUrl = `${baseUrl}/products/${updateId}`;

  makeApicall("PUT", updateUrl, updateObj, changeCardonUI, snackbar);
  productForm.reset();

  snackbar(`Product update successfully`, "success");
}

function changeCardonUI(updateObj) {
  let div = document.getElementById(updateId);

  div.className = "col-md-3 mt-4";
  div.id = updateObj.id;
  div.innerHTML = `
  <div class="card h-100 bg-transparent text-black border-light">
          <div class="card-header" data-toggle="tooltip" data-placement="top" title="${updateObj.title}">${updateObj.title}</div>
          <div class="card-body">
                <img src="${updateObj.image}" alt="">
                  <div>${updateObj.price}</div>
                  <div>${updateObj.category}</div>
                  <div>${updateObj.description}</div>
                </div>
                <div class="card-footer d-flex justify-content-between border-danger" >
                  <button class="btn btn-light" onclick="onEdit(this)"> <i class="fa-solid text-info fa-2x fa-pen-to-square" ></i></button>
                  <button class="btn btn-light disableBtn  " onclick="onDelete(this)"><i class="fa-solid text-danger fa-2x fa-trash"></i></button>
              </div>
          </div>
        </div>
  `;

  addBtnn.classList.remove("d-none");
  updatBtn.classList.add("d-none");
  spinner.classList.add("d-none");
  productForm.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function onDelete(ele) {
  spinner.classList.remove("d-none");

  Swal.fire({
    title: "Are you sure?",
    text: "You want to delete it!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      let deleteId = ele.closest(".col-md-3").id;
      localStorage.setItem("deleteId", deleteId);
      let deleteUrl = `${baseUrl}/products/${deleteId}`;

      makeApicall("DELETE", deleteUrl, null, removeCard, snackbar);

      snackbar("Product Deleted Successfully", "success");
    }
  });
}

function removeCard() {
  let deleteId = localStorage.getItem("deleteId");
  document.getElementById(deleteId).remove();

  spinner.classList.add("d-none");
}

updatBtn.addEventListener("click", onUpdateCard);
productForm.addEventListener("submit", cardSubmitHandalar);
