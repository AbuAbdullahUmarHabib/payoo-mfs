function getValueFromInput(id) {
  const input = document.getElementById(id);
  const value = input.value;
  return value;
}
function getBalance() {
  const balanceEl = document.getElementById("balance");
  const balance = balanceEl.innerText;
  return Number(balance);
  console.log(object);
}

function setBalance(value) {
  const balanceEl = document.getElementById("balance");
  balanceEl.innerText = value;
}

function showOnly(id) {
  const addMoney = document.getElementById("add-money");
  const cashout = document.getElementById("cashout");
  const history = document.getElementById("history");
  addMoney.classList.add("hidden");
  cashout.classList.add("hidden");
  history.classList.add("hidden");

  const selected = document.getElementById(id);
  selected.classList.remove("hidden");
}
