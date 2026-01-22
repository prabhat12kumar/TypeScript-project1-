interface User{
    readonly dbId: number
    email:string,
    userId:number,
    googleId?:string
    //startTrail:()=>string
    startTrail():string,
    getCoupon(couponname: string):  number
}
interface User{
    githubToken:string
}

interface Admin extends User{
    role: "admin" | "ta" | "learner"
 }


const prabhat:Admin={
    dbId:22, email:"pk@",userId:2211,
    role:"admin",
    githubToken:"githubb",
    startTrail:()=>{
        return "trail started"
    },
    getCoupon:()=>{return 10} //name:"prabhat111"
}

