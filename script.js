const convertButton = document.querySelector(".convert-button");    //botão de converter
const currencySelectToConvert = document.querySelector(".currency-select-to-convert");  //novo select para escolher a moeda de origem
const currencySelect = document.querySelector(".currency-select");  //select de destino
 
function convertValues() {   // função de conversão de valores
    let inputCurrency = document.querySelector(".input-currency").value;  // let é usado para variáveis que podem mudar de valor // pega o valor digitado no input
    let currencyValueToConvert = document.querySelector(".currency-value-to-convert"); // let é usado para variáveis que podem mudar de valor //valor em real
    var currencyValueConverted = document.querySelector(".currency-value"); // var é usado para variáveis que podem mudar de valor //valor convertido

        
    const dolarToday = 5.2;    // valor do dólar hoje
    const euroToday = 5.9;     // valor do euro hoje
    const ieneToday = 0.038;   // valor do iene hoje


if (currencySelectToConvert.value === "real1") { //Se o select estiver selecionado o valor de real
      currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", { //formata o valor digitado em real
        style: "currency", //o valor convertido será em real
        currency: "BRL", //Aqui ele apenas formata o valor em real
    }).format(inputCurrency*=1);   // Aqui ele apenas formata o valor digitado em real
}
if (currencySelectToConvert.value === "dolar1") { //Se o select estiver selecionado o valor de dolar
      currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", { //formata o valor digitado em dólar
        style: "currency",  //o valor convertido será em dólar
        currency: "USD", //Aqui ele apenas formata o valor em dólar
    }).format(inputCurrency*=dolarToday);  // Aqui ele formata o valor digitado em dólar multiplicando pelo valor do dólar hoje
}
if (currencySelectToConvert.value === "euro1") {   //Se o select estiver selecionado o valor de euro
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("er-EU", { //formata o valor digitado em euro
        style: "currency", //o valor convertido será em euro
        currency: "EUR",  // Aqui ele apenas formata o valor em euro
    }).format(inputCurrency*= euroToday);      // Aqui ele formata o valor digitado em euro multiplicando pelo valor do euro hoje
}
if (currencySelectToConvert.value === "iene1") {        //Se o select estiver selecionado o valor de iene
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("ja-JP", {  //formata o valor digitado em iene
        style: "currency", //o valor convertido será em iene
        currency: "JPY",  // Aqui ele apenas formata o valor em iene
    }).format(inputCurrency*= ieneToday);     // Aqui ele formata o valor digitado em iene multiplicando pelo valor do iene hoje    
}


if (currencySelect.value === "real2") { //Se o select estiver selecionado o valor de real
    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", { //o valor convertido será em real
        style: "currency",
        currency: "BRL",
    }).format(inputCurrency); //Aqui ele apenas formata o valor em real
}

if (currencySelect.value === "dolar2") { //Se o select estiver selecionado o valor de dolar
     currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", { //o valor convertido será em dólar
        style: "currency",
        currency: "USD",
    }).format(inputCurrency / dolarToday); //Aqui ele faz a conversão dividindo o valor em real pelo valor do dólar
}
if (currencySelect.value === "euro2") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("er-EU", { //o valor convertido será em euro
        style: "currency",              
        currency: "EUR",
    }).format(inputCurrency / euroToday);   //  Aqui ele faz a conversão dividindo o valor em real pelo valor do euro
}

   if (currencySelect.value === "iene2") {   //Se o select estiver selecionado o valor de iene
    currencyValueConverted.innerHTML = new Intl.NumberFormat("ja-JP", {
        style: "currency",
        currency: "JPY",
    }).format(inputCurrency / ieneToday);   //Aqui ele faz a conversão dividindo o valor em real pelo valor do iene
}
}

convertButton.addEventListener("click", convertValues); //evento de click no botão de converter 
currencySelect.addEventListener("change", convertValues); //evento de mudança no select de destino
currencySelectToConvert.addEventListener("change", convertValues); //evento de mudança no select de origem 

currencySelectToConvert.addEventListener("change", function() {  //função para mudar a bandeira e o nome da moeda de origem
    let currencyNameToConvert = document.querySelector(".currency-box .currency"); //pega o nome da moeda de origem
    let currencyImageToConvert = document.querySelector(".currency-box img"); //pega a imagem da bandeira da moeda de origem

    if (currencySelectToConvert.value === "real1") {   //se o valor do select for real
        currencyNameToConvert.innerHTML = "Real Brasileiro";  //muda o nome da moeda para real brasileiro 
        currencyImageToConvert.src = ".//assets/brazil-flat-rounded-flag-with-transparent-background-free-png.webp";  //muda a imagem da bandeira para a do brasil
    }
    if (currencySelectToConvert.value === "dolar1") {  //se o valor do select for dolar 
        currencyNameToConvert.innerHTML = "Dólar Americano";  //muda o nome da moeda para dólar americano
        currencyImageToConvert.src = ".//assets/united-states-flat-rounded-flag-icon-with-transparent-background-free-png.webp"; //muda a imagem da bandeira para a dos EUA
    }
    if (currencySelectToConvert.value === "euro1") {  //se o valor do select for euro
        currencyNameToConvert.innerHTML = "Euro";  //muda o nome da moeda para euro
        currencyImageToConvert.src = ".//assets/official-flag-of-europian-union-in-circle-shape-nation-flag-illustration-png.png";  //muda a imagem da bandeira para a da europa
    }
    if (currencySelectToConvert.value === "iene1") {  //se o valor do select for iene
        currencyNameToConvert.innerHTML = "Iene Japonês";  //muda o nome da moeda para iene japonês
        currencyImageToConvert.src = ".//assets/japan-flat-rounded-flag-with-transparent-background-free-png.webp";  //muda a imagem da bandeira para a do japão
    }   
}); 
currencySelect.addEventListener("change", function() {  //função para mudar a bandeira e o nome da moeda de destino
    let currencyName = document.querySelectorAll(".currency-box .currency")[1]; //pega o nome da moeda de destino           
    let currencyImage = document.querySelectorAll(".currency-box img")[1]; //pega a imagem da bandeira da moeda de destino
    
    if (currencySelect.value === "real2") { //se o valor do select for real
        currencyName.innerHTML = "Real Brasileiro";  //muda o nome da moeda para real brasileiro
        currencyImage.src = ".//assets/brazil-flat-rounded-flag-with-transparent-background-free-png.webp";  //muda a imagem da bandeira para a do brasil
    }    
    if (currencySelect.value === "dolar2") {  //se o valor do select for dolar
        currencyName.innerHTML = "Dólar Americano";  //muda o nome da moeda para dólar americano
        currencyImage.src = ".//assets/united-states-flat-rounded-flag-icon-with-transparent-background-free-png.webp";  //muda a imagem da bandeira para a dos EUA         
    }           
    if (currencySelect.value === "euro2") { //se o valor do select for euro
        currencyName.innerHTML = "Euro";  //muda o nome da moeda para euro  
        currencyImage.src = ".//assets/official-flag-of-europian-union-in-circle-shape-nation-flag-illustration-png.png"; //muda a imagem da bandeira para a da europa
    }
    if (currencySelect.value === "iene2") { //se o valor do select for iene
        currencyName.innerHTML = "Iene Japonês";  //muda o nome da moeda para iene japonês
        currencyImage.src=".//assets/japan-flat-rounded-flag-with-transparent-background-free-png.webp";  //muda a imagem da bandeira para a do japão
    }
});

