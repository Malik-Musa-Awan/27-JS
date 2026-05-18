// Immdediately Invoked Function Expression (IIFE)

let age

(function add(a,b) {
    console.log (a + b);
})(2, 3);

(function say(){
    console.log("Hey");
})();

(()=>console.log("I am Es6"))();

const value=(()=>100)();
console.log(value);



// let data
// async function getData(){
//     data= await fetch()
// }

// getData();

const data=(async()=>await fetch())();

const atm=function(initialBalance){
    let balance=initialBalance;
    function withdraw(amt){
        if(amt>balance){
            return ("Insufficient Balance");
        }
        else{
            balance-=amt;
            return balance;
        }
    }
    return withdraw;
};

const musa=atm(1000);
console.log(musa.withdraw(100));
console.log(musa.withdraw(100));
console.log(musa.withdraw(1000));