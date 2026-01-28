const countryList = {
    US:"USD",
    IN:"INR",
    GB:"GBP,",
    JP:"JPY",
    EU:"EUR",
    CA:"CAD",
    AU:"AUD",
    CN:"CNY",
    AE:"AED",
    SG:"SGD",
};

const selects = document.querySelectorAll("select");

for(let select of selects){
    for(let country in countryList){
        let option = document.createElement("option");
        option.innerText = countryList[country];
        option.value = country;
        select.append(option);
    }
    select.addEventListener("change",(evt)=>{
        changeFlag(evt.target);
    });
}

function changeFlag(element){
    let conCode = element.value;
    let newSrc = `https://flagsapi.com/${conCode}/flat/64.png`;
    let parentDiv = element.closest(".c");
    let img = parentDiv.querySelector("img");
    img.src = newSrc;
}

let resBtn = document.querySelector(".box4");
let from = document.querySelector(".c1ab select");
let to = document.querySelector(".c1bb select");

resBtn.addEventListener("click",async()=>{
    let fromCurr = countryList[from.value];
    let toCurr = countryList[to.value];
    let input = document.querySelector("input");
    if(input.value=="" || input.value<0){
        input.value=1;
    }
    url = `https://open.er-api.com/v6/latest/${fromCurr}`;
    let result = await fetch(url);
    let data = await result.json();
    let rate = data.rates[toCurr];
    console.log(rate);
    let output = document.querySelector(".box3 p");
    output.innerText = `${input.value} ${fromCurr} = ${rate*input.value} ${toCurr}`;
})
