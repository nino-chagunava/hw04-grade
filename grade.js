// grade.js - grade for a score from 0 to 100
let score = 100;
let grade;


if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}


const status = score >= 51 ? "passed" : "not passed";


let message;
switch (grade) {
  case "A":
     message = "Excellent"
        break;
    case "B":
        message = "Very good"
        break;
    case "C":
        message = "Good"
        break;
    case "D":
        message = "Acceptable"
        break;
    case "E":
        message = "Pass"
        break;
    case "F":
        message = "Failed"
        break;
    default:
        message = "Unknown"
}

console.log(`score | grade | status | comment |`);
console.log(`----- | ----- | ------ | ------- |`)
console.log(` ${score}  |   ${grade}   | ${status} |${message}|`)
