const quotes = [
    {text : "The secret of getting ahead is getting started.", author: "Mark Twain" },
    {text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
    { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { text: "Small progress is still progress.", author: "Unknown" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Don't watch the clock. Do what it does — keep going.", author: "Sam Levenson" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
]

function Nudge () {
    const today = new Date().getDay()
    const quote = quotes[today % quotes.length]


return(
    <div className="nudge-card">
        <div className="nudge-label">💬 Nudge of the day</div>
        <p className="nudte-text">"{quote.text}"</p>
        <span className="nudge-author">— {quote.author}</span>
    </div>
)
}

export default Nudge