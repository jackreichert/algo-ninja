# Hints

## 1

A breadth-first walk fits equal step costs. Here each road has its own toll.

## 2

Always extend the route with the smallest toll so far. A heap stores those routes.

## 3

Skip a heap entry if a cheaper route to that town is already known. Only queue strict improvements so a zero-cost cycle cannot keep adding entries. The first time you settle the goal, return that toll.
