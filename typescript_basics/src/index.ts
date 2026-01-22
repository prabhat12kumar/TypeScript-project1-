//let age: number=20;
//if (age<50)
//    age += 10;
//console.log(age);

//let sales =123_456_789;
//let course = 'Typescript';
//let is_published=true;
//let level;

//function render(document){
//    console.log(document)
//}


 //let numbers=[1,2,'3'];
//let numbers=[]
//numbers[0]=1;
//numbers[1]='1';

//let numbers: number[] = []
//numbers.forEach(n => n.)

//let user:[number,string]=[1,'prabhat']
//let user:[number,string,boolean,]=[1,'prabhat',true]

//enums


//const small=1;
//const medium=2;
//const large=3;



//enum Size {small=1,Medium,Large};
//let mySize: Size = Size.Medium;
//console.log(mySize)


//const enum Size {small=1,Medium,Large};
//let mySize: Size = Size.Medium;
//console.log(mySize)


//function calculateTax(income: number, taxYear: number):number{
    //return 0;
 //   let x;
  //  if (taxYear<50000)
   //     return income*1.2;
    //return income*1.3;
//}

//calculateTax(10_000,2023)


//OBJECTS

//let employee = {id: 1};
//employee.name = 'Mosh';

//let employee:{
    //readonly id:number,// readonly stops from accidenlty modifying 
    //name:string,
    //retire: (date:Date)=>void
//} = {id:1, name:'Prabhat',retire:(date:Date)=>{console.log(date);}
 //   };

//ALIASES

//type Employee={
    //readonly id:number,
    //name:string,
    //retire: (date:Date)=>void

//}

//let employee: Employee = {
// id:1,
    // name:'Prabhat',
     //retire:(date:Date)=>{
     //   console.log(date);
     //}
    //};


//UNION TYPE

//function kgToLbs(weight: number | string): number{
//    if (typeof weight === 'number')
//        return weight*2.2;
//    else
//        return parseInt(weight)*2.2;}
//kgToLbs(10);kgToLbs('10kg')


// Intersection type

//type Draggabl = {
//    drag: ()=> void};
//type Resizable = {
//    resize: () => void};

//type UIWidget = Draggabl & Resizable;
//let TextBox: UIWidget = {
//    drag: ()=>{},
//    resize: () => {}}

//LITERAL TYPE(exact , specific)

//type Quantity = 50 | 100;
//let quantity: Quantity=100;

//type Metrix ='cm' | 'inch';


// NILLABLE TYPE

//function greet(name: string | null | undefined){
 //   if(name)
  //      console.log(name.toUpperCase());
   // else
    //    console.log('not applicable');}
//greet(null)
//greet(undefined)



//type Customer={
//    birthday: Date
//};
//function getCustomer(id: number): Customer | null {
 //   return id === 0 ? null : {birthday: new Date()}}
//let customer = getCustomer(0);
//if(customer !== null && customer !== undefined)
    //console.log(customer.birthday);
//2nd way

//console.log(customer?.birthday.getFullYear);


//let log: any = (message: string)=> console.log(message)
//let log:any=null;
//log()







