// util function that computes the fibonacci numbers
export function fibonacci(n: number): number {
  // Ensure input is a valid integer
  const num: number = Math.floor(Number(n));
  
  if (isNaN(num)) {
    return -1;
  }
  
  if (num < 0) {
    return -1;
  } else if (num === 0) {
    return 0;
  } else if (num === 1) {
    return 1;
  }

  // Explicitly type the intermediate calculations
  const fib1: number = fibonacci(num - 1);
  const fib2: number = fibonacci(num - 2);
  
  return fib1 + fib2;
}
