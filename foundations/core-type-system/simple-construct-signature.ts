// class Dog{
//     bark() {
//         console.log("Dog barks!")
//     }
// }
// //generic helper function
// function create<T>(ctor: new () => T) {// Typescript compile time check FOR class constructor
//     return new ctor()
// }

//Rule that every animal object must follow
interface Animal {
  name: string
  speak(): void
}
//Base class: Shared code using `implements`
class Pet implements Animal {
  constructor(public name: string) {}
  speak() {
    console.log(`${this.name} makes a sound.`)
  }
}
class Dog extends Pet {
  bark() {
    console.log(`${this.name} says woof!`)
  }
}
class Bird extends Pet {
  fly() {
    console.log(`${this.name} is flying!`)
  }
}
function create<T extends Animal>(
  ctor: new (name: string) => T,
  name: string
): T {
  const instance = new ctor(name)
  instance.speak()
  return instance
}
const myDog = create(Dog, "buddy")
myDog.bark()

const myBird = create(Bird, "Tweety")
myBird.fly()
