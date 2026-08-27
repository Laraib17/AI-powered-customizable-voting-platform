const fs = require("fs")
function gather(resolve) {
    setTimeout(resolve, 4000)
}
function runit(gather) {
    return new Promise(gather)
}
function print_it(contents) {
    console.log(contents)
}
const p = runit()
p.then(print_it)