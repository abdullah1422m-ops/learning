const customerName = "abdullah";
const serviceType = "maintenance";
const visitCost = 100;
const partsCost = 20;
const numberOfParts = 5;
const totalCost = visitCost + (partsCost * numberOfParts);
console.log( "customer name :"+ customerName);
console.log("service type :"+ serviceType);
console.log(" cost of visit :" ,visitCost,"sar" );
console.log(" cost of parts : one part =" ,partsCost, "SAR");
console.log("your order is : ", numberOfParts, "pieces" );
//console.log("total cost : ",visitCost+numberOfParts*partsCost,"SAR");
console.log("total cost : ",totalCost,"SAR");
// applied delivery cost if number of parts is less than 10 and applied free delivery if number of parts is greater than or equal to 10
if (numberOfParts >= 10) { console.log("free delivery"); }
 else { console.log("delivery cost : 50 SAR"); }
 // applied discount if number of parts is greater than or equal to 5
    if (numberOfParts >= 5) // if we but >5 then it well not take the num 5  
    { console.log("discount : 20 SAR" ,totalCost-20); }
 else { console.log("no discount applied"); }