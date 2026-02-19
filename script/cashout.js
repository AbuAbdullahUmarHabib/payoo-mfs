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
  } else {
    alert("Invalid Pin");
    return;
  }
});

// document.getElementById("cashout-btn").addEventListener("click", function () {
//   // Plan //
//   //1- get the agent number & validate
//   const cashoutNumberInput = document.getElementById("cashout-number");
//   const cashoutNumber = cashoutNumberInput.value;
//   console.log(cashoutNumber);

//   if (cashoutNumber.length != 11) {
//     alert("Invalid Agent number");
//     return;
//   }
//   //2- get the amount validate convert to Number

//   const cashoutAmountInput = document.getElementById("cashout-amount");
//   const cashoutAmount = cashoutAmountInput.value;
//   console.log(cashoutAmoun);

//   //3- get the Current Balance validate convert to Number
//   const balanceEl = document.getElementById("balance");
//   const balance = balanceEl.innerText;
//   console.log(balance);

//   //4- Calculate new Balance
//   const newBalance = Number(balance) - Number(cashoutAmoun);
//   console.log(newBalance);

//   if (newBalance < 0) {
//     alert("Invalid Amount");
//     return;
//   }
//   console.log("new balance", newBalance);

//   //5- Get the pin and verify
//   const cashoutPinInput = document.getElementById("cashout-pin");
//   const pin = cashoutPinInput.value;
//   console.log(pin);
//   if (pin === "1234") {
//     alert("Cashout Successfull");
//     balanceEl.innerText = newBalance;
//     console.log(newBalance);
//   } else {
//     alert("Invalid Pin");
//     return;
//   }
//   //5-1 true:: show an alert > set Balance
//   //5-2 true:: show an error alert > return
// });
