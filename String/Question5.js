// Take an Array of String words and a string prefix
// print the Number of String

// EX: INPUT -->> words=['pay','attention','practice','attend']
//     prefix = 'at'
//     OUTPUT -->> 2

words = ["pay", "attention", "practice", "attend", "attendent"];

prefix = "at";

function findNumPrefix(words, prefix) {
  let count = 0;
  for (let i = 0; i < words.length; i++) {
    if (words[i].startsWith(prefix)) {
      count++;
    }
  }

  return count;
}

console.log(findNumPrefix(words, prefix));
