type Order = {
  id: string
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled" //Strictly typed domain
}
let orderStatus: Order["status"] = "pending"

function getOrderStatus(orderId: Order["id"], status: Order["status"]): void {
  console.log(`Order ${orderId} is ${status}`)
}

//------Testing---------
getOrderStatus("ORD001", "pending")
// getOrderStatus("ORD-101", "processing")// Argument not assignable to the allowed parameter type
