document.getElementById("cashout-btn").addEventListener("click", function () {
  const cashoutNumber = getValueFromInput("cashout-number");
  if (cashoutNumber.length != 11) {
    alert("Invalid Agent number");
    return;
  }
  const cashoutAmount = getValueFromInput("cashout-amount");

  const currentBalance = getBalance();

  const newBalance = currentBalance - Number(cashoutAmount);

  if (newBalance < 0) {
    alert("Invalid Amount");
    return;
  }
  const pin = getValueFromInput("cashout-pin");

  if (pin === "1234") {
    alert("Cashout Successfull");
    setBalance(newBalance);

    const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");
    newHistory.innerHTML = `
      <div class="transaction-card p-5 bg-base-100 rounded-lg">
        Cashout ${cashoutAmount} Taka, Success to ${cashoutNumber} at ${new Date()}
      </div>
    `;
    history.append(newHistory);
  } else {
    alert("Invalid Pin");
    return;
  }
});
