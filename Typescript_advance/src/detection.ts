function detectType(val:number | string){
    if(typeof val === "string"){
        return val.toLowerCase()
    }
    return val + 3
}

function provideId(id:string | null){
    if(!id){
        console.log("please provide Id");
        return
    }
    id.toLowerCase()
}

//type narrowing


interface User{
    name: string,
    email:string
}


interface Admin{
    name: string,
    email:string,
    isAdmin:boolean
}

function isAdminAccount(account:User | Admin){
    if("isAdmin" in account){
        return account.isAdmin
    }
}






interface Circle{
    kind:"circle"
    radious:number
}

interface Square{
    kind: "square",
    side:number
}

interface Rectangle{
    kind:'rectangle',
    length:number,
    width:number
}

type Shape=Circle | Square | Rectangle
 function getTrueShapee(shape:Shape){
    if(shape.kind==="circle"){
        return Math.PI * shape.radious ** 2
    }
    //return shape.side * shape.side
 }

function getArea(shape: Shape){
    switch(shape.kind){
        case "circle":
            return Math.PI * shape.radious**2
        case "square":
            return shape.side * shape.side
        case "rectangle":
            return shape.length * shape.width

        default:
            const _defaultforshape: never = shape
            return _defaultforshape
        }
}


















