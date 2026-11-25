/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value; // Error 4: Added missing '=' operator
    let mark = document.forms["gradeForm"]["mark"].value; // Error 5: Added missing '=' operator and changed ')' to ']'
    if (name === "") { // Error 6: Changed assignment '=' to comparison '==='
        alert("Name must be filled out.");
        return false;
    }
    if (isNaN(mark)) { // Error 7: Fixed spelling from 'isNan' to 'isNaN' and moved numeric check before range check
        alert("Please enter a valid numeric value.");
        return false;
    } // Error 8: Added missing closing curly brace '}'
    if (mark < 0 || mark > 100) { // Error 9: Changed '&&' to '||' because a number cannot be < 0 and > 100 simultaneously
        alert("Mark must be between 0 and 100.");
        return false;
    }
    mark = parseInt(mark); // Error 10: Added missing '=' operator
    let grade;
    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) { // Error 11: Added missing closing parenthesis ')'
        grade = "C"; // Error 12: Changed lowercase '"c"' to uppercase '"C"'
    } else {
        grade = "F"; // Error 13: Added missing '=' operator
    }
    document.getElementById("result").innerHTML = // Error 14: Changed 'getElementByID' to 'getElementById' and added '='
        name + " got grade " + grade; // Error 15: Wrapped ' got grade ' in double quotes
    document.getElementById("result").style.color = "green"; // Error 16: Changed British spelling 'colour' to 'color'
    return false; // Error 17: Changed 'return true' to 'return false' so the result stays on the page
}

function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table>";
    for (let i = 0; i < grades.length; i++) { // Error 18: Changed 'i = 1' to 'i = 0' so Grade A is included
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>"; // Error 19: Moved closing '</table>' tag outside the loop
    document.getElementById("tableContainer").innerHTML = tableHTML; // Error 20: Fixed casing from 'innerHtml' to 'innerHTML'
}

