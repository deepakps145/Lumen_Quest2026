// API service for communicating with Spring Boot backend
const API_BASE_URL = 'http://localhost:8080';

class ApiService {
  // Helper method for making HTTP requests
  async makeRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      // Handle different response types
      const contentType = response.headers.get('content-type');
      let data;
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        throw new Error(data || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // User Authentication APIs
  async signUp(userData) {
    return this.makeRequest('/user/signUp', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    return this.makeRequest('/user/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // Subscription Plan APIs
  async getSubscriptionPlans() {
    return this.makeRequest('/user/mySubscription', {
      method: 'GET',
    });
  }

  // Helper methods for data transformation
  transformPlanForFrontend(backendPlan) {
    return {
      id: `plan_${backendPlan.productId}`,
      name: backendPlan.name || 'Untitled Plan',
      price: Number(backendPlan.price) || 0,
      billing: backendPlan.durationType === 'monthly' ? 'monthly' : 'yearly',
      features: backendPlan.description ? [backendPlan.description] : [],
      active: backendPlan.status === 'Active',
      createdAt: backendPlan.createdAt,
      updatedAt: backendPlan.updatedAt,
    };
  }

  transformUserForBackend(frontendUser) {
    return {
      name: frontendUser.name,
      phone: frontendUser.phone,
      email: frontendUser.email,
      password: frontendUser.password,
    };
  }

  // Check if backend is available
  async checkBackendHealth() {
    try {
      await this.makeRequest('/user/mySubscription', { method: 'GET' });
      return true;
    } catch (error) {
      console.warn('Backend not available:', error.message);
      return false;
    }
  }
}

// Create and export singleton instance
const apiService = new ApiService();
export default apiService;