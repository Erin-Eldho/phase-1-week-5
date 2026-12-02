abstract class Shape {
    abstract area(): number;
    abstract perimeter(): number;
    describe(): string {
        return `${this.constructor.name} - Area: ${this.area()}, Perimeter: ${this.perimeter()}`;
    }
    static create(type: "circle" | "rect" | "triangle", ...args: number[]): Shape {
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
    constructor(private radius: number) {
        super();
    }

    area(): number {
        return Math.PI * this.radius * this.radius;
    }

    perimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

// Rectangle class
class Rectangle extends Shape {
    constructor(private width: number, private height: number) {
        super();
    }

    area(): number {
        return this.width * this.height;
    }

    perimeter(): number {
        return 2 * (this.width + this.height);
    }
}

// Triangle class
class Triangle extends Shape {
    constructor(
        private base: number,
        private height: number,
        private sideA: number,
        private sideB: number
    ) {
        super();
    }

    area(): number {
        return (this.base * this.height) / 2;
    }

    perimeter(): number {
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
