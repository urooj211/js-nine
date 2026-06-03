//q1 emty array

//var student =[]

//q2 object array

//var student = new array ();


//q3 string array

//var fruits = ["Apple", "Mango", "Banana"];
//document.write(fruits);

//q4 num array

//var numbers = [10 , 20 ,30 , 40];
//document.write(numbers)


//q4 boolean array


//var result = [true , false , true];
//document.write(result)



//q5 var mixed array

//var mixed = ["Ali" , 20 , true]
//document.write(mixed)


//q6 qualification array

//var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];


//document.write ("<h2>Qualifications:</h2>");
//for(var i = 0; i < qualifications.length; i++){
    //document.write((i+1) + ") " + qualifications[i] + "<br>");
//}


//q7  student score


//var students = ["Ali", "Sara", "Ahmed"];
//var scores = [400, 450, 350];

//for(var i = 0; i < students.length; i++){
    //var percentage = (scores[i] / 500) * 100;

    //document.write(
      //  "Score of " + students[i] +
      //  " is " + scores[i] +
    //    ". Percentage: " + percentage + "%<br>"
  //  );
//}


//q8  student score

//var colors = ["Red", "Green", "Blue"];

//document.write(colors + "<br>");

//colors.unshift("Yellow");
//document.write(colors + "<br>");

//colors.push("Black");
//document.write(colors + "<br>");

//colors.shift();
//document.write(colors + "<br>");

//colors.pop();
//document.write(colors + "<br>");



//q9  student score



//var scores = [320, 230, 480, 120];

//document.write("Before Sort: " + scores + "<br>");

//scores.sort();

//document.write("After Sort: " + scores);





//q10  city


//var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

//var selectedCities = cities.slice(0, 3);

//document.write("Cities: " + cities + "<br>");
//document.write("Selected Cities: " + selectedCities);



//q11  join method


var arr = ["This", "is", "my", "cat"];

document.write(arr.join(" "));




 //FIFO (First In First Out)

javascript
var devices = [];

devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");

document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");


//Q14. LIFO (Last In First Out)

javascript
var devices = [];

devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");

document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");


//Q15. Dropdown Menu

javascript
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");

for(var i = 0; i < phones.length; i++){
    document.write("<option>" + phones[i] + "</option>");
}

document.write("</select>");



