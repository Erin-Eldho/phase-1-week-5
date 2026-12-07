"use strict";
class Shape {
    describe() {
        return `${this.constructor.name} - Area: ${this.area()}, Perimeter: ${this.perimeter()}`;
    }
    static create(type, ...args) {
        switch (type) {
            case "circle":
                return new Circle(args[0]);
            case "rect":
                return new Rectangle(args[0], args[1]);
            case "triangle":
                return new Triangle(args[0], args[1], args[2], args[3]);
        }
    }
}
// Circle class
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
    perimeter() {
        return 2 * Math.PI * this.radius;
    }
}
// Rectangle class
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
    perimeter() {
        return 2 * (this.width + this.height);
    }
}
// Triangle class
class Triangle extends Shape {
    base;
    height;
    sideA;
    sideB;
    constructor(base, height, sideA, sideB) {
        super();
        this.base = base;
        this.height = height;
        this.sideA = sideA;
        this.sideB = sideB;
    }
    area() {
        return (this.base * this.height) / 2;
    }
    perimeter() {
        return this.base + this.sideA + this.sideB;
    }
}
const circle = Shape.create("circle", 5);
const rectangle = Shape.create("rect", 10, 5);
const triangle = Shape.create("triangle", 6, 4, 5, 5);
console.log(circle.describe());
console.log(rectangle.describe());
console.log(triangle.describe());
// const shape = new Shape();
