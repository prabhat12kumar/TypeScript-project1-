// class User{
//     public email:string
//     private name:string
//     readonly city:string="Siwan"
//     constructor(email:string, name:string){
//         this.email=email;
//         this.name = name;
//     }
// }


// const prabhat = new User("pk@", "prabhat")
//prabhat.city="bbsr"

//prabhat.name




class User{

    protected _courseCount =1

    readonly city:string="Siwan"
    constructor(
        public email:string,
        public name:string,
        //private userId:string
        ){
        
    }

    private deleteToken(){
        console.log("deleted");
    }

    get getAppleEmail():string{
        return `apple${this.email}`
    }

    get courseCount(): number{
        return this._courseCount
    } 

    set courseCount(courseNum){
        if (courseNum <= 1){
            throw new Error("Couurse count should not be less than 1")
        }
        this._courseCount = courseNum
    }
}



class SubUser extends User{
    idFamily:boolean=true
    changeCourseCount(){
        this._courseCount =4
    }
}



const prabhat = new User("pk@", "prabhat")

prabhat.name
