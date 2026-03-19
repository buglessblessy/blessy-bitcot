export const fetchContacts = async () => {
  try {
    const res = await fetch(
      "https://raw.githubusercontent.com/BitcotDev/fresher-machin-test/main/json/sample.json"
    );
    const result = await res.json();
    
    // If the result is an object with a 'data' array, return 'result.data'
    // Otherwise return the result itself
    return Array.isArray(result) ? result : result.data || [];
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
};