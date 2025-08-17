// Fonction paiement PayPal (exemple simple)
function payWithPayPal(bookName, price) {
  window.location.href = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=votre-email@paypal.com&item_name=${bookName}&amount=${price}&currency_code=EUR`;
}

// Afficher QR code Mobile Money
function showMobileMoneyQR(provider) {
  const qrContainer = document.getElementById('qr-code-container');
  let qrUrl = '';

  if(provider === 'Airtel') {
    qrUrl = 'https://example.com/airtel-qr.png'; // Remplacez par votre QR code Airtel Money
  } else if(provider === 'Moov') {
    qrUrl = 'https://example.com/moov-qr.png'; // Remplacez par votre QR code Moov Money
  }

  qrContainer.innerHTML = `<img src="${qrUrl}" alt="${provider} Money QR">`;
}

// Newsletter
document.getElementById('newsletter-form').addEventListener('submit', function(e){
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  document.getElementById('newsletter-message').textContent = `Merci ${email}, vous êtes abonné !`;
  e.target.reset();
});
