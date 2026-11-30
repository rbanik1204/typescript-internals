//Generic function definition
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
} //Indexed access Type

//Define interface with an optional property
interface User {
  id: number
  username: string
  email?: string
}

interface Product {
  sku: string
  price: number
  inStock: boolean
}

//Create two sample instances

const user: User = {
  id: 1,
  username: "hello1",
}

const product: Product = {
  sku: "PRD123",
  price: 1299.39,
  inStock: true,
}

//Test Cases

const username = getProperty(user, "username") //Inferred Type :string
const productPrice = getProperty(product, "price") //Inferred Type: number
//Compiler Error: Argument of type '"age"' is not assignable to parameter of type 'keyof User'.
// const invalidProp = getProperty(user, "age");
