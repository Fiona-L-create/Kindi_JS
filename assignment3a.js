//task 1
for(let a=1;a<=19;a=a+2){
    console.log("counter",a)
}

//task 2  ******
for(let b=10;b>0;b=b-1){
    console.log("counter",b)
}

//task 3
let numbers=[10,20,4,45,99,1]
let num= numbers[0]
for(let c=0;c<=5;c++){
    // console.log("counter",numbers[c])
    if (num<numbers[c]){
        num=numbers [c]
    }
}
console.log("largest",num)

//task 4
for(let d=1;d<=10;d+=1){
console.log("multiples",d,5*d)
}
