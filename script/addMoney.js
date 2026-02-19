document.getElementById("add-money-btn").addEventListener("click", function () {
  //1. get bank account
  const bankAccount = getValueFromInput("add-money-bank");
  console.log(bankAccount);
  if (bankAccount == "Select bank") {
    alert("Please select a bank");
    return;
  }
  //2. get bank account number
  const accno = getValueFromInput("add-money-number");
  if (accno.length != 11) {
    alert("Input a valid account number");
    return;
  }
  //3. get amount
  const amount = getValueFromInput("add-money-amount");
  const currentBalance = getBalance();
  const newBalance = currentBalance + Number(amount);
  const pin = getValueFromInput("add-money-pin");
  if (pin == "1234") {
    alert(`Add Money Success from ${bankAccount}
        at ${new Date()}`);
    setBalance(newBalance);

    const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");
    newHistory.innerHTML = `
      <div class="transaction-card p-5 bg-base-100 rounded-lg">
        Add Money ${amount} Success from ${bankAccount} , acc-no ${accno} at ${new Date()}
      </div>
    `;
    history.append(newHistory);
  } else {
    alert("Please insert your valid PIN");
  }
});
