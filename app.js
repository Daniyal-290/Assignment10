// --- Chapter 31-34 ---

// Question 1
// Display current date and time
var now = new Date();
document.write("<h2>Current Date & Time:</h2>");
document.write(now.toString() + "<br>");
document.write("<hr>");

// Question 2
// Display current month in words
var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonth = monthNames[now.getMonth()];
document.write("<h2>Current Month:</h2>");
document.write("Current month: " + currentMonth + "<br>");
document.write("<hr>");

// Question 3
// Display first 3 letters of current day
var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var currentDay = dayNames[now.getDay()];
document.write("<h2>Current Day:</h2>");
document.write("Today is " + currentDay + "<br>");
document.write("<hr>");

// Question 4
// Display "It's Fun day" if Saturday or Sunday
var dayIndex = now.getDay(); // 0 = Sunday, 6 = Saturday
document.write("<h2>Fun Day Check:</h2>");
if (dayIndex === 0 || dayIndex === 6) {
    document.write("It's Fun day<br>");
} else {
    document.write("It's a regular day.<br>");
}
document.write("<hr>");

// Question 5
// "First fifteen days" or "Last days" of the month
var currentDate = now.getDate();
document.write("<h2>Month Day Check:</h2>");
if (currentDate < 16) {
    document.write("First fifteen days of the month<br>");
} else {
    document.write("Last days of the month<br>");
}
document.write("<hr>");

// Question 6
// Minutes since midnight, Jan 1, 1970
var millis = now.getTime();
var minutes = millis / (1000 * 60);
document.write("<h2>Elapsed Time (since 1970):</h2>");
document.write("Current Date: " + now.toString() + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + millis + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minutes + "<br>");
document.write("<hr>");

// Question 7
// "Its AM" or "its PM"
var hours = now.getHours(); // 0-23
document.write("<h2>AM/PM Check:</h2>");
if (hours < 12) {
    document.write("It's AM<br>");
} else {
    document.write("It's PM<br>");
}
document.write("<hr>");

// Question 8
// Date object for the last day of the last month of 2020
var laterDate = new Date("December 31, 2020 00:00:00");
document.write("<h2>Later Date:</h2>");
document.write("Later date: " + laterDate.toString() + "<br>");
document.write("<hr>");

// Question 9
// Days past since 1st Ramadan (June 18, 2015)
var ramadanStart = new Date("June 18, 2015");
var diffMillis = now.getTime() - ramadanStart.getTime();
var diffDays = Math.floor(diffMillis / (1000 * 60 * 60 * 24));
document.write("<h2>Days Since Ramadan 2015:</h2>");
document.write(diffDays + " days have passed since 1st Ramadan, 2015<br>");
document.write("<hr>");

// Question 10
// Seconds elapsed between reference date and beginning of 2015
// Using the example's reference date, as the question is ambiguous
var referenceDate = new Date("December 5, 2015 22:50:16");
var beginningOf2015 = new Date("January 1, 2015 00:00:00");
var diffSeconds = Math.floor((referenceDate.getTime() - beginningOf2015.getTime()) / 1000);
document.write("<h2>Seconds Since Beginning of 2015 (using example date):</h2>");
document.write("On reference date " + referenceDate.toString() + ",<br>");
document.write(diffSeconds + " seconds had passed since beginning of 2015<br>");
document.write("<hr>");

// Question 11
// Reset date 1 hour ago (following example output)
var currentDate11 = new Date();
var oneHourAgo = new Date(currentDate11.getTime());
oneHourAgo.setHours(currentDate11.getHours() - 1);
document.write("<h2>Date 1 Hour Ago:</h2>");
document.write("current date: " + currentDate11.toString() + "<br>");
document.write("1 hour ago, it was " + oneHourAgo.toString() + "<br>");
document.write("<hr>");

// Question 12
// Reset date 100 years back
var currentDate12 = new Date();
var pastDate100 = new Date(currentDate12.getTime()); // Clone
pastDate100.setFullYear(currentDate12.getFullYear() - 100);
document.write("<h2>100 Years Back:</h2>");
document.write("current date: " + currentDate12.toString() + "<br>");
document.write("100 years back, it was " + pastDate100.toString() + "<br>");
document.write("<hr>");

// Question 13
// Calculate birth year from age
var age = +prompt("Q13 (31-34): What is your age?");
document.write("<h2>Birth Year Calculator:</h2>");
if (age) {
    var currentYear = new Date().getFullYear();
    var birthYear = currentYear - age;
    document.write("Your age is " + age + "<br>");
    document.write("Your birth year is " + birthYear + "<br>");
} else {
    document.write("No age entered.<br>");
}
document.write("<hr>");

// Question 14
// K-Electric Bill
var customerName = "ABC Customer";
// Using current month dynamically instead of hardcoding "February"
var billMonth = monthNames[new Date().getMonth()];
var numberOfUnits = 410;
var chargesPerUnit = 16.00;
var lateSurcharge = 350.00;

var netAmount = numberOfUnits * chargesPerUnit;
var grossAmount = netAmount + lateSurcharge;

document.write("<h2>K-Electric Bill:</h2>");
document.write("<b>Customer Name:</b> " + customerName + "<br>");
document.write("<b>Month:</b> " + billMonth + "<br>");
document.write("<b>Number of units:</b> " + numberOfUnits.toFixed(2) + "<br>");
document.write("<b>Charges per unit:</b> " + chargesPerUnit.toFixed(2) + "<br><br>");
document.write("<b>Net Amount Payable (within Due Date):</b> " + netAmount.toFixed(2) + "<br>");
document.write("<b>Late payment surcharge:</b> " + lateSurcharge.toFixed(2) + "<br>");
document.write("<b>Gross Amount Payable (after Due Date):</b> " + grossAmount.toFixed(2) + "<br>");
document.write("<hr>");