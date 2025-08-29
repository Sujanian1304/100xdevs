/*
  Implement a function `calculateTotalSpentByCategory` which takes a list of transactions as parameter
  and return a list of objects where each object is unique category-wise and has total price spent as its value.
  transactions is an array where each
  Transaction - an object like 
        {
		id: 1,
		timestamp: 1656076800000,
		price: 10,
		category: 'Food',
		itemName: 'Pizza',
	}
  Output - [{ category: 'Food', totalSpent: 10 }] // Can have multiple categories, only one example is mentioned here
*/

function calculateTotalSpentByCategory(transactions) {
 const final=[];
  let n=transactions.length;
  for(let i=0;i<n;i++){
    let n1=final.length;let flag=0;
    for(let j=0;j<n1;j++){
      if(transactions[i].category==final[j].category){
        final[j].totalSpent+=transactions[i].price;
        flag=1;
        break;
      }
    }
    if(flag==0) final.push({category:transactions[i].category,totalSpent:transactions[i].price});
  }
  return final;
}

module.exports = calculateTotalSpentByCategory;
