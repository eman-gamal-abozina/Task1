// const x="123"
// const result=Number(x)+7
// console.log(result)



// const x=0
// if(x==0 ||x==-0|| x==false || x==null || x==undefined || x=="" || x==NaN)
//     console.log("Invalid")



// for(let i=1 ;i<10;i++ ){
//     if(i%2==0)
//         continue
//     else
//         console.log(i)
// }


// const arr=[1,2,3,4,5]
// console.log(arr.filter(num=>num%2==0))

// const arr1=[1,2,3]
// const arr2=[4,5]
// const result=[...arr1,...arr2]
// console.log(result)


// const day=2
// switch (day){
//     case 1:
//         console.log("Sunday")
//         break;
//     case 2:
//         console.log("Monday")
//         break;
//     case 3:
//         console.log("Tuesday")
//         break;
//     case 4:
//         console.log("Wendsday")
//         break;
//     case 5:
//         console.log("Thursday")
//         break;
//     case 6:
//         console.log("Friday")
//         break;
//     case 7:
//         console.log("Saterday")

// }



// const arr=["eman","gamal","abozina"]
// console.log(arr.map(name=>name.length))

// const divisible_3_5=(num)=> num%3==0 && num%5==0
// console.log(divisible_3_5(15))


// const square=(num)=>num*num
// console.log(square(6))

/////dificulttt

// const destruct=({user,age})=>
//     `my name is ${user} and my age is ${age}`

// console.log(destruct({user:"eman",age:20}))



function sum(...arr){
    let result=0
    for(let i=0;i<=arr.length;i++)
        result+=i;
    return result
}
console.log(sum(1,2,3))