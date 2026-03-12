let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let chart;

function updateUI()
{
let list = document.getElementById("list");
list.innerHTML="";

let total = 0;

let categories = {
Food:0,
Travel:0,
Shopping:0,
Other:0
};

expenses.forEach((exp,index)=>{

let li = document.createElement("li");

li.innerHTML = exp.desc + " (" + exp.category + ") - ₹" + exp.amount +
` <button onclick="deleteExpense(${index})">X</button>`;

list.appendChild(li);

total += Number(exp.amount);

categories[exp.category] += Number(exp.amount);

});

document.getElementById("total").innerText = total;

localStorage.setItem("expenses",JSON.stringify(expenses));

updateChart(categories);
}

function addExpense()
{
let desc = document.getElementById("desc").value;
let amount = document.getElementById("amount").value;
let category = document.getElementById("category").value;

if(desc=="" || amount=="")
{
alert("Enter all fields");
return;
}

expenses.push({
desc:desc,
amount:amount,
category:category
});

document.getElementById("desc").value="";
document.getElementById("amount").value="";

updateUI();
}

function deleteExpense(index)
{
expenses.splice(index,1);
updateUI();
}

function updateChart(categories)
{
let ctx = document.getElementById("expenseChart");

if(chart)
{
chart.destroy();
}

chart = new Chart(ctx,{
type:"pie",
data:{
labels:Object.keys(categories),
datasets:[{
data:Object.values(categories)
}]
}
});
}

updateUI();