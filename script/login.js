document.getElementById("login-btn").addEventListener("click", function () {
  const numberInput = document.getElementById("input-number");
  const contactNumber = numberInput.value;
  console.log(contactNumber);
  const pinInput = document.getElementById("input-pin");
  const pinNumber = pinInput.value;
  console.log(pinNumber);
  if (contactNumber == "01234567890" && pinNumber == "1234") {
    alert("Login Success");
    window.location.assign("../home.html");
  } else {
    alert("Please enter correct Mobile and Pin Number");
    return;
  }
});
