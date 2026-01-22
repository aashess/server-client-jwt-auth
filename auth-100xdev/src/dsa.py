

#  Remove Adjacent Duplicates in String. You are given a string s and an integer k. 
#  Write a function to remove k adjacent duplicates from s where the "adjacent" characters are equal.

#  For instance, if k is 3 and the string is "daaabbbaa", since we have "aaa" and "bbb" as adjacent triples,
#   the function should transform the string to "daa", removing the "bbb" first and then the remaining "aaa".

#  s = "daaabbbaa"


# s = 'bbccddi'
# d = 2 *
# b = 2 *
# c= 2 *
# i = 1
# Output: i 

# s = 'aaaabcdddddeee'
# new_array = "bcdeee"
# new_array = 'bcdeee'

# k = 4

# def calculation(s, k):
    # s_arr = []
    # # for(i=0, i<s.length, i++ )
    # for i in s:
    #     s_arr.append(i)

    # sorted_arr = []

    # for i in range(len(s_arr)): 
    #     for j in range(len(s_arr)):
    #         j = j+i
    #         if j < len(s_arr):
    #             if j == len(s_arr)-1:
    #                 break
    #             if s_arr[i] == s_arr[j+1]:          
                    
    #                 print(s_arr[i])
    #             else: 
    #                 print("Not matched")
                    
    # return s_arr


def calculation(s, k):
    s_arr = []

    # convert string to list
    for ch in s:
        s_arr.append(ch)

    # print("Ch value: ",s_arr)

    i = 0
    while i < len(s_arr):
        count = 1
        j = i + 1

        # count adjacent duplicates
        while j < len(s_arr) and s_arr[i] == s_arr[j]:
            count += 1
            j += 1

        # if k duplicates found, remove them
        if count == k:
            del s_arr[i:i+k]
            i = max(i - 1, 0)  # step back to re-check adjacency
        else:
            i += 1

    return "".join(s_arr)

#  looop 1 
    # 

s = str(input("Enter your String: "))
k = int(input("Enter your integer: "))
result = calculation(s, k)

print(result)