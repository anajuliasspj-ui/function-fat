function fat(n){
    if (n === 0 || n ===1){
        return 1
    }
    return n*fat(n - 1)
}

n = 10
console.log(`fatorial de ${n} = ${fat(n)}`)