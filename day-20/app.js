// let name = "JAI";
// let arr = name.split("")
// console.log("arr = >", arr)
// let n = name.length;
// let i = 0;
// let j = n - 1;

// while (j >= i) {
//   let temp = arr[i];
//   arr[i] = arr[j];
//   arr[j] = temp;
//   j--;
//   i++;
// }
// console.log(arr.join(""));

/**
 * TOGGLE APLHABET CASE
 */
// let str = "arYan123";

// let ans = ""
// for (let i = 0; i < str.length; i++) {
//   let ascii = str.charCodeAt(i);

//   if (ascii >= 97 && ascii <= 122) {
//     ans = ans + String.fromCharCode(ascii - 32);
//   } else if(ascii >= 65 && ascii <=90) {
//     ans = ans + String.fromCharCode(ascii + 32);
//   }else{
//     ans += String.fromCharCode(ascii)
//   }
// }
// console.log(ans)

/**
 *COUNT STRING WITH PERFIX
 */
// let arr = ["java", "javascript", "python", "javadoc", "c"];
// let prefix = "java";

// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//   let ans = "";
//   let word = arr[i];
//   for (let j = 0; j < prefix.length; j++) {
//     ans = ans + word[j];
//   }
//   ans == prefix ? count++ : "false";
// }
// console.log(count);

/**
 * LAST AND FIRST LETTER OF EACH WORD CAPITALIZE
 */
// let str = "h"
// let split = str.split(" ")
// let arr = ""

// for(let i = 0; i < split.length; i++){
//   let word = split[i]

//   let st = 0;
//   let end = word.length - 1
//   let middle = word.slice(st+1, end)

//   let stCapital = word[st].toUpperCase()
//   let endCapital = word[end].toUpperCase()

//   if(str.length > 1){
//     arr = arr + stCapital + middle + endCapital + " "
//   }else{
//     arr += stCapital
//   }
// }
// console.log(arr)

/**
 *Character Frequency in String
 */
// let s = "helllo";

// let split = s.split("");
// let current = "";

// for (let i = 0; i < s.length; i++) {
//   let count = 1;
//   current = split[i - 1];
//   let now = split[i];
//   for (let j = i + 1; j < s.length; j++) {
//     if (now == split[j]) {
//       count++;
//     }
//   }
//   if (count > 1 || count == 1) {
//     if (current == now) {
//       continue;
//     } else {
//       console.log(`${now} : ${count}`);
//     }
//   }
// }

//Logic using above : spliting character on basis of "" and then try to calculate freq of char in string using if-else condition

/**
 * NEW APPROACH BY SIR
 */
// let s = "Kabhi khusi kabhi gaam"
// let arr = new Array(128).fill(0)

// for(let i = 0; i < s.length; i++){
//   let ascii = s.charCodeAt(i)
//   arr[ascii] = arr[ascii] + 1
// }
// for(let i = 0; i < arr.length; i++){
//   if(arr[i] > 0 && i != 32){
//       console.log(`${i} ${String.fromCharCode(i)} : ${arr[i]}`)
//   }
// }

/**
 * CHECK IF 2 STRINGS ARE ANAGRAMS
 */
// let s1 = "car"
// let s2 = "arc"

// let analog = false

// let arr = new Array(26).fill(0)

// for(let i = 0; i < s1.length; i++){
//   let ascii = s1.charCodeAt(i)
//   arr[ascii-97] = arr[ascii-97] + 1
// }

// for(let i = 0; i < s2.length; i++){
//   let ascii = s2.charCodeAt(i)
//   arr[ascii - 97] = arr[ascii - 97] - 1
// }

// for(let i = 0; i < arr.length; i++){
//   if(arr[i] != 0){
//     analog = false
//     break
//   }else{
//     analog = true
//   }
// }
// console.log(analog)

/**
 * MAXIMUM NO OF WORDS FOUND IN SENTENCES
 */
// let sentences = ["coding is fun", "practice makes perfect", "consistency is the key to success"]
// let sentences = ["a b c d", "e f g h i j", "k l m n o"]
// let max = 1;

// for(let i = 0; i < sentences.length; i++){
//   let sentence = sentences[i]
//   let split = sentence.split(" ")
//   if(max < split.length) max = split.length
// }

// console.log(max)

/**
 * SORT THE WORDS IN A SENTENCE
 */
2;
("sorting words in a sentence");
("taj mahal is situated at Agra");

let s = "sorting words in a sentence";
let arr = s.split(" ");

for (let i = 0; i < arr.length; i++) {
  let smallest = arr[i];
  let sIndex = i;
  console.log("before : ", smallest);
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[j] < smallest) {
      smallest = arr[j];
      sIndex = j;
    }
  }
  console.log("after : ", smallest);
  let temp = arr[i];
  arr[i] = arr[sIndex];
  arr[sIndex] = temp;
}

console.log(arr.join(" "));

//NOTE: Q. around string is completed and counting freq can is solved by taking the array and ascii value of char present in string!!
