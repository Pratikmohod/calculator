function restart(){
 window.location="index.html"
}

function addDigitorOperator(digit){
    let previous_value = document.getElementById('result').value
    let last = previous_value.charAt(previous_value.length-1)
    if ((last=="+" ||last=="-" ||last=="*"||last=="/" ||last=="**")&&
    (digit=="+" || digit=="-"|| digit=="*"||digit=="/"||digit=="**")){
        alert("Please!! Don't Wrote Two Operator ")
    }
    else{
        document.getElementById('result').value = (previous_value+digit)
    }
    
}


function calculateResult(){
    let str = document.getElementById('result').value
    document.getElementById('result').value = eval(str)
}
function eraseLastDigit(){
    let previous_value = document.getElementById('result').value
    document.getElementById('result').value =  previous_value.slice(0,previous_value.length-1)

}