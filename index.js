// Problem 1: Reverse a String
function ReverseString(str) {
  return str.split("").reverse().join("");
}
console.log(ReverseString("hello"));

// Problem 2: Count Vowels in a String
function CountVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(CountVowels("programming"));

// Problem 3: Check for Palindrome
function Palindrome(str) {
  const con1 = str.split("").join("");
  const con2 = str.split("").reverse().join("");
  // console.log(con1, con2);
  if (con1 !== con2) {
    return false;
  } else {
    return true;
  }
}
console.log(Palindrome("level"));

// Problem 4: Find the Maximum Number
function FindMax(arr) {
  const max = Math.max(...arr);
  console.log(max);
}

FindMax([5, 1, 9, 3]);

// Problem 5: Remove Duplicates from an Array

function RemoveDuplicate(arr) {
  const uniqe = [...new Set(arr)];
  console.log(uniqe);
}

RemoveDuplicate([1, 2, 2, 3, 4, 4]);

//Problem 6: Sum of All Numbers in an Array
function GetSum(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
}
console.log(GetSum([1, 2, 3, 4]));

// Problem 7: Find Even Numbers in an Array
function EvenNumber(nums) {
  let evens = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
      evens.push(nums[i]);
    }
  }
  return evens;
}
//explain it
console.log(EvenNumber([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word
function CapitalizeFirstLetter(str) {
  const each = str.split(" ");
  let words = [];
  for (let i = 0; i < each.length; i++) {
    const capWord = each[i].charAt(0).toUpperCase() + each[i].slice(1);
    words.push(capWord);
  }
  return words.join(" ");
}
console.log(CapitalizeFirstLetter("hello world"));

//Problem 9: Find the Factorial of a Number
function Factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}
console.log(Factorial(5));

//Problem 10: PingPong Challenge
function PingPong(numbers) {
  let newArr = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 3 === 0 && numbers[i] % 5 === 0) {
      newArr.push("PingPong");
    } else if (numbers[i] % 3 === 0) {
      newArr.push("Ping");
    } else if (numbers[i] % 5 === 0) {
      newArr.push("Pong");
    } else {
      newArr.push(numbers[i]); //the main point
    }
  }
  console.log(newArr);
}

PingPong([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
]);
