function Ist(one)
{
    setTimeout(()=> {
        console.log("Step 1 is completed")
        one()
    },2000);
}
function iind(two)
{
    setTimeout(()=> {
        console.log("Step 2 is completed")
        two()
    },1000);
}
function iiird(three)
{
    setTimeout(()=> {
        console.log("Step 3 is completed")
        three()
    },3000);
}
Ist(()=>
{
 iind(()=>
{
    iiird(()=>
   {
    console.log("All Step Finished")
   })
})   
})
