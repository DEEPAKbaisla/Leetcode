/*118. Pascal's Triangle
*
The Core Idea

In Pascal's Triangle:

Row i has i + 1 numbers.
The first number (j = 0) and last number (j = i) are always 1.
Every middle number = the two numbers above it added together.


        1
      1   1
    1   2   1
  1   3   3   1
1   4   6   4   1 

For example, the 2 in row 2 comes from 1 + 1 (the two numbers above it).

Step-by-Step Dry Run

Start: result = []

i = 0 (row has 1 element)

j = 0 → first element → push 1
row = [1]
result = [[1]]

i = 1 (row has 2 elements)

j = 0 → first → push 1
j = 1 → last (j === i) → push 1
row = [1, 1]
result = [[1], [1,1]]

i = 2 (row has 3 elements)

j = 0 → first → push 1
j = 1 → middle → result[1][0] + result[1][1] = 1 + 1 = 2
j = 2 → last → push 1
row = [1, 2, 1]
result = [[1], [1,1], [1,2,1]]

i = 3 (row has 4 elements)

j = 0 → push 1
j = 1 → result[2][0] + result[2][1] = 1 + 2 = 3
j = 2 → result[2][1] + result[2][2] = 2 + 1 = 3
j = 3 → push 1
row = [1, 3, 3, 1]

i = 4 (row has 5 elements)

j = 0 → push 1
j = 1 → result[3][0] + result[3][1] = 1 + 3 = 4
j = 2 → result[3][1] + result[3][2] = 3 + 3 = 6
j = 3 → result[3][2] + result[3][3] = 3 + 1 = 4
j = 4 → push 1
row = [1, 4, 6, 4, 1]

final output
[
  [1],
  [1, 1],
  [1, 2, 1],
  [1, 3, 3, 1],
  [1, 4, 6, 4, 1]
]
Key Formula to Remember:
result[i][j] = result[i-1][j-1] + result[i-1][j]
*/

var generate = function (numRows) {
  const result = [];

  for (let i = 0; i < numRows; i++) {
    const row = [];

    for (let j = 0; j <= i; j++) {
      if (j === 0 || j === i) {
        row.push(1);
      } else {
        row.push(result[i - 1][j - 1] + result[i - 1][j]);
      }
    }

    result.push(row);
  }

  return result;
};