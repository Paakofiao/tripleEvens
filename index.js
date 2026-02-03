
const numbers = [1,3,44,22,2,5,6,66,77,100];


function sumOfTripledEvens(array)
{   
    let sum = 0;
    for (let i = 0; i < numbers.length; i++){
        if(array[i] % 2 === 0){
          //  console.log(array[i]);
            let tripledNumber = array[i]*3;
            console.log(tripledNumber);

            sum+=tripledNumber;
        }

    }
    console.log(`the sum is ${sum}`);
}


sumOfTripledEvens(numbers);