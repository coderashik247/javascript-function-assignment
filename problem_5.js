function resultReport(marks) {
    if (Array.isArray(marks)) {
        let sum = 0, pass = 0, fail = 0;
        for (let i = 0; i < marks.length; i++) {
            sum += marks[i];
            if (marks[i] > 40) {
                pass++;
            }
            else {
                fail++;
            }
        }
        let finalScore;
        if(marks.length === 0){
            finalScore =0;
        }
        else{
            finalScore = Math.round(sum / marks.length);
        }
        return {
            finalScore: finalScore,
            pass: pass,
            fail: fail
        };
    }
    else {
        return "Invalid";
    }
}

console.log(resultReport([]));
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12 ,87]));
console.log(resultReport([99]))
console.log(resultReport(100));