/*49. Group Anagrams
*
const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

1 approach: Hash Map  
sorted values ko key bna linge or agr agin mila to add kringe 
map {
   aet: [eat, tea, ate],
   ant: [tan, nat],
   abt: [bat]

}
   return map.values()

   time complexity: O(n*mlogm) where n is the number of strings and m is the maximum length of a string. Sorting each string takes O(mlogm) time.
   space complexity: O(n m) where n is the number of strings and m is the maximum length of a string. We store all the strings in the hash map.
*/

var groupAnagrams = function(strs) {
    let map=new Map()
    for(let i =0;i<strs.length;i++){
        let sortedStr=strs[i].split("").sort().join("")    
        if(!map.has(sortedStr)){
            map.set(sortedStr,[strs[i]])
        }else{
            map.get(sortedStr).push(strs[i])
        }
    }
    return [...map.values()]
};