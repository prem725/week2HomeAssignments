let inputString  = "prEmkUmarA" //input string

function palindrome(input)
{
    console.log("Entered string "+input)
    let reversedString =""
    input=input.toLowerCase().split("") //input string to character array
 console.log("Converted array elements:")
    input.forEach(i =>{
    console.log(i) // prints each array element
    })
      let reverse=[]
      console.log("Reverse looping starts :")
      for(let j=input.length-1;j>=0;j--)
       {
            reversedString = reversedString + input[j] // +(Concatenate) into string
       }
     console.log("Reversed String is "+reversedString)
      input=input.join("") //input array to string
      if(input===reversedString) //Comparing input string and reversed string
      {
      console.log("Is the given string is a palindrome ?"+true)
      }
      else
      {
      console.log("Is the given string is a palindrome ?"+false)
      }

}
palindrome(inputString)
palindrome("mom") //dynamic input