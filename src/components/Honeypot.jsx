// Hidden from people, so a filled-in value means the sender is a bot.
function Honeypot() {
  return (
    <div className="hidden" aria-hidden="true">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  )
}

export default Honeypot
