
package rotation;


public class reflation {
    
const product = {
    name: "Laptop",
    price: 50000,
    quantity: 10
};

// Create a Proxy to track read and write operations
const productProxy = new Proxy(product, {
    get(target, property) {
        console.log(`READ Operation: ${String(property)}`);
        return Reflect.get(target, property);
    },

    set(target, property, value) {
        console.log(`WRITE Operation: ${String(property)} = ${value}`);
        return Reflect.set(target, property, value);
    }
});

// Reading properties
console.log("Product Name:", productProxy.name);
console.log("Product Price:", productProxy.price);

// Writing properties
productProxy.price = 55000;
productProxy.quantity = 15;

// Read updated values
console.log("Updated Price:", productProxy.price);
console.log("Updated Quantity:", productProxy.quantity);

    
}
