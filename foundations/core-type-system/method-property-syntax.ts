interface Animal {
  name: string
} //Base type
interface Dog extends Animal {
  bark(): void
} //Sub-type

//Method syntax (Bivariant)
interface MethodLogger {
  log(animal: Animal): void
}
interface PropertyLogger {
  log: (animal: Animal) => void
}
