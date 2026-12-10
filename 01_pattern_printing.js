//Q1. square star printing
{
for(let i = 1; i <= 3; i++){
  let row =  " ";

  for( let j = 1; j<=3; j++){
    row = row + "*";
  }
  console.log(row);
  
}

}

// Q2. Increasing star pattern

{
  for(let i = 1; i<=3;i++){
    let row = "";
    for(let j = 1; j<=i; j++){
      row = row + "*";
    }
    console.log(row);
  }
}
//Q3. Decreasing star pattern
{
  for(let i= 3; i >= 1; i--){
    let row = "";
    for(j = 1; j <= i; j++){
      row = row + "*";
    }
    console.log(row);
    
  }
}
//Q4:Right aligned increasing star pattern
{
  for(let i = 1; i<=3; i++){
    let row = "";
    for(let j = 1; j<=3-i; j++){
      row = row + " ";
    }
    for(let j = 1; j<=i; j++){
      row = row + "*";
    }
    console.log(row);
    
  }
}
// Q5:Right aligned decreasing star pattern
{
  for(let i = 3; i >= 1; i--){
    let row = "";

    for(let j = 1; j <= 3 - i; j++){
      row = row + " ";
    }
    for(let j = 1; j<=i; j++){
      row = row + " * ";
    }
    console.log(row);
    
}
}

//Q6. Increasing star pattern with spaces

{
  for(let i = 1; i <= 3; i++){
    let row = "";

    for(let j = 1; j<=i; j++ ){
      row = row + "* ";
    }
    console.log(row);
    
  }
}
// Q7.  Right aligned decreasing star pattern
{
  for(let i = 3; i >= 1; i--){
    let row = "";
    for(let j = 1; j <= 3-i; j++){
      row = row + " ";
    }
    for(j = 1; j <= i; j++){
      row = row + "* ";
    }
    console.log(row);
    

  }
}
//Q8. Pyramid star pattern
{
  for(let i = 1; i <= 3; i++){
    let row = "";
    for(let j = 1; j <= 3 - i; j++){
      row = row + "  ";
    }
    for(j = 1; j <= (2 * i -1); j++){
      row = row + "* ";
    }
    console.log(row);
    
  }
}
// Q9. Inverted pyramid pattern
{
    for (let i = 1; i <= 3; i++) {

        let row = "";

        for (let j = 1; j < i; j++) {
            row = row + "  ";
        }
        for (let j = 1; j <= 2 * (3 - i) + 1; j++) {
            row = row + "* ";
        }
        console.log(row);
    }
}

// Q10. Alternating star and hash pattern
{
    for (let i = 1; i <= 4; i++) {

        let row = "";

        for (let j = 1; j <= 5; j++) {

            if (j % 2 !== 0) {
                row = row + "* ";
            } else {
                row = row + "# ";
            }
        }

        console.log(row);
    }
}
//Q11. Number pattern
{
  let num = 1;
  for(let i = 1; i<=3; i++){
    row = "";
    for(let j = 1; j<=3; j++){
      row = row + num+ "";
      num++;
    }
    console.log(row);
    
  }
}

// Q12. Alphabet pattern
{
    let alphabet = "abcdefghi";
    let index = 0;

    for (let i = 1; i <= 3; i++) {
        let row = "";

        for (let j = 1; j <= 3; j++) {
            row = row + alphabet[index];
            index++;
        }

        console.log(row);
    }
} 
// Q13. Alternating star and hash pattern

{
    for (let i = 1; i <= 3; i++) {
        let row = "";
        for (let j = 1; j <= 5; j++) {
            if ((i + j) % 2 === 0) {
                row = row + "*";
            } else {
                row = row + "#";
            }
        }

        console.log(row);
    }
}

// Q14. Number triangle pattern
{
    let num = 1;
    for (let i = 1; i <= 3; i++) {
        let row = "";
        for (let j = 1; j <= i; j++) {
            row = row + num;
            num++;
        }

        console.log(row);
    }
}
// Q15. Alphabet triangle
{
    let alphabet = "abcdef";
    let index = 0;
    for (let i = 1; i <= 3; i++) {
        let row = "";

        for (let j = 1; j <= i; j++) {
            row = row + alphabet[index];
            index++;
        }

        console.log(row);
    }
}
// Q16. Increasing and Decreasing Pattern
{
    for (let i = 1; i <= 5; i++) {
        let row = "";
        let stars;
        if (i <= 3) {
            stars = i;
        } else {
            stars = 6 - i;
        }

        for (let j = 1; j <= stars; j++) {
            row = row + "*";
        }

        console.log(row);
    }
}

// Q17. Right-Aligned Pattern
{
    for (let i = 1; i <= 5; i++) {
        let row = "";
        let stars;
        let spaces;

        if (i <= 3) {
            stars = i;
            spaces = 3 - i;
        } else {
            stars = 6 - i;
            spaces = i - 3;
        }

        for (let j = 1; j <= spaces; j++) {
            row = row + " ";
        }

        for (let j = 1; j <= stars; j++) {
            row = row + "*";
        }

        console.log(row);
    }
}
// Q18. Diamond Pattern
{
    for (let i = 1; i <= 5; i++) {
        let row = "";
        let stars;
        let spaces;

        if (i <= 3) {
            stars = i;
            spaces = 3 - i;
        } else {
            stars = 6 - i;
            spaces = i - 3;
        }

        for (let j = 1; j <= spaces; j++) {
            row = row + "  ";
        }

        for (let j = 1; j <= stars; j++) {
            row = row + "* ";
        }

        console.log(row);
    }
}
// Q19. Solid Diamond Pattern
{
    for (let i = 1; i <= 5; i++) {
        let row = "";
        let stars;
        let spaces;

        if (i <= 3) {
            stars = 2 * i - 1;
        } else {
            stars = 2 * (6 - i) - 1;
        }

        spaces = (5 - stars) / 2;

        for (let j = 1; j <= spaces; j++) {
            row = row + " ";
        }

        for (let j = 1; j <= stars; j++) {
            row = row + "*";
        }

        console.log(row);
    }
}