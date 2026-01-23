# Guía completa de patrones de diseño en JavaScript y TypeScript: creational, structural y behavioral patterns

Guía exhaustiva sobre patrones de diseño (design patterns) aplicados al desarrollo moderno con JavaScript y TypeScript. Incluye patrones creacionales (Singleton, Factory, Builder), estructurales (Decorator, Adapter, Proxy) y de comportamiento (Observer, Strategy, Command), con implementaciones prácticas, ejemplos de código, casos de uso en frameworks (React, Vue, Angular) y mejores prácticas de arquitectura de software.

## Introducción

Los patrones de diseño son soluciones probadas y reutilizables a problemas comunes en el desarrollo de software. Fueron popularizados por el libro "Design Patterns: Elements of Reusable Object-Oriented Software" (Gang of Four - GoF, 1994) y son fundamentales para escribir código mantenible, escalable y testeable.

**¿Por qué aprender patrones de diseño?**
- Soluciones probadas a problemas comunes
- Vocabulario común entre desarrolladores
- Facilita el mantenimiento y escalabilidad
- Mejora la arquitectura de las aplicaciones
- Reutilización de código
- Código más testeable y flexible

**Tipos de patrones:**
1. **Creacionales:** Relacionados con la creación de objetos
2. **Estructurales:** Relacionados con la composición de clases/objetos
3. **De Comportamiento:** Relacionados con la interacción entre objetos

---

## Patrones creacionales

Los patrones creacionales abstraen el proceso de instanciación, ayudando a hacer el sistema independiente de cómo sus objetos son creados, compuestos y representados.

### Singleton

Garantiza que una clase tenga una única instancia y proporciona un punto de acceso global a ella.

**Cuándo usarlo:**
- Necesitas exactamente una instancia de una clase
- Gestión de recursos compartidos (conexiones DB, configuración)
- Logging, caché, thread pools

**Implementación en JavaScript:**

```javascript
// Singleton clásico
class Database {
  constructor() {
    if (Database.instance) {
      return Database.instance;
    }
    
    this.connection = null;
    Database.instance = this;
  }

  connect() {
    if (!this.connection) {
      console.log('Conectando a la base de datos...');
      this.connection = { status: 'connected' };
    }
    return this.connection;
  }

  disconnect() {
    if (this.connection) {
      console.log('Desconectando de la base de datos...');
      this.connection = null;
    }
  }
}

// Uso
const db1 = new Database();
const db2 = new Database();

console.log(db1 === db2); // true (misma instancia)
```

**Implementación en TypeScript con private constructor:**

```typescript
class Logger {
  private static instance: Logger;
  private logs: string[] = [];

  // Constructor privado previene instanciación directa
  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public log(message: string): void {
    const timestamp = new Date().toISOString();
    this.logs.push(`[${timestamp}] ${message}`);
    console.log(`[${timestamp}] ${message}`);
  }

  public getLogs(): string[] {
    return [...this.logs];
  }

  public clearLogs(): void {
    this.logs = [];
  }
}

// Uso
const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();

logger1.log('Primera entrada');
logger2.log('Segunda entrada');

console.log(logger1 === logger2); // true
console.log(logger1.getLogs()); // Ambas entradas
```

**Singleton con módulos ES6 (más simple):**

```javascript
// config.js
class Config {
  constructor() {
    this.apiUrl = 'https://api.example.com';
    this.timeout = 5000;
    this.retries = 3;
  }

  setApiUrl(url) {
    this.apiUrl = url;
  }

  getConfig() {
    return {
      apiUrl: this.apiUrl,
      timeout: this.timeout,
      retries: this.retries
    };
  }
}

// Los módulos ES6 son singletons por defecto
export default new Config();
```

```javascript
// app.js
import config from './config.js';

config.setApiUrl('https://api.production.com');
console.log(config.getConfig());
```

### Factory Pattern

Proporciona una interfaz para crear objetos sin especificar sus clases concretas.

**Cuándo usarlo:**
- La creación de objetos es compleja
- Necesitas decidir qué objeto crear en tiempo de ejecución
- Quieres encapsular la lógica de creación

**Implementación básica:**

```typescript
// Interfaces
interface Vehicle {
  type: string;
  start(): void;
  stop(): void;
}

// Clases concretas
class Car implements Vehicle {
  type = 'Car';
  
  start(): void {
    console.log('🚗 Coche arrancado');
  }
  
  stop(): void {
    console.log('🚗 Coche detenido');
  }
}

class Motorcycle implements Vehicle {
  type = 'Motorcycle';
  
  start(): void {
    console.log('🏍️  Moto arrancada');
  }
  
  stop(): void {
    console.log('🏍️  Moto detenida');
  }
}

class Truck implements Vehicle {
  type = 'Truck';
  
  start(): void {
    console.log('🚚 Camión arrancado');
  }
  
  stop(): void {
    console.log('🚚 Camión detenido');
  }
}

// Factory
class VehicleFactory {
  static createVehicle(type: string): Vehicle {
    switch (type.toLowerCase()) {
      case 'car':
        return new Car();
      case 'motorcycle':
        return new Motorcycle();
      case 'truck':
        return new Truck();
      default:
        throw new Error(`Tipo de vehículo desconocido: ${type}`);
    }
  }
}

// Uso
const car = VehicleFactory.createVehicle('car');
const moto = VehicleFactory.createVehicle('motorcycle');

car.start();   // 🚗 Coche arrancado
moto.start();  // 🏍️  Moto arrancada
```

**Factory con parámetros complejos:**

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

class UserFactory {
  private static generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  static createAdmin(name: string, email: string): User {
    return {
      id: this.generateId(),
      name,
      email,
      role: 'admin',
      permissions: ['read', 'write', 'delete', 'manage_users']
    };
  }

  static createEditor(name: string, email: string): User {
    return {
      id: this.generateId(),
      name,
      email,
      role: 'editor',
      permissions: ['read', 'write']
    };
  }

  static createViewer(name: string, email: string): User {
    return {
      id: this.generateId(),
      name,
      email,
      role: 'viewer',
      permissions: ['read']
    };
  }

  static createCustom(
    name: string, 
    email: string, 
    role: string, 
    permissions: string[]
  ): User {
    return {
      id: this.generateId(),
      name,
      email,
      role,
      permissions
    };
  }
}

// Uso
const admin = UserFactory.createAdmin('Ana García', 'ana@example.com');
const editor = UserFactory.createEditor('Juan López', 'juan@example.com');
const viewer = UserFactory.createViewer('María Pérez', 'maria@example.com');

console.log(admin);
// { id: 'user_...', name: 'Ana García', role: 'admin', permissions: [...] }
```

### Builder Pattern

Separa la construcción de un objeto complejo de su representación, permitiendo crear diferentes representaciones usando el mismo proceso de construcción.

**Cuándo usarlo:**
- Objetos complejos con muchos parámetros opcionales
- Evitar constructores con muchos parámetros (telescoping constructor)
- Construcción paso a paso de objetos

**Implementación:**

```typescript
class Pizza {
  size: string;
  cheese: boolean = false;
  pepperoni: boolean = false;
  bacon: boolean = false;
  mushrooms: boolean = false;
  olives: boolean = false;

  constructor(builder: PizzaBuilder) {
    this.size = builder.size;
    this.cheese = builder.cheese;
    this.pepperoni = builder.pepperoni;
    this.bacon = builder.bacon;
    this.mushrooms = builder.mushrooms;
    this.olives = builder.olives;
  }

  describe(): string {
    const ingredients = [];
    if (this.cheese) ingredients.push('queso');
    if (this.pepperoni) ingredients.push('pepperoni');
    if (this.bacon) ingredients.push('tocino');
    if (this.mushrooms) ingredients.push('champiñones');
    if (this.olives) ingredients.push('aceitunas');

    return `Pizza ${this.size} con: ${ingredients.join(', ')}`;
  }
}

class PizzaBuilder {
  size: string;
  cheese: boolean = false;
  pepperoni: boolean = false;
  bacon: boolean = false;
  mushrooms: boolean = false;
  olives: boolean = false;

  constructor(size: string) {
    this.size = size;
  }

  addCheese(): this {
    this.cheese = true;
    return this;
  }

  addPepperoni(): this {
    this.pepperoni = true;
    return this;
  }

  addBacon(): this {
    this.bacon = true;
    return this;
  }

  addMushrooms(): this {
    this.mushrooms = true;
    return this;
  }

  addOlives(): this {
    this.olives = true;
    return this;
  }

  build(): Pizza {
    return new Pizza(this);
  }
}

// Uso (method chaining)
const myPizza = new PizzaBuilder('grande')
  .addCheese()
  .addPepperoni()
  .addMushrooms()
  .build();

console.log(myPizza.describe());
// Pizza grande con: queso, pepperoni, champiñones

const vegetarianPizza = new PizzaBuilder('mediana')
  .addCheese()
  .addMushrooms()
  .addOlives()
  .build();
```

**Builder para consultas HTTP:**

```typescript
interface HttpRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  params: Record<string, string>;
  body?: any;
}

class HttpRequestBuilder {
  private request: Partial<HttpRequest> = {
    headers: {},
    params: {}
  };

  method(method: string): this {
    this.request.method = method;
    return this;
  }

  url(url: string): this {
    this.request.url = url;
    return this;
  }

  header(key: string, value: string): this {
    this.request.headers![key] = value;
    return this;
  }

  param(key: string, value: string): this {
    this.request.params![key] = value;
    return this;
  }

  body(data: any): this {
    this.request.body = data;
    return this;
  }

  build(): HttpRequest {
    if (!this.request.method || !this.request.url) {
      throw new Error('Método y URL son requeridos');
    }
    return this.request as HttpRequest;
  }
}

// Uso
const request = new HttpRequestBuilder()
  .method('POST')
  .url('https://api.example.com/users')
  .header('Content-Type', 'application/json')
  .header('Authorization', 'Bearer token123')
  .param('page', '1')
  .param('limit', '10')
  .body({ name: 'Juan', email: 'juan@example.com' })
  .build();

console.log(request);
```

---

## Patrones estructurales

Los patrones estructurales se ocupan de cómo las clases y objetos se componen para formar estructuras más grandes.

### Decorator Pattern

Añade funcionalidad adicional a un objeto dinámicamente sin alterar su estructura.

**Cuándo usarlo:**
- Añadir responsabilidades a objetos individuales, no a toda la clase
- Extensión dinámica de funcionalidad
- Alternativa flexible a la herencia

**Implementación con funciones:**

```javascript
// Componente base
function basicCoffee() {
  return {
    cost: () => 5,
    description: () => 'Café básico'
  };
}

// Decoradores
function withMilk(coffee) {
  return {
    cost: () => coffee.cost() + 2,
    description: () => `${coffee.description()}, leche`
  };
}

function withSugar(coffee) {
  return {
    cost: () => coffee.cost() + 0.5,
    description: () => `${coffee.description()}, azúcar`
  };
}

function withWhippedCream(coffee) {
  return {
    cost: () => coffee.cost() + 3,
    description: () => `${coffee.description()}, crema batida`
  };
}

// Uso (composición de decoradores)
let myCoffee = basicCoffee();
myCoffee = withMilk(myCoffee);
myCoffee = withSugar(myCoffee);
myCoffee = withWhippedCream(myCoffee);

console.log(myCoffee.description()); // Café básico, leche, azúcar, crema batida
console.log(`Costo: $${myCoffee.cost()}`); // Costo: $10.5
```

**Implementación con clases:**

```typescript
// Interfaz común
interface DataSource {
  writeData(data: string): void;
  readData(): string;
}

// Componente concreto
class FileDataSource implements DataSource {
  private filename: string;
  private data: string = '';

  constructor(filename: string) {
    this.filename = filename;
  }

  writeData(data: string): void {
    console.log(`Escribiendo en archivo ${this.filename}: ${data}`);
    this.data = data;
  }

  readData(): string {
    console.log(`Leyendo de archivo ${this.filename}`);
    return this.data;
  }
}

// Decorador base
abstract class DataSourceDecorator implements DataSource {
  protected wrappee: DataSource;

  constructor(source: DataSource) {
    this.wrappee = source;
  }

  writeData(data: string): void {
    this.wrappee.writeData(data);
  }

  readData(): string {
    return this.wrappee.readData();
  }
}

// Decorador de encriptación
class EncryptionDecorator extends DataSourceDecorator {
  writeData(data: string): void {
    const encrypted = this.encrypt(data);
    console.log('Encriptando datos...');
    super.writeData(encrypted);
  }

  readData(): string {
    const data = super.readData();
    console.log('Desencriptando datos...');
    return this.decrypt(data);
  }

  private encrypt(data: string): string {
    return Buffer.from(data).toString('base64');
  }

  private decrypt(data: string): string {
    return Buffer.from(data, 'base64').toString();
  }
}

// Decorador de compresión
class CompressionDecorator extends DataSourceDecorator {
  writeData(data: string): void {
    const compressed = this.compress(data);
    console.log('Comprimiendo datos...');
    super.writeData(compressed);
  }

  readData(): string {
    const data = super.readData();
    console.log('Descomprimiendo datos...');
    return this.decompress(data);
  }

  private compress(data: string): string {
    // Simulación de compresión
    return `COMPRESSED[${data}]`;
  }

  private decompress(data: string): string {
    return data.replace(/^COMPRESSED\[(.*)\]$/, '$1');
  }
}

// Uso (decoradores apilados)
let source: DataSource = new FileDataSource('data.txt');
source = new EncryptionDecorator(source);
source = new CompressionDecorator(source);

source.writeData('Datos sensibles');
// Comprimiendo datos...
// Encriptando datos...
// Escribiendo en archivo data.txt: ...

const data = source.readData();
// Leyendo de archivo data.txt
// Desencriptando datos...
// Descomprimiendo datos...
console.log(data); // Datos sensibles
```

### Adapter Pattern

Permite que interfaces incompatibles trabajen juntas, actuando como puente entre dos interfaces.

**Cuándo usarlo:**
- Integrar código legacy con código nuevo
- Trabajar con bibliotecas de terceros con interfaces diferentes
- Reutilizar clases existentes que no coinciden con la interfaz requerida

**Implementación:**

```typescript
// Sistema antiguo (legado)
class OldPaymentGateway {
  processOldPayment(amount: number): void {
    console.log(`[Old System] Procesando pago de $${amount}`);
  }

  getOldTransactionStatus(): string {
    return 'COMPLETED_OLD';
  }
}

// Nueva interfaz esperada
interface PaymentProcessor {
  processPayment(amount: number, currency: string): Promise<boolean>;
  getStatus(): string;
}

// Adapter
class PaymentGatewayAdapter implements PaymentProcessor {
  private oldGateway: OldPaymentGateway;

  constructor(oldGateway: OldPaymentGateway) {
    this.oldGateway = oldGateway;
  }

  async processPayment(amount: number, currency: string): Promise<boolean> {
    console.log(`[Adapter] Convirtiendo ${currency} a USD`);
    const convertedAmount = this.convertCurrency(amount, currency);
    this.oldGateway.processOldPayment(convertedAmount);
    return true;
  }

  getStatus(): string {
    const oldStatus = this.oldGateway.getOldTransactionStatus();
    return this.mapOldStatus(oldStatus);
  }

  private convertCurrency(amount: number, currency: string): number {
    const rates: Record<string, number> = { EUR: 1.1, USD: 1, MXN: 0.05 };
    return amount * (rates[currency] || 1);
  }

  private mapOldStatus(oldStatus: string): string {
    const statusMap: Record<string, string> = {
      'COMPLETED_OLD': 'SUCCESS',
      'PENDING_OLD': 'PROCESSING',
      'FAILED_OLD': 'ERROR'
    };
    return statusMap[oldStatus] || 'UNKNOWN';
  }
}

// Uso
const oldSystem = new OldPaymentGateway();
const adapter: PaymentProcessor = new PaymentGatewayAdapter(oldSystem);

adapter.processPayment(100, 'EUR');
// [Adapter] Convirtiendo EUR a USD
// [Old System] Procesando pago de $110

console.log(adapter.getStatus()); // SUCCESS
```

### Proxy Pattern

Proporciona un sustituto o marcador de posición para otro objeto, controlando el acceso a él.

**Cuándo usarlo:**
- Lazy loading (cargar recursos solo cuando se necesitan)
- Control de acceso (verificar permisos)
- Logging y auditoría
- Caché de resultados

**Implementación - Proxy de caché:**

```typescript
interface ImageLoader {
  display(): void;
}

// Real subject (objeto real)
class RealImage implements ImageLoader {
  private filename: string;

  constructor(filename: string) {
    this.filename = filename;
    this.loadFromDisk();
  }

  private loadFromDisk(): void {
    console.log(`Cargando imagen desde disco: ${this.filename}`);
    // Simulación de carga pesada
  }

  display(): void {
    console.log(`Mostrando imagen: ${this.filename}`);
  }
}

// Proxy con lazy loading y caché
class ImageProxy implements ImageLoader {
  private filename: string;
  private realImage: RealImage | null = null;

  constructor(filename: string) {
    this.filename = filename;
  }

  display(): void {
    if (this.realImage === null) {
      console.log('[Proxy] Primera carga - creando imagen real...');
      this.realImage = new RealImage(this.filename);
    } else {
      console.log('[Proxy] Usando imagen en caché');
    }
    this.realImage.display();
  }
}

// Uso
const image1 = new ImageProxy('foto.jpg');
image1.display(); // Carga desde disco
// [Proxy] Primera carga - creando imagen real...
// Cargando imagen desde disco: foto.jpg
// Mostrando imagen: foto.jpg

image1.display(); // Usa caché
// [Proxy] Usando imagen en caché
// Mostrando imagen: foto.jpg
```

**Proxy de validación y control de acceso:**

```typescript
interface BankAccount {
  deposit(amount: number): void;
  withdraw(amount: number): void;
  getBalance(): number;
}

class RealBankAccount implements BankAccount {
  private balance: number = 0;

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Depositado: $${amount}. Balance: $${this.balance}`);
  }

  withdraw(amount: number): void {
    this.balance -= amount;
    console.log(`Retirado: $${amount}. Balance: $${this.balance}`);
  }

  getBalance(): number {
    return this.balance;
  }
}

class BankAccountProxy implements BankAccount {
  private realAccount: RealBankAccount;
  private isAuthenticated: boolean = false;

  constructor(realAccount: RealBankAccount) {
    this.realAccount = realAccount;
  }

  authenticate(password: string): boolean {
    if (password === 'secret123') {
      this.isAuthenticated = true;
      console.log('[Proxy] Autenticación exitosa');
      return true;
    }
    console.log('[Proxy] Autenticación fallida');
    return false;
  }

  deposit(amount: number): void {
    if (!this.isAuthenticated) {
      throw new Error('[Proxy] Acceso denegado. Autenticación requerida.');
    }
    if (amount <= 0) {
      throw new Error('[Proxy] Cantidad inválida');
    }
    console.log('[Proxy] Validación exitosa');
    this.realAccount.deposit(amount);
  }

  withdraw(amount: number): void {
    if (!this.isAuthenticated) {
      throw new Error('[Proxy] Acceso denegado. Autenticación requerida.');
    }
    if (amount <= 0 || amount > this.realAccount.getBalance()) {
      throw new Error('[Proxy] Cantidad inválida o fondos insuficientes');
    }
    console.log('[Proxy] Validación exitosa');
    this.realAccount.withdraw(amount);
  }

  getBalance(): number {
    if (!this.isAuthenticated) {
      throw new Error('[Proxy] Acceso denegado. Autenticación requerida.');
    }
    return this.realAccount.getBalance();
  }
}

// Uso
const realAccount = new RealBankAccount();
const accountProxy = new BankAccountProxy(realAccount);

try {
  accountProxy.deposit(100); // Error: no autenticado
} catch (e) {
  console.log(e.message);
}

accountProxy.authenticate('secret123');
accountProxy.deposit(1000);    // OK
accountProxy.withdraw(500);    // OK
console.log(`Balance: $${accountProxy.getBalance()}`);
```

---

## Patrones de comportamiento

Los patrones de comportamiento se ocupan de los algoritmos y la asignación de responsabilidades entre objetos.

### Observer Pattern

Define una dependencia uno-a-muchos entre objetos, de modo que cuando un objeto cambia de estado, todos sus dependientes son notificados automáticamente.

**Cuándo usarlo:**
- Sistema de eventos
- Notificaciones en tiempo real
- Model-View separation (MVC, MVVM)
- React hooks (useEffect), RxJS observables

**Implementación básica:**

```typescript
// Subject (observable)
interface Observer {
  update(data: any): void;
}

class Subject {
  private observers: Observer[] = [];

  attach(observer: Observer): void {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
      console.log('Observer agregado');
    }
  }

  detach(observer: Observer): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
      console.log('Observer removido');
    }
  }

  notify(data: any): void {
    console.log('Notificando a todos los observers...');
    for (const observer of this.observers) {
      observer.update(data);
    }
  }
}

// Observers concretos
class EmailNotifier implements Observer {
  update(data: any): void {
    console.log(`📧 Enviando email: ${data.message}`);
  }
}

class SMSNotifier implements Observer {
  update(data: any): void {
    console.log(`📱 Enviando SMS: ${data.message}`);
  }
}

class PushNotifier implements Observer {
  update(data: any): void {
    console.log(`🔔 Enviando notificación push: ${data.message}`);
  }
}

// Uso
const notificationSystem = new Subject();

const emailNotifier = new EmailNotifier();
const smsNotifier = new SMSNotifier();
const pushNotifier = new PushNotifier();

notificationSystem.attach(emailNotifier);
notificationSystem.attach(smsNotifier);
notificationSystem.attach(pushNotifier);

notificationSystem.notify({ message: 'Nueva orden recibida' });
// 📧 Enviando email: Nueva orden recibida
// 📱 Enviando SMS: Nueva orden recibida
// 🔔 Enviando notificación push: Nueva orden recibida

notificationSystem.detach(smsNotifier);
notificationSystem.notify({ message: 'Orden completada' });
// 📧 Enviando email: Orden completada
// 🔔 Enviando notificación push: Orden completada
```

**Implementación con EventEmitter:**

```typescript
class EventEmitter {
  private events: Map<string, Function[]> = new Map();

  on(event: string, callback: Function): void {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event)!.push(callback);
  }

  off(event: string, callback: Function): void {
    if (!this.events.has(event)) return;
    
    const callbacks = this.events.get(event)!;
    const index = callbacks.indexOf(callback);
    if (index > -1) {
      callbacks.splice(index, 1);
    }
  }

  emit(event: string, data?: any): void {
    if (!this.events.has(event)) return;
    
    const callbacks = this.events.get(event)!;
    callbacks.forEach(callback => callback(data));
  }

  once(event: string, callback: Function): void {
    const onceWrapper = (data: any) => {
      callback(data);
      this.off(event, onceWrapper);
    };
    this.on(event, onceWrapper);
  }
}

// Uso
const emitter = new EventEmitter();

// Suscribirse a eventos
emitter.on('user:login', (user) => {
  console.log(`Usuario ${user.name} ha iniciado sesión`);
});

emitter.on('user:login', (user) => {
  console.log(`Registrando actividad de ${user.email}`);
});

emitter.once('user:logout', (user) => {
  console.log(`${user.name} cerró sesión (solo una vez)`);
});

// Emitir eventos
emitter.emit('user:login', { name: 'Juan', email: 'juan@example.com' });
// Usuario Juan ha iniciado sesión
// Registrando actividad de juan@example.com

emitter.emit('user:logout', { name: 'Juan' });
emitter.emit('user:logout', { name: 'Juan' }); // No se ejecuta (once)
```

### Strategy Pattern

Define una familia de algoritmos, encapsula cada uno y los hace intercambiables. Strategy permite que el algoritmo varíe independientemente de los clientes que lo usan.

**Cuándo usarlo:**
- Múltiples formas de realizar una operación
- Evitar condicionales complejos (if/switch)
- Algoritmos intercambiables en tiempo de ejecución

**Implementación:**

```typescript
// Estrategias de pago
interface PaymentStrategy {
  pay(amount: number): void;
}

class CreditCardStrategy implements PaymentStrategy {
  private cardNumber: string;
  private cvv: string;

  constructor(cardNumber: string, cvv: string) {
    this.cardNumber = cardNumber;
    this.cvv = cvv;
  }

  pay(amount: number): void {
    console.log(`Pagando $${amount} con tarjeta de crédito ****${this.cardNumber.slice(-4)}`);
  }
}

class PayPalStrategy implements PaymentStrategy {
  private email: string;

  constructor(email: string) {
    this.email = email;
  }

  pay(amount: number): void {
    console.log(`Pagando $${amount} con PayPal (${this.email})`);
  }
}

class CryptoStrategy implements PaymentStrategy {
  private walletAddress: string;

  constructor(walletAddress: string) {
    this.walletAddress = walletAddress;
  }

  pay(amount: number): void {
    console.log(`Pagando $${amount} con criptomonedas a ${this.walletAddress}`);
  }
}

// Contexto
class ShoppingCart {
  private items: any[] = [];
  private paymentStrategy: PaymentStrategy | null = null;

  addItem(item: any): void {
    this.items.push(item);
  }

  setPaymentStrategy(strategy: PaymentStrategy): void {
    this.paymentStrategy = strategy;
  }

  checkout(): void {
    const total = this.items.reduce((sum, item) => sum + item.price, 0);
    
    if (!this.paymentStrategy) {
      throw new Error('Debe seleccionar un método de pago');
    }

    this.paymentStrategy.pay(total);
  }
}

// Uso
const cart = new ShoppingCart();
cart.addItem({ name: 'Laptop', price: 1000 });
cart.addItem({ name: 'Mouse', price: 50 });

// Pagar con tarjeta
cart.setPaymentStrategy(new CreditCardStrategy('1234567890123456', '123'));
cart.checkout();
// Pagando $1050 con tarjeta de crédito ****3456

// Cambiar a PayPal
cart.setPaymentStrategy(new PayPalStrategy('user@example.com'));
cart.checkout();
// Pagando $1050 con PayPal (user@example.com)
```

**Strategy para validaciones:**

```typescript
interface ValidationStrategy {
  validate(value: string): boolean;
}

class EmailValidation implements ValidationStrategy {
  validate(value: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  }
}

class PhoneValidation implements ValidationStrategy {
  validate(value: string): boolean {
    const regex = /^\+?[\d\s-()]+$/;
    return regex.test(value) && value.replace(/\D/g, '').length >= 10;
  }
}

class PasswordValidation implements ValidationStrategy {
  validate(value: string): boolean {
    // Mínimo 8 caracteres, al menos una mayúscula, una minúscula y un número
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
    return regex.test(value);
  }
}

class Validator {
  private strategy: ValidationStrategy;

  constructor(strategy: ValidationStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: ValidationStrategy): void {
    this.strategy = strategy;
  }

  validate(value: string): boolean {
    return this.strategy.validate(value);
  }
}

// Uso
const validator = new Validator(new EmailValidation());
console.log(validator.validate('user@example.com')); // true
console.log(validator.validate('invalid-email')); // false

validator.setStrategy(new PhoneValidation());
console.log(validator.validate('+1234567890')); // true

validator.setStrategy(new PasswordValidation());
console.log(validator.validate('Pass1234')); // true
console.log(validator.validate('weak')); // false
```

### Command Pattern

Encapsula una petición como un objeto, permitiendo parametrizar clientes con diferentes peticiones, encolar o registrar peticiones, y soportar operaciones reversibles.

**Cuándo usarlo:**
- Implementar undo/redo
- Encolar operaciones
- Logging y auditoría
- Macros y scripting

**Implementación:**

```typescript
// Command interface
interface Command {
  execute(): void;
  undo(): void;
}

// Receiver (quien ejecuta realmente)
class TextEditor {
  private text: string = '';

  getText(): string {
    return this.text;
  }

  insertText(position: number, textToInsert: string): void {
    this.text = this.text.slice(0, position) + textToInsert + this.text.slice(position);
  }

  deleteText(position: number, length: number): void {
    this.text = this.text.slice(0, position) + this.text.slice(position + length);
  }
}

// Comandos concretos
class InsertTextCommand implements Command {
  private editor: TextEditor;
  private position: number;
  private text: string;

  constructor(editor: TextEditor, position: number, text: string) {
    this.editor = editor;
    this.position = position;
    this.text = text;
  }

  execute(): void {
    this.editor.insertText(this.position, this.text);
  }

  undo(): void {
    this.editor.deleteText(this.position, this.text.length);
  }
}

class DeleteTextCommand implements Command {
  private editor: TextEditor;
  private position: number;
  private length: number;
  private deletedText: string = '';

  constructor(editor: TextEditor, position: number, length: number) {
    this.editor = editor;
    this.position = position;
    this.length = length;
  }

  execute(): void {
    this.deletedText = this.editor.getText().substring(this.position, this.position + this.length);
    this.editor.deleteText(this.position, this.length);
  }

  undo(): void {
    this.editor.insertText(this.position, this.deletedText);
  }
}

// Invoker (quien ejecuta los comandos)
class CommandManager {
  private history: Command[] = [];
  private currentPosition: number = -1;

  executeCommand(command: Command): void {
    // Eliminar comandos futuros si estamos en medio del historial
    this.history = this.history.slice(0, this.currentPosition + 1);
    
    command.execute();
    this.history.push(command);
    this.currentPosition++;
  }

  undo(): void {
    if (this.currentPosition >= 0) {
      const command = this.history[this.currentPosition];
      command.undo();
      this.currentPosition--;
    }
  }

  redo(): void {
    if (this.currentPosition < this.history.length - 1) {
      this.currentPosition++;
      const command = this.history[this.currentPosition];
      command.execute();
    }
  }
}

// Uso
const editor = new TextEditor();
const commandManager = new CommandManager();

// Insertar texto
commandManager.executeCommand(new InsertTextCommand(editor, 0, 'Hola '));
console.log(editor.getText()); // "Hola "

commandManager.executeCommand(new InsertTextCommand(editor, 5, 'mundo'));
console.log(editor.getText()); // "Hola mundo"

commandManager.executeCommand(new DeleteTextCommand(editor, 5, 5));
console.log(editor.getText()); // "Hola "

// Undo
commandManager.undo();
console.log(editor.getText()); // "Hola mundo"

commandManager.undo();
console.log(editor.getText()); // "Hola "

commandManager.undo();
console.log(editor.getText()); // ""

// Redo
commandManager.redo();
console.log(editor.getText()); // "Hola "
```

---

## Patrones en frameworks modernos

### React

**Observer Pattern - useState, useEffect:**
```javascript
import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  // Observer: se ejecuta cuando count cambia
  useEffect(() => {
    console.log(`El contador cambió a: ${count}`);
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  );
}
```

**Higher-Order Component (HOC) - Decorator Pattern:**
```javascript
function withAuth(Component) {
  return function AuthComponent(props) {
    const isAuthenticated = useAuth();
    
    if (!isAuthenticated) {
      return <Redirect to="/login" />;
    }
    
    return <Component {...props} />;
  };
}

// Uso
const ProtectedDashboard = withAuth(Dashboard);
```

**Render Props - Strategy Pattern:**
```javascript
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    setPosition({ x: event.clientX, y: event.clientY });
  };

  return (
    <div onMouseMove={handleMouseMove}>
      {render(position)}
    </div>
  );
}

// Uso con diferentes estrategias de renderizado
<MouseTracker render={(pos) => <p>Mouse en {pos.x}, {pos.y}</p>} />
<MouseTracker render={(pos) => <Circle x={pos.x} y={pos.y} />} />
```

**Context API - Singleton Pattern:**
```javascript
import { createContext, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const value = {
    theme,
    toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light')
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
```

### Vue

**Computed Properties - Observer Pattern:**
```javascript
export default {
  data() {
    return {
      firstName: 'Juan',
      lastName: 'Pérez'
    };
  },
  computed: {
    fullName() {
      return `${this.firstName} ${this.lastName}`;
    }
  }
};
```

**Mixins - Decorator Pattern:**
```javascript
const loggerMixin = {
  methods: {
    log(message) {
      console.log(`[${this.$options.name}] ${message}`);
    }
  }
};

export default {
  name: 'MyComponent',
  mixins: [loggerMixin],
  mounted() {
    this.log('Componente montado');
  }
};
```

**Provide/Inject - Dependency Injection:**
```javascript
// Parent
export default {
  provide() {
    return {
      apiService: this.apiService
    };
  },
  data() {
    return {
      apiService: new ApiService()
    };
  }
};

// Child (cualquier nivel)
export default {
  inject: ['apiService'],
  async mounted() {
    const data = await this.apiService.getData();
  }
};
```

### Angular

**Dependency Injection - Service Pattern:**
```typescript
@Injectable({
  providedIn: 'root'  // Singleton
})
export class UserService {
  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/api/users');
  }
}

// Uso en componente
@Component({
  selector: 'app-users',
  template: '<div *ngFor="let user of users">{{ user.name }}</div>'
})
export class UsersComponent implements OnInit {
  users: User[];

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }
}
```

**RxJS Observables - Observer Pattern:**
```typescript
import { Subject } from 'rxjs';

class EventBus {
  private subject = new Subject<any>();

  emit(event: string, data: any) {
    this.subject.next({ event, data });
  }

  on(event: string, callback: (data: any) => void) {
    return this.subject
      .pipe(filter(e => e.event === event))
      .subscribe(e => callback(e.data));
  }
}
```

---

## Antipatrones comunes

Patrones que deben evitarse:

### God Object
Un objeto que sabe o hace demasiado.

```typescript
// ❌ Mal: God Object
class Application {
  database: any;
  cache: any;
  logger: any;
  authenticator: any;
  
  connectDB() {}
  disconnectDB() {}
  cacheData() {}
  logError() {}
  authenticateUser() {}
  sendEmail() {}
  generateReport() {}
  // ... 50 métodos más
}

// ✅ Bien: Separación de responsabilidades
class DatabaseService {
  connect() {}
  disconnect() {}
}

class CacheService {
  set(key, value) {}
  get(key) {}
}

class LoggerService {
  log(message) {}
  error(error) {}
}
```

### Spaghetti Code
Código con flujo de control complejo y enredado.

```javascript
// ❌ Mal: Lógica anidada compleja
function processOrder(order) {
  if (order.items.length > 0) {
    if (order.user.isAuthenticated) {
      if (order.user.hasPaymentMethod) {
        if (order.total > 0) {
          if (inventory.check(order.items)) {
            // ... más niveles
          }
        }
      }
    }
  }
}

// ✅ Bien: Guard clauses y early returns
function processOrder(order) {
  if (order.items.length === 0) throw new Error('Carrito vacío');
  if (!order.user.isAuthenticated) throw new Error('Usuario no autenticado');
  if (!order.user.hasPaymentMethod) throw new Error('Sin método de pago');
  if (order.total <= 0) throw new Error('Total inválido');
  if (!inventory.check(order.items)) throw new Error('Stock insuficiente');
  
  // Lógica principal aquí
  return processPayment(order);
}
```

### Callback Hell
Callbacks anidados múltiples veces.

```javascript
// ❌ Mal: Callback hell
getData(function(a) {
  getMoreData(a, function(b) {
    getEvenMoreData(b, function(c) {
      getYetMoreData(c, function(d) {
        getFinalData(d, function(e) {
          console.log(e);
        });
      });
    });
  });
});

// ✅ Bien: Async/await
async function processData() {
  const a = await getData();
  const b = await getMoreData(a);
  const c = await getEvenMoreData(b);
  const d = await getYetMoreData(c);
  const e = await getFinalData(d);
  console.log(e);
}
```

---

## Recursos recomendados

### Libros
- "Design Patterns: Elements of Reusable Object-Oriented Software" - Gang of Four
- "Head First Design Patterns" - Eric Freeman & Elisabeth Robson
- "JavaScript Patterns" - Stoyan Stefanov
- "Learning JavaScript Design Patterns" - Addy Osmani

### Sitios web
- **Patterns.dev** - Guía moderna con JavaScript/TypeScript, React, Vue
- **Refactoring.Guru** - Explicaciones visuales interactivas
- **SourceMaking** - Tutoriales y ejemplos
- **JavaScript.info** - Sección de patrones

### Herramientas
- **TypeScript** - Ayuda a implementar patrones con tipado fuerte
- **ESLint** - Detectar antipatrones
- **SonarQube** - Análisis de calidad de código

### Práctica
- Implementa cada patrón desde cero
- Identifica patrones en código de librerías populares
- Refactoriza código existente aplicando patrones
- Participa en code reviews enfocándote en patrones

---

## Mejores prácticas

1. **No uses patrones por usar:** Aplica patrones solo cuando resuelvan un problema real
2. **KISS (Keep It Simple):** La simplicidad es preferible a la complejidad
3. **DRY (Don't Repeat Yourself):** Los patrones ayudan a eliminar duplicación
4. **SOLID principles:** Los patrones complementan estos principios
5. **Refactoring:** Aplica patrones durante la refactorización, no prematuramente
6. **Testing:** Los patrones facilitan el testing (dependency injection, strategy)
7. **Documentación:** Documenta qué patrones usas y por qué
8. **Code reviews:** Discute patrones con el equipo
9. **Performance:** Algunos patrones tienen overhead, evalúa el trade-off
10. **Evolución:** El código evoluciona, los patrones también

---

**Fecha:** 05-2023
**Referencia:** [Patterns.dev - Guía moderna de patrones de diseño](https://patterns.dev)