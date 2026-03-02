let marks=[67,13,20,72,64,80,32]
//total marks
//average
//largest mark
//lowest mark
let total=0
function sum(){
    for(let a=0;a<=6;a++){
        total=total+marks[a]
    }
    console.log("total",total)
}
sum()
//Average
function average(){
    let average=total/7
    console.log("average",average)
}
average()

//largest mark
let largest=0
function largestmark(){
    for(let a=0;a<=6;a++){
        if(marks[a]>largest){
            largest=marks[a]
        }
    }
    console.log("largest mark",largest)
}
largestmark()

//lowest mark
let least=marks[0]
function leastmark(){
    for(let a=0;a<=6;a++){
        if(marks[a]<least){
            least=marks[a]
        }
    }
    console.log("lowest mark",least)
}
leastmark()