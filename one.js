function Ist()
{
    return new Promise(resolve=>
    {
         setTimeout(()=> {
        console.log("Step 1 is completed") 
        resolve()
    },2000);

    }
    )
}
function iind()
{
     return new Promise(resolve=>
    {
         setTimeout(()=> {
        console.log("Step 2 is completed")  
        resolve()  
    },1000);

    }
    )
}
function iiird()
{ 
     return new Promise(resolve=>
    {
         setTimeout(()=> {
        console.log("Step 3 is completed")
        resolve()
        },3000);

    }
    )
}
Ist().then(iind).then(iiird).then(()=>console.log("All Finished"))