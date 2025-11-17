"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import {
  DollarSign,
  MapPin,
  Users2,
  Home,
  ChevronDown,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { locationData, Facility } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import DonutChart from "@/components/DonutChart";
import SimpleBarChart from "@/components/SimpleBarChart";
import { AppSidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";

import { LocationData } from "@/types/facility";

type Location = {
  postalCode: string;
  city: string;
  province: string;
};

const allLocations: Location[] = [
  {
    postalCode: "L7R 4C2",
    city: "Aldershot",
    province: "ON",
  },
  {
    postalCode: "L7M 4A9",
    city: "Millcroft",
    province: "ON",
  },
  {
    postalCode: "L7K 0C2",
    city: "Alton Village",
    province: "ON",
  },
  {
    postalCode: "R3T 6E5",
    city: "Lakeshore Road",
    province: "MB",
  },
  {
    postalCode: "L7M 4C7",
    city: "Headon Forest",
    province: "ON",
  },
  {
    postalCode: "L6L 3K3",
    city: "Old Bronte",
    province: "ON",
  },
];

// loading component for the map
const MapLoading = () => (
  <div className="h-[600px] w-full rounded-lg bg-muted flex items-center justify-center">
    <p className="text-muted-foreground">Loading map...</p>
  </div>
);

// dynamically import the LocationMap component
const LocationMap = dynamic(() => import("@/components/LocationMap"), {
  ssr: false,
  loading: () => <MapLoading />,
});

export default function ExplorerPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState<Location>(
    allLocations[0]
  );

  const router = useRouter();
  const searchParams = useSearchParams();

  const handleLocationChange = (location: Location) => {
    setSelectedLocation(location);
    router.push(`/dashboard?postalCode=${location.postalCode}`);
  };

  const postalCode = searchParams.get("postalCode") || "L7R 3Z6";

  const [data, setData] = useState<LocationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(
    null
  );

  // -useEffect to fetch data when postalCode changes
  // useEffect(() => {
  //   const fetchData = async () => {
  //     setIsLoading(true);
  //     setError(null);
  //     setSelectedFacility(null);
  //     setCurrentPage(1);

  //     try {
  //       const res = await fetch(`/api/getLocationData?postalCode=${postalCode}&radius=20000`);
  //       if (!res.ok) {
  //         throw new Error(`Failed to fetch data: ${res.statusText}`);
  //       }
  //       const jsonData: LocationData = await res.json();
  //       setData(jsonData);
  //     } catch (err: any) {
  //       setError(err.message);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   fetchData();
  // }, [postalCode]);

  // Temporary Fix for Duplicate Facility Name
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      setSelectedFacility(null); // Deselect row
      setCurrentPage(1); // Reset pagination

      try {
        const res = await fetch(
          `/api/getLocationData?postalCode=${postalCode}&radius=20000`
        );
        if (!res.ok) {
          throw new Error(`Failed to fetch data: ${res.statusText}`);
        }
        const jsonData: LocationData = await res.json();
        const uniqueFacilitiesMap = new Map<string, Facility>();

        jsonData.facilities.forEach((facility) => {
          if (!uniqueFacilitiesMap.has(facility.name)) {
            uniqueFacilitiesMap.set(facility.name, facility);
          }
        });
        const uniqueFacilities = Array.from(uniqueFacilitiesMap.values());

        setData({ ...jsonData, facilities: uniqueFacilities });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [postalCode]);

  const { demographics, facilities, coordinates } = data || {};

  const currentFacilities = useMemo(() => {
    if (!facilities) return [];
    const startIndex = (currentPage - 1) * 5;
    return facilities.slice(startIndex, startIndex + 5);
  }, [facilities, currentPage]);

  const totalPages = useMemo(() => {
    if (!facilities) return 1;
    return Math.ceil(facilities.length / 5);
  }, [facilities]);

  // pagination handlers
  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };
  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handleRowClick = (facility: Facility) => {
    setSelectedFacility((prev) =>
      prev?.name === facility.name ? null : facility
    );
  };

  const mapCenter = useMemo(
    () => [coordinates?.lat || 0, coordinates?.lng || 0] as [number, number],
    [coordinates]
  );
  const mapFacilities = useMemo(() => facilities || [], [facilities]);

  const kpiData = [
    {
      title: "Population",
      value: demographics?.population.toLocaleString(),
      icon: Users2,
      color: "text-pink-500",
    },
    {
      title: "Avg. Household Income",
      value: `$${demographics?.averageHouseholdIncome.toLocaleString()}`,
      icon: DollarSign,
      color: "text-pink-500",
    },
    {
      title: "Population Density",
      value: `${demographics?.populationDensity.toLocaleString()}/km²`,
      icon: MapPin,
      color: "text-pink-500",
    },
    {
      title: "Avg. H-Size",
      value: demographics?.averageHouseholdSize,
      icon: Home,
      color: "text-pink-500",
    },
  ];
  const incomeChartData = [
    { name: "Average", value: demographics?.averageHouseholdIncome || 0 },
    { name: "Median", value: demographics?.medianHouseholdIncome || 0 },
  ];

  return (
    <div className="flex min-h-screen w-full bg-pink-50/40">
      {/* --- Desktop Sidebar --- */}
      <nav className="hidden md:flex md:w-64 flex-col fixed inset-y-0 z-50 border-r bg-background">
        <AppSidebar />
      </nav>

      {/* --- Mobile Menu (Sheet) --- */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <AppSidebar onNavItemClick={() => setMobileMenuOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* --- Main Content Area (with Header) --- */}
      <div className="flex-1 md:pl-64 flex flex-col">
        <Header onMobileMenuClick={() => setMobileMenuOpen(true)} />
        {isLoading ? (
          <div className="flex items-center justify-center h-[80vh]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <span className="ml-4 text-lg text-muted-foreground">
              Loading location data...
            </span>
          </div>
        ) : error || !data ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              {error || "An unknown error occurred."}
            </AlertDescription>
          </Alert>
        ) : (
          <main className="flex-1 overflow-y-auto p-6 lg:p-12">
            <div className="space-y-8">
              <div className="w-full flex-1">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="hidden md:inline-flex items-center gap-2 text-sm font-medium border cursor-pointer bg-white">
                      <MapPin className="h-4 w-4 text-teal-600" />
                      <span>
                        {selectedLocation.postalCode} &bull;{" "}
                        {selectedLocation.city}, {selectedLocation.province}
                      </span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-64 bg-white px-8"
                    align="start">
                    {allLocations.map((location) => (
                      <DropdownMenuItem
                        key={location.postalCode}
                        onSelect={() => handleLocationChange(location)}>
                        <span className="font-medium">
                          {location.postalCode}
                        </span>
                        <span className="ml-2">
                          {location.city}, {location.province}
                        </span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              {/* KPI Cards */}
              <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {kpiData.map((kpi) => (
                  <Card className="bg-white" key={kpi.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        {kpi.title}
                      </CardTitle>
                      <kpi.icon
                        className={cn(
                          "h-4 w-4 text-muted-foreground",
                          kpi.color
                        )}
                      />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{kpi.value}</div>
                    </CardContent>
                  </Card>
                ))}
              </section>

              {/* --- UPDATED MAIN CONTENT GRID (lg:grid-cols-2) --- */}
              <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* --- LEFT COLUMN (Map) --- */}
                <div className="lg:col-span-1 space-y-6">
                  <Card className="bg-white">
                    <CardHeader>
                      <CardTitle>Location Map</CardTitle>
                      {/* <CardDescription>
                Facilities near {data.postalCode} (lat: {data.coordinates.lat}, lng: {data.coordinates.lng})
              </CardDescription> */}
                    </CardHeader>
                    <CardContent>
                      <LocationMap
                        center={mapCenter}
                        facilities={mapFacilities}
                        selectedFacility={selectedFacility}
                        postalCode={data.postalCode}
                      />
                    </CardContent>
                  </Card>
                </div>

                {/* --- RIGHT COLUMN (Charts + Table) --- */}
                <div className="lg:col-span-1 space-y-6">
                  {/* --- Top Right: Charts Side-by-Side --- */}
                  <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Card className="bg-white">
                      <CardHeader>
                        <CardTitle>Senior Population</CardTitle>
                        <CardDescription>Aged 65+</CardDescription>
                      </CardHeader>
                      <CardContent className="flex items-center justify-center">
                        <DonutChart
                          percentage={demographics?.seniorsPercentage || 0}
                          color="text-indigo-500"
                        />
                      </CardContent>
                    </Card>

                    <Card className="bg-white">
                      <CardHeader>
                        <CardTitle>Income Disparity</CardTitle>
                        <CardDescription>Average vs. Median</CardDescription>
                      </CardHeader>
                      <CardContent className="flex items-center justify-center pt-4 mt-4">
                        <SimpleBarChart
                          data={incomeChartData}
                          colors={["#0D9488", "#ec4899"]}
                        />
                      </CardContent>
                    </Card>
                  </section>

                  {/* --- 2. Make the Card grow and be a flex-col --- */}
                  <Card className="h-[376px] flex flex-col flex-1 bg-white">
                    <CardHeader>
                      <CardTitle>Nearby Facilities</CardTitle>
                    </CardHeader>
                    {/* --- 3. Make the CardContent grow and scrollable --- */}
                    <CardContent className="flex-1 overflow-y-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Address</TableHead>
                            <TableHead>Website</TableHead>
                            <TableHead>Score</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {currentFacilities.map((facility) => {
                            // --- 4. Calculate Score ---
                            const hasAddress =
                              facility.address &&
                              facility.address !== "Address not available";
                            const hasWebsite = !!facility.website;
                            let score = "Low";
                            let scoreColor = "text-red-600"; // Default to Low

                            if (hasAddress && hasWebsite) {
                              score = "High";
                              scoreColor = "text-green-600";
                            } else if (hasAddress || hasWebsite) {
                              score = "Medium";
                              scoreColor = "text-yellow-600";
                            }

                            return (
                              <TableRow
                                key={facility.name}
                                onClick={() => handleRowClick(facility)}
                                data-state={
                                  selectedFacility?.name === facility.name
                                    ? "selected"
                                    : "undefined"
                                }
                                className="cursor-pointer">
                                <TableCell className="font-medium">
                                  {facility.name}
                                </TableCell>
                                <TableCell className="capitalize">
                                  {facility.type}
                                </TableCell>
                                <TableCell>{facility.address}</TableCell>

                                {/* --- 5. Add new cells --- */}
                                <TableCell>
                                  {facility.website ? (
                                    <a
                                      href={facility.website}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-blue-600 underline hover:text-blue-800"
                                      onClick={(e) => e.stopPropagation()} // Prevents row click
                                    >
                                      Visit
                                    </a>
                                  ) : (
                                    "-"
                                  )}
                                </TableCell>
                                <TableCell
                                  className={cn("font-medium", scoreColor)}>
                                  {score}
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </CardContent>
                    {/* --- 4. This footer will now be at the bottom, add border and padding --- */}
                    <CardFooter className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handlePreviousPage}
                          disabled={currentPage === 1}>
                          Previous
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleNextPage}
                          disabled={currentPage === totalPages}>
                          Next
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>

                  {/* "Detailed Demographics" card has been removed */}
                </div>
              </section>
            </div>
          </main>
        )}
        ;
      </div>
    </div>
  );
}
