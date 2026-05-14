let word=prompt("Enter the word")
reverse=("")

for (i=word.length-1;i>=0;i--){
    reverse=reverse+word[i]
}
console.log(reverse)