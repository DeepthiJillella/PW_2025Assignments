function numberType(number)
{
    let result=""
    if(number==0)
        result="zero"
    else if(number>0)
        result="positive"
    else
        result="negative"

    return result
}

let numtype=numberType(0)

console.log("number passed is of number type ::"+numtype)

numtype=numberType("0")

console.log("number passed is of number type ::"+numtype);

numtype=numberType(-500)

console.log("number passed is of number type ::"+numtype);

numtype=numberType(500)

console.log("number passed is of number type ::"+numtype);

numtype=numberType("-700")

console.log("number passed is of number type ::"+numtype);



numtype=numberType("700")

console.log("number passed is of number type ::"+numtype);

let num=0

numtype=numberType(num--)

console.log("number passed is::"+num+" of number type ::"+numtype);

numtype=numberType(num++)

console.log("number passed is::"+num+" of number type ::"+numtype);

numtype=numberType(++num)

console.log("number passed is::"+num+" of number type ::"+numtype);
