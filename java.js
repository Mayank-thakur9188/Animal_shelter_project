// const var let
// const and let are block level element { }

// data type in js

// 1) premetive data type
//  2) non premetive data type
// 1):
// number , string , bollean , undefined ,null,bigint,Int

// 2): object: it is a collection of values it is stored in form  of 
// key:value

const student = {
    fullname: "mayank",
    age : 20,             //objects example
    cgpa:9.8
};
console.log(student);
console.log(student["fullname"]);            // here are two vay to print the indivival value of student
console.log(student.age);         

// if i want to uptade something in java
student.age = 30
console.log(student.age)
// note constant variable ki key ko chnage kar sakte hai magar constatnt ko nhi



            //   impt point
a = 20
b = "mayank"
c=a+b
console.log(c)
// is main main agar ek  string bnau ga or us main ek num add karu ga  to wo ek string ban jaye gi
// 20mayank nam ki
             

 
                    // operator in js
// arthamatic operators
// + - * / % ** a++= a+1 , a--=a-1


                //    /logical operator
// and:&&
// or : ||
// not: !



                //    condition statement
let age = 18 ;
if(age==18){
  console.log( " you are alligebel")
}

// let age =  define
// if(condition){
//     jo print karanana hai
// }

            //    loops in js
// again again code execute krna

// for loop while do-while
for(let i=1; i<=5;i++){
    console.log("mayank")
}
// for(let sum = 0; y=1; y<=10 ;sum++y; i++1 )

    // array
let marks =[10,20,30,40,50];
console.log(marks);
console.log(marks.length);

// looping in Array(for loop)
a = ["iornman","avtar","mayank"]
for(let i = 0 ; i<a.length; i++){        
    console.log(a[i])
}

// for of loop
for(let b of a){
    console.log(b)
}


d = [20,30,40,50,10]
sum = 0
for(let i =0;i<d.length;i++){
     sum= sum+d[i];
}
console.log(sum/d.length)

f = [250,645,300,900,50]
sum =0;
for(let i =0;i<f.length;i++){
    z=(10/100)*f[i]
    sum=sum+z
}
console.log(sum)
