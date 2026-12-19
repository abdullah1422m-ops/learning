function printwelcome(){
    console.log("welcome to our maintenance company");
}
const customerName = "abdullah";
const serviceType = "maintenance";
const visitCost = 100;
const partsCost = 20;
const numberOfParts = 3;
function greet(customerName){
    console.log("hello "+customerName);
}
greet("abdullah");
greet("khalid");
function PrintService(serviceType){
    console.log("service requested :"+ serviceType);
}
PrintService("AC repair");
PrintService("maintenance");
PrintService("lighting repair"); 
function calculateTotalCost(visitCost, partsCost, numberOfParts){
    const totalCost = visitCost + (partsCost * numberOfParts);
    console.log("total cost :"+ totalCost);
    return totalCost;
}
const totalCost = calculateTotalCost(visitCost, partsCost, numberOfParts);
function calculateDiscount(numberOfParts, totalCost){
    if (numberOfParts >= 5) {
        const discount = 20;
        console.log("discount : 20 SAR" ,totalCost-discount);
        return discount;
    }else{
        console.log("no discount");
        return 0;
    }
}
const discount = calculateDiscount(numberOfParts, totalCost);
