const base_url = "https://v6.exchangerate-api.com/v6/c48ce356208698d6888165cf/latest/USD"

const dropdownS = document.querySelectorAll(".dropdown select");

const btn = document.querySelector("form button");
const msg = document.querySelector(".msg")
let fromCurr = document.querySelector(".from select").value;
let toCurr = document.querySelector(".to select").value;
for(let select of dropdownS) {
    for(currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode
    newOption.value = currCode;
    if(select.name === "from" && currCode === "USD") {
        newOption.selected = "selected"
    } else if(select.name === "to" && currCode === "INR") {
        newOption.selected = "selected"
    }
    select.append(newOption);
}
select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
})
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newSrc; 
}

btn.addEventListener("click", async(evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
const proxy = "https://cors-anywhere.herokuapp.com/";
    const URL = `${proxy}https://v6.exchangerate-api.com/v6/c48ce356208698d6888165cf/latest/${fromCurr}`;
     try {
        let response = await fetch(URL);
        let data = await response.json();

        let rate = data.conversion_rates[toCurr];
        let total = (amtVal * rate).toFixed(2);

        msg.innerText = `${amtVal} ${fromCurr} = ${total} ${toCurr}`;
    } catch (error) {
        msg.innerText = "Error fetching data.";
        console.error(error);
    }
});