// Fibonacci sequence using loop
function fibs(num) {
  if (num <= 0) return [];
  if (num === 1) return [0];

  let sequence = [0, 1];
  let firstIndex = 0;
  let secondIndex = 1;
  let prev1;
  let prev2;
  while (sequence.length < num) {
    prev1 = sequence[firstIndex];
    prev2 = sequence[secondIndex];
    sequence.push(prev1 + prev2);
    firstIndex += 1;
    secondIndex += 1;
  }
  console.log(sequence);
}

fibs(8);

// Fibonacci sequence using recursion

function fibsRec(num) {
  if (num === 1) return [0];
  if (num === 2) return [0, 1];
  let seq = fibsRec(num - 1);
  seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
  return seq;
}

console.log(fibsRec(8));
