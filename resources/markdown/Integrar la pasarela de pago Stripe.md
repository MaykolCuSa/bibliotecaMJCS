# Guía completa para integrar la pasarela de pago Stripe en tu aplicación

Stripe es la plataforma de pagos líder en la industria, utilizada por millones de empresas para procesar transacciones de forma segura. Esta guía cubre desde la configuración inicial hasta la implementación de funcionalidades avanzadas como pagos recurrentes y gestión de productos.

## ¿Por qué elegir Stripe?

Stripe se ha convertido en el estándar de la industria por las siguientes razones:

- **Soporte global**: Acepta más de 135 divisas y cientos de métodos de pago locales
- **Seguridad PCI DSS**: Cumplimiento automático de normativas de seguridad
- **Infraestructura robusta**: 99.99% de disponibilidad garantizada
- **Documentación excelente**: API bien documentada con SDKs en múltiples lenguajes
- **Desarrollo rápido**: Componentes pre-construidos que aceleran la integración
- **Testing integrado**: Modo sandbox completo para pruebas sin riesgo

---

## 1. Configuración inicial y entorno de pruebas

### Crear cuenta en Stripe

1. Regístrate en [stripe.com](https://stripe.com) (completamente gratuito)
2. Verifica tu correo electrónico
3. Completa tu perfil de empresa (puedes usar datos de prueba inicialmente)

### Obtener claves API

Stripe proporciona dos tipos de claves para cada entorno:

**Publishable Key (Clave pública)**
- Se usa en el frontend (cliente)
- Es seguro exponerla en el código JavaScript
- Ejemplo: `pk_test_51Hxyz...`

**Secret Key (Clave secreta)**
- Se usa en el backend (servidor)
- **NUNCA** debe exponerse públicamente
- Ejemplo: `sk_test_51Hxyz...`

### Configurar variables de entorno

Protege tus claves secretas usando variables de entorno:

```bash
# .env
STRIPE_SECRET_KEY=sk_test_51Hxyz...
STRIPE_PUBLISHABLE_KEY=pk_test_51Hxyz...
```

```javascript
// Node.js - Cargar variables de entorno
require('dotenv').config();

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
```

```python
# Python - Cargar variables de entorno
import os
from dotenv import load_dotenv
import stripe

load_dotenv()
stripe.api_key = os.getenv('STRIPE_SECRET_KEY')
```

```php
// PHP - Cargar variables de entorno
require_once 'vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

\Stripe\Stripe::setApiKey($_ENV['STRIPE_SECRET_KEY']);
```

### Modo Sandbox (Testing)

El entorno de pruebas de Stripe permite:
- Realizar transacciones ficticias sin dinero real
- Probar diferentes escenarios de pago (éxito, fallo, autenticación 3D Secure)
- Usar tarjetas de prueba proporcionadas por Stripe

**Tarjetas de prueba comunes:**

| Número | Marca | Escenario |
|--------|-------|-----------|
| 4242 4242 4242 4242 | Visa | Pago exitoso |
| 4000 0025 0000 3155 | Visa | Requiere autenticación 3D Secure |
| 4000 0000 0000 9995 | Visa | Pago declinado - fondos insuficientes |
| 5555 5555 5555 4444 | Mastercard | Pago exitoso |

Para todas las tarjetas de prueba:
- CVV: Cualquier 3 dígitos
- Fecha de expiración: Cualquier fecha futura
- Código postal: Cualquier valor

---

## 2. Stripe Elements: componentes seguros de interfaz

Stripe Elements son componentes de UI pre-construidos que:
- Manejan la validación automática de datos de tarjeta
- Adaptan el diseño responsive automáticamente
- Garantizan que la información sensible nunca toque tu servidor
- Cumplen automáticamente con PCI DSS

### Instalación en el frontend

```html
<!-- Incluir Stripe.js en tu HTML -->
<script src="https://js.stripe.com/v3/"></script>
```

### Implementación básica

```javascript
// Inicializar Stripe con tu clave pública
const stripe = Stripe('pk_test_51Hxyz...');

// Crear instancia de Elements
const elements = stripe.elements();

// Crear y montar el elemento de tarjeta
const cardElement = elements.create('card', {
  style: {
    base: {
      fontSize: '16px',
      color: '#32325d',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto',
      '::placeholder': {
        color: '#aab7c4'
      }
    },
    invalid: {
      color: '#fa755a',
      iconColor: '#fa755a'
    }
  }
});

// Montar en el DOM
cardElement.mount('#card-element');

// Escuchar errores de validación
cardElement.on('change', (event) => {
  const displayError = document.getElementById('card-errors');
  if (event.error) {
    displayError.textContent = event.error.message;
  } else {
    displayError.textContent = '';
  }
});
```

```html
<!-- HTML para el formulario -->
<form id="payment-form">
  <div id="card-element">
    <!-- Stripe Elements se insertará aquí -->
  </div>
  <div id="card-errors" role="alert"></div>
  <button type="submit">Pagar $50.00</button>
</form>
```

### Elements personalizados

Stripe también permite elementos individuales para mayor control:

```javascript
// Crear elementos separados
const cardNumber = elements.create('cardNumber');
const cardExpiry = elements.create('cardExpiry');
const cardCvc = elements.create('cardCvc');

// Montar cada uno en su contenedor
cardNumber.mount('#card-number');
cardExpiry.mount('#card-expiry');
cardCvc.mount('#card-cvc');
```

---

## 3. Flujo de pago paso a paso

### Paso 1: Crear un Payment Method

Cuando el usuario envía el formulario, crea un Payment Method:

```javascript
// Frontend - Crear Payment Method
const form = document.getElementById('payment-form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const {error, paymentMethod} = await stripe.createPaymentMethod({
    type: 'card',
    card: cardElement,
    billing_details: {
      name: 'Juan Pérez',
      email: 'juan@example.com'
    }
  });

  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log('Payment Method ID:', paymentMethod.id);
    // Enviar paymentMethod.id al servidor
    processPayment(paymentMethod.id);
  }
});
```

### Paso 2: Crear un Payment Intent en el servidor

**Importante:** Los montos en Stripe se expresan en la unidad mínima de la divisa.
- Para USD, EUR, etc.: multiplicar por 100 (céntimos)
- $50.00 → `5000`
- €25.50 → `2550`

```javascript
// Node.js/Express - Backend
app.post('/create-payment-intent', async (req, res) => {
  const { amount, currency, payment_method_id } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, // 5000 = $50.00
      currency: currency, // 'usd', 'eur', 'mxn', etc.
      payment_method: payment_method_id,
      confirm: true, // Confirmar inmediatamente
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: 'never'
      }
    });

    res.json({
      success: true,
      paymentIntent: paymentIntent
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});
```

```python
# Python/Flask - Backend
@app.route('/create-payment-intent', methods=['POST'])
def create_payment_intent():
    data = request.get_json()
    
    try:
        payment_intent = stripe.PaymentIntent.create(
            amount=data['amount'],  # 5000 = $50.00
            currency=data['currency'],
            payment_method=data['payment_method_id'],
            confirm=True,
            automatic_payment_methods={
                'enabled': True,
                'allow_redirects': 'never'
            }
        )
        
        return jsonify({
            'success': True,
            'paymentIntent': payment_intent
        })
    except stripe.error.StripeError as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400
```

```php
// PHP/Laravel - Backend
Route::post('/create-payment-intent', function (Request $request) {
    try {
        $paymentIntent = \Stripe\PaymentIntent::create([
            'amount' => $request->amount, // 5000 = $50.00
            'currency' => $request->currency,
            'payment_method' => $request->payment_method_id,
            'confirm' => true,
            'automatic_payment_methods' => [
                'enabled' => true,
                'allow_redirects' => 'never'
            ]
        ]);

        return response()->json([
            'success' => true,
            'paymentIntent' => $paymentIntent
        ]);
    } catch (\Stripe\Exception\CardException $e) {
        return response()->json([
            'success' => false,
            'error' => $e->getMessage()
        ], 400);
    }
});
```

### Paso 3: Manejar la confirmación en el frontend

```javascript
// Frontend - Procesar respuesta del servidor
async function processPayment(paymentMethodId) {
  const response = await fetch('/create-payment-intent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      payment_method_id: paymentMethodId,
      amount: 5000, // $50.00
      currency: 'usd'
    })
  });

  const result = await response.json();

  if (result.success) {
    // Pago exitoso
    showSuccess('¡Pago completado con éxito!');
  } else {
    // Mostrar error
    showError(result.error);
  }
}
```

---

## 4. Gestión de clientes y métodos de pago guardados

### Crear un Customer (Cliente)

Los Customers permiten:
- Guardar métodos de pago para uso futuro
- Realizar cobros recurrentes
- Implementar "compra en un clic"
- Mantener historial de transacciones

```javascript
// Node.js - Crear Customer
const customer = await stripe.customers.create({
  name: 'Juan Pérez',
  email: 'juan@example.com',
  phone: '+52 55 1234 5678',
  description: 'Cliente desde app móvil',
  metadata: {
    user_id: '12345',
    plan: 'premium'
  }
});

console.log('Customer ID:', customer.id);
// Guardar customer.id en tu base de datos
```

```python
# Python - Crear Customer
customer = stripe.Customer.create(
    name='Juan Pérez',
    email='juan@example.com',
    phone='+52 55 1234 5678',
    description='Cliente desde app móvil',
    metadata={
        'user_id': '12345',
        'plan': 'premium'
    }
)

print('Customer ID:', customer.id)
```

### Asociar método de pago a un Customer

```javascript
// Node.js - Guardar tarjeta del cliente
const paymentMethod = await stripe.paymentMethods.attach(
  'pm_1JxyzABC123...', // ID del Payment Method
  {
    customer: 'cus_MxyzABC123...' // ID del Customer
  }
);

// Establecer como método predeterminado
await stripe.customers.update('cus_MxyzABC123...', {
  invoice_settings: {
    default_payment_method: 'pm_1JxyzABC123...'
  }
});
```

### Cobrar a un Customer con método guardado

```javascript
// Node.js - Cobro con método guardado
const paymentIntent = await stripe.paymentIntents.create({
  amount: 2500, // $25.00
  currency: 'usd',
  customer: 'cus_MxyzABC123...',
  payment_method: 'pm_1JxyzABC123...', // Método guardado
  off_session: true, // Cobro sin que el cliente esté presente
  confirm: true
});
```

---

## 5. Catálogo de productos y precios dinámicos

En lugar de hardcodear precios en tu código, usa el catálogo de Stripe.

### Crear producto en el dashboard

1. Ve a Dashboard → Products → Add product
2. Configura:
   - Nombre: "Plan Premium"
   - Descripción: "Acceso completo a todas las funciones"
   - Precio: $29.99 USD/mes
   - Tipo: Recurring (recurrente) o One-time (único)

### Obtener precios dinámicamente

```javascript
// Node.js - Recuperar precio de un producto
const price = await stripe.prices.retrieve('price_1JxyzABC123...');

console.log('Monto:', price.unit_amount); // 2999 ($29.99)
console.log('Divisa:', price.currency); // 'usd'
console.log('Tipo:', price.type); // 'recurring'
```

### Crear cobro usando product_id

```javascript
// Node.js - Cobrar usando precio del catálogo
const session = await stripe.checkout.sessions.create({
  mode: 'payment',
  line_items: [
    {
      price: 'price_1JxyzABC123...', // ID del precio
      quantity: 1
    }
  ],
  customer: 'cus_MxyzABC123...',
  success_url: 'https://tuapp.com/success',
  cancel_url: 'https://tuapp.com/cancel'
});
```

### Ventajas de usar el catálogo

- **Actualización sin código**: Cambia precios desde el dashboard
- **A/B Testing**: Prueba diferentes precios sin deployments
- **Múltiples divisas**: Maneja precios localizados fácilmente
- **Promociones**: Crea cupones y descuentos dinámicos

---

## 6. Metadatos y trazabilidad

Los metadatos permiten asociar información personalizada a objetos de Stripe.

### Agregar metadata a un pago

```javascript
// Node.js - Payment Intent con metadata
const paymentIntent = await stripe.paymentIntents.create({
  amount: 5000,
  currency: 'usd',
  metadata: {
    order_id: 'ORD-2024-001',
    user_id: '12345',
    product_sku: 'LAPTOP-PRO-15',
    campaign: 'black-friday-2024',
    platform: 'mobile-app'
  }
});
```

### Casos de uso de metadata

**1. Conciliación de pedidos**
```javascript
// Buscar pagos por order_id
const paymentIntents = await stripe.paymentIntents.list({
  limit: 100
});

const payment = paymentIntents.data.find(
  pi => pi.metadata.order_id === 'ORD-2024-001'
);
```

**2. Analytics y reportes**
```javascript
// Filtrar por campaña
const campaignPayments = paymentIntents.data.filter(
  pi => pi.metadata.campaign === 'black-friday-2024'
);
```

**3. Webhooks con contexto**
```javascript
// Backend - Procesar webhook con metadata
app.post('/webhook', (req, res) => {
  const event = req.body;

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const orderId = paymentIntent.metadata.order_id;
    
    // Actualizar pedido en tu base de datos
    updateOrderStatus(orderId, 'paid');
  }

  res.json({received: true});
});
```

---

## 7. Webhooks: eventos en tiempo real

Los webhooks notifican a tu servidor sobre eventos importantes en Stripe.

### Configurar webhook endpoint

```javascript
// Node.js - Endpoint para webhooks
const endpointSecret = 'whsec_...'; // De Stripe Dashboard

app.post('/webhook', 
  express.raw({type: 'application/json'}), 
  (req, res) => {
    const sig = req.headers['stripe-signature'];

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body, 
        sig, 
        endpointSecret
      );
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Manejar eventos
    switch (event.type) {
      case 'payment_intent.succeeded':
        handlePaymentSuccess(event.data.object);
        break;
      case 'payment_intent.payment_failed':
        handlePaymentFailure(event.data.object);
        break;
      case 'customer.subscription.created':
        handleNewSubscription(event.data.object);
        break;
      default:
        console.log(`Evento no manejado: ${event.type}`);
    }

    res.json({received: true});
  }
);
```

### Eventos importantes

| Evento | Descripción |
|--------|-------------|
| `payment_intent.succeeded` | Pago completado exitosamente |
| `payment_intent.payment_failed` | Pago rechazado |
| `charge.refunded` | Reembolso procesado |
| `customer.created` | Nuevo cliente creado |
| `customer.subscription.created` | Nueva suscripción |
| `customer.subscription.updated` | Suscripción modificada |
| `invoice.payment_succeeded` | Factura pagada |

---

## 8. Manejo de errores y mejores prácticas

### Tipos de errores comunes

```javascript
// Node.js - Manejo robusto de errores
try {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: 5000,
    currency: 'usd',
    payment_method: pm_id,
    confirm: true
  });
} catch (error) {
  switch (error.type) {
    case 'StripeCardError':
      // Tarjeta rechazada
      console.log('Tarjeta rechazada:', error.message);
      break;
    case 'StripeRateLimitError':
      // Demasiadas peticiones
      console.log('Rate limit excedido');
      break;
    case 'StripeInvalidRequestError':
      // Parámetros inválidos
      console.log('Petición inválida:', error.message);
      break;
    case 'StripeAPIError':
      // Error en la API de Stripe
      console.log('Error de API');
      break;
    case 'StripeConnectionError':
      // Error de red
      console.log('Error de conexión');
      break;
    case 'StripeAuthenticationError':
      // Clave API inválida
      console.log('Error de autenticación');
      break;
    default:
      console.log('Error desconocido:', error.message);
  }
}
```

### Mejores prácticas de seguridad

1. **Nunca expongas la Secret Key**
   ```javascript
   // ❌ NUNCA hagas esto
   const stripe = Stripe('sk_live_...');
   
   // ✅ Usa variables de entorno
   const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
   ```

2. **Valida montos en el servidor**
   ```javascript
   // ❌ No confíes en el monto del cliente
   app.post('/pay', (req, res) => {
     const amount = req.body.amount; // Puede ser manipulado
   });
   
   // ✅ Calcula el monto en el servidor
   app.post('/pay', (req, res) => {
     const product = getProduct(req.body.product_id);
     const amount = product.price * 100;
   });
   ```

3. **Implementa idempotencia**
   ```javascript
   // Usar idempotency_key previene cobros duplicados
   const paymentIntent = await stripe.paymentIntents.create({
     amount: 5000,
     currency: 'usd'
   }, {
     idempotencyKey: `order-${orderId}`
   });
   ```

4. **Verifica webhooks**
   ```javascript
   // Siempre verifica la firma de webhooks
   const event = stripe.webhooks.constructEvent(
     req.body,
     req.headers['stripe-signature'],
     endpointSecret
   );
   ```

---

## Recursos adicionales

- **Documentación oficial**: [stripe.com/docs](https://stripe.com/docs)
- **API Reference**: [stripe.com/docs/api](https://stripe.com/docs/api)
- **Stripe CLI**: Herramienta para testing local
- **Postman Collection**: Ejemplos de llamadas API
- **Dashboard**: [dashboard.stripe.com](https://dashboard.stripe.com)

---

**Fecha:** 06-2021  
**Referencia:** [Integrar la pasarela de pago Stripe](http://www.youtube.com/watch?v=gOWCCkUq2nc)