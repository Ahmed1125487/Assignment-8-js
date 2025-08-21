    var quotes = [
    
      {quote: "It's not what happens to you, but how you react to it that matters.", author: "Epictetus"},
      {quote: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney"},
      {quote: "Success is not in what you have, but who you are.", author: "Bo Bennett"},
      {quote: "Your time is limited, so don’t waste it living someone else’s life.", author: "Steve Jobs"},
      {quote: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt"}
    ];

    var lastIndex = -1; 

    function newQuote() {
      var index;
      do {
        index = Math.floor(Math.random() * quotes.length);
      } while (index === lastIndex); 
      lastIndex = index; 
      document.getElementById("quote").innerText = `"${quotes[index].quote}"`;
      document.getElementById("author").innerText = `--${quotes[index].author}`;
    }
  