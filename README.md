## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

=> getElementById: selectes element by id and works ,returns single element
getElementsByClassName: electes element by classname ,returns html collection
querySelector:returns the first match 
querySelectorAll: returns all matches


### 2. How do you create and insert a new element into the DOM?

=>=> document.createElement("li");
li.innerText = "life is good";
const parent = document.getElementById("myList");
parent.appendChild(li)

### 3. What is Event Bubbling? And how does it work?

=> When an event occurs it runs on target element, then bubbles up to parent elements and lastly to root

### 4. What is Event Delegation in JavaScript? Why is it useful?

=>attach event handler on the parent to detect target

useful: dynamic actions , low memery but works on multiple

### 5. What is the difference between preventDefault() and stopPropagation() methods?

=> preventDefault() : Prevents the default browser behavior 

stopPropagation(): Stops the event from bubbling
