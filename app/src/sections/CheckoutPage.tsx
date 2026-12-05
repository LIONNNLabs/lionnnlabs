import { FramedPage } from '@/components/FramedPage';
import { SiteMenu } from '@/components/SiteMenu';
import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { BackButton } from '@/components/BackButton';
import { useState } from 'react';
import { Lock, HelpCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { items, totalPrice } = useCart();
  const { tr } = useLang();
  const [email, setEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [country, setCountry] = useState('Peru');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [emailOffers, setEmailOffers] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(tr('Thank you for your purchase! This is a demo checkout.', '¡Gracias por tu compra! Este es un checkout de demostración.'));
    onNavigate('home');
  };

  return (
    <FramedPage className="text-neutral-950 pt-10 md:pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Logo */}
        <div className="relative flex justify-center mb-8">
          <BackButton onClick={() => onNavigate('home')} className="absolute left-0 top-1" />
          <LanguageToggle dark className="absolute right-0 top-1" />
          <button onClick={() => onNavigate('home')} className="flex flex-col items-center">
            <img
              src="/logo.png"
              alt="Lionnn Labs"
              className="h-10 md:h-12 w-auto object-contain brightness-0"
            />
          </button>
        </div>

        <SiteMenu onNavigate={onNavigate} dark className="-mt-3 mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Form */}
          <div className="min-w-0">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{tr('Contact', 'Contacto')}</h3>
                  <button type="button" className="text-lion-red text-sm">{tr('Sign in', 'Iniciar sesión')}</button>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tr('Email', 'Correo electrónico')}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                  required
                />
                <label className="flex items-center gap-2 mt-3 text-sm">
                  <input
                    type="checkbox"
                    checked={emailOffers}
                    onChange={(e) => setEmailOffers(e.target.checked)}
                    className="w-4 h-4 text-lion-red rounded focus:ring-lion-red"
                  />
                  <span>{tr('Email me with news and offers', 'Quiero recibir novedades y ofertas')}</span>
                </label>
              </div>

              {/* Payment Section */}
              <div>
                <h3 className="text-lg font-semibold mb-1">{tr('Payment', 'Pago')}</h3>
                <p className="text-sm text-neutral-500 mb-4">{tr('All transactions are secure and encrypted.', 'Todas las transacciones son seguras y están cifradas.')}</p>
                
                <div className="border border-neutral-300 rounded-lg overflow-hidden">
                  {/* Payment Method Header */}
                  <div className="bg-neutral-50 px-4 py-3 flex items-center justify-between border-b border-neutral-300">
                    <span className="font-medium">{tr('Credit card', 'Tarjeta de crédito')}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-neutral-500 italic">VISA</span>
                      <div className="w-8 h-5 bg-gradient-to-r from-red-500 to-yellow-500 rounded" />
                    </div>
                  </div>

                  {/* Card Fields */}
                  <div className="p-4 space-y-4">
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder={tr('Card number', 'Número de tarjeta')}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0 pr-10"
                        required
                      />
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        placeholder={tr('Expiration date (MM / YY)', 'Vencimiento (MM / AA)')}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                        required
                      />
                      <div className="relative">
                        <input
                          type="text"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          placeholder={tr('Security code', 'Código de seguridad')}
                          className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0 pr-10"
                          required
                        />
                        <HelpCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      </div>
                    </div>
                    <input
                      type="text"
                      value={nameOnCard}
                      onChange={(e) => setNameOnCard(e.target.value)}
                      placeholder={tr('Name on card', 'Nombre en la tarjeta')}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Billing Address */}
              <div>
                <h3 className="text-lg font-semibold mb-4">{tr('Billing address', 'Dirección de facturación')}</h3>
                <div className="space-y-4">
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                  >
                    <option>Peru</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder={tr('First name', 'Nombre')}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                      required
                    />
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder={tr('Last name', 'Apellido')}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={tr('Address', 'Dirección')}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                    required
                  />
                  <input
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder={tr('Apartment, suite, etc. (optional)', 'Departamento, piso, etc. (opcional)')}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={tr('City', 'Ciudad')}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                      required
                    />
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                    >
                      <option value="">{tr('Region', 'Región')}</option>
                      <option>Lima</option>
                      <option>Cusco</option>
                      <option>Arequipa</option>
                    </select>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder={tr('Postal code (optional)', 'Código postal (opcional)')}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-lion-red text-white py-4 rounded-lg font-medium hover:bg-lion-red-dark transition-colors"
              >
                {tr('Pay now', 'Pagar ahora')}
              </button>

              {/* Footer Links */}
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-lion-red">
                <button type="button" onClick={() => onNavigate('terms#refunds')} className="hover:underline">{tr('Refund policy', 'Política de reembolso')}</button>
                <button type="button" className="hover:underline">{tr('Shipping', 'Envío')}</button>
                <button type="button" onClick={() => onNavigate('terms')} className="hover:underline">{tr('Terms of service', 'Términos del servicio')}</button>
                <button type="button" className="hover:underline">{tr('Cancellations', 'Cancelaciones')}</button>
              </div>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="bg-neutral-50 p-4 sm:p-6 rounded-lg h-fit order-first lg:order-none">
            {items.map((item) => (
              <div key={item.product.id} className="flex gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-lion-red text-white text-xs rounded-full flex items-center justify-center">
                    {item.quantity}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium">{item.product.name}</h4>
                  <p className="text-sm text-neutral-500">Lionnn Labs {item.product.category.toUpperCase()}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}

            <div className="border-t border-neutral-200 pt-4 mt-4">
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder={tr('Discount code', 'Código de descuento')}
                  className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lion-red focus:border-transparent bg-white text-neutral-950 placeholder:text-neutral-400 min-w-0"
                />
                <button className="px-4 py-2 bg-neutral-200 text-neutral-600 rounded-lg font-medium hover:bg-neutral-300 transition-colors">
                  {tr('Apply', 'Aplicar')}
                </button>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-4 mt-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total</span>
                <div className="text-right">
                  <span className="text-sm text-neutral-500">USD</span>
                  <span className="text-2xl font-bold ml-2">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FramedPage>
  );
}
