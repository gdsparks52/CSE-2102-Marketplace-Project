export async function postItem(data: {
  name: string;
  description: string;
  price: number;
}): Promise<Response> {
  return fetch("http://localhost:5000/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}