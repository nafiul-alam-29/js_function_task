function count_zero(string)
{
    let count = 0;
    for(const str of string)
    {
        if(str === '0')
        {
            count++;
        }
        
    }
    return count
    
}

const result = count_zero('101101')
console.log(result)