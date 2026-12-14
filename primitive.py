print("\n========= number ==========")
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

print("\n========= string ==========")

course = "AI Python FullStack"
result = type(course)
print(f"the result (1): {result}")

result = course.title()
print(f"the result (2): {result}")

result = course.upper()
print(f"the result (3): {result}")

result = course.replace("FullStack", "MasterClass")
print(f"the result (4): {result}")

print("\n========= boolean =========")
