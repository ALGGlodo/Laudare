function Hero ({onStart}) {
    return (
        <div className="hero">
            <span className="hero-badge">Today's focus</span>
            <h1 className="hero-title">You're closer than<br />you think, keep going.</h1>
            <p className="hero-sub">Laudare is here to walk with you - one task, one day, one step toward your best.</p>
            <button className="hero-cta" onClick ={onStart}>Start today's session</button>
        </div>
    )
}

export default Hero