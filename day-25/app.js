/**
 *Q. CHECK IF ALL A's appears before B's
 */
// let s = "aaaaabbbbb"
// let arr = s.split("")
// let Abtw = 0
// let countB = 0

// //check for string consists of only 'a' and 'a' comes in btw
// for(let i = 0; i < arr.length-1; i++){
//     let ascii1 = arr[i].charCodeAt()
//     let ascii2 = arr[i+1].charCodeAt()

//     if(ascii1 == 98){
//         countB++
//     }
//     if(ascii1 < ascii2){
//         Abtw++
//     }
// }
// if(Abtw == 2){
//     console.log("1",false)
// }
// else if(arr[arr.length - 1].charCodeAt() == 98 || arr.length == 1 || countB == 0){
//     console.log("2",true)
// }else{
//     console.log("3",false)
// }

/**
 *Q. PERCENTAGE OF LETTER IN STRING
 */
// let s = "mississippi"
// let letter = "s"

// let arr = s.split("")
// let count = 0
// let mainAscii = letter.charCodeAt()

// for(let i = 0; i < arr.length; i++){
//     let ascii = arr[i].charCodeAt()

//     if(ascii == mainAscii){
//         count++
//     }
// }
// let percentage = (count/arr.length)*100
// console.log(Math.floor(percentage))

/**
 *Q. COUNT THE NUMBER OF ASTERISKS IN A STRING
 */
// let s = "yo|uar|e**|b|e***au|tifu|l"
// let s = "iamprogrammer"
// let s = "abc*def*ghi";

// let count = 0;
// let arr = s.split("");

// for (let i = 0; i < arr.length; i++) {
//     let ascii = arr[i].charCodeAt()
//     if(ascii == 42) count++
// }
// console.log(count);

/**
 *Q. STRONG PASSWORD CHECKER
 */
// let password = "Aa1!aa1!"

// let special = "!@#$%^&*()-+";

// //length check (greater than 8)
// if(password.length < 8){
//     return false
// }

// let arr = password.split("")

// let hasUpper = false
// let hasLower = false
// let hasDigit = false
// let hasSpecial = false
// let hasNoRepeat = true

// for(let i = 0; i < arr.length; i++){
//     let ascii = arr[i].charCodeAt()

//     //upper case letter
//     if(ascii >= 65 && ascii <= 90) hasUpper = true

//     //lower case letter
//     if(ascii >= 97 && ascii <= 122) hasLower = true

//     //digit 0 - 9
//     if(ascii >= 48 && ascii <= 57) hasDigit = true

//     //special character
//     if(special.includes(arr[i])) hasSpecial = true

//     //adjancent char should not be equal
//     if(arr[i] == arr[i+1]) hasNoRepeat = false
// }

// console.log(hasUpper && hasLower && hasDigit && hasSpecial && hasNoRepeat)

/**
 *Q. GREATEST ENGLISH LETTER IN UPPER AND LOWER CASE
 */
// let s = "aAbBcCdDeEfFgGhHiIjJkKlLmMnNoOpPqQrRsStTuUvVwWxXyYzZ";

// let arr = s.split("");
// let largest = 0;
// let lIndex = 0;

// for (let i = 0; i < arr.length; i++) {
//   let ascii = arr[i].charCodeAt();
//   if (largest < ascii && ascii <= 90 && ascii >= 65) {
//     largest = ascii;
//     lIndex = i;
//   }
// }
// console.log(arr[lIndex]);

/**
 *Q. REVERSE PREFIX OF A WORD
 */
// let word = "abcdefd"
// let ch = "d"

// let ans = ""
// let arr = word.split("")
// let index = -1

// for(let i = 0; i < arr.length; i++){
//     if(arr[i] == ch){
//         index = i
//         break;
//     }
// }
// for(let i = index; i >=0 ; i--){
//     ans += arr[i]
// }
// ans += (word.slice(index+1, arr.length))
// console.log(ans)

/**
 *Q. CHECK IF NUMBERS ARE ASCENDING IN A SENTENCE
 */
// let s = "0 box has 3 blue 4 red 6 green and 12 yellow marbles"

// let arr = s.split(" ")
// let smallNum = -1
// let check = true

// for(let i = 0; i < arr.length; i++){
//     let ascii = arr[i].charCodeAt()

//     if(ascii >= 48 && ascii <=57){
//         let num = Number(arr[i])
//         if(num > smallNum){
//             smallNum = num
//         }else{
//             check = false
//             break;
//         }
//     }
// }
// console.log(check)

/**
 *Q. FIND RESULTANT ARRAY AFTER REMOVING ANAGRAMS
 */
// let words = ["abba", "baba", "bbaa", "cd", "cd"];

// let arr2 = [];
// let ans = [];

// for (let i = 0; i < words.length; i++) {
//     let arr1 = new Array(26).fill(0);
//     let split = words[i].split("");

//     // Calculate frequency
//     for (let j = 0; j < split.length; j++) {
//         let ascii = split[j].charCodeAt();
//         arr1[ascii - 97]++;
//     }

//     let isSame = true

//     // Compare frequency arrays
//     if (arr2.length !== 0) {
//         for (let j = 0; j < 26; j++) {
//             if (arr1[j] !== arr2[j]) {
//                 isSame = false;
//                 break;
//             }
//         }
//     } else {
//         isSame = false;
//     }

//     // Retain only non-anagram words
//     if (!isSame) {
//         ans.push(words[i]);
//         arr2 = [...arr1];
//     }
// }

// console.log(ans);

/**
 * LARGEST 3 SUM DIGIT NUMBER IN STRING
 */
// let num = "6777133339"

// let numArr = num.split("")
// let arr = new Array(10).fill(0)
// let ans = -1

// for(let i = 0; i < arr.length; i++){
//     let ascii = numArr[i].charCodeAt()
//     arr[ascii - 48] = arr[ascii - 48] + 1

//     if(arr[ascii - 48] == 3){
//         ans = (ascii-48)
//         break
//     }
// }
// let i =3
// while(i > 0){
//     process.stdout.write(ans.toString())
//     i--
// }

/**
 * CALCULATE DIGIT SUM OF A STRING
 */
// let s = "9999999999999999"; // 10
// let s = "1234" //4
// let s = "11111222223"
// let s = "233";
// let k = 3;

// let ki = k;
// let ans = "";
// let i = 0,
//   digit = 0;

// let kn = Math.ceil(s.length / k);

// if (kn == 1) {
//   return s;
// } else {
//   while (kn > 0) {
//     //taking substring of 3 characters
//     let part = s.slice(i, k);

//     //Spliting and adding sum in digit
//     part.split("").forEach((ele) => {
//       digit += Number(ele);
//     });

//     ans += digit;
//     i += ki;
//     k += ki;
//     digit = 0;

//     kn--;

//     if (kn == 0) {
//       s = ans;
//       //string length is equal and less than atual ki (ki = k)
//       if (s.length <= ki) {
//         console.log(ans);
//         break;
//       }
//       //string length still greater than ki (ki = k)
//       // reset i and k for treverse, also reset digit
//       // empty ans [once again]
//       else {
//         kn = Math.ceil(s.length / ki);
//         i = 0;
//         k = ki;
//         digit = 0;
//         ans = "";
//       }
//     }
//   }
// }

/**
 * REMOVE DIGIT FROM NO. TO MAXIMIZE THE RESULT
 */
// let number = "133235"
// let digit = 3

// let index = []
// let largest = -1

// for(let i = 0; i < number.length; i++){
//     if(digit == number[i]){
//         index.push(i)
//     }
// }

// for(let i = 0; i < index.length; i++){
//     let ans = number
//     let arr = ans.split("")

//     arr.splice(index[i],1)
//     let num = arr.join("")

//     if(largest < num){
//         largest = num
//     }
// }
// console.log(largest)

//BASIC SOLUTION
// let ans = ""
// let count = 0

// for(let i = 0; i < number.length; i++){
//     let num = number[i]
//     if(digit == num && count == 0){
//         count++
//     }else{
//         ans += number[i]
//     }
// }
// console.log(ans)

/**
 * CHECK IF NUMBER HAS EQUAL DIGIT COUNT AND DIGIT VALUE
 */
// let num = "1210";

// let myAns = "";

// for (let i = 0; i < num.length; i++) {
//   let number = i;
//   let occ = num[i];

//   while (occ > 0) {
//     myAns += number;
//     occ--;
//   }c
// }
// console.log(
//   myAns.split("").sort().join("") == num.split("").sort().join("")
//     ? true
//     : false,
// );

/**
 * CHECK FOR ASTRIK
 */
// let s = "l|*e*et|**o|*de|"

// let pair = 0
// let count = 0

// for(let i = 0; i < s.length; i++){
//     if(s[i] == '|'){
//         pair++
//     }
//     else if(pair % 2 == 0){
//         if(s[i] == '*'){
//             count++
//         }
//     }
// }
// console.log(count)

/**
 * LARGEST 3 SAME DIGIT INTEGER IN STRING
 */
// let num = "1221000"

// let prev = -1
// let current = -1
// let check = 0
// let largest = -1

// for(let i = 0; i < num.length; i++){
//     if(num[i] == num[i+1]){
//         prev = i-1
//         current = i+1
//         check ++
//     }else{
//         check = 0
//     }

//     if(check == 2){
//         let part = num.slice(prev, current+1)
//         if(largest < Number(part)){
//             largest = part
//         }
//        prev = -1, current = -1
//     }
// }
// console.log(largest)

/**
 * Rearrange Characters to make target string
 */
// let s = "ilovecodingonleetcode";
// let target = "code";
// let s = "abbaccaddaeea"
// let target = "aaaaa"
let s = "abc";
let target = "abcd";

let curr = target.split("").sort();
let arr = Array(26).fill(0);

let z = 0;
let min = Infinity;
let ans = "";

for (let i = 0; i < s.length; i++) {
  let ascii = s[i].charCodeAt();
  arr[ascii - 97] += 1;
}

for (let i = 0; i < arr.length; i++) {
  let letter = String.fromCharCode(i + 97);
  if (arr[i] > 0) {
    if (letter == curr[z]) {
      console.log(letter, curr[z]);
      ans += arr[i];
      z++;
      if (min > arr[i]) {
        min = arr[i];
      }
      // console.log(letter, arr[i])
    } else {
      console.log("other", letter);
    }
  }
}

if (s.length < target.length) {
  console.log(0);
} else {
  if (ans.length > 1) {
    console.log(min);
  } else {
    console.log(ans / target.length);
  }
}
