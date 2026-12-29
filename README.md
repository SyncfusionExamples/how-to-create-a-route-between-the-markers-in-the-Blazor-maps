# Create a Route Between Markers in Syncfusion Blazor Maps

## Overview

This sample demonstrates how to create and visualize a route between markers using the Syncfusion [Blazor Maps](https://www.syncfusion.com/blazor-components/blazor-map) component. The application retrieves route coordinate information from the Google Maps Directions API and uses the returned geographic points to render a navigation path between selected locations on a map. This approach is useful for logistics applications, delivery tracking systems, route planning solutions, and location-based dashboards where users need to visualize paths between multiple destinations.

The sample also demonstrates how external routing services can be integrated with the Syncfusion Maps component to create interactive route visualizations within a Blazor Server application.

## Key Features

- Displays location markers representing route endpoints.
- Retrieves route coordinate data from the Google Maps Directions API.
- Renders navigation paths between locations using route coordinates returned by the external service.
- Integrates external geospatial data with the Syncfusion Maps component.
- Demonstrates route visualization between designated geographic locations.
- Shows how map markers and route paths can be displayed together within a single map view.
- Includes configuration for using a Google Maps Directions API key in the application.

## Prerequisites

- Visual Studio 2022 or Visual Studio Code
- .NET 10 SDK
- A Google Maps browser API key with Maps JavaScript API and Directions API enabled to draw routes

Set `GoogleMaps__ApiKey` in the application's environment. The browser receives this key when it loads Google Maps, so restrict it to the sample's allowed website origins and required APIs.

## How to Run the Project

**Visual Studio 2022**

1. Clone or download this repository.
2. Open the available solution file if present; otherwise open `MapsBlaz.csproj`.
3. Restore all NuGet packages.
4. Set the Blazor Server project as the startup project if required.
5. Set `GoogleMaps__ApiKey` as described above.
6. Build the project.
7. Run the application using `Ctrl+F5`.
8. Open the local URL provided by the ASP.NET Core application.

**Visual Studio Code**

1. Open the repository folder in Visual Studio Code.
2. Open the integrated terminal.
3. Navigate to the directory containing `.csproj` file.
4. Set `GoogleMaps__ApiKey` as described above.
5. Restore the NuGet packages by running the following command:
   ```bash
   dotnet restore
   ```
6. Build the application by running the following command:
   ```bash
   dotnet build
   ```
7. Run the application by executing the following command:
   ```bash
   dotnet run
   ```


## Support and Feedback

- For general product questions, visit the [Syncfusion Community Forum](https://www.syncfusion.com/forums) or [Syncfusion Support](https://www.syncfusion.com/support).
- To report an issue specific to this sample, open a GitHub issue in this repository.
- For official documentation related to map navigation lines and route visualization, visit https://help.syncfusion.com/chart-sdk/blazor/maps/navigation-line

## License

This is a Syncfusion sample project provided to demonstrate product usage. Review the [Syncfusion license terms](https://www.syncfusion.com/sales/pricing?category=ui-components) before using Syncfusion components in your own applications.
