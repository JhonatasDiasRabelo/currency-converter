const convertButton = document.querySelector("button")
const currencySelect = document.querySelector(".currency-select")

function convertValue() {

    const currencyInput = document.querySelector(".input-currency").value

    const currencyValueConvert = document.querySelector(".currency-value-convert")

    const currencyValueConverted = document.querySelector(".currency-value")

    console.log(currencySelect.value)

    const dolarToday = 5.77
    const euroToday = 6.2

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

    convertValue()

}


convertButton.addEventListener("click", convertValue)
currencySelect.addEventListener('change', changeCurrency)