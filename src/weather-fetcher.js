
export async function dataFetcher(location) {
    try{
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}%2CUK?key=V8MSY7MAUBZ2PG5TA9HCB29FV&unitGroup=us`)
        if (!response.ok){
            throw new Error(`Http error ${response.status}`)
        }
        const data = await response.json()
        return data
    }
    catch (error){
        console.log(error)
    }
};

