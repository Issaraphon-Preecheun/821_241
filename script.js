let number1 = 5 
let number2 = 8
let condition = number1 >= 3 && number2 >= 5

console.log("Result of condition: " , condition)

let counter = 0
while (counter < 10) {
    console.log("Hello")
    counter++
}

for (let counter2 = 0 ; counter2 <10 ; counter2++){
    console.log("Hello2")
}

let age1 = 30
let age2 = 40
let ages = [20,30,40]
console.log("age" , ages[0])

let ages2 = [100]
ages2.push(40)

console.log(ages2)

ages2.pop()
console.log(ages2)

let name_list = ['aaa','bbb','ccc']
console.log(name_list)

name_list.push("ddd")
console.log(name_list)

for (let index =  0 ; index < name_list.length ; index++){
    console.log("name list ",name_list[index])
}

let student = [{
    age: 30,
    name: 'aa',
    grade: 'F'
},{
    age: 50,
    name: 'bb',
    grade: 'A'
}]

console.log(student[0].grade)

for (let index = 0 ; index < student.length ; index++){
    console.log(student[index].age)
    console.log(student[index].name)
    console.log(student[index].grade)
}

let score = 0
let grade =''


function calculation_grade (score){
    if (score >= 80){
        grade = 'A'
    } else if (score >=70){
        grade = 'B'
    } else if (score >=60){
     grade = 'C'
    } else if (score>=50){
        grade = 'D'
    } else {
        grade = 'F'
    }
    return grade
}

let grade1 = calculation_grade(80)
console.log('grade1: ', grade1)

let score3 = [10,20,30]
for (let index = 0; index < score3.length; index++){
    console.log('score3',score3[index])
}

score3.forEach((s) => {
    console.log('score3', s)
})

score3 = score3.map((s) => {
    return s*2
})

score3.forEach((s) => {
    console.log('score3' , s)
})