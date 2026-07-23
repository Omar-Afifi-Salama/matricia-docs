# Example 2 - Creating a vector from two points

```python
from matricia import Point
from matricia import Vector

p = Point(1,3,0)
q = Point(2,-1,3)
pq = q - p
print(p, q, pq)

a = Point(1, -1, 2)
b = Point(2, 0, 1)
c = Point(-1, 3, 1)
d = Point(0, -2, 2)

print((b-a) + (d-c))

v1 = Vector(4, -1, 4)
print(v1.normalize())
```
