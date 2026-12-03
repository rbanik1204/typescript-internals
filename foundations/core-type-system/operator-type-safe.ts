//Conditional Type definition
type ApiResponse<T> = T extends { error: string }
  ? { ok: false; errorMessage: string; code: number }
  : { ok: true; data: T; timestamp: number }

//Domain type definition
interface UserProfile {
  id: number
  username: string
}
interface AuthFailure {
  error: "UNAUTHORIZED"
}

//Function returning the conditional Type
function createResponse<T>(payload: T): ApiResponse<T> {
  if (typeof payload === "object" && payload !== null && "error" in payload) {
    return {
      ok: false,
      errorMessage: String((payload as { error: unknown }).error),
      code: 401,
    } as ApiResponse<T>
  }
  return {
    ok: true,
    data: payload,
    timestamp: Date.now(),
  } as ApiResponse<T>
}

//----Usage----
const userRes = createResponse<UserProfile>({ id: 123, username: "dev_alex" })
// TypeScript knows `userRes.ok` is `true` and `userRes.data` is `UserProfile`
console.log(userRes.data.username)
const errRes = createResponse<AuthFailure>({ error: "UNAUTHORIZED" })
// TypeScript knows `errRes.ok` is `false` and `errRes.errorMessage` exists
console.log(errRes.errorMessage)
