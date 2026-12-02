/* q- Swapping Nodes in a Linked List
*
Idea (One Pass, Two Pointers)
1)first ko k-th node tak le jao (aage se k-th).
2)Ek runner pointer first se start karo, aur second ko head se start karo.
3)runner ko list ke end tak chalao, aur saath mein second ko bhi ek-ek step aage badhao.
4)Jab runner last node par pahunchega, second peeche se k-th node par hoga, kyunki dono ke beech k-1 ka gap hai.
5)first.val aur second.val swap kar do.
*/

var swapNodes = function(head, k) {
    let first = head;
    for (let i = 1; i < k; i++) {
        first = first.next;          // aage se k-th node
    }

    let second = head;
    let runner = first;
    while (runner.next) {
        runner = runner.next;
        second = second.next;        // peeche se k-th node
    }

    [first.val, second.val] = [second.val, first.val];  // values swap
    return head;
};