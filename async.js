const {readFile, writeFile} = require('fs');

console.log('start');
//synchronus method
readFile('./content/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    const first = result;
    readFile('./content/second.txt','utf8',(err,result)=>{
        if(err){
        console.log(err)
        return
    }
    const second = result
    writeFile('./content/result-async.txt',
        `here is the result bitch: ${first},${second}`,
        (err,result)=>{
            if(err){
                console.log(err)
                return
            }
            console.log('done whith this task')
        }
    )
    })
})
console.log('starting next task')
