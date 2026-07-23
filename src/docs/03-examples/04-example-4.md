# Example 4 - Various operations on vectors

```python
from matricia import Vector

u = Vector(2, 1, -2)
print(u)

v = Vector(x=1, y=1, z=0)
print(v)

dot_product = u * v
print(dot_product)

cross_product = u.cross(v)
print(cross_product)

cross_product_mag = cross_product.magnitude()
print(cross_product_mag)

angle_between = Vector.angle_between(u, v, in_degrees=True)
print(angle_between)

u_onto_v = u.project_onto(v)

print(u_onto_v)
```
