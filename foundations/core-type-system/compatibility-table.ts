//setup variables
let vAny: any = "hello"
let vUnknown: unknown = "world"
let vString: string = "TypeScript"
let vNumber: number = 42
let vNever!: never

// Group A : Assigning to `any`
vAny = vString
vAny = vNumber
vAny = vNever
vAny = vUnknown

// Group B: Assigning from `Any`
vString = vAny
vNumber = vAny
vUnknown = vAny
// vNever = vAny // Error - since never is null set

//Group C: Assigning to `unknown`
//First "type narrowing" must be done because unknown type is not safe by default
vUnknown = vString
vUnknown = vNever
vUnknown = vNumber
vUnknown = vAny

//Group D: Assigning from "unknown"

// vNever = vUnknown
vAny = vUnknown
// vString = vUnknown

//Group E: Assigning To and From "never"
vNumber = vNever
vString = vNever
// vNever = vString
// vNever = vNumber
