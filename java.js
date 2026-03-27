function calculateTax(amount){
let taxrate=amount * 0.1;
return taxrate;
}
console.log(calculateTax(3));

function convertuppercase(test){
    return test.toUpperCase();
}
console.log(convertuppercase("KEIDEN WOW"));

function findMaximum(num1,num2){
  if(num1 > num2){
    return num1
  }else{
      return num2
          }

}
console.log(findMaximum(5,10));

function isPalindrome(word){
  let reversedWord = word.split("").reverse().join("")
  return word === reversedWord;

}
console.log(isPalindrome("ekitike"))


function  calculateDiscountedPrice(originalPrice, discountPercentage) {

  let discountAmount = (originalPrice * discountPercentage) / 100;
  let discountedPrice = originalPrice - discountAmount;
  return discountedPrice;
}
console.log(calculateDiscountedPrice( 1000, 20));

  