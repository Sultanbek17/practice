print("========= number ==========")
# in JAVA -> variable is a name storage location
# in Python -> variable is named reference (reference nomlanishi)

count = 100
count_type = type(count)
print(f"the count: {count} and type: {count_type}")

# in python everything is object
# NUMBER is also object
result1 = count.bit_count()  # method
result2 = count.numerator  # state
print(result1, result2)
