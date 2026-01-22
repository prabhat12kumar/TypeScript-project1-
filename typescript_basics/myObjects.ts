//const User={
//    name:"prabhat",
//    email:"prabhat@gmail",
//    isActive:true
//}

//function createUser(name: string, isPaid:boolean){}
//createUser({name:"prabhat",})

//function createCourse():{name: string, price:number}{
//    return {name:"reactja", price:299}
//}

// Type aliases


//type User={
//    name:string,
//    email:string,
//    isActive:true
//}

//function createUser(user: User):User{
//    return {name:"",email:"",isActive:true}
//}

//createUser({name:"",email:"",isActive:true})




type User={
    readonly _id:string,
    name:string,
    email:string,
    isActive:boolean,
    credcardDetails?:number

}
//function createUser(u:User){}
let myUser: User={
    _id:"123",
    name:"p",
    email:"p@gmail",
    isActive:false,
}

type cardNumber = {
    cardNumber:string
}
type cardDate = {
    cardDate:string
}

type cardDetails = cardNumber & cardDate & {
    cvv:number
} 



myUser.email="pr@gmail"
//myUser._id="123"












export {}


