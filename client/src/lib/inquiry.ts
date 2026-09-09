export async function sendEstimate(endpoint: string, data: Record<string, string>, request = fetch): Promise<void> {
  if (!endpoint) throw new Error("A form endpoint is required");
  const response = await request(endpoint, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, _subject: "Medina Painting estimate request" }),
  });
  if (!response.ok) throw new Error("The form provider did not accept the request");
}
