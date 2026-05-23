const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;


async function handleResponse(response) {
  if (!response.ok) {
    let errMsg = 'Something went wrong';
    try {
      const clonedResponse = response.clone();
      try {
        const errorData = await response.json();
        errMsg = errorData.message || errorData.error || errMsg;
      } catch (e) {
        const text = await clonedResponse.text();
        errMsg = text || response.statusText || errMsg;
      }
    } catch (e) {
      errMsg = response.statusText || errMsg;
    }
    throw new Error(errMsg);
  }
  const json = await response.json();
  if (json && typeof json === 'object' && json.hasOwnProperty('success') && json.hasOwnProperty('data')) {
    return json.data;
  }
  return json;
}

export async function getCompanies(search = '', city = '', sortBy = '') {
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (city) params.append('city', city);
  if (sortBy) params.append('sortBy', sortBy);

  const response = await fetch(`${API_BASE_URL}/companies?${params.toString()}`);
  return handleResponse(response);
}

export async function getCompanyDetails(id) {
  const response = await fetch(`${API_BASE_URL}/companies/${id}`);
  return handleResponse(response);
}


export async function addCompany(companyData) {
  const response = await fetch(`${API_BASE_URL}/companies`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(companyData),
  });
  return handleResponse(response);
}


export async function getCompanyReviews(companyId, sortBy = '') {
  const params = new URLSearchParams();
  if (sortBy) params.append('sortBy', sortBy);

  const response = await fetch(`${API_BASE_URL}/companies/${companyId}/reviews?${params.toString()}`);
  return handleResponse(response);
}

export async function addReview(reviewData) {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reviewData),
  });
  return handleResponse(response);
}