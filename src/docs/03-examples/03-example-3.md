# Example 3 - Creating vectors from points then figuring out the angle between them and then the magnitude of their cross product

```python
from matricia import Point
from matricia import Vector
from matricia.tools.utils import angle_between

p = Point([3, -2, -1])
q = Point(1, 5, 4)
r = Point(x=2, z=-6)

qp = p - q
qr = r - q

print(qp)
print(qr)

angle = angle_between(qp, qr, True)

print(angle)

print(qr.scalar_projection_onto(qp))

print(0.5 * qp.cross(qr).magnitude())
```
