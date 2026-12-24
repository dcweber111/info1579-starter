/*
    David Weber:
   Function and Scope - loops
    Assignment: mod 3
    Quarter: Winter
    Instructor: Song Yi
*/



"use strict";

// DO NOT MODIFY
const display = (label, value) =>
  (document.getElementById("output").innerHTML += `${label}: ${value}<br>`);
// END DO NOT MODIFY

// ADD YOUR CODE BELOW

// COURSE MODULES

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

const completedModules = [
  "Module 1",
  "Module 2",
  "Module 3"
];

// Student information
const name = "David Weber";
const totalModules = courseModules.length;
const isEnrolled = true;

// Welcome message
const welcomeMessage = `Welcome to the JavaScript course, ${name}!`;


// PART 1: PERCENT COMPLETE

// Function declaration
function calculatePercentComplete(completed, total) {
  return (completed / total) * 100;
}

const percentComplete = calculatePercentComplete(
  completedModules.length,
  courseModules.length
);

const percentRemaining = 100 - percentComplete;

// Validate the number of completed modules.
const validEntry =
  completedModules.length >= 1 &&
  completedModules.length <= totalModules;


// PART 2: STUDY HOURS

// Function declaration with a default parameter
function calculateStudyHours(modules, hoursPerModule = 6) {
  return modules * hoursPerModule;
}

const hoursPerWeek = 6;

const totalStudyHours = calculateStudyHours(
  courseModules.length
);

// Calculate daily study hours and minutes.
const dailyStudyHours = hoursPerWeek / 7;
const dailyStudyMinutes = dailyStudyHours * 60;

// Calculate adjusted study hours with one rest day.
const adjustedDailyHours = hoursPerWeek / 6;
const adjustedDailyMinutes = adjustedDailyHours * 60;


// PART 3: DISPLAY COURSE PROGRESS AND COURSE GRADE

// Function expression
const getCourseProgress = function (percentRemaining) {
  if (!validEntry) {
    return "Invalid entry.";
  } else if (percentRemaining === 0) {
    return "Finished!";
  } else if (percentRemaining >= 1 && percentRemaining < 25) {
    return "Almost Finished!";
  } else if (percentRemaining >= 25 && percentRemaining < 75) {
    return "Making Progress";
  } else if (percentRemaining >= 75 && percentRemaining <= 100) {
    return "Just Getting Started";
  } else {
    return "Invalid entry.";
  }
};

// Arrow function
const getCourseGrade = (percentComplete) => {
  if (!validEntry) {
    return "Invalid entry.";
  } else if (percentComplete >= 90 && percentComplete <= 100) {
    return "A";
  } else if (percentComplete >= 80 && percentComplete < 90) {
    return "B";
  } else if (percentComplete >= 70 && percentComplete < 80) {
    return "C";
  } else if (percentComplete >= 60 && percentComplete < 70) {
    return "D";
  } else if (percentComplete >= 0 && percentComplete < 60) {
    return "F";
  } else {
    return "Invalid entry.";
  }
};


// PART 4: DISPLAY ALL THE COURSE MODULES

// Arrow function with a for loop
const displayModules = (modules) => {
  for (let i = 0; i < modules.length; i++) {
    display(`Module ${i + 1}`, modules[i]);
  }
};


// PART 5: DISPLAY COMPLETED MODULES

// Arrow function using the rest operator
const displayCompletedModules = (...modules) => {
  return modules.join(", ");
};

// Call the function using the spread operator.
const completedModulesList = displayCompletedModules(
  ...completedModules
);


// PART 6: REFACTOR SWITCH STATEMENT

let studyDay;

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

// Arrow function containing the switch statement
const getStudyPlan = (studyDay) => {
  let studyPlan;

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

  return studyPlan;
};


// DISPLAY RESULTS

display("Welcome Message", welcomeMessage);
display("My Name", name);
display("Enrolled", isEnrolled);
display("Total Modules", totalModules);

// Display all course modules.
displayModules(courseModules);

// Display completed modules.
display("Completed Modules", completedModulesList);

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

// Display current progress using the function expression.
display("Current Progress", getCourseProgress(percentRemaining));

// Display course grade using the arrow function.
display("Course Grade", getCourseGrade(percentComplete));

// Display the study plan using the arrow function.
display("Study Day", studyDay);
display("Study Plan", getStudyPlan(studyDay));
