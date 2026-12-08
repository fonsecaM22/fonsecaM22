const API_URL = "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections";

export const getHotCollections = async () => {
    try {
    const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching hot collections:", error);
        throw error;
    }
};

getHotCollections().then(data => console.log(data)).catch(error => console.error(error));

