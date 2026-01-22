function addTwo(num:number):number{
    return num+2
}
addTwo(5)

function getUpper(val: string){
    return val.toUpperCase()
}
getUpper('prabhat')

//function signUpUser(name:string, email: string, isPaid:boolean=false){}
//signUpUser("prabhat","prabhat113@gmail",true)

//let loginUser = (name:string, email: string, isPaid:boolean)=>{}
//loginUser("prabhu", "p@gamil")



//function getValue(myval:number){
//    if(myval>5){
//        return true
 //   }
  //  return "200 ok"}

//const getHello=(h:string):string =>{
//    return ""}

const heroes = ["virat", "dhoni","rohit"]
heroes.map((hero):string =>{
    return hero
})


function consoleError(errmsg: string): void{
    console.log(errmsg);

}

function chandleError(errmsg: string): never{
    throw new Error(errmsg);
    
}








export{}