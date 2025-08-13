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
    else {
        return "Invalid";
    }
}

function onlyCharacter(str) {
    if (typeof (str) === "string") {
        const noSpace = str.replaceAll(" ", "");
        return noSpace.toUpperCase();
    }
    else {
        return "Invalid"
    }
}

function bestTeam(player1, player2) {
    if (typeof (player1) === "object" && typeof (player2) === "object") {
        const point1 = player1.foul + player1.cardY + player1.cardR;
        const point2 = player2.foul + player2.cardY + player2.cardR;

        if (point1 < point2) {
            return player1.name;
        }
        else if (point2 < point1) {
            return player2.name;
        }
        else if (point1 === point2) {
            return "Tie";
        }
    }
    else {
        return "Invalid";
    }
}

function isSame(arr1, arr2) {
    if (Array.isArray(arr1) && Array.isArray(arr2)) {
        if (arr1.length !== arr2.length) {
            return false;
        }

        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i] !== arr2[i]) {
                return false
            }
        }
        return true;
    }
    else {
        return "Invalid";
    }
}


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
        if (marks.length === 0) {
            finalScore = 0;
        }
        else {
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