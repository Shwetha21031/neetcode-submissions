class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hasDuplicates = new Set()
        for(let i of nums){
            if(hasDuplicates.has(i)) return true
            hasDuplicates.add(i)
        }
        return false
    }
}
