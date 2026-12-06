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

