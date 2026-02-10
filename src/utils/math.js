// returns first n fibonacci numbers
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  let series = [0, 1];
  for (let i = 2; i < n; i++) {
    series.push(series[i - 1] + series[i - 2]);
  }
  return series;
}

// checks if num is prime
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2 || num === 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

// keeps only prime numbers from array
function filterPrimes(arr) {
  return arr.filter(isPrime);
}

// finds gcd of two numbers
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  if (a === 0) return b;
  if (b === 0) return a;
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

// finds lcm of two numbers
function lcmTwo(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

// finds lcm of whole array
function lcm(arr) {
  if (arr.length === 1) return Math.abs(arr[0]);
  return arr.reduce((acc, val) => lcmTwo(acc, val));
}

// finds hcf of whole array
function hcf(arr) {
  if (arr.length === 1) return Math.abs(arr[0]);
  return arr.reduce((acc, val) => gcd(acc, val));
}

module.exports = { fibonacci, filterPrimes, lcm, hcf };
