const BASE_URL = "http://localhost:3000/rag";

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/upload`, {
    method: "POST", 
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return response.json();
}

export async function askQuestion(query) {
  const response = await fetch(
    `${BASE_URL}/ask?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error(`Ask failed: ${response.statusText}`);
  }

  return response.json();
}
