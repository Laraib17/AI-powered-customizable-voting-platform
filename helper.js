const fs = require("fs")
function cleanfile() {
    let y = fs.readFile('a.txt', 'utf-8')
    console.log(y.trim())
}
function promisified_read(arg) {
    return new promises(arg => setTimeout(arg))
}
promisified_read(10000).then(cleanfile)