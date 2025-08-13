function totalFine(fare) {
    if (fare > 0) {
        if (typeof (fare) === 'number') {
            const fine = fare + fare * .2 + 30;
            return fine;
        }
        else {
            return "Invalid";
        }
    }
    else{
        return "Invalid";
    }
}

console.log(totalFine(200));
console.log(totalFine(0));
console.log(totalFine(50));
console.log(totalFine(552));
console.log(totalFine(-35));
console.log(totalFine("65"));
console.log(totalFine("Gorib tai ticket katinai"));
