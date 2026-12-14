const convertButton = document.querySelector("button")
const currencySelect = document.querySelector(".currency-select")

function convertValue() {

    const currencyInput = document.querySelector(".input-currency").value

    const currencyValueConvert = document.querySelector(".currency-value-convert")

    const currencyValueConverted = document.querySelector(".currency-value")

    console.log(currencySelect.value)

    const dolarToday = 5.77
    const euroToday = 6.2
    const bitcoinToday = 268696.94;
    const libraToday = 7.42; // Libra Esterlina (GBP) comercial em BRL - 14/12/2026

    const convertedValue = currencyInput / dolarToday

    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(currencyInput / dolarToday)

    }
    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(currencyInput / euroToday)
    }
    if (currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(currencyInput / libraToday);
    }
    if (currencySelect.value == "bitcoin") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC",
        }).format(currencyInput / bitcoinToday);
    }

    currencyValueConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(currencyInput)

}

function changeCurrency() {
    const currencyName = document.getElementById('currency-name')
    const currencyImg = document.querySelector(".country")


    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = './assets/dolar.png'
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = './assets/euro.png'
    }
    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra Esterlina"
        currencyImg.src = './assets/libra.png'
    }

    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bit-Coin"
        currencyImg.src = './assets/bitcoin.png'
    }

    convertValue()

}


convertButton.addEventListener("click", convertValue)
currencySelect.addEventListener('change', changeCurrency)