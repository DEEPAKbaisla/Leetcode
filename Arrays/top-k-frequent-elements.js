/* 347. Top K Frequent Elements
/*
 q-  Input: nums = [1,1,1,2,2,3], k = 2
     Output: [1,2]
*/

/*Step 1: Map banana (frequency count)

Loop i = 0 se 5 tak chalega.

i	nums[i]	map.has?	Action	map ab
0	1	nahi	set(1, 1)	{1:1}
1	1	haan	set(1, 1+1)	{1:2}
2	1	haan	set(1, 2+1)	{1:3}
3	2	nahi	set(2, 1)	{1:3, 2:1}
4	2	haan	set(2, 1+1)	{1:3, 2:2}
5	3	nahi	set(3, 1)	{1:3, 2:2, 3:1}

Final map: {1:3, 2:2, 3:1}

Step 2: Buckets banana

Loop i = 0 se 6 tak (kyunki i <= nums.length), har baar ek khali array push hoga.

buckets = [ [], [], [], [], [], [], [] ]
index:      0   1   2   3   4   5   6

Index ka matlab hai frequency. Max frequency 6 ho sakti hai (agar saare elements same hote), isliye 7 buckets chahiye.

Ab map ke elements ko bucket me daalo:

num	freq	Action	buckets
1	3	buckets[3].push(1)	[ [], [], [], [1], [], [], [] ]
2	2	buckets[2].push(2)	[ [], [], [2], [1], [], [], [] ]
3	1	buckets[1].push(3)	[ [], [3], [2], [1], [], [], [] ]

Final buckets:

index:   0    1    2    3    4    5    6
value:  []  [3]  [2]  [1]   []   []   []
Step 3: Peeche se k elements uthana

result = [], loop i = 6 se 1 tak (peeche se aage).

i	buckets[i]	Kya hua	result	length === k (2)?
6	[]	khali, skip	[]	-
5	[]	khali, skip	[]	-
4	[]	khali, skip	[]	-
3	[1]	j=0: push(1)	[1]	1 ≠ 2, nahi
2	[2]	j=0: push(2)	[1, 2]	2 === 2, haan!

return result chal gaya.

Final Output
[1, 2]
*
*/
var topKFrequent = function (nums, k) {
    let map = new Map()
    for (let i = 0; i < nums.length; i++) {
        if (!map.has(nums[i])) {
            map.set(nums[i], 1)
        } else {
            map.set(nums[i], map.get(nums[i]) + 1)
        }
    }
      // Step 2: Frequency ke hisaab se buckets banao
    const buckets = [];
    for (let i = 0; i <= nums.length; i++) {
        buckets.push([]);
    }
     // Har number ko uski frequency wale bucket me daalo
    for (const [num, freq] of map) {
        buckets[freq].push(num);
    }

     // Step 3: Peeche se (zyada frequency se) k elements uthao
    const result = [];
    for (let i = buckets.length - 1; i > 0; i--) {
        for (let j = 0; j < buckets[i].length; j++) {
            result.push(buckets[i][j]);
            if (result.length === k) {
                return result;
            }
        }
    }

    return result;
};

/*
*example 2:
Ek aur example (jisme ek bucket me 2 elements honge)

nums = [4,4,5,5,6], k = 2

Map: {4:2, 5:2, 6:1}

Buckets (length 5, to index 0 se 5):

index:   0    1       2        3    4    5
value:  []  [6]   [4, 5]      []   []   []

Step 3:

i=5, 4, 3: khali, skip
i=2: buckets[2] = [4, 5]
j=0: push(4) → [4], length 1 ≠ 2
j=1: push(5) → [4, 5], length 2 === k, return

Output: [4, 5]

Dekho, bucket 1 (jisme 6 hai) tak pahunchne ki zaroorat hi nahi padi, kyunki k = 2 elements pehle hi mil gaye.

*/