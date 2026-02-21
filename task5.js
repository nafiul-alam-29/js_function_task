function checkvalue(num)
{
    if(num%2===0){
        return "even"
    }
    else{
        return "odd"
    }
}

const value = checkvalue(3)
console.log(value)