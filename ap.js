var getInput=document.getElementById("inp")

function btnclick(e){
    getInput.value += e
}

function equalTo(){
    getInput.value= eval(getInput.value)
}

function clrAll(){
    getInput.value=``
}

function clr(){
    getInput.value= getInput.value.slice(0,-1);

}