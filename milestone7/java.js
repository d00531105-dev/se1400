let x = false
function menu() {
    if (x === false) {
        x = true;
    
    }   else {
        x = false
    }
    if (x === true) {
        var el = document.querySelector("nav ul")
        console.log(el)
        el.classList.replace('drop', 'dropped')
    

    }   else {
        var el = document.querySelector("nav ul")
        console.log(el)
        el.classList.replace('dropped', 'drop')
    }

    

}
let positive = 0
let negative = 0
function donate() {
    var box = document.querySelector(".donation")
    console.log(box)
    box.classList.replace('donation', 'donation_open')
}
function good() {
    var box = document.querySelector(".donation_open")
    console.log('positive')
    if (positive == 0){
        positive = positive +1
        box.innerHTML = '<p>Thank you! would you like to cover the price of processing your donation?</p> <div> <button onclick="good()">Of Course I would ($3.99)</button> <button onclick="good()"> absolutely(4.99)</button> </div>'
        console.log('2')
    }
    else if (positive == 1){
        positive = positive +1
        box.innerHTML = '<p>Thank you! How much would you like to tip? </p> <div> <button onclick="good()">20%</button> <button onclick="good()">30%</button> <button onclick="good()">40%</button> <button onclick="good()">50%</button></div>'
    }
    else if (positive == 2) {
        positive = 0
        negative = 0
        box.classList.replace('donation_open', 'donation')
        box.innerHTML = '<p>Would you like to donate to Evan?</p><div><button onclick="good()">Of Course I would ($29.99)</button><button onclick="bad()">No I HATE my students</button></div>'
    }
}
function bad() {
    var box = document.querySelector(".donation_open")
    negative = negative +1
    console.log (`at start it is ${negative}`)
    if (negative == 1){
        box.innerHTML = "<p>Whoops! Are you SURE you don't want to donate to Evan???</p> <div> <button onclick='good()'>I'm sorry I would like to donate ($3.99)</button> <button onclick='bad()'>No I REALLY HATE my students</button> </div>"
    }
    else if (negative == 2){
         box.innerHTML = "<p>Thats is prepare for the consequences</p> <div> <button onclick='bad()'>prepare yourself</button></div>"
    }
    else if (negative == 3) {
        box.innerHTML = "<p>So I don't actually know how to destroy your pc can you just like drag your system 32 file to the trash.</p> <div> <button onclick='bad()'>Ok</button></div>"
    }
    else if (negative == 4) {
        box.innerHTML = "<p>So I don't actually know how to destroy your pc can you just like drag your system 32 file to the trash.</p> <div> <button onclick='bad()'>Ok</button></div>"
    }
    else if (negative == 5) {
        negative = 0
        positive = 0
        box.classList.replace('donation_open', 'donation')
        box.innerHTML = '<p>Would you like to donate to Evan?</p><div><button onclick="good()">Of Course I would ($29.99)</button><button onclick="bad()">No I HATE my students</button></div>'
        console.log (`it is now ${negative}`)

    }
}