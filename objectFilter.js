function whatIsInAName(objArr, objValue){
  const keys = Object.keys(objValue);

  return objArr.filter(item => 
    keys.every(key => item.hasOwnProperty(key) && item[key] === objValue[key])
  );
}
 
console.log(whatIsInAName([{ first: "Romeo", last: "Montague" }, { first: "Mercutio", last: null }, { first: "Tybalt", last: "Capulet" }], { last: "Capulet" }))
