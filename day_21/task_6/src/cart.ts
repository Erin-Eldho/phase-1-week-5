interface CartItem {
    name: string;
    price: number;
    quantity: number;
}

interface Coupon {
    code: string;
    discount: number;
}

interface Cart {
    items: CartItem[];
    coupon: Coupon | null;
}


// Cart class
class Cart implements Cart {
    items: CartItem[];
    coupon: Coupon | null;
    observers: Array<(state: Cart) => void>;
    constructor(
        items: CartItem[] = [],
        coupon: Coupon | null = null,
        observers: Array<(state: Cart) => void> = []
    ) {
        this.items = items;
        this.coupon = coupon;
        this.observers = [...observers];
    }

    // Register an observer
    addObserver(fn: (state: Cart) => void): void {
        this.observers.push(fn);
    }

    // Notify all observers
    notifyObservers(): void {
        this.observers.forEach((fn) => {
            fn(this);
        });
    }

    // Add an item
    addItem(item: Omit<CartItem, "quantity">): Cart {
        const existingItem = this.items.find((cartItem) => cartItem.name === item.name);
        let newItems: CartItem[];
        if (existingItem) {
            newItems = this.items.map((cartItem) => {
                if (cartItem.name === item.name) {
                    return {
                        ...cartItem,
                        quantity: cartItem.quantity + 1
                    };
                }
                return cartItem;
            });
        } else {
            newItems = [
                ...this.items,
                { ...item, quantity: 1 }
            ];
        }
        const newCart = new Cart(newItems, this.coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Remove an item
    removeItem(name: string): Cart {
        const newItems = this.items.filter((item) => item.name !== name);
        const newCart = new Cart( newItems, this.coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Update item quantity
    updateQuantity(name: string, quantity: number): Cart {
        const newItems = this.items.map((item) => {
            if (item.name === name) {
                return { ...item, quantity };
            }
            return item;
        });
        const newCart = new Cart(newItems, this.coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Apply coupon
    applyCoupon(code: string): Cart {
        const coupon: Coupon | null = code === "SAVE10" ? { code, discount: 10 } : null;
        const newCart = new Cart(this.items, coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Calculate total
    getTotal(): number {
        const subtotal = this.items.reduce((total, item) => total + item.price * item.quantity, 0);
        if (this.coupon) {
            return subtotal - (subtotal * this.coupon.discount / 100);
        }
        return subtotal;
    }
}


// Validate saved cart data before restoring it
function isCartData(value: unknown): 
value is { items: CartItem[]; coupon: Coupon | null } {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    if (!("items" in value) || !Array.isArray(value.items)) {
        return false;
    }

    if (!value.items.every((item: unknown) => {
        if (typeof item !== "object" || item === null) {
            return false;
        }
        return (
            "name" in item && typeof item.name === "string" &&
            "price" in item && typeof item.price === "number" &&
            "quantity" in item && typeof item.quantity === "number"
        );
    })) {
        return false;
    }

    if (!("coupon" in value)) {
        return false;
    }

    const coupon = value.coupon;
    return (
        coupon === null ||
        (
            typeof coupon === "object" && "code" in coupon &&
            typeof coupon.code === "string" && "discount" in coupon &&
            typeof coupon.discount === "number"
        )
    );
}


// Restore cart from localStorage
const savedCart: unknown = JSON.parse(
    localStorage.getItem("cart") ?? "null"
);
let cart = isCartData(savedCart) ? new Cart(savedCart.items, savedCart.coupon) : new Cart();
const cartHistory: Cart[] = [];


// Render cart to the DOM
function renderCart(currentCart: Cart): void {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const couponMessage = document.getElementById("coupon-message");
    if (!cartItems || !cartTotal || !couponMessage) {
        return;
    }
    cartItems.innerHTML = "";
    currentCart.items.forEach((item) => {
        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = `${item.name} - ₹${item.price}`;

        const quantity = document.createElement("input");
        quantity.type = "number";
        quantity.min = "1";
        quantity.value = String(item.quantity);

        quantity.addEventListener("change", () => {
            const newQuantity = Number(quantity.value);
            if (newQuantity >= 1) {
                updateCart(cart.updateQuantity(item.name, newQuantity));
            }
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            updateCart(cart.removeItem(item.name));
        });
        itemElement.append(name, quantity, removeButton);
        cartItems.appendChild(itemElement);
    });

    cartTotal.textContent = currentCart.getTotal().toFixed(2);
    couponMessage.textContent = currentCart.coupon ? `${currentCart.coupon.code} applied: 
    ${currentCart.coupon.discount}% discount` : "";
}


// Save cart and update current state
function updateCart(newCart: Cart): void {
    cartHistory.push(cart);
    cart = newCart;
    localStorage.setItem("cart",
        JSON.stringify({
            items: cart.items,
            coupon: cart.coupon
        })
    );
}
cart.addObserver(renderCart);


// Add products
document.querySelectorAll<HTMLButtonElement>("[data-name]").forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        if (name !== undefined) {
            const item = { name, price };
            updateCart(cart.addItem(item));
        }
    });
});


// Apply coupon
const applyCouponButton = document.getElementById("apply-coupon");
const couponInput = document.getElementById("coupon");
if (
    applyCouponButton instanceof HTMLButtonElement &&
    couponInput instanceof HTMLInputElement
) {
    applyCouponButton.addEventListener("click", () => {
        const code = couponInput.value.trim();
        updateCart(cart.applyCoupon(code));
    });
}


// Undo previous change
const undoButton = document.getElementById("undo");
if (undoButton instanceof HTMLButtonElement) {
    undoButton.addEventListener("click", () => {
        if (cartHistory.length > 0) {
            const previousCart = cartHistory.pop();
            if (previousCart) {
                cart = new Cart(previousCart.items, previousCart.coupon, cart.observers);
                cart.notifyObservers();
                localStorage.setItem(
                    "cart",
                    JSON.stringify({
                        items: cart.items,
                        coupon: cart.coupon
                    })
                );
            }
        }
    });
}

renderCart(cart);
