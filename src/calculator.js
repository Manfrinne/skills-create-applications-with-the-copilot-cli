#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 *
 * Supported operations:
 *   add      (+) - Addition:       adds two numbers together
 *   subtract (-) - Subtraction:    subtracts the second number from the first
 *   multiply (×) - Multiplication: multiplies two numbers together
 *   divide   (÷) - Division:       divides the first number by the second
 *
 * Usage:
 *   node calculator.js <operation> <num1> <num2>
 *
 * Examples:
 *   node calculator.js add 5 3        => 8
 *   node calculator.js subtract 10 4  => 6
 *   node calculator.js multiply 6 7   => 42
 *   node calculator.js divide 15 3    => 5
 */

// Addition (+): returns the sum of a and b
function add(a, b) {
  return a + b;
}

// Subtraction (-): returns the difference of a minus b
function subtract(a, b) {
  return a - b;
}

// Multiplication (×): returns the product of a and b
function multiply(a, b) {
  return a * b;
}

// Division (÷): returns the quotient of a divided by b; throws on division by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };

// Run as CLI only when executed directly
if (require.main === module) {
  const [,, operation, arg1, arg2] = process.argv;

  function printUsage() {
    console.log('Usage: node calculator.js <operation> <num1> <num2>');
    console.log('Operations: add, subtract, multiply, divide');
    process.exit(1);
  }

  if (!operation || arg1 === undefined || arg2 === undefined) {
    printUsage();
  }

  const a = parseFloat(arg1);
  const b = parseFloat(arg2);

  if (isNaN(a) || isNaN(b)) {
    console.error('Error: Both arguments must be valid numbers.');
    process.exit(1);
  }

  let result;
  try {
    switch (operation.toLowerCase()) {
      case 'add':      result = add(a, b);      break;
      case 'subtract': result = subtract(a, b); break;
      case 'multiply': result = multiply(a, b); break;
      case 'divide':   result = divide(a, b);   break;
      default:
        console.error(`Error: Unknown operation "${operation}".`);
        printUsage();
    }
    console.log(`${a} ${operation} ${b} = ${result}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
