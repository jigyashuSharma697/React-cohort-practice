var marks = {
    maths:60,
    comp:70,
    eng:90
}

localStorage.setItem('marks', JSON.stringify(marks))
console.log(JSON.parse(localStorage.getItem('marks',marks)))
