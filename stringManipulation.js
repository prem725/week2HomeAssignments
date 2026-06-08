let inputString1="Hello World"// literal way // string
let inputString2 = new String("   fly me   to   the moon  ")  // instanstian way // object // memoryReference

//Given a string s consisting of words and spaces, return the length of the last word in the string

inputString1 = inputString1.split(" ") //Splited the string into an array of words
console.log("The inputString1 as Array "+inputString1)
let lastWord1=inputString1[inputString1.length-1] //Found last word
console.log("The last word of the inputString1 is : "+lastWord1) 
console.log("Length of this word is : "+lastWord1.length) //Calculated the length of this word. 

//make sure to remove white space , else split function will consider empty spaces too
inputString2 = inputString2.trim().split(" ") //Splited the string into an array of words
console.log("The inputString2 as Array "+inputString2)
let lastWord2=inputString2[inputString2.length-1] //Found last word
console.log("The last word of the inputString2 is : "+lastWord2) 
console.log("Length of this word is : "+lastWord2.length) //Calculated the length of this word. 


//An anagram is when you mix up the letters of a word to make a new one, using all the letters. 
function isAnagram(inputString3,inputString4)
{   
    console.log("isAnagram ?")
    console.log("InputString3 is : "+inputString3) 
    console.log("InputString4 is : "+inputString4) 
    //removes empty spaces then converts to lowercase then to array characters then sort and join back as string
    inputString3=inputString3.replaceAll(" ","").toLowerCase().split("").sort().join("") 
    inputString4=inputString4.replaceAll(" ","").toLowerCase().split("").sort().join("")
        if(inputString3===inputString4)
        {
            console.log("Yes, "+inputString3+" and "+inputString4+" is Anagram")
        }
        else
        {
           console.log("No, "+inputString3+" and "+inputString4+" is not an Anagram")
        }
}
isAnagram(" lis ten", "si lEnt")
isAnagram("hello", "world ")  