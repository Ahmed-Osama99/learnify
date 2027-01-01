const BASE_URL = "/data"; //points to public/data/
// slow network simulation, in development only (Vite sets DEV to false in the build)
const SIMULATED_DELAY = import.meta.env.DEV ? 1000 : 0; // ms

// this delay func for practicing loading state
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const apiGet = async (endpoint) => {
  if (SIMULATED_DELAY) await delay(SIMULATED_DELAY);

  const response = await fetch(`${BASE_URL}/${endpoint}.json`);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint} - Status: ${response.status}`);
  }

  return response.json();
};
