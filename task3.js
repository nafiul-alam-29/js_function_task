function make_avg(numbers)
{
    let sum= 0;
    for(const number of numbers)
    {
        sum = sum+number
    }
    return sum/numbers.length;
}

const array = [2,3,4,5,6]
const result = make_avg(array)
console.log(result)