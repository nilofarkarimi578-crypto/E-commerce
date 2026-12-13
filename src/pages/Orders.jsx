import Products from "./Products";

function Orders() {
    const orders = [
        {
        id: 1,
        Production:"Wireless headphone",
        date: 2026-12-3,
        price: 45,
        status: "Delivered",
        },
        {
            id: 2,
        Production:"smart Watch",
        date: 2026-12-3,
        price: 80,
        status: "pending",
        },
        {
            id: 3,
        Production:"Laptop",
        date: 2026-12-3,
        price: 650,
        status: "processing",
        },
    ];
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl fon-bold mb-4" >
                     My Order</h1>  
                     <p className="text-gray-500 mb-7" >
                        View and manage your recent orders</p>   
                        <div className="bg-white rounded-xl shadow-md overflow-x-auto">
                            </div> 
                            <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Product</th>
                <th className="p-4">Date</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="p-4">#{order.id}</td>
                  <td className="p-4">{order.product}</td>
                  <td className="p-4">{order.date}</td>
                  <td className="p-4">${order.price}</td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
     </div>
  );
}

export default Orders;
               
