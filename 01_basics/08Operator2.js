let num = 78;
let strnum = "78";
console.log(num == strnum);        // true  (values match after type conversion)
console.log(num === strnum);       // false (different types: number vs string)

console.log("2" > 1);              // true  ("2" converts to number 2)
console.log("02" > 1);             // true  ("02" converts to number 2)

// The comparison between two different data types should not occur
console.log(null > 0);             // false (null converts to 0; 0 > 0 is false)
console.log(null == 0);            // false (equality check does not convert null to 0)
console.log(null >= 0);            // true  (null converts to 0; 0 >= 0 is true)
console.log(null < 0);             // false (null converts to 0; 0 < 0 is false)
console.log(null <= 0);            // true  (null converts to 0; 0 <= 0 is true)

// For % operator, sign of the dividend is considered
console.log(-5 % 3);               // -2
console.log(5 % "-3");             // 2
console.log(-5 % "-3");            // -2

console.log(-5 / 3);               // -1.6666666666666667
console.log(5 / "-3");             // -1.6666666666666667
console.log(-5 / "-3");            // 1.6666666666666667

const x = 4;
const y = "-1";
console.log(+x);                   // 4
console.log(+y);                   // -1 (unary + converts string to number)
console.log(+true);                // 1  (true converts to 1)
console.log(+false);               // 0  (false converts to 0)
