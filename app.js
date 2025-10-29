const screen = document.getElementById("screen");
const screenTop = document.querySelector(".top");
const screenBottom = document.querySelector(".bottom");
const buttons = document.getElementById("buttons");
const buttonResult = document.getElementById("equal");
const acButtom = document.getElementById("ac");
const deleteButtom = document.getElementById("delete");


function showInScreen(button){

    if(button === "."){
        checkDot();
    }

    if("0123456789".includes(button)){
        if( screenBottom.textContent.length == 1 && screenBottom.textContent[0] === "0"){
            screenBottom.textContent = "";
        }
        //quit commas before put them
        const textWithOutCommas = quitCommas(screenBottom.textContent + button);
        screenBottom.textContent = putCommas(textWithOutCommas);
        
    }else if("+-x/".includes(button)){


        if("+-x/".includes(screenTop.textContent.at(-1)) && "0123456789.".includes(screenBottom.textContent.at(-1))){
            const result = operation(screenTop.textContent + screenBottom.textContent);
            screenTop.textContent = putCommas(new String(result)) + " " + button;
        }


        if(screenTop.textContent === "" || "0123456789".includes(screenTop.textContent.at(-1))){
            screenTop.textContent = screenBottom.textContent +" " + button;
        }else if("+-x/".includes(screenTop.textContent.at(-1))){
            screenTop.textContent = screenTop.textContent.slice(0,-1) + button;
        }
        screenBottom.textContent = "";
    }
}


//Put commas to expression
function putCommas(num){
    let newNum = "";
    let contador = 0;

    // Num length until dot found
    let realLength = num.indexOf(".") === -1? num.length : num.indexOf(".");

    for(let i=0; i<realLength;i++){

        if(((realLength-1) - contador) % 3 === 0 && contador !== realLength-1 && num[contador] !== "-"){
            newNum +=  num[contador] + ",";
            contador++;
        }else{
            newNum += num[contador];
            contador++;
        }
    }
    return newNum + num.slice(contador);

}

// Quit commas to expresion
function quitCommas(num){
    let newNum = "";

    for(let n of num){
        if(n !== ","){
            newNum+= n;
        }
    }

    return newNum;
}

function checkDot(){

    let isThereDot = false;

    for(let symbol of screenBottom.textContent){
        if(symbol === "."){
            isThereDot = true;
        }
    }

    if(isThereDot === false){
        screenBottom.textContent = screenBottom.textContent + ".";
    }

}

function checkScreen(){
    if(screenBottom.textContent.length < 1){
        screenBottom.textContent = "0";
    }
}

function operation(equation){
    let op;
    let nums= [];
    equation = quitCommas(equation);
    
    for(const symbol of equation){

        if("+-/x".includes(symbol)){
            op = symbol
        }

    }


    if(equation[0] === "-" && op === "-"){
        nums = equation.split(op);
        nums[0] = "-"+ nums[1];
        nums[1] = nums[2];
    }else{
        nums = equation.split(op);
        // Intentar arreglar el cero en el boton delete
        if(nums[0] === " "){
            nums[0] = 0;
        }
    }


    let res = 0;
    switch(op){
        case "+":
            res = parseFloat(nums[0]) + parseFloat(nums[1]);
            break;
        case "-":  
                res = parseFloat(nums[0]) - parseFloat(nums[1]);
                break;
        case "x":
            res = parseFloat(nums[0]) * parseFloat(nums[1]);
            break;
        case "/":
            res = parseFloat(nums[0]) / parseFloat(nums[1]);
            break;
                
        }
    return (new String(res)).includes(".") ? res.toFixed(2) : res;
}

buttons.addEventListener("click", (e) => {
    if(e.target.classList.contains("button")){
        showInScreen(e.target.text);
    }
});

buttonResult.addEventListener("click", () => {
    if("+-x/".includes(screenTop.textContent.at(-1)) && "0123456789.".includes(screenBottom.textContent.at(-1))){
            const result = operation(screenTop.textContent + screenBottom.textContent);
            screenTop.textContent = "";
            screenBottom.textContent = putCommas(new String(result));
        }
});

acButtom.addEventListener("click", () => {
    screenTop.textContent = "";
    screenBottom.textContent = "0";
});

deleteButtom.addEventListener("click", ()=> {

    if(screenBottom.textContent.length>=1){
        screenBottom.textContent = screenBottom.textContent.slice(0,-1);
    }

    checkScreen();
})