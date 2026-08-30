function SetTimeoutPromisified(duration) {
    return new Promise(function helper(resolve) {
        setTimeout(resolve, duration)
    })
}