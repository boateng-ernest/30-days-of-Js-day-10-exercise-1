// 30 Days of js - Day 10 exercise 1

// Q1
const emptyset = new Set()
console.log(emptyset)

// Q2
const numset = new Set()
for (let i = 0; i <= 10; i++) {
numset.add(i)
}
console.log(numset)

// Q3
numset.delete(2)
console.log(numset)
console.log(numset.size)

// Q4
numset.clear()
console.log(numset)

// Q5
const animals = ['dog', 'cat', 'monkey', 'snake', 'ant']
const setofanimals = new Set(animals)
console.log(setofanimals)

// Q6
countries = [
  ['Finland', 'Helsinki'],
  ['Sweden', 'Stockholm'],
  ['Norway', 'Oslo'],
  ['Ghana', 'Accra'],
  ['Germany', 'Berlin']
]
const map = new Map(countries)
console.log(map)
console.log(map.size)