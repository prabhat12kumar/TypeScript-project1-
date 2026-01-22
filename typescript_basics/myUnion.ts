let score:number | string| boolean =33

score=44

score = "55"

type User = {
    name:string;
    id:number
}

type Admin = {
    username:string;
    id:number
}

let prabhat: User | Admin = {name: "prabhat", id:3714}
prabhat={username: "pk",id:108}


//Arrays

const data: number[]=[1,2,3]
const data2: string[]=['1','2','3']
const data1: string[] | number[]=[1,2,3]
const data3: (string | number)[]=[1,'2',3]

let pi:2.13 = 2.13
//pi=3.14







