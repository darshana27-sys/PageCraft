import API_BASE_URL from "./api";

const API_URL = `${API_BASE_URL}/api/portfolios`;
export async function fetchPortfolios() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/user`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch portfolios");
  }

  const data = await response.json();

  return data.map((portfolio) => ({
  ...portfolio,
  id: portfolio._id,
  status: portfolio.published ? "Published" : "Draft",
  views: portfolio.visitCount || 0,
}));
}


export async function createPortfolio(data) {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create portfolio");
  }

  return await response.json();
}

export async function updatePortfolio(id, data) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update portfolio");
  }

  return await response.json();
}

export async function publishPortfolioApi(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}/publish`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to publish portfolio");
  }

  return await response.json();
}

export async function fetchPortfolioById(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch portfolio");
  }

  return await response.json();
}

const publicPortfolioRequests = new Map();

export function fetchPublicPortfolio(slug) {
  if (publicPortfolioRequests.has(slug)) {
    return publicPortfolioRequests.get(slug);
  }

  const request = fetch(
    `${API_BASE_URL}/api/public/portfolios/${encodeURIComponent(slug)}`
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch public portfolio");
      }

      return response.json();
    })
    .finally(() => {
      publicPortfolioRequests.delete(slug);
    });

  publicPortfolioRequests.set(slug, request);

  return request;
}

export async function deletePortfolioApi(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete portfolio");
  }

  return await response.json();
}

export async function deleteAllPortfoliosApi() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/user/all`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete portfolios");
  }

  return await response.json();
}