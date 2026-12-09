//MORE PRACTICE Q. ON STRINGS
/**
 * 1160. Find Words That Can Be Formed by Characters
 */

// let words = ["hello","world","leetcode"]
// chars = "welldonehoneyr";
// let words = ["boygirdlggnh", "lnnvsdcrvzfmrvurucrzlfyigcycffpiuoo"];
// let chars = "usdruypficfbpfbivlrhutcgvyjenlxzeovdyjtgvvfdjzcmikjraspdfp";

// let char = Array(26).fill(0);

// let check = true;
// let length = 0;

// //Storing chars in frequency array
// for (let i = 0; i < chars.length; i++) {
//   let ascii = chars[i].charCodeAt();
//   char[ascii - 97]++;
// }

// //Accessing each word one by one and storing in ARR freq array
// for (let i = 0; i < words.length; i++) {
//   let arr = Array(26).fill(0);

//   let word = words[i].split("").forEach((el) => {
//     let ascii = el.charCodeAt();
//     arr[ascii - 97]++;
//   });

//   //Checking whether the chars character are more or equal to character exist in word(individual element of words)
//   for (let i = 0; i < 26; i++) {
//     if (arr[i] > 0) {
//       if (char[i] >= arr[i]) {
//         check = true;
//       } else {
//         check = false;
//         break;
//       }
//     }
//   }

//   if (check) {
//     length += words[i].length;
//   } else {
//   }
// }

// console.log(length)

/**
 * 383. Ransom Note
 */
// let ransomNote = "aa"; let magazine = "aab"
// let ransomNote = "fihjjjjei"; let magazine = "hjibagacbhadfaefdjaeaebgi"

// let mag = Array(26).fill(0)
// let note = Array(26).fill(0)
// let check = false

// for(let i = 0; i < magazine.length; i++){
//     let ascii = magazine[i].charCodeAt()
//     mag[ascii-97]++
// }
// console.log(mag)
// for(let i = 0; i < ransomNote.length; i++){
//     let ascii = ransomNote[i].charCodeAt()
//     note[ascii-97]++
// }
// console.log(note)
// for(let i = 0; i < 26; i++){
//     if(note[i] > 0){
//         if(mag[i] >= note[i]){
//             check = true
//         }else{
//             check = false
//             break
//         }
//     }
// }

// console.log(check)

/**
 * 14. Longest Common Prefix
 */
// let strs = ["flower", "flow", "flight"];
// strs = ["dog","racecar","car"]

// let prefix = strs[0];
// let n = 0;
// let ans = ""

//Spliting each word of strs and the running one more loop of n = bigger string, if equal : nothing || else: splice from 0 - jth char
// for (let i = 1; i < strs.length; i++) {
//   let str = strs[i].split("");

//   if (str.length < prefix.length) {
//       n = prefix.length;
//     } else {
//       n = str.length;
//   }
// //   console.log(n)
//   for (let j = 0; j < n; j++) {
//     // console.log(prefix)
//     if (str[j] == prefix[j]) {

//     } else {
//         prefix = prefix.slice(0,j)
//     }
//   }
// }
// console.log(prefix)

/**
 *
 */
// const nums = [3, 4, 5, 1, 12, 14, 13];
// nums = [38]

// let sum = 0
// let idx = 0
// let arr = []

// //Calculating index of sequential array [3+1 = 4 ✅ || 4+1 = 5 ✅]
// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] + 1 == nums[i + 1]) {
//   } else {
//     idx = i;
//     break;
//   }
// }

// //Sum of suqential Array
// for (let i = 0; i <= idx; i++) {
//     sum += nums[i];
// }

// //Finding the smallest missing integer greater than or equal to the sum of the longest sequential prefix.

// if(nums.length == 0){
//     console.log(sum+1)
// }else{
//     let i = 0
//     while(i < nums.length){
//         if(sum == nums[i]){
//             console.log("ok =>", nums[i])
//             sum++
//             i = 0
//         }else{
//             i++
//         }
//     }
//     console.log(sum)
// }

/**
 * WEEKLY CONTEST PROB-1
 */
// let numAdults = 3
// let numChildren = 18

// let bob = numChildren+1
// let time = 0
// let extra = 0

// while(bob > 0){
//     // console.log("1")
//     if(numAdults >= 4){
//         numAdults -= 4
//         // console.log(numAdults)
//     }else{
//         extra = numAdults-4 //negative value
//         numAdults = 0
//         console.log(extra)
//     }

//     if(bob > 0){
//         bob -= 8 - extra
//         console.log(bob)
//     }
//     time += 5
// }

// console.log(time-5)

/**
 * WEEKLY CONTEST PROB-2
 */
// let s = "az#2 bcd#27";
// let s = "abc#1";
// let s = "z#27"
// let s = "l#82 o#9";

// let check = s.split(" ");

// let word;
// let char;
// let rev;
// let ans = "";

// function reverseString(char, rev) {
//   for (let i = 0; i < char.length; i++) {
//     let ascii = char[i].charCodeAt() - 97;

//     //value of number should be reversed greater than 26
//     if (rev > 26) {
//       let f = Math.floor(rev / 26);
//       rev = rev - 26 * f;
//     }

//     let revIdx = ascii - rev;
//     //Reverse index is less than 0 (means a = 0 and 0-1 => -1 but we want z)
//     if (revIdx < 0) {
//       revIdx += 26;
//     }
//     let letter = String.fromCharCode(revIdx + 97);
//     ans += letter;
//   }
// }

// if (check.length > 1) {
//   for (let i = 0; i < check.length; i++) {
//     word = check[i].split("#");
//     char = word[0].split("");
//     rev = Number(word[1]);

//     //Reverse the string by calling the function
//     reverseString(char, rev);

//     if (i != check.length - 1) {
//       ans += " ";
//     }
//   }
// } else {
//   word = s.split("#");
//   char = word[0].split("");
//   rev = Number(word[1]);

//   //Reverse the string by calling the function
//   reverseString(char, rev);
// }

// console.log(ans);

/**
 *
 */

// let prices = [7,6,4,3,1]

// let profit = 0
// let buy = prices[0]

// for (let i = 0; i < prices.length; i++) {
//   //Finding the smallest price to buy
//   if (buy > prices[i]) {
//     buy = prices[i];
//   }

//   //Comparing profit of current and upcoming value of selling values
//   if (prices[i] - buy > profit) {
//     profit = prices[i] - buy;
//   }
// }
// console.log(profit);

// //Brute Force Approach
// var maxProfit = function (prices) {
//     let profit = 0
//     let buy, sell

//     for (let i = 0; i < prices.length; i++) {
//         buy = prices[i]

//         for (let j = i + 1; j < prices.length; j++) {
//             sell = prices[j]
//             if (sell > buy) {
//                 if (profit < sell - buy) {
//                     profit = sell - buy;
//                 }
//             }
//         }
//     }
//     return (profit)
// };

/**
 * 11. Container With Most Water
 */
// let height = [1, 8, 6, 2, 5, 4, 8, 3, 7];

// let n = height.length;
// let area = 0;
// let st = 0, end = n - 1;

// while (st < end) {
//   let h, w;

//   if (height[st] > height[end]) {
//     h = height[end];
//     end--
//   } else {
//     h = height[st];
//     st++
//   }
//   w = end+1 - st

//   let occupy = h*w
//   console.log(h,w, occupy)
//   if(area < (h*w)){
//     area = h*w
//   }else{
//   }
// }

// console.log(area)

/**
 * 1753. Maximum Score From Removing Stones
 */
let a = 3,
  b = 8,
  c = 2;

let large, small;
if (a > b && a > c) {
  large = a;
  small = b + c;
} else if (b > a && b > c) {
  large = b;
  small = a + c;
} else {
  large = c;
  small = a + b;
}

let count = (a + b + c) / 2;

if (large > small) {
  console.log(small);
} else {
  console.log(Math.floor(count));
}
