import './style.css'

// ==========================================
//  1:  Address and Customer
// ==========================================

class Address {

  street: string;
  city: string;
  postalCode: string;


  constructor(street: string, city: string, postalCode: string) {
    this.street = street;
    this.city = city;
    this.postalCode = postalCode;
  }
}

class Customer {
  name: string;
  age: number;
  address: Address;

  constructor(name: string, age: number, address: Address) {
    this.name = name;
    this.age = age;
    this.address = address;
  }


  getFullInfo(): string {
    return `
      <div style="line-height: 1.6;">
        <p><strong>Name:</strong> ${this.name}</p>
        <p><strong>Age:</strong> ${this.age} years old</p>
        <p><strong>Address:</strong> ${this.address.street}, ${this.address.city}, ${this.address.postalCode}</p>
      </div>
    `;
  }
}


const myAddress = new Address("Soborna Street 12", "Rivne", "33000");
const myCustomer = new Customer("Sofia Romanova", 27, myAddress);

const customerDiv = document.querySelector<HTMLDivElement>('#customer-info');
if (customerDiv) {
  customerDiv.innerHTML = myCustomer.getFullInfo();
}

// ==========================================
// 2:  Shape 
// ==========================================

interface Shape {
  calculateArea(): number;
}

class Rectangle implements Shape {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  calculateArea(): number {
    return this.width * this.height;
  }
}

class Circle implements Shape {
  radius: number;

  constructor(radius: number) {
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * Math.pow(this.radius, 2);
  }
}


const rectBtn = document.querySelector<HTMLButtonElement>('#calc-rect');

rectBtn?.addEventListener('click', () => {
  const widthInput = document.querySelector('#rect-w') as HTMLInputElement;
  const heightInput = document.querySelector('#rect-h') as HTMLInputElement;
  const resultSpan = document.querySelector('#rect-res');

  if (widthInput && heightInput && resultSpan) {
    const w = parseFloat(widthInput.value);
    const h = parseFloat(heightInput.value);

    const rect = new Rectangle(w, h);
    resultSpan.textContent = rect.calculateArea().toString();
  }
});


const circleBtn = document.querySelector<HTMLButtonElement>('#calc-circle');

circleBtn?.addEventListener('click', () => {
  const radiusInput = document.querySelector('#circle-r') as HTMLInputElement;
  const resultSpan = document.querySelector('#circle-res');

  if (radiusInput && resultSpan) {
    const r = parseFloat(radiusInput.value);
    
    const circle = new Circle(r);
    resultSpan.textContent = circle.calculateArea().toFixed(2);
  }
});

// ==========================================
//  3: Store 
// ==========================================

class Store {
  products: string[] = [];
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  addProduct(product: string): void {
    if (product.trim() !== '') {
      this.products.push(product);
      this.displayProducts();
    }
  }

  removeProduct(index: number): void {
    this.products.splice(index, 1);
    this.displayProducts();
  }

  displayProducts(): void {
    const listElement = document.querySelector<HTMLUListElement>('#product-list');
    if (!listElement) return;

    listElement.innerHTML = '';

    this.products.forEach((product, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${product}</span>
        <button class="delete-btn" data-index="${index}">Remove</button>
      `;
      listElement.appendChild(li);
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (event) => {
        const target = event.target as HTMLButtonElement;
        const indexToDelete = parseInt(target.getAttribute('data-index') || '0');
        this.removeProduct(indexToDelete);
      });
    });
  }
}


const myStore = new Store("Techno Store");

myStore.products = ["MacBook Air M4", "iPhone 16", "Samsung Jet 75"];
myStore.displayProducts();

const addBtn = document.querySelector<HTMLButtonElement>('#add-btn');

addBtn?.addEventListener('click', () => {
  const input = document.querySelector('#product-input') as HTMLInputElement;
  
  if (input) {
    myStore.addProduct(input.value);
    input.value = '';
  }
});
