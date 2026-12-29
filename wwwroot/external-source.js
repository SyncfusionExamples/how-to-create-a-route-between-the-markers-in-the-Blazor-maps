var initMap = async function (source, destination) {
    if (!window.google?.maps?.DirectionsService) {
        return { error: "Google Maps did not load. Check the GoogleMaps__ApiKey setting and Maps JavaScript API access." };
    }

    const { DirectionsService, TravelMode } = window.google.maps;
    const directionsService = new DirectionsService();
    let response;
    try {
        response = await directionsService.route({
            origin: { query: source },
            destination: { query: destination },
            travelMode: TravelMode.DRIVING,
        });
    } catch (error) {
        if (error?.code === "NOT_FOUND") {
            return { error: "A location could not be found. Enter a city or street address for each endpoint." };
        }
        if (error?.code !== "ZERO_RESULTS") {
            return { error: "Google Maps could not retrieve directions. Check API access or try again." };
        }
    }

    const leg = response?.routes?.[0]?.legs?.[0];
    if (!leg) {
        return { error: "No driving route was found. Try two specific cities or addresses connected by roads." };
    }

    return {
        startLocation: { latitude: leg.start_location.lat(), longitude: leg.start_location.lng() },
        endLocation: { latitude: leg.end_location.lat(), longitude: leg.end_location.lng() },
        path: leg.steps.map(step => ({
            latitude: step.start_location.lat(),
            longitude: step.start_location.lng()
        }))
    };
};
