let subtotal = 0;

document.getElementById("date").innerHTML =
new Date().toLocaleString();

let product = document.getElementById("product");
let price = document.getElementById("price");
let qty = document.getElementById("qty");
let total = document.getElementById("total");

product.addEventListener("change",function(){

let selected = product.options[product.selectedIndex];

price.value = selected.getAttribute("data-price");

calculate();

});

qty.addEventListener("keyup",calculate);

function calculate(){

let p = Number(price.value);

let q = Number(qty.value);

total.value = p*q;

}

function addItem(){

if(product.value=="" || qty.value==""){

alert("Enter Details");

return;

}

let table = document.getElementById("billBody");

let row = table.insertRow();

row.insertCell(0).innerHTML = product.value;

row.insertCell(1).innerHTML = price.value;

row.insertCell(2).innerHTML = qty.value;

row.insertCell(3).innerHTML = total.value;

row.insertCell(4).innerHTML =
"<button class='btn btn-danger btn-sm' onclick='removeItem(this)'>Delete</button>";

subtotal += Number(total.value);



updateTotal();

product.value="";
price.value="";
qty.value="";
total.value="";

}

function updateTotal(){

document.getElementById("subtotal").innerHTML=subtotal;

let gst=subtotal*15/100;

document.getElementById("gst").innerHTML=gst.toFixed(2);

let grand=subtotal+gst;

document.getElementById("grand").innerHTML=grand.toFixed(2);

}

function removeItem(btn){

let row=btn.parentNode.parentNode;

let value=Number(row.cells[3].innerHTML);

subtotal-=value;

updateTotal();

row.remove();

}

function clearBill(){

document.getElementById("billBody").innerHTML="";

subtotal=0;

updateTotal();

}

function printBill(){

window.print();

}