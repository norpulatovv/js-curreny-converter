const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("select");
const pul = document.getElementById("amount");
const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");
const result = document.getElementById("result");
const convert = document.getElementById("convert");

// Valyuta select elementlariga to‘ldirish

// Options

const options = {
  method: "GET",
  headers: {
    "X-RapidAPI-Key": "f15caf233bmsh5e4e4e2b74b744bp17ac7cjsnaa6204453046",
    "X-RapidAPI-Host": "currency-converter-pro1.p.rapidapi.com",
  },
};

// Select uchun

const url =
  "https://currency-converter-pro1.p.rapidapi.com/latest-rates?base=USD";

let getCOuntries = async function () {
  let response = await fetch(url, options);
  let data = await response.json();
  console.log(data);

  for (let item of Object.keys(data.result)) {
    console.log(item);
    let newOption = document.createElement("option");
    // let img = document.createElement("img");

    // img.src = `https://flagcdn.com/24x18/${item.toLowerCase().slice(0, 2)}.png`;
    // img.width = "30";
    // img.height = "40";

    newOption.innerHTML = `<img width="30" height="30" src="https://flagcdn.com/24x18/${item
      .toLowerCase()
      .slice(0, 2)}.png"> ${item}`;

    newOption.value = item;

    toCurrency.appendChild(newOption);
    // fromCurrency.appendChild(newOption);
  }
};
getCOuntries();

let getCOuntri = async function () {
  let response = await fetch(url, options);
  let data = await response.json();

  for (let item of Object.keys(data.result)) {
    // console.log(item);
    let newOption = document.createElement("option");
    newOption.textContent = item;
    newOption.value = item;

    // toCurrency.appendChild(newOption);
    fromCurrency.appendChild(newOption);
  }
};
getCOuntri();
// Natija uchun

let getResult = async function () {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amount = pul.value;
  const api = `https://currency-converter-pro1.p.rapidapi.com/convert?from=${from}&to=${to}&amount=${amount}`;

  let response = await fetch(api, options);
  let data = await response.json();
  console.log(data);

  result.textContent = "Resultat: " + data.result;
};

convert.addEventListener("click", getResult);
