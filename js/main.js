var productNameInput = document.getElementById('productName');
var productPriceInput = document.getElementById('productPrice');
var productCategoryInput = document.getElementById('productCategory');
var productDescriptionInput = document.getElementById('productDescription');
var productImgInput = document.getElementById('productImg');
var submitBtn = document.getElementById('subBtn');
var productSearchInput = document.getElementById('productSearch');
var productList = [];
if (localStorage.getItem('productsList') != null){
    productList = JSON.parse(localStorage.getItem('productsList'));
}
displayProduct();
function addProduct() {
    var imgName = productImgInput.files[0]? productImgInput.files[0].name : 'img3.png';
    if(validateName() && validatePrice() && validateCategory() && validateDescription()){
        var product = {
        name: productNameInput.value,
        price: productPriceInput.value,
        category: productCategoryInput.value,
        description: productDescriptionInput.value,
        image: `images/${imgName}`
        }
        productList.push(product);
        localStorage.setItem('productsList', JSON.stringify(productList));
        clearForm();
        displayProduct();
    }
}
submitBtn.addEventListener('click' , function(){
    addProduct();
})


function clearForm() {
    productNameInput.value = '';
    productPriceInput.value = '';
    productCategoryInput.value = '';
    productDescriptionInput.value = '';
    productImgInput.value = '';
}
function displayProduct() {
    var box = '';
    for (var i = 0 ; i < productList.length ; i++){
        box += `
            <div class="my-card col-md-6 col-lg-4 col-xl-3">
                    <div class="inner shadow-lg rounded-3 overflow-hidden">
                        <img class="w-100" src="${productList[i].image}" alt="${productList[i].name}">
                        <div class="p-2">
                            <span class="badge text-bg-info">Index: ${i}</span>
                            <h5>product Name: ${productList[i].name}</h5>
                            <p>Price: ${productList[i].price}</p>
                            <p>Category: ${productList[i].category}</p>
                            <p>Description: ${productList[i].description}</p>
                        </div>
                        <div class="border-top bg-body-tertiary p-2 d-flex justify-content-center gap-2">
                            <button class="btn btn-outline-warning">Update <i class="fa-solid fa-pen-to-square"></i></button>
                            <button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete <i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
        `
        document.getElementById('rowData').innerHTML = box;
        
    }
}

function deleteProduct(index) {
    productList.splice(index , 1);
    localStorage.setItem('productsList' , JSON.stringify(productList));
    displayProduct();
}
function searchProduct() {
    var searchValue = productSearchInput.value;
    var box = '';
    for (let i = 0; i < productList.length; i++) {
        if (productList[i].name.includes(searchValue)) {
            box += `
            <div class="my-card col-md-6 col-lg-4 col-xl-3">
                    <div class="inner shadow-lg rounded-3 overflow-hidden">
                        <img class="w-100" src="${productList[i].image}" alt="${productList[i].name}">
                        <div class="p-2">
                            <span class="badge text-bg-info">Index: ${i}</span>
                            <h5>product Name: ${productList[i].name}</h5>
                            <p>Price: ${productList[i].price}</p>
                            <p>Category: ${productList[i].category}</p>
                            <p>Description: ${productList[i].description}</p>
                        </div>
                        <div class="border-top bg-body-tertiary p-2 d-flex justify-content-center gap-2">
                            <button class="btn btn-outline-warning">Update <i class="fa-solid fa-pen-to-square"></i></button>
                            <button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete <i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `
        }
        document.getElementById('rowData').innerHTML = box;
    }
}
productSearchInput.addEventListener('input' , function(){
    searchProduct();
})
    var regex = '';
function validateName() {
    regex = /^[A-Z][a-z]{2,9}$/
    var alertMsg = document.getElementById('alerNametMsg');
    if (regex.test(productNameInput.value)) {
        productNameInput.classList.remove('is-invalid');
        productNameInput.classList.add('is-valid');
        submitBtn.addEventListener('click' , function(){
            alertMsg.classList.add('d-none');
        })
        return true;
    }
    else {
        productNameInput.classList.remove('is-valid');
        productNameInput.classList.add('is-invalid');
        submitBtn.addEventListener('click' , function(){
            alertMsg.classList.remove('d-none');
        })
        return false;
    }

}
productNameInput.addEventListener('input' , function(){
    validateName();
})

function validatePrice() {
    regex = /^[0-9]{2,9}$/
    if (regex.test(productPriceInput.value)) {
        productPriceInput.classList.remove('is-invalid');
        productPriceInput.classList.add('is-valid');
        return true;
    }
    else {
        productPriceInput.classList.remove('is-valid');
        productPriceInput.classList.add('is-invalid');
        return false;
    }
}

productPriceInput.addEventListener('input' , function(){
    validatePrice();
})

function validateCategory() {
    regex = /^[A-Za-z]{2,20}$/
    var alertMsg = document.getElementById('alerCategorytMsg');
    if (regex.test(productCategoryInput.value)) {
        productCategoryInput.classList.remove('is-invalid');
        productCategoryInput.classList.add('is-valid');
        submitBtn.addEventListener('click' , function(){
            alertMsg.classList.add('d-none');
        })
        return true;
    }
    else {
        productCategoryInput.classList.remove('is-valid');
        productCategoryInput.classList.add('is-invalid');
        submitBtn.addEventListener('click' , function(){
            alertMsg.classList.remove('d-none');
        })
        return false;
    }
}
productCategoryInput.addEventListener('input' , function(){
    validateCategory();
})
function validateDescription() {
    regex = /^[A-Za-z ]{2,40}$/
    var alertMsg = document.getElementById('alertDescMsg');
    if (regex.test(productDescriptionInput.value)) {
        productDescriptionInput.classList.remove('is-invalid');
        productDescriptionInput.classList.add('is-valid');
        submitBtn.addEventListener('click' , function(){
            alertMsg.classList.add('d-none');
        })
        return true;
    }
    else {
        productDescriptionInput.classList.remove('is-valid');
        productDescriptionInput.classList.add('is-invalid');
        submitBtn.addEventListener('click' , function(){
            alertMsg.classList.remove('d-none');
        })
        return false;
    }
}
productDescriptionInput.addEventListener('input' , function(){
    validateDescription();
})