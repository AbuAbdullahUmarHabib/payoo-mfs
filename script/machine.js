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
