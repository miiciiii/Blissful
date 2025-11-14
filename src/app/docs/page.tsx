import Link from 'next/link'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { APITester } from '@/components/api-tester'
import { CodeBlock } from '@/components/code-block'
import {
  BookOpen,
  Zap,
  Shield,
  Database,
  Code2,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Server,
} from 'lucide-react'

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-3">
              </div>
            </div>
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              API Docs
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Docs for Blissful
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Access demographic data and facility information with a clean, RESTful API.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">RESTful API</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200">
                <CheckCircle2 className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-700">1 Hour Cache</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">Type Safe</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="overview" className="space-y-8">
              <TabsList className="grid w-full grid-cols-4 h-auto p-1">
                <TabsTrigger value="overview" className="gap-2">
                  <Server className="h-4 w-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="endpoints" className="gap-2">
                  <Code2 className="h-4 w-4" />
                  Endpoints
                </TabsTrigger>
                <TabsTrigger value="testing" className="gap-2">
                  <Zap className="h-4 w-4" />
                  Interactive Testing
                </TabsTrigger>
                <TabsTrigger value="guide" className="gap-2">
                  <BookOpen className="h-4 w-4" />
                  Quick Start
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">API Overview</CardTitle>
                    <CardDescription>
                      The Blissful API provides access to Canadian demographic data and facility
                      information through a simple, RESTful interface.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg border bg-gradient-to-br from-blue-50 to-white">
                        <Zap className="h-8 w-8 text-blue-600 mb-3" />
                        <h3 className="font-semibold mb-2">Lightning Fast</h3>
                        <p className="text-sm text-muted-foreground">
                          Intelligent caching ensures quick responses and reduces external API calls
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border bg-gradient-to-br from-purple-50 to-white">
                        <Shield className="h-8 w-8 text-purple-600 mb-3" />
                        <h3 className="font-semibold mb-2">Type Safe</h3>
                        <p className="text-sm text-muted-foreground">
                          Built with TypeScript for full type safety and IntelliSense support
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border bg-gradient-to-br from-green-50 to-white">
                        <Database className="h-8 w-8 text-green-600 mb-3" />
                        <h3 className="font-semibold mb-2">Rich Data</h3>
                        <p className="text-sm text-muted-foreground">
                          Access demographics, facilities, and location data in one place
                        </p>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="text-lg font-semibold mb-3">Key Features</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                          <div>
                            <strong>Unified Input:</strong> All APIs accept postal codes - no need for different formats
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                          <div>
                            <strong>Smart Caching:</strong> 1-hour TTL reduces latency and API costs
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                          <div>
                            <strong>Standardized Errors:</strong> Consistent error format across all endpoints
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                          <div>
                            <strong>Request Logging:</strong> Comprehensive logging for debugging and monitoring
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                          <div>
                            <strong>Input Validation:</strong> Server-side validation and sanitization
                          </div>
                        </li>
                      </ul>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="text-lg font-semibold mb-3">Data Sources</h3>
                      <div className="grid md:grid-cols-3 gap-3">
                        <div className="p-3 rounded-lg border bg-muted/50">
                          <div className="font-medium mb-1">Statistics Canada</div>
                          <p className="text-xs text-muted-foreground">
                            Official demographic and census data
                          </p>
                        </div>
                        <div className="p-3 rounded-lg border bg-muted/50">
                          <div className="font-medium mb-1">OpenStreetMap</div>
                          <p className="text-xs text-muted-foreground">
                            Community-maintained facility data
                          </p>
                        </div>
                        <div className="p-3 rounded-lg border bg-muted/50">
                          <div className="font-medium mb-1">Nominatim</div>
                          <p className="text-xs text-muted-foreground">
                            Geocoding and location services
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Endpoints Tab */}
              <TabsContent value="endpoints" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">API Endpoints</CardTitle>
                    <CardDescription>
                      Complete reference for all available endpoints
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {/* getLocationData Endpoint */}
                      <AccordionItem value="location">
                        <AccordionTrigger className="text-lg">
                          <div className="flex items-center gap-3">
                            <Badge className="bg-purple-600">GET</Badge>
                            <span className="font-mono text-base">/api/getLocationData</span>
                            <Badge variant="outline" className="ml-2">Recommended</Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                          <p className="text-muted-foreground">
                            Complete location analysis using Canadian postal code - returns demographics
                            AND nearby facilities in a single request.
                          </p>

                          <div>
                            <h4 className="font-semibold mb-2">Parameters</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex gap-2">
                                <Badge variant="destructive" className="text-xs">Required</Badge>
                                <code className="bg-muted px-2 py-0.5 rounded">postalCode</code>
                                <span className="text-muted-foreground">
                                  - Canadian postal code (e.g., M5H 2N2)
                                </span>
                              </div>
                              <div className="flex gap-2">
                                <Badge variant="secondary" className="text-xs">Optional</Badge>
                                <code className="bg-muted px-2 py-0.5 rounded">radius</code>
                                <span className="text-muted-foreground">
                                  - Search radius in meters (default: 5000, max: 50000)
                                </span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Example Request</h4>
                            <CodeBlock
                              code={`curl "http://localhost:3000/api/getLocationData?postalCode=M5H%202N2&radius=10000"`}
                              language="bash"
                            />
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Response Structure</h4>
                            <CodeBlock
                              code={`{
  "demographics": {
    "seniorsPercentage": 15.8,
    "avgHouseholdIncome": 78373,
    "medianHouseholdIncome": 65829,
    "population": 2731571,
    "populationDensity": 4334.4,
    "avgHouseholdSize": 2.4
  },
  "facilities": [
    {
      "name": "Toronto General Hospital",
      "type": "hospital",
      "address": "200 Elizabeth St, Toronto",
      "distance": 1234
    }
  ]
}`}
                              language="json"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* getDemographicData Endpoint */}
                      <AccordionItem value="demographic">
                        <AccordionTrigger className="text-lg">
                          <div className="flex items-center gap-3">
                            <Badge className="bg-blue-600">GET</Badge>
                            <span className="font-mono text-base">/api/getDemographicData</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                          <p className="text-muted-foreground">
                            Get demographic information from Statistics Canada by postal code or region.
                          </p>

                          <div>
                            <h4 className="font-semibold mb-2">Parameters</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex gap-2">
                                <Badge variant="secondary" className="text-xs">Optional</Badge>
                                <code className="bg-muted px-2 py-0.5 rounded">postalCode</code>
                                <span className="text-muted-foreground">
                                  - Canadian postal code
                                </span>
                              </div>
                              <div className="flex gap-2">
                                <Badge variant="secondary" className="text-xs">Optional</Badge>
                                <code className="bg-muted px-2 py-0.5 rounded">region</code>
                                <span className="text-muted-foreground">
                                  - Geographic region (e.g., Toronto, Vancouver)
                                </span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Example Request</h4>
                            <CodeBlock
                              code={`curl "http://localhost:3000/api/getDemographicData?postalCode=M5H%202N2"`}
                              language="bash"
                            />
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Response Example</h4>
                            <CodeBlock
                              code={`{
  "region": "Toronto",
  "population": 2731571,
  "ageGroups": [
    {
      "range": "65+",
      "count": 431571,
      "percentage": 15.8
    }
  ],
  "income": {
    "median": 65829,
    "average": 78373
  }
}`}
                              language="json"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* getFacilityData Endpoint */}
                      <AccordionItem value="facility">
                        <AccordionTrigger className="text-lg">
                          <div className="flex items-center gap-3">
                            <Badge className="bg-green-600">GET</Badge>
                            <span className="font-mono text-base">/api/getFacilityData</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                          <p className="text-muted-foreground">
                            Find nearby care facilities using OpenStreetMap data.
                          </p>

                          <div>
                            <h4 className="font-semibold mb-2">Parameters</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex gap-2">
                                <Badge variant="destructive" className="text-xs">Required</Badge>
                                <code className="bg-muted px-2 py-0.5 rounded">postalCode</code>
                                <span className="text-muted-foreground">or</span>
                                <code className="bg-muted px-2 py-0.5 rounded">location</code>
                                <span className="text-muted-foreground">
                                  - Postal code, city, or coordinates
                                </span>
                              </div>
                              <div className="flex gap-2">
                                <Badge variant="secondary" className="text-xs">Optional</Badge>
                                <code className="bg-muted px-2 py-0.5 rounded">type</code>
                                <span className="text-muted-foreground">
                                  - Facility type (hospital, clinic, nursing_home)
                                </span>
                              </div>
                              <div className="flex gap-2">
                                <Badge variant="secondary" className="text-xs">Optional</Badge>
                                <code className="bg-muted px-2 py-0.5 rounded">radius</code>
                                <span className="text-muted-foreground">
                                  - Search radius in meters (default: 5000)
                                </span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Example Request</h4>
                            <CodeBlock
                              code={`curl "http://localhost:3000/api/getFacilityData?postalCode=M5H%202N2&type=hospital"`}
                              language="bash"
                            />
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Response Example</h4>
                            <CodeBlock
                              code={`[
  {
    "name": "Toronto General Hospital",
    "type": "hospital",
    "address": "200 Elizabeth St, Toronto",
    "phone": "+1 416-340-4800",
    "location": {
      "lat": 43.6591,
      "lng": -79.3889
    },
    "distance": 1234
  }
]`}
                              language="json"
                            />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                {/* Error Handling */}
                <Card>
                  <CardHeader>
                    <CardTitle>Error Handling</CardTitle>
                    <CardDescription>
                      All errors follow a standardized format
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Error Response Format</h4>
                      <CodeBlock
                        code={`{
  "error": {
    "message": "Missing required parameters: location",
    "code": "VALIDATION_ERROR",
    "details": {
      "missingParams": ["location"]
    },
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
}`}
                        language="json"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg border">
                        <div className="font-mono text-sm mb-1">VALIDATION_ERROR (400)</div>
                        <p className="text-xs text-muted-foreground">
                          Invalid or missing parameters
                        </p>
                      </div>
                      <div className="p-3 rounded-lg border">
                        <div className="font-mono text-sm mb-1">NOT_FOUND (404)</div>
                        <p className="text-xs text-muted-foreground">
                          Resource not found
                        </p>
                      </div>
                      <div className="p-3 rounded-lg border">
                        <div className="font-mono text-sm mb-1">TIMEOUT (504)</div>
                        <p className="text-xs text-muted-foreground">
                          External API timeout
                        </p>
                      </div>
                      <div className="p-3 rounded-lg border">
                        <div className="font-mono text-sm mb-1">INTERNAL_SERVER_ERROR (500)</div>
                        <p className="text-xs text-muted-foreground">
                          Unexpected server error
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Testing Tab */}
              <TabsContent value="testing" className="space-y-6">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold mb-2">Interactive API Testing</h2>
                  <p className="text-muted-foreground">
                    Test the API directly from your browser - no tools required
                  </p>
                </div>

                <div className="space-y-6">
                  <APITester
                    endpoint="/api/getLocationData"
                    method="GET"
                    title="Get Location Data"
                    description="Complete location analysis with demographics and facilities"
                    params={[
                      {
                        name: 'postalCode',
                        type: 'string',
                        required: true,
                        description: 'Canadian postal code',
                        defaultValue: 'M5H 2N2',
                      },
                      {
                        name: 'radius',
                        type: 'number',
                        required: false,
                        description: 'Search radius in meters',
                        defaultValue: '10000',
                      },
                    ]}
                  />

                  <APITester
                    endpoint="/api/getDemographicData"
                    method="GET"
                    title="Get Demographic Data"
                    description="Retrieve demographic information from Statistics Canada"
                    params={[
                      {
                        name: 'postalCode',
                        type: 'string',
                        required: false,
                        description: 'Canadian postal code',
                        defaultValue: 'M5H 2N2',
                      },
                      {
                        name: 'region',
                        type: 'string',
                        required: false,
                        description: 'Geographic region',
                        defaultValue: 'Toronto',
                      },
                    ]}
                  />

                  <APITester
                    endpoint="/api/getFacilityData"
                    method="GET"
                    title="Get Facility Data"
                    description="Find nearby care facilities using OpenStreetMap"
                    params={[
                      {
                        name: 'postalCode',
                        type: 'string',
                        required: true,
                        description: 'Canadian postal code (or use "location" parameter)',
                        defaultValue: 'M5H 2N2',
                      },
                      {
                        name: 'type',
                        type: 'string',
                        required: false,
                        description: 'Facility type',
                        defaultValue: 'hospital',
                      },
                      {
                        name: 'radius',
                        type: 'number',
                        required: false,
                        description: 'Search radius in meters',
                        defaultValue: '5000',
                      },
                    ]}
                  />
                </div>
              </TabsContent>

              {/* Quick Start Tab */}
              <TabsContent value="guide" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Frontend Integration Guide</CardTitle>
                    <CardDescription>
                      Learn how to integrate the Blissful API into your frontend application
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
                          1
                        </div>
                        <div className="space-y-2 flex-1">
                          <h3 className="font-semibold">Basic Fetch Request</h3>
                          <p className="text-sm text-muted-foreground">
                            Make a simple GET request to fetch location data
                          </p>
                          <CodeBlock
                            code={`async function getLocationData(postalCode) {
  try {
    const response = await fetch(
      \`/api/getLocationData?postalCode=\${postalCode}\`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}`}
                            language="javascript"
                          />
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600 font-bold">
                          2
                        </div>
                        <div className="space-y-2 flex-1">
                          <h3 className="font-semibold">React Component Example</h3>
                          <p className="text-sm text-muted-foreground">
                            Using the API in a React component with hooks
                          </p>
                          <CodeBlock
                            code={`import { useState, useEffect } from 'react';

function LocationInfo({ postalCode }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(
          \`/api/getLocationData?postalCode=\${postalCode}\`
        );
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (postalCode) {
      fetchData();
    }
  }, [postalCode]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return null;

  return (
    <div>
      <h2>Demographics</h2>
      <p>Seniors: {data.demographics.seniorsPercentage}%</p>
      <p>Population: {data.demographics.population}</p>

      <h3>Nearby Facilities</h3>
      <ul>
        {data.facilities.map((facility, i) => (
          <li key={i}>{facility.name}</li>
        ))}
      </ul>
    </div>
  );
}`}
                            language="javascript"
                          />
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 font-bold">
                          3
                        </div>
                        <div className="space-y-2 flex-1">
                          <h3 className="font-semibold">Handle Multiple Endpoints</h3>
                          <p className="text-sm text-muted-foreground">
                            Fetch demographics and facilities separately
                          </p>
                          <CodeBlock
                            code={`async function fetchAllData(postalCode) {
  const [demographics, facilities] = await Promise.all([
    fetch(\`/api/getDemographicData?postalCode=\${postalCode}\`)
      .then(res => res.json()),
    fetch(\`/api/getFacilityData?location=\${postalCode}&type=hospital\`)
      .then(res => res.json())
  ]);

  return { demographics, facilities };
}

// Usage
const data = await fetchAllData('M5H 2N2');
console.log(data.demographics);
console.log(data.facilities);`}
                            language="javascript"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="text-lg font-semibold mb-3">Framework-Specific Examples</h3>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Next.js (App Router)</h4>
                          <CodeBlock
                            code={`// app/location/[postalCode]/page.tsx
export default async function LocationPage({
  params
}: {
  params: { postalCode: string }
}) {
  const data = await fetch(
    \`http://localhost:3000/api/getLocationData?postalCode=\${params.postalCode}\`,
    { next: { revalidate: 3600 } } // Cache for 1 hour
  );
  const locationData = await data.json();

  return (
    <div>
      <h1>Location: {params.postalCode}</h1>
      <p>Seniors: {locationData.demographics.seniorsPercentage}%</p>
    </div>
  );
}`}
                            language="typescript"
                          />
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Vue 3 Composition API</h4>
                          <CodeBlock
                            code={`<script setup>
import { ref, watch } from 'vue';

const props = defineProps(['postalCode']);
const data = ref(null);
const loading = ref(false);
const error = ref(null);

const fetchData = async () => {
  loading.value = true;
  try {
    const response = await fetch(
      \`/api/getLocationData?postalCode=\${props.postalCode}\`
    );
    data.value = await response.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

watch(() => props.postalCode, fetchData, { immediate: true });
</script>

<template>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">Error: {{ error }}</div>
  <div v-else-if="data">
    <h2>Demographics</h2>
    <p>Seniors: {{ data.demographics.seniorsPercentage }}%</p>
  </div>
</template>`}
                            language="javascript"
                          />
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Angular Service</h4>
                          <CodeBlock
                            code={`import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlissfulService {
  private apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getLocationData(postalCode: string): Observable<any> {
    return this.http.get(
      \`\${this.apiUrl}/getLocationData?postalCode=\${postalCode}\`
    );
  }

  getDemographics(postalCode: string): Observable<any> {
    return this.http.get(
      \`\${this.apiUrl}/getDemographicData?postalCode=\${postalCode}\`
    );
  }

  getFacilities(location: string, type?: string): Observable<any> {
    const params = type ? \`?location=\${location}&type=\${type}\` : \`?location=\${location}\`;
    return this.http.get(\`\${this.apiUrl}/getFacilityData\${params}\`);
  }
}`}
                            language="typescript"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 p-6 border border-blue-200">
                      <div className="flex gap-3">
                        <Shield className="h-6 w-6 text-blue-600 shrink-0" />
                        <div>
                          <h3 className="font-semibold mb-2">Best Practices</h3>
                          <ul className="text-sm text-muted-foreground space-y-2">
                            <li>• <strong>Error Handling:</strong> Always wrap API calls in try-catch blocks</li>
                            <li>• <strong>Loading States:</strong> Show loading indicators while fetching data</li>
                            <li>• <strong>Caching:</strong> API responses are cached for 1 hour - leverage this in your app</li>
                            <li>• <strong>Debouncing:</strong> If users type postal codes, debounce requests to avoid excessive calls</li>
                            <li>• <strong>Validation:</strong> Validate postal codes on the frontend before making requests</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
            <p>
              Built with Next.js 15, TypeScript, and shadcn/ui
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
