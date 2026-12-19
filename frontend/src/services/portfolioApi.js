const API_URL = "http://localhost:5000/api/portfolios";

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

export async function fetchPublicPortfolio(slug) {
  const response = await fetch(`${API_URL}/public/${encodeURIComponent(slug)}`, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch public portfolio");
  }

  return await response.json();
}

export async function recordPortfolioVisit(slugOrId) {
  if (!slugOrId) return;
  try {
    await fetch(`${API_URL}/public/${encodeURIComponent(slugOrId)}/visit`, {
      method: "POST",
    });
  } catch {
    /* ignore if offline or endpoint unavailable */
  }
}
