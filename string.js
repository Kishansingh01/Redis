const client= require('./client');

async function init(){
    await client.set("msg:6","Hey from NodeJS");
    const result2=await client.get("msg:6");
    console.log(result2)

    await client.set("msg:7","I have made this token for expiring");
    const result3=await client.get("msg:7");
    console.log("Expiry result:-->",result3)

     await client.set("msg:8","I have made this token for expiring");
    await client.expire("msg:8",10)
    const result4=await client.get("msg:8");
    console.log("Expiry result:-->",result4)


    const result= await client.get("user:1");
    const result1=await client.get("msg:1")
    console.log("Result-->",result)
    console.log("Result1-->",result1)

}
init();