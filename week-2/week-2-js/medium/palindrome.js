/*
  Implement a function `isPalindrome` which takes a string as argument and returns true/false as its result.
  Note: the input string is case-insensitive which means 'Nan' is a palindrom as 'N' and 'n' are considered case-insensitive.
*/

function isPalindrome(str) {
  let str1=str.toLowerCase();
  let str2='';
  for(let i=0;i<str1.length;i++){
    if(str1.charCodeAt(i)>=97&&str1.charCodeAt(i)<=122) str2+=str1[i];
  }
  let str3=str2.split('').reverse().join('');
  if(str2==str3) return true;
  else return false;
}

module.exports = isPalindrome;
