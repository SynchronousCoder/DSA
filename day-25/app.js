// let num = "6777133339"

// let numArr = num.split("")
// let arr = new Array(10).fill(0)

// for(let i = 0; i < arr.length; i++){
//     let ascii = numArr[i].charCodeAt()
//     arr[ascii - 48] = arr[ascii - 48] + 1

//     if(arr[ascii - 48] == 3){
//         console.log(ascii-48)
//         break
//     }
// }

/**
 * CHECK IF ALL A's appears before B's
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
 * PERCENTAGE OF LETTER IN STRING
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
 *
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
 * STRONG PASSWORD CHECKER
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