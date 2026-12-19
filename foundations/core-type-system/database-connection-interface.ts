interface DatabaseConnection {
  host: string
  port: number
  username: string
  readonly password: string
  connect(): void
  disconnect(): void
}
