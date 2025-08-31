// Endpoint for querying the fibonacci numbers.
import { Request, Response } from 'express';
import { fibonacci } from './fib';

export default function fibonacciHandler(req: Request, res: Response): void {
  const numStr: string = req.params.num;
  const num: number = parseInt(numStr, 10);

  // Check if the parsed number is valid
  if (isNaN(num)) {
    res.status(400).send('Invalid number provided');
    return;
  }

  const fibN: number = fibonacci(num);
  const result: string = fibN < 0 
    ? fibonacci(${num}) is undefined
    : fibonacci(${num}) is ${fibN};

  res.send(result);
}
