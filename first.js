// QUESTION NO 3
for (var i = 1; i <= 10; i++){
    document.write(i + "<br>");
}

// QUESTION NO 4
var table = +prompt("Enter a number :");
var length = +prompt("Enter length :");

for (var i = 1; i <= length; i++){
    document.write(table + " * " + i + " = " + (table * i) + "<br>");
}

// QUESTION NO 5
var fruits = ["apple " , " banana ", " mango " , " orange " , " strawberry"];

for (var i = 0; i < fruits.length; i++){
    document.write(fruits[i] + "<br>");
}

for (var i = 0; i < fruits.length; i++){
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}

// QUESTION NO 6
    document.write("<h4> Counting : </h4>")
for (var counting = 1; counting <= 15; counting++) {
    document.write(counting + ",")
}

    document.write("<h4> Reverse Counting : </h4>")
for (var counting = 10; counting >= 1; counting--) {
    document.write(counting + ",")
}

    document.write("<h4> Even : </h4>")
for (var counting = 0; counting <= 20; counting += 2) {
    document.write(counting + ",")
}

    document.write("<h4> Odd : </h4>")
for (var counting = 1; counting < 20; counting += 2) {
    document.write(counting + ",")
}

    document.write("<h4> Series : </h4>")
for (var counting = 2000; counting <= 20000; counting += 2000) {
    document.write(counting + ",")
}

// QUESTION NO 10
    document.write("<br><br>");
for (var i = 5; i <= 100; i += 5){
    document.write(i + ",");
}






