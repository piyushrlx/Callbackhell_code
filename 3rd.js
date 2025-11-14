function Ist()
{
    return new Promise(resolve=>
    {
         setTimeout(()=> {
        console.log("Step 1 is completed") 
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
        },3000);

    }
    )
}
async function run_program()
{
    await Ist()
      await iind()
        await iird()
}
run_program()
