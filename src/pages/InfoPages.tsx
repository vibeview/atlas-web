export function AboutPage() {
  return (
    <article
      className="container section narrow prose"
      data-testid="about-page"
    >
      <h1>About Atlas</h1>
      <p>
        Atlas is a small travel site: find a place, read about it, put it in a
        trip and book it. It is the web sibling of the Atlas sample app for
        phones and TVs.
      </p>
      <p>
        This site is a demo used to show web app testing. Payments run in test
        mode and no real booking is ever made.
      </p>
    </article>
  );
}

export function HelpPage() {
  return (
    <article className="container section narrow prose" data-testid="help-page">
      <h1>Help</h1>
      <h2>How do I book?</h2>
      <p>
        Open a destination, choose your dates and the number of travellers, then
        select Add to trip. Check out from your trip.
      </p>
      <h2>Do I need an account?</h2>
      <p>
        You can browse and build a trip without one. Checking out and viewing
        your bookings need you to sign in.
      </p>
      <h2>Is my card charged?</h2>
      <p>No. Checkout runs in test mode and accepts only test card numbers.</p>
    </article>
  );
}

export function PrivacyPage() {
  return (
    <article
      className="container section narrow prose"
      data-testid="privacy-page"
    >
      <h1>Privacy</h1>
      <p>
        Everything you enter on this demo site stays in your own browser's local
        storage. Nothing is sent to a server. Clear your browser's site data to
        remove it.
      </p>
    </article>
  );
}
