# Javascript Basics

## Introduction to JavaScript
- Open any website → right-click → Inspect → Console → type: document.title
````
In youtube: document.title returns "YouTube"
````
- Try: alert(“Hello from Sheryians!”)
- Write one line in your own words: “If HTML is skeleton, CSS is clothes,then what is JS?”
**Answer:** If we are talking about human anatomy then JS is basically the brain because we can add engagement/movement/functioning by it. 

- Write one example of where you’ve seen JS being used (like popup,
animation, etc.)
**Answer:** Spinning Loaders, Dialog boxes/Popups, Notifications and Menus

## Linking JavaScript Files
- Create an HTML file and link JS file like this:
- In app.js, write: console.log(“Connected!”)
- Move the script tag to the head section and see what happens.
- Try using defer:
````
<script defer src="script1.js"></script>
<script defer src="script2.js"></script>
````
**Answer:** So basically visually there will be no change for now but something is happening if we shift script tag from body to head section.
- **Without defer:** When you use script tag in head section without defer. It will first execute the JS script then will parse HTML which can cause problems like Slower loading, DOM maipulation issues, etc.
- **With defer:** When you use script tag in head section with defer. It will first parse the HTML and then execute the JS file just like we usually do in body tag.

## Variables and Keywords (var, let, const)
- Declare your name using all three: var a = “Harsh”; let b = “Sheryians”; const c
= “School”
- Try reassigning them: a = “Updated”; b = “Updated”; c = “Updated”
- Create a variable inside curly braces using let and log it outside.
- Predict output before running.
- Write 3 examples where const is useful (like PI, baseURL, etc.)
**Example:** My Name, My Gender and My Homeland

## Logging and Interaction (console, alert, prompt)
- Log name, age, and city using console.log, console.info, console.warn.
- Use prompt to take user’s name → alert a welcome message.
- Log typeof of user’s input.
- Try: let age = prompt(“Enter age:”); console.log(age + 5); observe what
happens.

## Working with Strings
- let msg = “I love Sheryians”;
- Try msg.slice(2, 6) and predict the result.
- Try msg.split(” “) and count words.
- Try msg.replace(“love”, “study at”).
- Template string example: 
````
let name = “Harsh”; 
console.log(`Hey ${name}, welcome to JS!`)
````
- Check if msg.includes(“love”)

## Statements and Semicolons
- Remove semicolon and check if code still runs.
**Answer:** Code still runs but it is a good practice
- Combine two statements in one line and see if it breaks.
**Answer:** Yes it will cause error so we have to add semicolon;
- Write 3 console.log statements without semicolons and predict output.
**Answer:** Will cause an error

## Comments
- Write your name as a single-line comment.
```
\\ This is a comment
```
- Write a 3-line comment explaining what your code does.
```
/* 
 This is a 3-line comment
*/
```
- Hide one console.log using comment and check output.
```
\\ console.log("Hello")
```

## Expressions vs Statements
- Type 5 + 10 (expression).
```
5+10 -> 15 (in browser's console)
```
- Type let x = 10; (statement).
```
let x = 10;
```
- Which one gives a value immediately?
**Answer:** First one
- Try: let y = (5 + 10) * 2; console.log(y)
```
let y = (5+10)*2;
console.log(y) // Output -> 30
```
- Write one line explaining the difference between both.
**Answer:** Statement doesn't return a value while Expression returns a value.

## Data Types
- let age = 25; let name = “Harsh”; let isStudent = true; let skills = [“JS”, “HTML”]; let user = { city: “Bhopal” }; let x = null; let y; let z = Symbol(“id”)
```
let age = 25;
let name = "Harsh";
let isStudent = true;
let skills = ["JS", "HTML"];
let user = { city: "Bhopal" };
let y; let z = Symbol("id")
```
- Log typeof each variable.
```
console.log(typeof age) \\Output -> number
console.log(typeof name) \\Output -> string
console.log(typeof isStudent) \\Output -> boolean
console.log(typeof skills) \\Output -> object
console.log(typeof user) \\Output -> object
console.log(typeof y)  \\Output -> undefined
console.log(typeof z) \\Output -> symbol
```
- Change one value and recheck typeof.
```
y = null;
console.log(typeof y) \\Output -> object
```
- Try adding a number and string together.
```
5 + "A" -> "5A" (in browser's console)
```

## Special Values
- Log 1 / 0, 0 / 0, Number(“abc”), undefined + 1
```
console.log(1/0)
console.log(0/0)
console.log(Number("abc"))
console.log(undefined+1)
```
- Write what appears (Infinity, NaN, etc.)
```
1. Infinity
2. NaN
3. NaN
4. NaN
```
- Write one line explaining when to use null vs undefined.
**Answer:** Use null when we know we will get a value in the future so to leave space for that and Undefined is default assigned to a variable if we don't assign a value to a variable.

## Primitive vs Reference
```
let x = 5; 
let y = x; 
y = 10; 
console.log(x, y)
let obj1 = { 
    name: “Harsh” 
    }; 
let obj2 = obj1; 
obj2.name = “Sheryians”;
console.log(obj1.name)
```
- Observe which one changes together.
```
First log - 5,10 -> Actual value of was copied
Second log - Sheryians -> Paren't reference was copied 
```
- Draw memory boxes on paper to visualize difference.