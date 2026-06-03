const API = process.env.REACT_APP_API_URL;

function fetchModel(url, method = "GET", body = null) {
  const token = localStorage.getItem("token");

  return fetch(API + url, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : null,
  }).then(async (response) => {
    if (!response.ok) {
      throw new Error(await response.text());
    }

    return response.json();
  });
}

export default fetchModel;
