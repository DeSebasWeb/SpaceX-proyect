const BASE_URL = 'https://api.spacexdata.com/v4';

export const spacexApi = {
  // Obtener todos los lanzamientos
  async getAllLaunches() {
    try {
      const response = await fetch(`${BASE_URL}/launches`);
      if (!response.ok) throw new Error('Error fetching launches');
      return await response.json();
    } catch (error) {
      console.error('Error in getAllLaunches:', error);
      throw error;
    }
  },

  // Obtener próximos lanzamientos
  async getUpcomingLaunches() {
    try {
      const response = await fetch(`${BASE_URL}/launches/upcoming`);
      if (!response.ok) throw new Error('Error fetching upcoming launches');
      return await response.json();
    } catch (error) {
      console.error('Error in getUpcomingLaunches:', error);
      throw error;
    }
  },

  // Obtener lanzamientos pasados
  async getPastLaunches() {
    try {
      const response = await fetch(`${BASE_URL}/launches/past`);
      if (!response.ok) throw new Error('Error fetching past launches');
      return await response.json();
    } catch (error) {
      console.error('Error in getPastLaunches:', error);
      throw error;
    }
  },

  // Obtener un lanzamiento por ID
  async getLaunchById(id) {
    try {
      const response = await fetch(`${BASE_URL}/launches/${id}`);
      if (!response.ok) throw new Error('Error fetching launch details');
      return await response.json();
    } catch (error) {
      console.error('Error in getLaunchById:', error);
      throw error;
    }
  },

  // Obtener todos los cohetes
  async getRockets() {
    try {
      const response = await fetch(`${BASE_URL}/rockets`);
      if (!response.ok) throw new Error('Error fetching rockets');
      return await response.json();
    } catch (error) {
      console.error('Error in getRockets:', error);
      throw error;
    }
  },

  // Obtener un cohete por ID
  async getRocketById(id) {
    try {
      const response = await fetch(`${BASE_URL}/rockets/${id}`);
      if (!response.ok) throw new Error('Error fetching rocket details');
      return await response.json();
    } catch (error) {
      console.error('Error in getRocketById:', error);
      throw error;
    }
  },

  // Obtener últimos lanzamientos
  async getLatestLaunch() {
    try {
      const response = await fetch(`${BASE_URL}/launches/latest`);
      if (!response.ok) throw new Error('Error fetching latest launch');
      return await response.json();
    } catch (error) {
      console.error('Error in getLatestLaunch:', error);
      throw error;
    }
  },

  // Obtener próximo lanzamiento
  async getNextLaunch() {
    try {
      const response = await fetch(`${BASE_URL}/launches/next`);
      if (!response.ok) throw new Error('Error fetching next launch');
      return await response.json();
    } catch (error) {
      console.error('Error in getNextLaunch:', error);
      throw error;
    }
  }
};
