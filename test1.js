marks=[45,23,78,90,67,54,2,11,34,56]
//total marks
//average
//largest mark
//least mark

//total
let total=0
function sum(){
    for(let a=0;a<=9;a=a+1){
       total=total+marks[a]
       console.log("total marks:",total)
    }
}
sum()

//average
function average(){
    let average=total/10
    console.log("average,",average)
}
average()

//largest mark
let largest=0
function largestmark(){
    for(let a=0;a<=9;a=a+1){
        if(marks[a]>largest)
            largest=marks[a]
    }
    console.log("largest number:",largest)
}
largestmark()

//least mark
let least=marks[0]
function leastmark(){
    for(let a=0;a<=9;a=a+1){
        if(marks[a]<least)
            least=marks[a]
    }
    console.log("least mark:",least)
}
leastmark()