// console.log("working")
 function appendtodisplay(a){
    // console.log(a)



    document.getElementById("display"). value += a
 }
//  appendtodisplay(5)
function calculate(){
    let mystr=document.getElementById("display"). value 
    let sol=(eval(mystr))
    document.getElementById("display"). value =sol

}


function allclear(){
    document.getElementById("display").value=""
}

function clearlastindex(){
    
}