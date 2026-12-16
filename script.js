//TODO: Include your multi-line comment header
/*
    David Weber:
    12-22-26
    Assignment: mod 2
    Quarter: Winter
    Instructor: Song Yi
*/



"use strict";

// DO NOT MODIFY
const display = (label, value) =>
  (document.getElementById("output").innerHTML += `${label}: ${value}<br>`);
// END DO NOT MODIFY

// ADD YOUR CODE BELOW

// PART 0: ARRAYS

const courseModules = [
  "Module 1",
  "Module 2",
  "Module 3",
  "Module 4",
  "Module 5",
  "Module 6",
  "Module 7",
  "Module 8",
  "Module 9",
  "Module 10"
];

let completedModules = ["Module 1", "Module 2"];

// Get the number of completed modules from the user.
completedModules = Number(
  prompt("Enter the number of completed modules (1-10): ")
);

// Student information
const name = "David Weber";
const totalModules = courseModules.length;
const isEnrolled = true;

// Welcome message
const welcomeMessage = `Welcome to the JavaScript course, ${name}!`;

// Calculate total study hours.
const hoursPerWeek = 6;
const totalStudyHours = totalModules * hoursPerWeek;

// Calculate daily study hours and minutes.
const dailyStudyHours = hoursPerWeek / 7;
const dailyStudyMinutes = dailyStudyHours * 60;

// Calculate adjusted study hours with one rest day.
const adjustedDailyHours = hoursPerWeek / 6;
const adjustedDailyMinutes = adjustedDailyHours * 60;

// Calculate course completion percentages.
const percentComplete = (completedModules / totalModules) * 100;
const percentRemaining = 100 - percentComplete;

// Validate the user's input.
const validEntry =
  Number.isInteger(completedModules) &&
  completedModules >= 1 &&
  completedModules <= totalModules;

// PART 1: WHAT'S MY CURRENT PROGRESS?

let courseProgress;

if (!validEntry) {
  courseProgress = "Invalid entry.";
} else if (percentRemaining === 0) {
  courseProgress = "Finished!";
} else if (percentRemaining >= 1 && percentRemaining < 25) {
  courseProgress = "Almost Finished!";
} else if (percentRemaining >= 25 && percentRemaining < 75) {
  courseProgress = "Making Progress";
} else if (percentRemaining >= 75 && percentRemaining <= 100) {
  courseProgress = "Just Getting Started";
} else {
  courseProgress = "Invalid entry.";
}

// PART 2: WHAT'S MY GRADE?

let courseGrade;

if (!validEntry) {
  courseGrade = "Invalid entry.";
} else if (percentComplete >= 90 && percentComplete <= 100) {
  courseGrade = "A";
} else if (percentComplete >= 80 && percentComplete < 90) {
  courseGrade = "B";
} else if (percentComplete >= 70 && percentComplete < 80) {
  courseGrade = "C";
} else if (percentComplete >= 60 && percentComplete < 70) {
  courseGrade = "D";
} else if (percentComplete >= 0 && percentComplete < 60) {
  courseGrade = "F";
} else {
  courseGrade = "Invalid entry.";
}

// PART 3: WHAT DOES MY STUDY WEEK LOOK LIKE?

let studyDay;
let studyPlan;

// Determine whether a study plan is needed.
if (percentRemaining === 0 && validEntry) {
  studyDay = "Complete";
} else {
  studyDay = prompt("Enter a day of the week: ");

  // Format the user's input for the switch statement.
  if (studyDay) {
    studyDay = studyDay.trim();
    studyDay =
      studyDay.charAt(0).toUpperCase() +
      studyDay.slice(1).toLowerCase();
  }
}

// Determine the study plan for the selected day.
switch (studyDay) {
  case "Monday":
    studyPlan = `Study for ${dailyStudyMinutes.toFixed(2)} minutes today.`;
    break;

  case "Tuesday":
    studyPlan = `Complete your lab for ${dailyStudyMinutes.toFixed(2)} minutes today.`;
    break;

  case "Wednesday":
    studyPlan = `Work on your applied programming activity for ${dailyStudyMinutes.toFixed(2)} minutes today.`;
    break;

  case "Thursday":
    studyPlan = `Review course materials for ${dailyStudyMinutes.toFixed(2)} minutes today.`;
    break;

  case "Friday":
    studyPlan = `Practice JavaScript coding for ${dailyStudyMinutes.toFixed(2)} minutes today.`;
    break;

  case "Saturday":
    studyPlan = `Review assignments for ${dailyStudyMinutes.toFixed(2)} minutes today.`;
    break;

  case "Sunday":
    studyPlan = "Rest day! Enjoy your day off.";
    break;

  case "Complete":
    studyPlan = "Course Completed!";
    break;

  default:
    studyPlan = "Invalid day entered.";
    break;
}

// DISPLAY RESULTS

display("Welcome Message", welcomeMessage);
display("My Name", name);
display("Enrolled", isEnrolled);
display("Total Modules", totalModules);
display("Total Study Hours", totalStudyHours);

display("Daily Study Hours (7 days)", dailyStudyHours.toFixed(2));
display("Daily Study Minutes (7 days)", dailyStudyMinutes.toFixed(2));

display("Daily Study Hours (with rest day)", adjustedDailyHours.toFixed(2));
display("Daily Study Minutes (with rest day)", adjustedDailyMinutes.toFixed(2));

// Display course completion percentages.
if (validEntry) {
  display("Percent Complete", `${percentComplete.toFixed(2)}%`);
  display("Percent Remaining", `${percentRemaining.toFixed(2)}%`);
} else {
  display("Percent Complete", "Invalid entry.");
  display("Percent Remaining", "Invalid entry.");
}

// Display current progress.
display("Current Progress", courseProgress);

// Display course grade.
display("Course Grade", courseGrade);

// Display the study plan.
display("Study Day", studyDay);
display("Study Plan", studyPlan);
