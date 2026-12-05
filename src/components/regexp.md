1. RegExp kya hota hai?
RegExp ek pattern hota hai jiska use hum kisi text ke andar specific characters, words ya numbers search karne ke liye karte hain.

Example:

Maan lo tumhare paas text hai:
Hello Raj, I am learning React. My age is 19.

Tumhe is text mein sirf numbers find karne hain.

Regex use karoge:
/[0-9]+/g

Output:
["19"]

Yaani Regex text mein pattern search karta hai.
2. Regex kaise create karte hain?
JavaScript mein Regex create karne ke 2 methods hain.

Method 1: Regex Literal
const regex = /[0-9]+/g;

Method 2: RegExp Constructor
const regex = new RegExp("[0-9]+", "g");

Dono ka kaam same hai.

Hum apne Regex Tester mein second method use kar rahe hain kyunki user khud input field mein Regex pattern enter karega.
const regex = new RegExp(pattern, "gi");

Yahan:
- pattern → User ka entered pattern.
- g → Global search.
- i → Case-insensitive search.
3. Important Regex Characters
Ye characters Regex mein bahut useful hain:
Pattern	Meaning	Example
[0-9]	Any digit	123
[a-z]	Small letters	hello
[A-Z]	Capital letters	HELLO
[a-zA-Z]	All English letters	Hello
[a-z]+	One or more letters	Raj
[0-9]+	One or more digits	12345
\d	Any digit	5
\w	Word character	Hello_123
\s	Whitespace	Space
.	Any character except line terminators	a, 1, @


4. Important Regex Flags
Flags batate hain ki Regex search kaise karega.
Flag	Meaning
g	Saare matches find karo
i	Uppercase/lowercase ignore karo
m	Multiline matching enable karo
s	Dot (.) ko newline bhi match karne do


Example:
const regex = /hello/gi;

const text = "Hello hello HELLO";

console.log(text.match(regex));

Output:
["Hello", "hello", "HELLO"]

Yahan g saare matches find karta hai aur i case ignore karta hai.
5. Important Regex Methods
JavaScript mein 3 methods abhi yaad rakho:
A. test()
Check karta hai ki pattern match hua ya nahi.
const regex = /[0-9]+/;

console.log(regex.test("Raj123"));

Output:
true

Return value: true ya false.
B. match()
Matching values return karta hai.
const regex = /[0-9]+/g;

console.log("Raj123Dev456".match(regex));

Output:
["123", "456"]

C. replace()
Matching text ko replace karta hai.
const text = "Raj123";

console.log(text.replace(/[0-9]/g, ""));

Output:
"Raj"

6. Apne Regex Tester mein iska use
Ab dekho humne jo code banaya hai:
const regex = new RegExp(pattern, "gi");

const result = testText.match(regex) || [];

Iska workflow:
1. User Regex pattern enter karta hai.
2. User testing text enter karta hai.
3. new RegExp() pattern create karta hai.
4. match() text mein matching values search karta hai.
5. result mein matching values store hoti hain.
6. setMatches(result) React UI update karta hai.