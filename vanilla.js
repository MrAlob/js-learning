// ============================================================================
// 🚀 JAVASCRIPT MASTERY ADVENTURE 🚀
// ============================================================================
// Welcome to your journey to JavaScript mastery! 🎯
// 
// JavaScript is the language of the web - and SO much more! Whether you want
// to build websites, servers, mobile apps, or games, JavaScript can do it all!
// 
// This guide will transform you from beginner to confident JavaScript developer.
// Each section builds on previous concepts, getting progressively more advanced.
// 
// 💡 THE LEARNING PHILOSOPHY: THE POWER OF STRUGGLE
// 
// When learning JavaScript, **intentionally turning off AI assistance and 
// IntelliSense** for practice exercises is one of the most effective learning
// strategies. Here's why:
// 
// 1. FORCES ACTIVE RECALL
//    - Your brain creates stronger neural pathways when it has to RETRIEVE
//      information rather than recognize it
//    - Typing without autocomplete forces you to remember syntax exactly
//    - This "struggle" is where real learning happens
// 
// 2. REVEALS KNOWLEDGE GAPS
//    - When you can't complete an exercise without help, you've found exactly
//      what you need to review
//    - These gaps are often hidden when autocomplete does the work for you
//    - Identifying gaps is the first step to filling them
// 
// 3. BUILDS MUSCLE MEMORY
//    - Typing code manually (even with mistakes) builds subconscious fluency
//    - You learn to "feel" when something is wrong before you even run it
//    - Eventually, correct syntax becomes automatic
// 
// 4. DEVELOPS PROBLEM-SOLVING SKILLS
//    - Without AI suggestions, you learn to think through problems yourself
//    - You develop the ability to reason about code rather than copy solutions
//    - This is the difference between a programmer and someone who uses AI tools
// 
// 🔥 THE RECOMMENDED LEARNING CYCLE:
// 
// 1. READ the explanation carefully
// 2. STUDY the examples (don't just skim!)
// 3. DISABLE IntelliSense/Copilot (temporarily)
// 4. ATTEMPT the practice prompt yourself
// 5. STRUGGLE (this is learning!)
// 6. ENABLE IntelliSense/Copilot
// 7. CHECK your code against suggestions
// 8. UNDERSTAND the differences
// 9. TRY AGAIN from memory
// 
// How to disable IntelliSense in VS Code:
// - Temporary: Press Ctrl+Space to manually trigger only when needed
// - Settings: Ctrl+, → Search "IntelliSense" → Disable suggestion options
// - GitHub Copilot: Click Copilot icon in status bar to disable temporarily
// 
// 💡 Pro Tips for Success:
// 1. Read each explanation carefully - understanding WHY is as important as HOW
// 2. Study the examples - see patterns in real code
// 3. Complete ALL practice prompts - hands-on coding is how you truly learn
// 4. Run your code frequently: node vanilla.js
// 5. Experiment! Change values, break things, fix them - that's learning!
// 6. Don't rush - mastery takes time, and every expert was once a beginner
// 7. Use the struggle - feeling stuck is normal and necessary for growth
// 
// Remember: You're not just learning syntax, you're learning to THINK like a
// programmer. Each mistake is a lesson. Each success is a milestone. 🎉
// 
// The goal isn't perfection—it's understanding. Every mistake you make while 
// AI is off teaches you more than getting it right with AI on.
// 
// Let's begin your adventure! 🌟
// ============================================================================


// ============================================================================
// 📘 CHAPTER 1: THE FOUNDATION (Welcome to JavaScript!)
// ============================================================================
{

// ----------------------------------------------------------------------------
// 1.1 VARIABLES - STORING YOUR DATA
// ----------------------------------------------------------------------------
// 🎯 Variables are like labeled boxes that hold information!
// 
// JavaScript has THREE ways to declare variables:
// 
// 1. var (OLD way - don't use it!)
//    - Function-scoped (can leak outside blocks)
//    - Can be redeclared (confusing!)
//    - Hoisted (available before declaration - weird!)
// 
// 2. let (MODERN way - use for values that CHANGE)
//    - Block-scoped (stays inside {})
//    - Can be reassigned
//    - Cannot be redeclared in same scope
// 
// 3. const (MODERN way - use for values that DON'T change)
//    - Block-scoped
//    - CANNOT be reassigned (attempting this throws an error)
//    - Best practice: use const by default, let only when you need to reassign
// 
// 🔥 Pro Tip: Always use const unless you KNOW you need to reassign!

// Examples:
const playerName = "Murtada";      // Won't change - use const
let playerScore = 0;               // Will change - use let
let playerHealth = 100;            // Will change - use let

playerScore = 10;                  // ✅ OK - let allows reassignment
playerHealth -= 20;                // ✅ OK - shorthand for playerHealth = playerHealth - 20

// let playerName = "Bob";             // ❌ ERROR! Cannot reassign const

// Var is outdated (but you might see it in old code):
var oldStyle = "Don't use this!";  // Avoid var in modern JavaScript

// 🎮 Practice Prompt: Create variables for a superhero character:
// - heroName (const - their name doesn't change)
// - powerLevel (let - this will increase as they train)
// - isFlying (let - they can toggle this ability)
// - archNemesis (const - their main enemy)
// Then increase powerLevel by 50
// YOUR CODE HERE:




// ----------------------------------------------------------------------------
// 1.2 DATA TYPES - WHAT KIND OF DATA?
// ----------------------------------------------------------------------------
// 🎯 JavaScript has 7 primitive data types + Objects!
// 
// PRIMITIVE TYPES (immutable, stored by value):
// 
// 1. Number - integers and decimals (no separate int/float like other languages!)
//    - Examples: 42, 3.14, -17, Infinity, NaN (Not a Number)
// 
// 2. String - text wrapped in quotes (single, double, or backticks)
//    - Examples: "hello", 'world', `template literal`
// 
// 3. Boolean - true or false (logical values)
//    - Used in conditions and logic
// 
// 4. Undefined - variable declared but not assigned a value
//    - Default value of uninitialized variables
// 
// 5. Null - intentional absence of value
//    - You set this explicitly to mean "no value"
// 
// 6. Symbol - unique identifier (advanced, used in objects)
// 
// 7. BigInt - integers larger than Number can handle (very large numbers)
// 
// OBJECTS (complex types, stored by reference):
// - Objects, Arrays, Functions, Dates, etc.

// Examples:
const age = 25;                    // Number
const temperature = 98.6;          // Number (with decimal)
const infinity = Infinity;         // Number (special value)
const notANumber = NaN;           // Number (yes, NaN is type "number"!)

const greeting = "Hello, World!";  // String
const initial = 'M';              // String (single char is still a string)
const empty = "";                 // String (empty string)

const isAwesome = true;           // Boolean
const isRaining = false;          // Boolean

let futureValue;                  // Undefined (declared, not assigned)
const nothing = null;             // Null (explicitly no value)

// Check types with typeof operator:
console.log(typeof age);          // "number"
console.log(typeof greeting);     // "string"
console.log(typeof isAwesome);    // "boolean"
console.log(typeof futureValue);  // "undefined"
console.log(typeof nothing);      // "object" (historical JavaScript bug!)

// 🔥 Pro Tip: null shows as "object" due to a JavaScript quirk from 1995!

// 🎮 Practice Prompt: Create variables demonstrating EACH primitive type:
// - A number representing your favorite number
// - A string with your city name
// - A boolean indicating if it's sunny
// - An undefined variable (declare but don't assign)
// - A null variable representing "no data yet"
// Use console.log(typeof variable) to verify each type!
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 1.3 OPERATORS - PERFORMING OPERATIONS
// ----------------------------------------------------------------------------
// 🎯 Operators are symbols that perform operations on values!
// 
// ARITHMETIC OPERATORS (math operations):
// +   Addition (also concatenates strings!)
// -   Subtraction
// *   Multiplication
// /   Division
// %   Modulus (remainder after division)
// **  Exponentiation (power)
// ++  Increment (add 1)
// --  Decrement (subtract 1)
// 
// COMPARISON OPERATORS (return true/false):
// ==   Loose equality (converts types: "5" == 5 is true)
// ===  Strict equality (no conversion: "5" === 5 is false)
// !=   Loose inequality
// !==  Strict inequality
// <    Less than
// >    Greater than
// <=   Less than or equal
// >=   Greater than or equal
// 
// LOGICAL OPERATORS (combine conditions):
// &&   AND (both must be true)
// ||   OR (at least one must be true)
// !    NOT (inverts true/false)
// 
// ASSIGNMENT OPERATORS (assign values):
// =    Assign
// +=   Add and assign (x += 5 means x = x + 5)
// -=   Subtract and assign
// *=   Multiply and assign
// /=   Divide and assign

// Examples - Arithmetic:
const sum = 10 + 5;               // 15
const difference = 10 - 5;        // 5
const product = 10 * 5;           // 50
const quotient = 10 / 5;          // 2
const remainder = 10 % 3;         // 1 (10 divided by 3 is 3 remainder 1)
const power = 2 ** 3;             // 8 (2 to the power of 3)

let counter = 0;
counter++;                        // Now counter is 1
counter--;                        // Now counter is 0 again

// Examples - Comparison:
console.log(5 == "5");            // true (loose equality - converts string to number)
console.log(5 === "5");           // false (strict equality - different types)
console.log(10 > 5);              // true
console.log(10 >= 10);            // true (greater than OR equal)

// 🔥 Pro Tip: ALWAYS use === and !== (strict equality) to avoid bugs!

// Examples - Logical:
const isAdult = age >= 18;                           // true or false
const hasLicense = true;
const canDrive = isAdult && hasLicense;             // Both must be true
const isWeekend = true;
const isFreeTime = isWeekend || age < 18;           // Either can be true
const isNotRaining = !isRaining;                    // Inverts the boolean

// Examples - Assignment:
let score = 100;
score += 50;                      // score = score + 50; // Now 150
score -= 30;                      // score = score - 30; // Now 120
score *= 2;                       // score = score * 2;  // Now 240
score /= 4;                       // score = score / 4;  // Now 60

// 🎮 Practice Prompt: Create a mini calculator!
// - Declare two numbers (num1 and num2)
// - Calculate and store: sum, difference, product, quotient, remainder
// - Use comparison operators to check: if num1 > num2, if they're equal (===)
// - Use logical operators: check if num1 is positive AND num2 is positive
// - Log all results!
// YOUR CODE HERE:





// 🎉 AMAZING START! You've laid the foundation! Let's keep building! 🌱
} // End Chapter 1


// ============================================================================
// 📘 CHAPTER 2: WORKING WITH TEXT (String Power!)
// ============================================================================
{

// ----------------------------------------------------------------------------
// 2.1 STRINGS - TEXT MANIPULATION
// ----------------------------------------------------------------------------
// 🎯 Strings are sequences of characters used for text!
// 
// Three ways to create strings:
// 1. Single quotes: 'hello'
// 2. Double quotes: "hello"
// 3. Template literals (backticks): `hello`
// 
// Template literals are POWERFUL:
// - Embed variables with ${variable}
// - Create multi-line strings naturally
// - Evaluate expressions inside ${}
// 
// Common String Properties & Methods:
// - length: number of characters
// - toUpperCase(): convert to uppercase
// - toLowerCase(): convert to lowercase
// - trim(): remove whitespace from ends
// - slice(start, end): extract part of string
// - substring(start, end): similar to slice
// - includes(substring): check if contains text
// - startsWith(substring): check if starts with text
// - endsWith(substring): check if ends with text
// - indexOf(substring): find position (-1 if not found)
// - replace(old, new): replace first occurrence
// - replaceAll(old, new): replace all occurrences
// - split(separator): split into array
// - repeat(count): repeat string n times
// - charAt(index): get character at position
// 
// 🔥 Pro Tip: Strings are IMMUTABLE - methods return NEW strings!

// Examples - Basic strings:
const message1 = 'Single quotes work fine';
const message2 = "Double quotes work too";
const message3 = `Template literals are the best!`;

// String concatenation (old way):
const firstName = "Murtada";
const lastName = "Al-obaidi";
const fullName = firstName + " " + lastName;  // "Murtada Al-obaidi"

// Template literals (modern way - MUCH better!):
const greeting2 = `Hello, ${firstName} ${lastName}!`;
const calculation = `5 + 3 = ${5 + 3}`;      // Evaluates expression!

// Multi-line strings:
const poem = `Roses are red,
Violets are blue,
JavaScript is awesome,
And so are you!`;

// String methods in action:
const text = "  JavaScript is FUN!  ";
console.log(text.length);                     // 21 (includes spaces)
console.log(text.trim());                     // "JavaScript is FUN!" (no edge spaces)
console.log(text.trim().length);              // 18 (after trimming)
console.log(text.toLowerCase());              // "  javascript is fun!  "
console.log(text.toUpperCase());              // "  JAVASCRIPT IS FUN!  "
console.log(text.includes("Java"));           // true
console.log(text.includes("Python"));         // false
console.log(text.startsWith(" "));            // true (starts with space)
console.log(text.trim().startsWith("Java"));  // true (after trimming)

const email = "user@example.com";
console.log(email.split("@"));                // ["user", "example.com"]
const [username, domain] = email.split("@");  // Destructuring!

const word = "code";
console.log(word.repeat(3));                  // "codecodecode"
console.log(word.toUpperCase().repeat(2));    // "CODECODE"

// String immutability:
const original = "hello";
const modified = original.toUpperCase();      // "HELLO"
console.log(original);                        // Still "hello" - not changed!

// 🎮 Practice Prompt: Create a string bio about yourself!
// - Use template literals with at least 3 variables
// - Make it multi-line
// - Use at least 5 different string methods (uppercase, trim, includes, etc.)
// - Split a sentence into words using split()
// - Log the results showing each method's effect
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 2.2 STRING PRACTICE - REAL-WORLD SCENARIOS
// ----------------------------------------------------------------------------
// 🎯 Let's apply strings in practical situations!

// Scenario 1: Email validator (basic)
const userEmail = "  MURTADA@EXAMPLE.COM  ";
const cleanEmail = userEmail.trim().toLowerCase();
const isValidFormat = cleanEmail.includes("@") && cleanEmail.includes(".");
console.log(`Email: ${cleanEmail}, Valid format: ${isValidFormat}`);

// Scenario 2: Creating initials
const fullName2 = "Murtada Al-obaidi";
const nameParts = fullName2.split(" ");
const initials = nameParts[0][0] + nameParts[1][0];  // "MA"
console.log(`Initials: ${initials}`);

// Scenario 3: URL builder
const baseUrl = "https://api.example.com";
const endpoint = "users";
const userId = 42;
const apiUrl = `${baseUrl}/${endpoint}/${userId}`;   // "https://api.example.com/users/42"
console.log(`API URL: ${apiUrl}`);

// 🎮 Practice Prompt: Build a username generator!
// - Take a full name (first + last)
// - Create a username: first name lowercase + last name initial + random number
// - Example: "Murtada Al-obaidi" → "murtadaa123"
// - Use template literals, toLowerCase(), and string methods
// YOUR CODE HERE:





// 🎉 FANTASTIC! You're a string master! Text manipulation = UNLOCKED! ✅


} // End Chapter 2


// ============================================================================
// 📘 CHAPTER 3: LOGIC & CONTROL FLOW (Making Decisions!)
// ============================================================================
{

// ----------------------------------------------------------------------------
// 3.1 CONDITIONAL STATEMENTS - IF/ELSE
// ----------------------------------------------------------------------------
// 🎯 Conditionals let your code make decisions!
// 
// Syntax:
// if (condition) {
//   // Runs if condition is true
// } else if (anotherCondition) {
//   // Runs if first is false, this is true
// } else {
//   // Runs if all above are false
// }
// 
// Conditions evaluate to true or false (boolean)
// 
// TRUTHY values (evaluate to true):
// - Non-empty strings: "hello", "0", "false"
// - Non-zero numbers: 1, -1, 3.14
// - Objects and arrays: {}, []
// - true
// 
// FALSY values (evaluate to false):
// - false
// - 0 and -0
// - Empty string: ""
// - null
// - undefined
// - NaN
// 
// 🔥 Pro Tip: Use === for comparisons to avoid type coercion surprises!


// Examples - Simple if/else:
const testScore = 85;

if (testScore >= 90) {
  console.log("Grade: A - Excellent! 🌟");
} else if (testScore >= 80) {
  console.log("Grade: B - Great job! 👏");
} else if (testScore >= 70) {
  console.log("Grade: C - Good effort! 💪");
} else if (testScore >= 60) {
  console.log("Grade: D - Keep trying!");
} else {
  console.log("Grade: F - Study more!");
}

// Multiple conditions with logical operators:
const currentAge = 20;
const hasTicket = true;

if (currentAge >= 18 && hasTicket) {
  console.log("You can enter the concert! 🎸");
} else if (currentAge >= 18) {
  console.log("You're old enough, but need a ticket!");
} else if (hasTicket) {
  console.log("You have a ticket, but you're too young!");
} else {
  console.log("You need both: age 18+ AND a ticket!");
}

// Truthy/Falsy in action:
const userName = "Murtada";

if (userName) {  // Truthy check - any non-empty string is true
  console.log(`Welcome, ${userName}!`);
} else {
  console.log("Welcome, Guest!");
}

// 🎮 Practice Prompt: Build a weather-based activity suggester!
// - Declare variables: temperature (number), isRaining (boolean)
// - If temperature > 30 and NOT raining: suggest "Go swimming!"
// - If temperature > 20 and NOT raining: suggest "Go for a walk!"
// - If temperature > 10: suggest "Wear a jacket!"
// - If it's raining (regardless of temp): add "Take an umbrella!"
// - Otherwise: suggest "Stay home and code!"
// Use multiple if/else if/else statements with logical operators
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 3.2 TERNARY OPERATOR - SHORT IF/ELSE
// ----------------------------------------------------------------------------
// 🎯 Ternary operator is a shorthand for simple if/else!
// 
// Syntax: condition ? valueIfTrue : valueIfFalse
// 
// Perfect for simple assignments or inline conditionals
// Can be chained (but don't overdo it - readability matters!)
// 
// 🔥 Pro Tip: Use ternary for simple cases, if/else for complex logic!

// Examples:
const userAge = 22;
const status = userAge >= 18 ? "adult" : "minor";
console.log(status);  // "adult"

const points = 850;
const level = points >= 1000 ? "Gold" : points >= 500 ? "Silver" : "Bronze";
console.log(level);  // "Silver"

// Inline usage:
console.log(`You are ${userAge >= 18 ? "an adult" : "a minor"}`);

// With function calls:
const showMessage = (isLoggedIn) => {
  console.log(isLoggedIn ? "Welcome back!" : "Please log in");
};

showMessage(true);   // "Welcome back!"
showMessage(false);  // "Please log in"

// 🎮 Practice Prompt: Create a simple discount calculator!
// - Declare a price (number) and isMember (boolean)
// - Use ternary: if isMember, apply 20% discount, otherwise no discount
// - Store the final price in a variable
// - Use another ternary to create a message: "Member price: $X" or "Regular price: $X"
// - Log the message
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 3.3 SWITCH STATEMENTS - MULTIPLE SPECIFIC CONDITIONS
// ----------------------------------------------------------------------------
// 🎯 Switch is perfect when comparing ONE value against many possibilities!
// 
// Syntax:
// switch (expression) {
//   case value1:
//     // code
//     break;
//   case value2:
//     // code
//     break;
//   default:
//     // code if no match
// }
// 
// Don't forget 'break'! Without it, execution "falls through" to next case.
// Use 'default' as a catch-all (like 'else' in if/else)
// 
// 🔥 Pro Tip: Switch uses STRICT equality (===)!

// Examples:
const dayNumber = 3;

switch (dayNumber) {
  case 1:
    console.log("Monday - Fresh start! 💼");
    break;
  case 2:
    console.log("Tuesday - Keep going! 💪");
    break;
  case 3:
    console.log("Wednesday - Midweek! 🐪");
    break;
  case 4:
    console.log("Thursday - Almost there! 🎯");
    break;
  case 5:
    console.log("Friday - Weekend incoming! 🎉");
    break;
  case 6:
  case 7:  // Multiple cases can share code
    console.log("Weekend - Relax! 😎");
    break;
  default:
    console.log("Invalid day number!");
}

// Real-world: Command handler
const command = "start";

switch (command) {
  case "start":
    console.log("Starting the application...");
    break;
  case "stop":
    console.log("Stopping the application...");
    break;
  case "restart":
    console.log("Restarting the application...");
    break;
  case "status":
    console.log("Checking status...");
    break;
  default:
    console.log(`Unknown command: ${command}`);
}

// 🎮 Practice Prompt: Create a grade-to-description converter!
// - Declare a variable 'grade' with a letter grade ("A", "B", "C", "D", "F")
// - Use switch to log a description for each grade:
//   - A: "Excellent work! 🌟"
//   - B: "Great job! 👏"
//   - C: "Good effort! 💪"
//   - D: "You can do better!"
//   - F: "Need improvement!"
//   - default: "Invalid grade"
// YOUR CODE HERE:





// 🎉 EXCELLENT! You've mastered decision-making! Your code can think now! 🧠


} // End Chapter 3


// ============================================================================
// 📘 CHAPTER 4: REPETITION & LOOPS (Do It Again!)
// ============================================================================
{

// ----------------------------------------------------------------------------
// 4.1 FOR LOOPS - COUNTING AND ITERATING
// ----------------------------------------------------------------------------
// 🎯 For loops repeat code a specific number of times!
// 
// Syntax:
// for (initialization; condition; increment/decrement) {
//   // code to repeat
// }
// 
// Parts explained:
// 1. initialization: runs ONCE before loop starts (let i = 0)
// 2. condition: checked BEFORE each iteration (i < 10)
// 3. increment: runs AFTER each iteration (i++)
// 
// Loop continues while condition is true
// When condition becomes false, loop exits
// 
// 🔥 Pro Tip: 'i' stands for "index" - it's tradition, not required!

// Examples - Basic counting:
console.log("Counting up:");
for (let i = 1; i <= 5; i++) {
  console.log(`Count: ${i}`);
}
// Output: 1, 2, 3, 4, 5

console.log("Counting down:");
for (let i = 5; i >= 1; i--) {
  console.log(`Countdown: ${i}`);
}
// Output: 5, 4, 3, 2, 1

// Different increments:
console.log("Count by 2s:");
for (let i = 0; i <= 10; i += 2) {
  console.log(i);  // 0, 2, 4, 6, 8, 10
}

// Iterating through arrays (traditional way):
const colors = ["red", "green", "blue", "yellow"];
console.log("Array iteration with for loop:");
for (let i = 0; i < colors.length; i++) {
  console.log(`Color ${i + 1}: ${colors[i]}`);
}

// Nested loops (loop inside a loop):
console.log("Multiplication table (3x3):");
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
}

// 🎮 Practice Prompt: Create a star pattern generator!
// - Use a for loop to print 5 lines
// - Line 1: *
// - Line 2: **
// - Line 3: ***
// - Line 4: ****
// - Line 5: *****
// Hint: Use string repeat() method inside the loop!
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 4.2 WHILE & DO-WHILE LOOPS - CONDITION-BASED REPETITION
// ----------------------------------------------------------------------------
// 🎯 While loops repeat as long as a condition is true!
// 
// WHILE: checks condition BEFORE running (might never run)
// DO-WHILE: runs code FIRST, then checks condition (runs at least once)
// 
// Syntax:
// while (condition) {
//   // code
// }
// 
// do {
//   // code
// } while (condition);
// 
// ⚠️ Warning: Make sure condition eventually becomes false, or infinite loop!
// 
// 🔥 Pro Tip: Use for loops when you know iteration count, while for unknown!

// Examples - While loop:
let countdown = 5;
console.log("Rocket launch countdown:");
while (countdown > 0) {
  console.log(countdown);
  countdown--;
}
console.log("Blast off! 🚀");

// While loop with user input simulation:
let guess = 0;
const secretNumber = 7;
let attempts = 0;

// Simulating guesses (in real app, you'd get user input)
const guesses = [3, 5, 7];  
let guessIndex = 0;

while (guess !== secretNumber && guessIndex < guesses.length) {
  guess = guesses[guessIndex];
  attempts++;
  console.log(`Attempt ${attempts}: Guessed ${guess}`);
  guessIndex++;
}

if (guess === secretNumber) {
  console.log(`Correct! Found in ${attempts} attempts! 🎉`);
}

// Do-While example (runs at least once):
let password;
do {
  password = "abc123";  // Simulated input
  console.log("Checking password...");
  if (password.length < 6) {
    console.log("Password too short! Try again.");
    password = "longpassword123";  // Simulated retry
  }
} while (password.length < 6);

console.log("Password accepted! ✓");

// 🎮 Practice Prompt: Create a number doubler!
// - Start with a number (e.g., 1)
// - Use a while loop to double it each iteration
// - Stop when the number exceeds 1000
// - Log each doubled value
// - After loop, log how many times you doubled
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 4.3 FOR...OF & FOR...IN - MODERN ITERATION
// ----------------------------------------------------------------------------
// 🎯 Modern loops for cleaner iteration!
// 
// FOR...OF: iterates over VALUES of iterables (arrays, strings, etc.)
// FOR...IN: iterates over KEYS/INDEXES of objects
// 
// Syntax:
// for (let value of iterable) { }
// for (let key in object) { }
// 
// 🔥 Pro Tip: Use for...of for arrays (values), for...in for objects (keys)!

// Examples - for...of (arrays):
const fruits = ["apple", "banana", "cherry", "date"];

console.log("Fruits in our basket:");
for (let fruit of fruits) {
  console.log(`- ${fruit}`);
}

// for...of with strings:
const word = "CODE";
console.log("Letters:");
for (let letter of word) {
  console.log(letter);  // C, O, D, E
}

// for...of with index (using entries()):
console.log("Fruits with index:");
for (let [index, fruit] of fruits.entries()) {
  console.log(`${index + 1}. ${fruit}`);
}

// Examples - for...in (objects):
const person = {
  name: "Murtada",
  age: 36,
  city: "Baghdad",
  occupation: "Developer"
};

console.log("Person details:");
for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}

// for...in with arrays (gives indexes, not values - usually not what you want):
const numbers = [10, 20, 30];
for (let index in numbers) {
  console.log(`Index ${index}: ${numbers[index]}`);
}

// 🎮 Practice Prompt: Create an inventory system!
// - Create an object 'inventory' with item names as keys and quantities as values
//   Example: { apples: 10, bananas: 5, oranges: 8 }
// - Use for...in to iterate through and log each item and its quantity
// - Calculate and log the total number of items (sum all values)
// - Then create an array of your favorite foods
// - Use for...of to log each with "I love [food]!"
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 4.4 BREAK & CONTINUE - LOOP CONTROL
// ----------------------------------------------------------------------------
// 🎯 Control loop execution with break and continue!
// 
// BREAK: immediately exits the loop (stops completely)
// CONTINUE: skips current iteration, moves to next one
// 
// Use cases:
// - break: found what you're looking for, no need to continue
// - continue: skip certain items, but keep looping
// 
// 🔥 Pro Tip: These work in all loop types (for, while, for...of, etc.)!

// Examples - break:
console.log("Finding first number divisible by 7:");
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    console.log(`Found it: ${i}`);
    break;  // Exit loop immediately
  }
}

// Examples - continue:
console.log("Odd numbers from 1 to 10:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;  // Skip even numbers
  }
  console.log(i);  // Only logs odd numbers
}

// Real-world example: searching for item:
const products = ["laptop", "phone", "tablet", "watch", "headphones"];
const searchTerm = "tablet";
let found = false;

for (let product of products) {
  if (product === searchTerm) {
    console.log(`Found ${searchTerm}! 🎯`);
    found = true;
    break;
  }
}

if (!found) {
  console.log(`${searchTerm} not found.`);
}

// Continue with validation:
const numbers2 = [5, -2, 10, -8, 15, 0, 20];
let sum2 = 0;

console.log("Summing only positive numbers:");
for (let num of numbers2) {
  if (num <= 0) {
    console.log(`Skipping ${num} (not positive)`);
    continue;
  }
  sum2 += num;
  console.log(`Adding ${num}, sum now: ${sum2}`);
}
console.log(`Final sum: ${sum2}`);

// 🎮 Practice Prompt: Create a password validator!
// - Create an array of passwords to test
// - Loop through each password and check:
//   - If length < 6: log "Too short" and continue to next
//   - If it doesn't include a number: log "Needs number" and continue
//   - If it passes both checks: log "Valid password!" and break (found good one)
// - After loop, log whether a valid password was found
// Hint: Use regular expression /\d/ or check each character
// YOUR CODE HERE:





// 🎉 AWESOME! You've mastered loops! Repetition = NO PROBLEM! 🔄


} // End Chapter 4


// ============================================================================
// 📘 CHAPTER 5: FUNCTIONS - YOUR CODE BUILDING BLOCKS
// ============================================================================
{

// ----------------------------------------------------------------------------
// 5.1 FUNCTION DECLARATIONS - CLASSIC FUNCTIONS
// ----------------------------------------------------------------------------
// 🎯 Functions are reusable blocks of code!
// 
// Benefits:
// - Reusability: write once, use many times
// - Organization: break complex code into smaller pieces
// - Abstraction: hide complexity behind simple names
// - Testing: easier to test small functions
// 
// Syntax:
// function functionName(parameter1, parameter2) {
//   // code
//   return result;
// }
// 
// Function declarations are HOISTED (can call before definition)
// 
// 🔥 Pro Tip: Give functions descriptive verb names (calculateTotal, getUserData)!

// Examples - Basic functions:
function greet(name) {
  return `Hello, ${name}! Welcome! 👋`;
}

console.log(greet("Murtada"));  // "Hello, Murtada! Welcome! 👋"
console.log(greet("Sarah"));    // "Hello, Sarah! Welcome! 👋"

// Function with multiple parameters:
function addNumbers(a, b) {
  return a + b;
}

const result1 = addNumbers(5, 3);   // 8
const result2 = addNumbers(10, 20); // 30
console.log(`5 + 3 = ${result1}`);
console.log(`10 + 20 = ${result2}`);

// Function with no parameters:
function getRandomNumber() {
  return Math.floor(Math.random() * 100);
}

console.log(`Random: ${getRandomNumber()}`);

// Function with no return (returns undefined):
function logMessage(message) {
  console.log(`[LOG] ${message}`);
  // No return statement
}

logMessage("This is a log message");

// Multiple return points:
function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

console.log(`Score 95: Grade ${getGrade(95)}`);
console.log(`Score 75: Grade ${getGrade(75)}`);

// Functions calling other functions:
function double(n) {
  return n * 2;
}

function quadruple(n) {
  return double(double(n));
}

console.log(`Quadruple of 5: ${quadruple(5)}`);  // 20

// 🎮 Practice Prompt: Create a temperature converter!
// - Function celsiusToFahrenheit(celsius): converts C to F using formula: (C * 9/5) + 32
// - Function fahrenheitToCelsius(fahrenheit): converts F to C using: (F - 32) * 5/9
// - Function describeTemperature(celsius): returns description:
//   - Below 0: "Freezing!"
//   - 0-10: "Very cold"
//   - 10-20: "Cold"
//   - 20-30: "Pleasant"
//   - Above 30: "Hot!"
// - Test all three functions with various values
// YOUR CODE HERE:






// ----------------------------------------------------------------------------
// 5.2 FUNCTION EXPRESSIONS & ARROW FUNCTIONS - MODERN STYLE
// ----------------------------------------------------------------------------
// 🎯 Functions can be assigned to variables!
// 
// Function Expression: const func = function() {};
// Arrow Function: const func = () => {};
// 
// Arrow functions benefits:
// - Shorter syntax
// - Implicit return for single expressions
// - Different 'this' behavior (advanced topic)
// 
// Syntax variations:
// () => expression          // No params, single expression
// (param) => expression     // One param, single expression
// param => expression       // One param, parentheses optional
// (a, b) => expression      // Multiple params
// (a, b) => { statements }  // Multiple statements (explicit return needed)
// 
// 🔥 Pro Tip: Arrow functions are NOT hoisted - define before use!

// Examples - Function expressions:
const multiply = function(a, b) {
  return a * b;
};

console.log(multiply(4, 5));  // 20

// Arrow function - full syntax:
const divide = (a, b) => {
  if (b === 0) {
    return "Cannot divide by zero!";
  }
  return a / b;
};

console.log(divide(10, 2));  // 5

// Arrow function - concise syntax (implicit return):
const square = (n) => n * n;
const cube = n => n * n * n;        // Single param - parentheses optional
const sayHi = () => "Hi there!";     // No params

console.log(square(5));    // 25
console.log(cube(3));      // 27
console.log(sayHi());      // "Hi there!"

// Arrow functions with array methods (perfect combo!):
const numbers3 = [1, 2, 3, 4, 5];
const doubled = numbers3.map(n => n * 2);
const evens = numbers3.filter(n => n % 2 === 0);
const sum3 = numbers3.reduce((acc, n) => acc + n, 0);

console.log("Doubled:", doubled);  // [2, 4, 6, 8, 10]
console.log("Evens:", evens);      // [2, 4]
console.log("Sum:", sum3);         // 15

// 🎮 Practice Prompt: Create arrow functions for common operations!
// - 'isEven': takes number, returns true if even
// - 'getFirstLetter': takes string, returns first character uppercase
// - 'createGreeting': takes name and optional greeting (default "Hello"), returns greeting message
// - 'calculateArea': takes width and height, returns area
// Test each function with various inputs!
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 5.3 DEFAULT PARAMETERS & REST PARAMETERS
// ----------------------------------------------------------------------------
// 🎯 Make functions more flexible!
// 
// DEFAULT PARAMETERS: provide fallback values if argument not provided
// REST PARAMETERS: collect multiple arguments into an array
// 
// Syntax:
// function func(param = defaultValue) { }
// function func(...restParams) { }
// 
// 🔥 Pro Tip: Rest parameter must be last parameter!

// Examples - Default parameters:
function greetUser(name = "Guest", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

console.log(greetUser());                    // "Hello, Guest!"
console.log(greetUser("Murtada"));           // "Hello, Murtada!"
console.log(greetUser("Sarah", "Hi"));       // "Hi, Sarah!"

// With arrow functions:
const calculatePrice = (price, tax = 0.1) => price + (price * tax);

console.log(calculatePrice(100));      // 110 (10% tax)
console.log(calculatePrice(100, 0.15)); // 115 (15% tax)

// Examples - Rest parameters (collect arguments):
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3));           // 6
console.log(sum(1, 2, 3, 4, 5));     // 15
console.log(sum(10));                // 10

// Rest with other parameters (rest must be last):
function introduce(greeting, ...names) {
  return `${greeting} ${names.join(", ")}!`;
}

console.log(introduce("Hello", "Alice", "Bob", "Charlie"));
// "Hello Alice, Bob, Charlie!"

// Real-world: flexible logger
function log(level, ...messages) {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] [${level}] ${messages.join(" ")}`);
}

log("INFO", "Server", "started", "successfully");
log("ERROR", "Database", "connection", "failed");

// 🎮 Practice Prompt: Create useful utility functions!
// - 'getMax': uses rest parameters, returns largest number from any amount of arguments
// - 'formatName': takes firstName, lastName, and optional title (default "Mr/Ms"), returns formatted name
// - 'createList': uses rest parameters, creates HTML-style list string from items
//   Example: createList("apple", "banana") → "- apple\n- banana"
// YOUR CODE HERE:





// 🎉 BRILLIANT! Functions are your superpower now! Code reusability FTW! 🎯


} // End Chapter 5


// ============================================================================
// 📘 CHAPTER 6: ARRAYS - ORGANIZING YOUR DATA
// ============================================================================
{

// ----------------------------------------------------------------------------
// 6.1 ARRAY BASICS - WORKING WITH LISTS
// ----------------------------------------------------------------------------
// 🎯 Arrays are ordered collections that can hold any type of data!
// 
// Create arrays:
// - Literal: [item1, item2, item3]
// - Constructor: new Array() (rarely used)
// 
// Access elements: array[index] (zero-based indexing)
// Modify: array[index] = newValue
// 
// Common properties/methods:
// - length: number of elements
// - push(): add to end
// - pop(): remove from end
// - unshift(): add to beginning
// - shift(): remove from beginning
// - indexOf(): find index of element
// - includes(): check if element exists
// - slice(): extract portion (doesn't modify original)
// - splice(): add/remove elements (modifies original)
// - reverse(): reverse order (modifies original)
// - sort(): sort elements (modifies original)
// - join(): convert to string
// 
// 🔥 Pro Tip: Arrays can hold mixed types, but usually better to keep them homogeneous!

// Examples - Creating and accessing:
const colors = ["red", "green", "blue", "yellow"];
console.log(colors[0]);       // "red" (first element)
console.log(colors[2]);       // "blue" (third element)
console.log(colors.length);   // 4
console.log(colors[colors.length - 1]); // "yellow" (last element)

// Modifying arrays:
colors[1] = "purple";         // Change "green" to "purple"
console.log(colors);          // ["red", "purple", "blue", "yellow"]

// Adding/removing elements:
const todos = ["code", "eat", "sleep"];

todos.push("repeat");         // Add to end: ["code", "eat", "sleep", "repeat"]
console.log(todos);

const lastTodo = todos.pop(); // Remove from end: "repeat"
console.log(lastTodo);
console.log(todos);           // ["code", "eat", "sleep"]

todos.unshift("wake up");     // Add to beginning
console.log(todos);           // ["wake up", "code", "eat", "sleep"]

const firstTodo = todos.shift(); // Remove from beginning: "wake up"
console.log(todos);           // ["code", "eat", "sleep"]

// Finding elements:
const numbers4 = [10, 20, 30, 40, 50];
console.log(numbers4.indexOf(30));      // 2 (index where 30 is found)
console.log(numbers4.indexOf(100));     // -1 (not found)
console.log(numbers4.includes(40));     // true
console.log(numbers4.includes(100));    // false

// Slice (extract portion - doesn't modify original):
const allFruits = ["apple", "banana", "cherry", "date", "elderberry"];
const someFruits = allFruits.slice(1, 4);  // From index 1 to 3 (end not included)
console.log(someFruits);      // ["banana", "cherry", "date"]
console.log(allFruits);       // Still all 5 fruits - not modified!

// Splice (add/remove - modifies original):
const letters = ["a", "b", "c", "d", "e"];
const removed = letters.splice(2, 2);  // From index 2, remove 2 elements
console.log(removed);         // ["c", "d"]
console.log(letters);         // ["a", "b", "e"] - modified!

letters.splice(1, 0, "x", "y"); // At index 1, remove 0, add "x" and "y"
console.log(letters);         // ["a", "x", "y", "b", "e"]

// Joining arrays:
const tags = ["javascript", "coding", "web"];
const hashTags = tags.join(" #");
console.log("#" + hashTags);  // "#javascript #coding #web"

// 🎮 Practice Prompt: Create a shopping cart system!
// - Create an empty array 'cart'
// - Add 3 items using push()
// - Remove the last item using pop()
// - Add an item to the beginning using unshift()
// - Check if cart includes "apple"
// - Get the index of a specific item
// - Create a copy of cart using slice()
// - Log everything to see the results!
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 6.2 ARRAY ITERATION - PROCESSING EVERY ELEMENT
// ----------------------------------------------------------------------------
// 🎯 Multiple ways to loop through arrays!
// 
// Methods:
// - for loop: traditional, full control
// - for...of: modern, clean syntax for values
// - forEach(): built-in method, executes function for each element
// 
// forEach syntax: array.forEach((element, index, array) => {})
// - element: current item
// - index: current position (optional)
// - array: the full array (optional)
// 
// 🔥 Pro Tip: forEach is great for side effects, but can't break/return early!

// Examples - Traditional for loop:
const scores = [85, 92, 78, 95, 88];

console.log("Scores (for loop):");
for (let i = 0; i < scores.length; i++) {
  console.log(`Score ${i + 1}: ${scores[i]}`);
}

// for...of (modern, clean):
console.log("Scores (for...of):");
for (let score of scores) {
  console.log(score);
}

// forEach method:
console.log("Scores (forEach):");
scores.forEach((score, index) => {
  console.log(`Score ${index + 1}: ${score}`);
});

// forEach with operations:
let total = 0;
scores.forEach(score => {
  total += score;
});
const average = total / scores.length;
console.log(`Average score: ${average}`);

// Real-world example: processing user list
const users = ["Alice", "Bob", "Charlie", "Diana"];

users.forEach((user, index) => {
  console.log(`${index + 1}. Welcome, ${user}!`);
});

// 🎮 Practice Prompt: Create a grade processor!
// - Create an array of test scores (at least 5 numbers)
// - Use forEach to:
//   1. Log each score with its letter grade (A, B, C, D, F)
//   2. Count how many scores are passing (>= 60)
//   3. Find the total sum
// - Calculate and log the average
// - Log the pass rate (percentage of passing scores)
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 6.3 ARRAY TRANSFORMATION - MAP, FILTER, REDUCE
// ----------------------------------------------------------------------------
// 🎯 Functional programming methods - transform data without mutations!
// 
// MAP: Transform each element, returns new array of same length
// - Syntax: array.map(element => newElement)
// - Use: converting, formatting, extracting properties
// 
// FILTER: Keep only elements that pass test, returns new array (possibly shorter)
// - Syntax: array.filter(element => boolean)
// - Use: finding, selecting, removing unwanted items
// 
// REDUCE: Accumulate array into single value
// - Syntax: array.reduce((accumulator, element) => newAccumulator, initialValue)
// - Use: summing, counting, grouping, transforming to object
// 
// 🔥 Pro Tip: These methods DON'T modify the original array!

// Examples - MAP (transform each element):
const prices = [19.99, 29.99, 39.99, 49.99];

// Add currency:
const priceStrings = prices.map(price => `$${price.toFixed(2)}`);
console.log(priceStrings);  // ["$19.99", "$29.99", "$39.99", "$49.99"]

// Apply discount:
const discountedPrices = prices.map(price => price * 0.8);  // 20% off
console.log(discountedPrices);  // [15.992, 23.992, 31.992, 39.992]

// Extract property from objects:
const products = [
  { name: "Laptop", price: 999 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 75 }
];

const productNames = products.map(product => product.name);
console.log(productNames);  // ["Laptop", "Mouse", "Keyboard"]

// Examples - FILTER (select elements):
const allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = allNumbers.filter(num => num % 2 === 0);
console.log(evenNumbers);  // [2, 4, 6, 8, 10]

const largeNumbers = allNumbers.filter(num => num > 5);
console.log(largeNumbers);  // [6, 7, 8, 9, 10]

// Filter objects:
const expensiveProducts = products.filter(product => product.price > 50);
console.log(expensiveProducts);
// [{ name: "Laptop", price: 999 }, { name: "Keyboard", price: 75 }]

// Examples - REDUCE (accumulate to single value):
const orderPrices = [10, 20, 30, 40];

// Sum:
const orderTotal = orderPrices.reduce((total, price) => total + price, 0);
console.log(`Total: $${orderTotal}`);  // 100

// Max value:
const maxPrice = orderPrices.reduce((max, price) => price > max ? price : max, 0);
console.log(`Max: $${maxPrice}`);  // 40

// Count occurrences:
const fruits2 = ["apple", "banana", "apple", "cherry", "banana", "apple"];
const fruitCount = fruits2.reduce((count, fruit) => {
  count[fruit] = (count[fruit] || 0) + 1;
  return count;
}, {});
console.log(fruitCount);  // { apple: 3, banana: 2, cherry: 1 }

// Chaining methods (powerful combination!):
const studentScores = [45, 67, 89, 92, 55, 78, 95, 42, 88];

const passingAverage = studentScores
  .filter(score => score >= 60)  // Only passing scores
  .map(score => score + 5)       // Bonus points
  .reduce((sum, score) => sum + score, 0) / studentScores.filter(s => s >= 60).length;

console.log(`Passing average (with bonus): ${passingAverage.toFixed(2)}`);

// 🎮 Practice Prompt: E-commerce data processing!
// - Create an array of products with name, price, and inStock (boolean)
// - Use MAP to add a 'discountPrice' property (10% off)
// - Use FILTER to get only in-stock products
// - Use REDUCE to calculate total inventory value
// - Chain methods: get in-stock items, apply discount, calculate total
// - Log all results!
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 6.4 MORE ARRAY METHODS - FIND, SOME, EVERY, SORT
// ----------------------------------------------------------------------------
// 🎯 Additional powerful array methods!
// 
// FIND: Returns FIRST element that matches condition (or undefined)
// SOME: Returns true if ANY element matches condition
// EVERY: Returns true if ALL elements match condition
// SORT: Sorts array IN PLACE (modifies original!)
// 
// 🔥 Pro Tip: sort() converts elements to strings by default - use compare function for numbers!

// Examples - FIND:
const people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 }
];

const found = people.find(person => person.age > 28);
console.log(found);  // { name: "Bob", age: 30 } - first match

const notFound = people.find(person => person.age > 40);
console.log(notFound);  // undefined

// Examples - SOME (at least one):
const ages = [15, 17, 22, 19];

const hasAdult = ages.some(age => age >= 18);
console.log(`Has adult: ${hasAdult}`);  // true

const allMinors = ages.some(age => age < 13);
console.log(`Has child: ${allMinors}`);  // false

// Examples - EVERY (all must match):
const allAdults = ages.every(age => age >= 18);
console.log(`All adults: ${allAdults}`);  // false

const allTeens = ages.every(age => age >= 10);
console.log(`All over 10: ${allTeens}`);  // true

// Examples - SORT:
const words = ["banana", "apple", "cherry", "date"];
words.sort();  // Alphabetical (modifies original!)
console.log(words);  // ["apple", "banana", "cherry", "date"]

// Sorting numbers (needs compare function):
const nums = [10, 5, 40, 25, 1000, 1];

nums.sort();  // ❌ WRONG! Treats as strings: [1, 10, 1000, 25, 40, 5]
console.log("String sort:", nums);

const nums2 = [10, 5, 40, 25, 1000, 1];
nums2.sort((a, b) => a - b);  // ✅ CORRECT! Numeric sort
console.log("Numeric sort:", nums2);  // [1, 5, 10, 25, 40, 1000]

// Sort descending:
const nums3 = [10, 5, 40, 25, 1000, 1];
nums3.sort((a, b) => b - a);
console.log("Descending:", nums3);  // [1000, 40, 25, 10, 5, 1]

// Sort objects:
const players = [
  { name: "Alice", score: 85 },
  { name: "Bob", score: 92 },
  { name: "Charlie", score: 78 }
];

players.sort((a, b) => b.score - a.score);  // Sort by score descending
console.log("Leaderboard:");
players.forEach((player, index) => {
  console.log(`${index + 1}. ${player.name}: ${player.score}`);
});

// 🎮 Practice Prompt: Build a user search & filter system!
// - Create an array of user objects: { id, name, age, isActive }
// - Use FIND to get user by ID
// - Use SOME to check if any user is under 18
// - Use EVERY to check if all users are active
// - Use SORT to order users by age
// - Log all results!
// YOUR CODE HERE:





// 🎉 SPECTACULAR! Arrays are your playground now! Data manipulation master! 📊


} // End Chapter 6


// ============================================================================
// 📘 CHAPTER 7: OBJECTS - STRUCTURING COMPLEX DATA
// ============================================================================
{

// ----------------------------------------------------------------------------
// 7.1 OBJECT BASICS - KEY-VALUE PAIRS
// ----------------------------------------------------------------------------
// 🎯 Objects store data in key-value pairs (properties)!
// 
// Create objects:
// - Literal: { key: value }
// - Constructor: new Object() (rarely used)
// 
// Access properties:
// - Dot notation: object.property
// - Bracket notation: object["property"]
// 
// Objects can contain:
// - Any data type as values
// - Methods (functions as properties)
// - Nested objects
// - Arrays
// 
// 🔥 Pro Tip: Use dot notation when possible, brackets for dynamic keys!

// Examples - Creating and accessing:
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2024,
  isElectric: false,
  features: ["GPS", "Bluetooth", "Backup Camera"]
};

console.log(car.brand);         // "Toyota" (dot notation)
console.log(car["model"]);      // "Camry" (bracket notation)
console.log(car.features[0]);   // "GPS"

// Adding/modifying properties:
car.color = "blue";             // Add new property
car.year = 2025;                // Modify existing
console.log(car);

// Deleting properties:
delete car.isElectric;
console.log(car);

// Methods (functions in objects):
const calculator = {
  add: function(a, b) {
    return a + b;
  },
  subtract: function(a, b) {
    return a - b;
  },
  // Shorthand method syntax (ES6+):
  multiply(a, b) {
    return a * b;
  }
};

console.log(calculator.add(5, 3));       // 8
console.log(calculator.multiply(4, 7));  // 28

// Using 'this' keyword:
const person2 = {
  firstName: "Murtada",
  lastName: "Al-obaidi",
  age: 36,
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  haveBirthday() {
    this.age++;
    return `Happy birthday! Now ${this.age} years old!`;
  }
};

console.log(person2.getFullName());  // "Murtada Al-obaidi"
console.log(person2.haveBirthday()); // Age increases!
console.log(person2.age);            // 37

// Nested objects:
const company = {
  name: "TechCorp",
  founded: 2020,
  address: {
    street: "123 Main St",
    city: "Baghdad",
    country: "Iraq"
  },
  employees: [
    { name: "Alice", role: "Developer" },
    { name: "Bob", role: "Designer" }
  ]
};

console.log(company.address.city);        // "Baghdad"
console.log(company.employees[0].name);   // "Alice"

// 🎮 Practice Prompt: Create a personal profile object!
// - Properties: name, age, email, hobbies (array), address (nested object)
// - Methods: introduce() - returns introduction string
//           addHobby(hobby) - adds a hobby to the array
// - Test all properties and methods
// - Modify some properties
// - Log the entire object
// YOUR CODE HERE:







// ----------------------------------------------------------------------------
// 7.2 OBJECT METHODS - WORKING WITH OBJECTS
// ----------------------------------------------------------------------------
// 🎯 Built-in methods to work with objects!
// 
// Object.keys(obj): Returns array of property names
// Object.values(obj): Returns array of property values
// Object.entries(obj): Returns array of [key, value] pairs
// Object.assign(target, ...sources): Copies properties (shallow)
// Object.freeze(obj): Prevents modifications
// Object.seal(obj): Prevents adding/removing properties
// 
// 🔥 Pro Tip: These methods are perfect for iterating over objects!

// Examples - Object.keys, values, entries:
const user = {
  username: "murtada_dev",
  email: "murtada@example.com",
  age: 36,
  isActive: true
};

const keys = Object.keys(user);
console.log("Keys:", keys);  // ["username", "email", "age", "isActive"]

const values = Object.values(user);
console.log("Values:", values);  // ["murtada_dev", "murtada@example.com", 36, true]

const entries = Object.entries(user);
console.log("Entries:", entries);
// [["username", "murtada_dev"], ["email", "murtada@example.com"], ...]

// Iterating over object:
console.log("User details:");
Object.entries(user).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});

// Examples - Object.assign (merging objects):
const defaults = { theme: "light", fontSize: 14, notifications: true };
const userPrefs = { fontSize: 16, language: "en" };

const settings = Object.assign({}, defaults, userPrefs);
// Creates new object with defaults, then overwrites with userPrefs
console.log(settings);
// { theme: "light", fontSize: 16, notifications: true, language: "en" }

// Modern way - spread operator (preferred):
const settings2 = { ...defaults, ...userPrefs };
console.log(settings2);  // Same result as above

// Examples - Object.freeze (immutable):
const config = Object.freeze({
  apiUrl: "https://api.example.com",
  timeout: 5000
});

// config.apiUrl = "different";  // ❌ Silently fails (or throws error in strict mode)
// config.newProp = "test";      // ❌ Cannot add properties
console.log(config);  // Unchanged

// 🎮 Practice Prompt: Build a product inventory analyzer!
// - Create an object with product names as keys, quantities as values
// - Use Object.keys() to get all product names
// - Use Object.values() to get all quantities
// - Calculate total inventory (sum of all quantities)
// - Find the product with highest quantity
// - Convert to an array of objects with {name, quantity} using Object.entries()
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 7.3 DESTRUCTURING - EXTRACTING DATA ELEGANTLY
// ----------------------------------------------------------------------------
// 🎯 Destructuring unpacks values from objects/arrays into variables!
// 
// Object destructuring: const { prop1, prop2 } = object;
// Array destructuring: const [item1, item2] = array;
// 
// Benefits:
// - Cleaner code
// - Easy default values
// - Rename variables
// - Extract nested values
// 
// 🔥 Pro Tip: Destructuring is everywhere in modern JavaScript!

// Examples - Object destructuring:
const product = {
  id: 101,
  name: "Laptop",
  price: 999,
  brand: "Dell",
  inStock: true
};

// Extract properties:
const { name, price, brand } = product;
console.log(name);   // "Laptop"
console.log(price);  // 999
console.log(brand);  // "Dell"

// Rename variables:
const { name: productName, price: productPrice } = product;
console.log(productName);   // "Laptop"
console.log(productPrice);  // 999

// Default values:
const { discount = 0, shipping = 10 } = product;
console.log(discount);   // 0 (default, not in object)
console.log(shipping);   // 10 (default, not in object)

// Nested destructuring:
const order = {
  orderId: 12345,
  customer: {
    name: "Murtada",
    email: "murtada@example.com"
  },
  items: ["laptop", "mouse"]
};

const { 
  orderId,
  customer: { name: customerName, email },
  items: [firstItem]
} = order;

console.log(orderId);        // 12345
console.log(customerName);   // "Murtada"
console.log(email);          // "murtada@example.com"
console.log(firstItem);      // "laptop"

// Examples - Array destructuring:
const coordinates = [10, 20, 30];
const [x, y, z] = coordinates;
console.log(x);  // 10
console.log(y);  // 20
console.log(z);  // 30

// Skip elements:
const numbers5 = [1, 2, 3, 4, 5];
const [first, , third, , fifth] = numbers5;
console.log(first, third, fifth);  // 1 3 5

// Rest in destructuring:
const [head, ...tail] = numbers5;
console.log(head);  // 1
console.log(tail);  // [2, 3, 4, 5]

// Destructuring in function parameters:
function displayUser({ username, email, age = 18 }) {
  console.log(`User: ${username}, Email: ${email}, Age: ${age}`);
}

displayUser({ username: "murtada_dev", email: "m@ex.com" });
// User: murtada_dev, Email: m@ex.com, Age: 18 (default)

// 🎮 Practice Prompt: Work with complex data structures!
// - Create a nested object representing a book:
//   { title, author: { firstName, lastName }, year, ratings: [5, 4, 5, 3] }
// - Use destructuring to extract: title, author's firstName and lastName, first rating
// - Rename lastName to surname while destructuring
// - Use rest operator to get all ratings except the first
// - Create a function that takes the book object and uses parameter destructuring
// - Log all extracted values
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 7.4 SPREAD OPERATOR - EXPANDING COLLECTIONS
// ----------------------------------------------------------------------------
// 🎯 Spread operator (...) expands arrays/objects!
// 
// Use cases:
// - Copy arrays/objects (shallow copy)
// - Combine arrays/objects
// - Pass array elements as function arguments
// - Convert iterables to arrays
// 
// 🔥 Pro Tip: Spread creates shallow copies - nested objects are still referenced!

// Examples - Spread with arrays:
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combine arrays:
const combined = [...arr1, ...arr2];
console.log(combined);  // [1, 2, 3, 4, 5, 6]

// Copy array:
const original2 = [1, 2, 3];
const copy = [...original2];
copy.push(4);
console.log(original2);  // [1, 2, 3] - not affected
console.log(copy);       // [1, 2, 3, 4]

// Insert elements:
const numbers6 = [1, 2, 5];
const numbers7 = [1, 2, ...arr1, 5];  // [1, 2, 1, 2, 3, 5]

// Function arguments:
const nums4 = [5, 12, 8, 3, 20];
console.log(Math.max(...nums4));  // 20 (spread array into arguments)

// Examples - Spread with objects:
const person3 = { name: "Murtada", age: 36 };
const employee = { ...person3, jobTitle: "Developer", company: "TechCorp" };
console.log(employee);
// { name: "Murtada", age: 36, jobTitle: "Developer", company: "TechCorp" }

// Override properties:
const person4 = { name: "Alice", age: 25, city: "NYC" };
const updated = { ...person4, age: 26, country: "USA" };
console.log(updated);
// { name: "Alice", age: 26, city: "NYC", country: "USA" }

// Merge multiple objects:
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const obj3 = { e: 5 };
const merged = { ...obj1, ...obj2, ...obj3 };
console.log(merged);  // { a: 1, b: 2, c: 3, d: 4, e: 5 }

// Real-world: Update state (React-style):
const state = {
  user: { name: "Murtada", isLoggedIn: false },
  cart: []
};

// Update nested property immutably:
const newState = {
  ...state,
  user: { ...state.user, isLoggedIn: true }
};

console.log(state.user.isLoggedIn);     // false (original unchanged)
console.log(newState.user.isLoggedIn);  // true (new state updated)

// 🎮 Practice Prompt: Build a profile updater!
// - Create a user profile object with name, age, email, preferences: {theme, lang}
// - Create a copy using spread
// - Update the copy's age without affecting original
// - Merge user with new data {city: "Baghdad", preferences: {theme: "dark"}}
// - Create an array of numbers, then:
//   - Make a copy and add elements to it
//   - Create a new array by combining it with another array
//   - Find max value using Math.max with spread
// - Log everything to verify!
// YOUR CODE HERE:





// 🎉 MAGNIFICENT! Objects and data structures are your forte now! 🏗️


} // End Chapter 7


// ============================================================================
// 📘 CHAPTER 8: CLASSES - OBJECT-ORIENTED PROGRAMMING
// ============================================================================
{

// ----------------------------------------------------------------------------
// 8.1 CLASSES - BLUEPRINTS FOR OBJECTS
// ----------------------------------------------------------------------------
// 🎯 Classes are templates for creating objects with shared structure!
// 
// Syntax:
// class ClassName {
//   constructor(params) { }  // Initialize
//   method() { }             // Instance method
//   static method() { }      // Class method
// }
// 
// Benefits:
// - Organize related data and behavior
// - Create multiple similar objects easily
// - Inheritance (extend functionality)
// - Encapsulation (group data with methods)
// 
// 🔥 Pro Tip: Class names should be PascalCase (capital first letter)!

// Examples - Basic class:
class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  introduce() {
    return `Hi, I'm ${this.firstName} ${this.lastName}, ${this.age} years old.`;
  }

  haveBirthday() {
    this.age++;
    return `Happy birthday! Now ${this.age}!`;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

// Create instances:
const person5 = new Person("Murtada", "Al-obaidi", 36);
const person6 = new Person("Sarah", "Smith", 28);

console.log(person5.introduce());
console.log(person5.haveBirthday());
console.log(person6.introduce());

// More complex example:
class BankAccount {
  constructor(accountHolder, initialBalance = 0) {
    this.accountHolder = accountHolder;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    if (amount <= 0) {
      return "Amount must be positive!";
    }
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount, date: new Date() });
    return `Deposited $${amount}. New balance: $${this.balance}`;
  }

  withdraw(amount) {
    if (amount <= 0) {
      return "Amount must be positive!";
    }
    if (amount > this.balance) {
      return "Insufficient funds!";
    }
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount, date: new Date() });
    return `Withdrawn $${amount}. New balance: $${this.balance}`;
  }

  getBalance() {
    return `Current balance: $${this.balance}`;
  }

  getTransactionHistory() {
    return this.transactions;
  }
}

const account = new BankAccount("Murtada", 1000);
console.log(account.deposit(500));
console.log(account.withdraw(200));
console.log(account.getBalance());
console.log("Transactions:", account.getTransactionHistory());

// 🎮 Practice Prompt: Create a Product class!
// - Properties: name, price, quantity, category
// - Constructor to initialize all properties
// - Methods:
//   - sell(amount): reduces quantity, returns total price or error if not enough stock
//   - restock(amount): adds to quantity
//   - getInfo(): returns formatted string with all product info
//   - applyDiscount(percentage): reduces price by percentage
// - Create 2-3 product instances and test all methods
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 8.2 INHERITANCE - EXTENDING CLASSES
// ----------------------------------------------------------------------------
// 🎯 Classes can inherit from other classes using 'extends'!
// 
// Child class inherits:
// - All properties from parent
// - All methods from parent
// - Can override methods
// - Can add new methods/properties
// 
// Use 'super' to:
// - Call parent constructor
// - Call parent methods
// 
// 🔥 Pro Tip: Use inheritance for "is-a" relationships (Car IS-A Vehicle)!

// Examples:
class Vehicle {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.mileage = 0;
  }

  drive(miles) {
    this.mileage += miles;
    return `Drove ${miles} miles. Total mileage: ${this.mileage}`;
  }

  getInfo() {
    return `${this.year} ${this.brand} ${this.model}`;
  }
}

class Car extends Vehicle {
  constructor(brand, model, year, numDoors) {
    super(brand, model, year);  // Call parent constructor
    this.numDoors = numDoors;
  }

  // Override parent method:
  getInfo() {
    return `${super.getInfo()} (${this.numDoors} doors)`;
  }

  // New method specific to Car:
  honk() {
    return "Beep beep! 🚗";
  }
}

class Motorcycle extends Vehicle {
  constructor(brand, model, year, hasSidecar = false) {
    super(brand, model, year);
    this.hasSidecar = hasSidecar;
  }

  getInfo() {
    const sidecar = this.hasSidecar ? "with sidecar" : "no sidecar";
    return `${super.getInfo()} (${sidecar})`;
  }

  wheelie() {
    return "Doing a wheelie! 🏍️";
  }
}

const myCar = new Car("Toyota", "Camry", 2024, 4);
const myBike = new Motorcycle("Harley", "Sportster", 2023, false);

console.log(myCar.getInfo());
console.log(myCar.drive(50));
console.log(myCar.honk());

console.log(myBike.getInfo());
console.log(myBike.drive(30));
console.log(myBike.wheelie());

// Real-world: User hierarchy
class User {
  constructor(username, email) {
    this.username = username;
    this.email = email;
    this.createdAt = new Date();
  }

  login() {
    return `${this.username} logged in`;
  }
}

class Admin extends User {
  constructor(username, email, permissions) {
    super(username, email);
    this.permissions = permissions;
  }

  deleteUser(user) {
    return `Admin ${this.username} deleted user ${user}`;
  }
}

class Moderator extends User {
  constructor(username, email, category) {
    super(username, email);
    this.category = category;
  }

  removePost(postId) {
    return `Moderator ${this.username} removed post ${postId}`;
  }
}

const admin = new Admin("murtada_admin", "admin@example.com", ["all"]);
const mod = new Moderator("sarah_mod", "mod@example.com", "forum");

console.log(admin.login());
console.log(admin.deleteUser("spammer"));
console.log(mod.removePost(123));

// 🎮 Practice Prompt: Create an animal hierarchy!
// - Base class Animal: constructor(name, species), methods: eat(), sleep(), makeSound()
// - Dog extends Animal: add breed property, override makeSound() to return "Woof!"
//   add method fetch()
// - Cat extends Animal: add color property, override makeSound() to return "Meow!"
//   add method scratch()
// - Create instances of Dog and Cat, test all methods including inherited ones
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 8.3 STATIC METHODS & GETTERS/SETTERS
// ----------------------------------------------------------------------------
// 🎯 Static methods belong to the class, not instances!
//    Getters/setters provide controlled property access!
// 
// Static: Called on class itself, not instances
// Getters: Compute values dynamically (get propertyName())
// Setters: Validate before setting (set propertyName(value))
// 
// 🔥 Pro Tip: Use static for utility functions, getters/setters for validation!

// Examples - Static methods:
class MathHelper {
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }

  static randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

// Call on class, not instance:
console.log(MathHelper.add(5, 3));           // 8
console.log(MathHelper.randomInt(1, 10));    // Random number 1-10

// const helper = new MathHelper();
// helper.add(5, 3);  // ❌ Error! Static methods not on instances

// Examples - Getters and Setters:
class Circle {
  constructor(radius) {
    this._radius = radius;  // Convention: _ prefix for "private"
  }

  // Getter - computed property:
  get radius() {
    return this._radius;
  }

  get diameter() {
    return this._radius * 2;
  }

  get area() {
    return Math.PI * this._radius ** 2;
  }

  get circumference() {
    return 2 * Math.PI * this._radius;
  }

  // Setter - with validation:
  set radius(value) {
    if (value <= 0) {
      console.log("Radius must be positive!");
      return;
    }
    this._radius = value;
  }
}

const circle = new Circle(5);
console.log(`Radius: ${circle.radius}`);              // 5
console.log(`Diameter: ${circle.diameter}`);          // 10
console.log(`Area: ${circle.area.toFixed(2)}`);       // 78.54
console.log(`Circumference: ${circle.circumference.toFixed(2)}`);  // 31.42

circle.radius = 10;  // Using setter
console.log(`New area: ${circle.area.toFixed(2)}`);   // 314.16

circle.radius = -5;  // Validation fails
console.log(`Radius unchanged: ${circle.radius}`);    // Still 10

// Real-world: Temperature converter
class Temperature {
  constructor(celsius) {
    this._celsius = celsius;
  }

  get celsius() {
    return this._celsius;
  }

  set celsius(value) {
    if (value < -273.15) {
      console.log("Temperature cannot be below absolute zero!");
      return;
    }
    this._celsius = value;
  }

  get fahrenheit() {
    return (this._celsius * 9/5) + 32;
  }

  set fahrenheit(value) {
    this.celsius = (value - 32) * 5/9;  // Use celsius setter for validation
  }

  get kelvin() {
    return this._celsius + 273.15;
  }

  set kelvin(value) {
    this.celsius = value - 273.15;
  }
}

const temp = new Temperature(25);
console.log(`${temp.celsius}°C = ${temp.fahrenheit}°F = ${temp.kelvin}K`);

temp.fahrenheit = 68;
console.log(`New temp: ${temp.celsius}°C`);  // ~20

// 🎮 Practice Prompt: Create a Rectangle class with getters and setters!
// - Constructor takes width and height
// - Use _width and _height as internal properties
// - Getters/setters for width and height (validate > 0)
// - Getters for: area, perimeter, isSquare (returns boolean)
// - Static method: createSquare(size) returns Rectangle with equal sides
// - Create instances and test everything!
// YOUR CODE HERE:





// 🎉 PHENOMENAL! You're an OOP wizard now! Classes are your spells! 🧙‍♂️


} // End Chapter 8


// ============================================================================
// 📘 CHAPTER 9: ASYNCHRONOUS JAVASCRIPT (The Advanced Stuff!)
// ============================================================================
{

// ----------------------------------------------------------------------------
// 9.1 PROMISES - HANDLING ASYNC OPERATIONS
// ----------------------------------------------------------------------------
// 🎯 Promises represent eventual completion (or failure) of async operations!
// 
// Promise states:
// - Pending: initial state, not fulfilled or rejected
// - Fulfilled: operation completed successfully
// - Rejected: operation failed
// 
// Methods:
// - .then(callback): handle success
// - .catch(callback): handle error
// - .finally(callback): runs regardless of result
// 
// Create Promise:
// new Promise((resolve, reject) => {
//   // async operation
//   if (success) resolve(value);
//   else reject(error);
// })
// 
// 🔥 Pro Tip: Promises solve "callback hell" - nested callbacks!

// Examples - Creating and using Promises:
function simulateApiCall(shouldSucceed = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve({ data: "Success!", status: 200 });
      } else {
        reject({ error: "Something went wrong!", status: 500 });
      }
    }, 1000);  // Simulates 1 second delay
  });
}

// Using Promise:
console.log("Fetching data...");
simulateApiCall(true)
  .then(response => {
    console.log("Got response:", response.data);
    return response.data.toUpperCase();  // Can chain!
  })
  .then(uppercaseData => {
    console.log("Transformed:", uppercaseData);
  })
  .catch(error => {
    console.log("Error:", error.error);
  })
  .finally(() => {
    console.log("Request complete!");
  });

// Promise chaining - real-world scenario:
function fetchUser(userId) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id: userId, name: "Murtada" }), 500);
  });
}

function fetchUserPosts(userId) {
  return new Promise(resolve => {
    setTimeout(() => resolve([
      { id: 1, title: "Post 1" },
      { id: 2, title: "Post 2" }
    ]), 500);
  });
}

fetchUser(1)
  .then(user => {
    console.log("User:", user.name);
    return fetchUserPosts(user.id);  // Return another promise
  })
  .then(posts => {
    console.log("Posts:", posts);
  })
  .catch(error => {
    console.log("Error in chain:", error);
  });

// Promise.all - run multiple promises in parallel:
const promise1 = Promise.resolve(3);
const promise2 = new Promise(resolve => setTimeout(() => resolve("foo"), 100));
const promise3 = Promise.resolve(42);

Promise.all([promise1, promise2, promise3])
  .then(values => {
    console.log("All resolved:", values);  // [3, "foo", 42]
  });

// Promise.race - first to finish wins:
const slow = new Promise(resolve => setTimeout(() => resolve("slow"), 1000));
const fast = new Promise(resolve => setTimeout(() => resolve("fast"), 100));

Promise.race([slow, fast])
  .then(winner => {
    console.log("Winner:", winner);  // "fast"
  });

// 🎮 Practice Prompt: Create a simulated download system!
// - Function downloadFile(filename, sizeMB) returns Promise
// - Simulates download time based on size (sizeMB * 100ms)
// - 20% chance of failure (reject with error)
// - Use Promise to handle success/failure
// - Try downloading 3 files using Promise.all
// - Log progress and results
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 9.2 ASYNC/AWAIT - CLEAN ASYNCHRONOUS CODE
// ----------------------------------------------------------------------------
// 🎯 Async/await makes Promise code look synchronous!
// 
// Syntax:
// async function name() {
//   const result = await promise;
// }
// 
// Rules:
// - 'await' only works inside 'async' functions
// - async functions always return Promises
// - Use try/catch for error handling
// - Can await multiple promises sequentially or in parallel
// 
// 🔥 Pro Tip: async/await is usually cleaner than .then() chains!

// Examples - Basic async/await:
async function getData() {
  console.log("Fetching data...");
  const response = await simulateApiCall(true);
  console.log("Data received:", response.data);
  return response.data;
}

// Call async function:
getData().then(data => console.log("Final:", data));

// Error handling with try/catch:
async function getDataSafely() {
  try {
    const response = await simulateApiCall(false);  // Will fail
    console.log("Success:", response.data);
  } catch (error) {
    console.log("Caught error:", error.error);
  } finally {
    console.log("Cleanup complete!");
  }
}

getDataSafely();

// Sequential vs Parallel awaits:
async function sequentialExample() {
  console.log("Sequential - waiting for each:");
  const start = Date.now();
  
  const user = await fetchUser(1);      // Wait 500ms
  const posts = await fetchUserPosts(1); // Wait another 500ms
  
  const elapsed = Date.now() - start;
  console.log(`Sequential took ${elapsed}ms`);  // ~1000ms
  return { user, posts };
}

async function parallelExample() {
  console.log("Parallel - starting both at once:");
  const start = Date.now();
  
  // Start both promises at the same time:
  const [user, posts] = await Promise.all([
    fetchUser(1),
    fetchUserPosts(1)
  ]);
  
  const elapsed = Date.now() - start;
  console.log(`Parallel took ${elapsed}ms`);  // ~500ms
  return { user, posts };
}

// Run examples:
sequentialExample();
parallelExample();

// Real-world: Fetching multiple resources:
async function loadDashboard(userId) {
  try {
    console.log("Loading dashboard...");
    
    // Fetch everything in parallel:
    const [user, posts, friends, notifications] = await Promise.all([
      fetchUser(userId),
      fetchUserPosts(userId),
      Promise.resolve(["Friend1", "Friend2"]),  // Simulated
      Promise.resolve([{ msg: "New message" }])  // Simulated
    ]);
    
    console.log("Dashboard loaded!");
    return { user, posts, friends, notifications };
  } catch (error) {
    console.log("Failed to load dashboard:", error);
    throw error;  // Re-throw to caller
  }
}

loadDashboard(1)
  .then(dashboard => console.log("Dashboard:", dashboard))
  .catch(err => console.log("Error:", err));

// 🎮 Practice Prompt: Build an async data processor!
// - Create async function processOrder(orderId):
//   - Fetch order details (simulate with Promise, 300ms delay)
//   - Fetch customer info (simulate with Promise, 200ms delay)
//   - Calculate shipping cost based on order (simulate, 100ms delay)
//   - Return combined object with all info
// - Use try/catch for error handling
// - Call processOrder for multiple orders using Promise.all
// - Log total processing time
// - Handle potential errors gracefully
// YOUR CODE HERE:





// 🎉 INCREDIBLE! You've conquered async JavaScript! Time travel mastered! ⏰


} // End Chapter 9


// ============================================================================
// 📘 CHAPTER 10: MODERN ES6+ FEATURES (The Cool Stuff!)
// ============================================================================
{

// ----------------------------------------------------------------------------
// 10.1 OPTIONAL CHAINING & NULLISH COALESCING
// ----------------------------------------------------------------------------
// 🎯 Safe property access and default values!
// 
// OPTIONAL CHAINING (?.):
// - Safely access nested properties that might not exist
// - Returns undefined instead of throwing error
// - Works with: obj?.prop, obj?.[expr], func?.()
// 
// NULLISH COALESCING (??):
// - Provides default value for null/undefined (NOT for falsy values!)
// - Different from || which considers "", 0, false as falsy
// 
// 🔥 Pro Tip: Use ?. for safe access, ?? for defaults!

// Examples - Optional chaining:
const user2 = {
  name: "Murtada",
  address: {
    city: "Baghdad"
    // No street property
  }
};

// Without optional chaining (dangerous!):
// console.log(user2.contact.phone);  // ❌ Error! contact is undefined

// With optional chaining (safe!):
console.log(user2.address?.city);        // "Baghdad"
console.log(user2.address?.street);      // undefined (no error!)
console.log(user2.contact?.phone);       // undefined (no error!)
console.log(user2.contact?.email?.toLowerCase());  // undefined (chain stops)

// Optional chaining with functions:
const obj = {
  method: () => "I exist!"
};

console.log(obj.method?.());         // "I exist!"
console.log(obj.missing?.());        // undefined (doesn't call, no error)

// Examples - Nullish coalescing:
let value1 = null;
let value2 = undefined;
let value3 = 0;
let value4 = "";
let value5 = false;

// Using || (checks for falsy):
console.log(value1 || "default");    // "default" ✓
console.log(value3 || "default");    // "default" (0 is falsy!)
console.log(value4 || "default");    // "default" ("" is falsy!)
console.log(value5 || "default");    // "default" (false is falsy!)

// Using ?? (checks ONLY for null/undefined):
console.log(value1 ?? "default");    // "default" ✓
console.log(value2 ?? "default");    // "default" ✓
console.log(value3 ?? "default");    // 0 ✓ (not null/undefined!)
console.log(value4 ?? "default");    // "" ✓ (not null/undefined!)
console.log(value5 ?? "default");    // false ✓ (not null/undefined!)

// Combined power:
const config = {
  server: {
    port: 3000
    // host not defined
  }
};

const port = config?.server?.port ?? 8080;
const host = config?.server?.host ?? "localhost";
const timeout = config?.timeout ?? 5000;

console.log(`Server: ${host}:${port}, Timeout: ${timeout}ms`);
// Server: localhost:3000, Timeout: 5000ms

// 🎮 Practice Prompt: Create a safe data accessor!
// - Create nested object structure representing API response (with missing properties)
// - Use optional chaining to safely access deep properties
// - Use nullish coalescing to provide defaults
// - Create a function that safely extracts and formats user info
// - Handle all edge cases (missing data)
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 10.2 ENHANCED OBJECT LITERALS & COMPUTED PROPERTIES
// ----------------------------------------------------------------------------
// 🎯 Shorter syntax and dynamic property names!
// 
// Enhanced features:
// - Property shorthand: { name } instead of { name: name }
// - Method shorthand: { method() {} } instead of { method: function() {} }
// - Computed property names: { [expression]: value }
// 
// 🔥 Pro Tip: These make code more concise and readable!

// Examples - Property and method shorthand:
const name = "Murtada";
const age = 36;
const city = "Baghdad";

// Old way:
const person7 = {
  name: name,
  age: age,
  city: city,
  greet: function() {
    return `Hello from ${this.name}`;
  }
};

// Modern way (shorthand):
const person8 = {
  name,  // Same as name: name
  age,
  city,
  greet() {  // Method shorthand
    return `Hello from ${this.name}`;
  }
};

console.log(person8);
console.log(person8.greet());

// Examples - Computed property names:
const propName = "score";
const userId2 = "user_123";

const gameData = {
  [propName]: 100,              // Property name from variable
  [`${userId2}_level`]: 5,      // Template literal as property name
  [`timestamp_${Date.now()}`]: new Date()  // Dynamic computation
};

console.log(gameData);
// { score: 100, user_123_level: 5, timestamp_1234567890: ... }

// Dynamic object builder:
function createUser(id, field, value) {
  return {
    id,
    [field]: value,  // Dynamic property name
    createdAt: new Date()
  };
}

const user3 = createUser(1, "email", "m@example.com");
const user4 = createUser(2, "username", "murtada_dev");

console.log(user3);  // { id: 1, email: "m@example.com", createdAt: ... }
console.log(user4);  // { id: 2, username: "murtada_dev", createdAt: ... }

// 🎮 Practice Prompt: Build a flexible object creator!
// - Function createConfig that takes key-value pairs
// - Use computed properties to build configuration object
// - Use property shorthand where possible
// - Add method shorthand for common operations
// - Create several config objects with different properties
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 10.3 MODULES - ORGANIZING CODE (Export/Import)
// ----------------------------------------------------------------------------
// 🎯 Modules let you split code into reusable files!
// 
// EXPORT:
// - Named exports: export const name = ...
// - Default export: export default value
// 
// IMPORT:
// - Named imports: import { name1, name2 } from './module.js'
// - Default import: import Name from './module.js'
// - Import all: import * as Module from './module.js'
// - Rename: import { name as newName } from './module.js'
// 
// 🔥 Pro Tip: Use named exports for utilities, default for main class!

// Example structure (showing syntax - won't actually work in single file):

// ===== File: math.js =====
// export const PI = 3.14159;
// export const E = 2.71828;
// 
// export function add(a, b) {
//   return a + b;
// }
// 
// export function multiply(a, b) {
//   return a * b;
// }
// 
// export default class Calculator {
//   constructor() {
//     this.result = 0;
//   }
//   add(n) { this.result += n; return this; }
//   multiply(n) { this.result *= n; return this; }
//   getResult() { return this.result; }
// }

// ===== File: app.js =====
// // Named imports:
// import { PI, add, multiply } from './math.js';
// 
// // Default import:
// import Calculator from './math.js';
// 
// // Import all:
// import * as Math from './math.js';
// 
// // Rename:
// import { add as sum } from './math.js';
// 
// console.log(PI);
// console.log(add(5, 3));
// const calc = new Calculator();
// console.log(calc.add(10).multiply(2).getResult());

// 🎮 Note: Modules require a bundler (like webpack) or type="module" in script tags
// In Node.js, use .mjs extension or "type": "module" in package.json

// Practice Prompt:
// Create mental structure for a modular app:
// - utils.js: helper functions (formatDate, capitalize, etc.)
// - api.js: API calling functions
// - models.js: Class definitions
// - app.js: main application logic that imports from others
// Write comments showing the export/import statements for each!
// YOUR CODE HERE:





// 🎉 SPECTACULAR! Modern JavaScript is your playground now! 🎮


// ============================================================================
// 🎓 CONGRATULATIONS, JAVASCRIPT MASTER! 🎓
// ============================================================================
// 
// You've completed the JavaScript Mastery Adventure! 🚀
// 
// ✨ YOU NOW KNOW:
// ✅ Variables, data types, and operators
// ✅ Strings and text manipulation
// ✅ Control flow (if/else, switch, ternary)
// ✅ Loops (for, while, for...of, for...in) with break/continue
// ✅ Functions (regular, arrow, default params, rest params)
// ✅ Arrays and all major array methods (map, filter, reduce, etc.)
// ✅ Objects and object manipulation
// ✅ Destructuring and spread operator
// ✅ Classes and OOP (inheritance, static methods, getters/setters)
// ✅ Asynchronous JavaScript (Promises and async/await)
// ✅ Modern ES6+ features (optional chaining, nullish coalescing, modules)
// 
// 🎯 YOUR NEXT STEPS:
// 
// 1. BUILD PROJECTS! 🛠️
//    - Todo list with local storage
//    - Weather app using real API
//    - Simple game (tic-tac-toe, snake, etc.)
//    - Budget tracker
//    - Portfolio website
// 
// 2. LEARN FRAMEWORKS/LIBRARIES: 📚
//    - React (frontend)
//    - Node.js & Express (backend)
//    - Vue or Svelte (alternatives)
//    - TypeScript (type safety)
// 
// 3. PRACTICE ALGORITHMS: 🧩
//    - LeetCode, CodeWars, HackerRank
//    - Solve at least 2-3 problems weekly
// 
// 4. CONTRIBUTE: 🤝
//    - Open source projects on GitHub
//    - Help others learn
//    - Share your knowledge
// 
// 5. STAY CURRENT: 📰
//    - Follow JavaScript news
//    - Read MDN documentation
//    - Join JavaScript communities
// 
// 💡 REMEMBER:
// - Every expert was once a beginner like you
// - Mistakes are learning opportunities
// - Consistency beats intensity
// - Build things, break things, learn things
// - The journey never ends - there's always more to learn!
// 
// You're not just a JavaScript learner anymore.
// You're a JavaScript DEVELOPER! 💪
// 
// Now go build something AMAZING! 🌟
// 
// Keep coding, keep learning, and most importantly - HAVE FUN! 🎉
// 
// - Your JavaScript Journey Guide 🧭
// ============================================================================
} // End Chapter 10
