let mame = "Toheev";
console.log("mame");
let age = 14;
if (age>=18){
console.log("Adult");
}else{
        console.log("Mior");
    }

    for(let i=1; i<=5; i++){
        console.log("Number"+i);
    }

    let count=1;
    while(count<=3){
        console.log("count"+count);
        count++;
    }

    document.getElementById('btn').addEventListener('click',()=>{
        alert("Button clicked!");
    })

    document.getElementById("greetBtn").addEventListener("click",()=>{
        document.getElementById("message").innerText="Hello, welcome";
    })

   async function getUsers(){
    try{
        const res = await fetch("https://json.placeholder.typicode.com/users");
        const data = await res.json();
        console.log(data);
    }catch(error){
        console.log("Error",error);
    }
   }
   getUsers();