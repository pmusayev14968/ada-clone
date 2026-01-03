const API_BASE = "http://localhost:3001";

/**
 * Centralized API client for json-server
 */
class ApiClient {
  constructor(baseURL = API_BASE) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    if (config.body && typeof config.body === "object") {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // Handle empty responses
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      }
      
      return null;
    } catch (error) {
      if (error.message.includes("Failed to fetch") || error.message.includes("NetworkError")) {
        throw new Error("Cannot connect to server. Make sure json-server is running on http://localhost:3001");
      }
      throw error;
    }
  }

  // GET all items
  async getAll(resource) {
    return this.request(`/${resource}`);
  }

  // GET single item
  async getOne(resource, id) {
    return this.request(`/${resource}/${id}`);
  }

  // POST create
  async create(resource, data) {
    return this.request(`/${resource}`, {
      method: "POST",
      body: data,
    });
  }

  // PUT update
  async update(resource, id, data) {
    return this.request(`/${resource}/${id}`, {
      method: "PUT",
      body: data,
    });
  }

  // PATCH partial update
  async patch(resource, id, data) {
    return this.request(`/${resource}/${id}`, {
      method: "PATCH",
      body: data,
    });
  }

  // DELETE
  async delete(resource, id) {
    return this.request(`/${resource}/${id}`, {
      method: "DELETE",
    });
  }
}

export const api = new ApiClient();
export default api;

